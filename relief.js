const terrainCanvas = document.querySelector('#relief');
let relief = createRelief(terrainCanvas);
terrainCanvas.addEventListener('webglcontextlost',event=>{
 event.preventDefault();
 relief=null;
 scheduleMap();
});
terrainCanvas.addEventListener('webglcontextrestored',()=>{
 relief=createRelief(terrainCanvas);
 scheduleMap();
});

function createRelief(surface) {
 const gl=surface.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:false});
 if(!gl)return null;

 const vertexSource=`#version 300 es
 void main(){
  vec2 corner=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
  gl_Position=vec4(corner*2.-1.,0.,1.);
 }`;
 const fragmentSource=`#version 300 es
 precision highp float;
 precision highp sampler2DArray;
 precision highp usampler2D;
 uniform sampler2D world;
 uniform sampler2DArray details;
 uniform usampler2D tileIndex;
 uniform bool useDetails;
 uniform vec2 centre;
 uniform vec2 radius;
 uniform vec2 rotation;
 uniform float longitude;
 out vec4 color;

 void main(){
  vec2 p=(gl_FragCoord.xy-centre)/radius;
  float r2=dot(p,p);
  if(r2>1.)discard;
  float front=sqrt(1.-r2);
  vec3 direction=vec3(p,front);
  float north=p.y*rotation.y+front*rotation.x;
  float forward=front*rotation.y-p.y*rotation.x;
  float lon=atan(p.x,forward)+longitude;
  float lat=asin(clamp(north,-1.,1.));
  vec2 uv=vec2(fract(lon/6.28318530718+.5),.5-lat/3.14159265359);
  vec3 sampleWorld=texture(world,uv).rgb;
  float land=sampleWorld.b;
  float ground=max(0.,(sampleWorld.r*255.-128.)/127.);
  float shade=sampleWorld.g;

  if(useDetails){
   vec2 grid=min(uv*vec2(24.,12.),vec2(23.99999,11.99999));
   ivec2 cell=ivec2(grid);
   uint layer=texelFetch(tileIndex,cell,0).r;
   if(layer>0u){
    vec2 within=fract(grid);
    vec2 texel=(within*900.+1.)/902.;
    vec3 tile=texture(details,vec3(texel,float(layer-1u))).rgb;
    vec2 edge=min(within,1.-within);
    float weight=1.;
    if(min(edge.x,edge.y)<.022){
     ivec2 neighbour=cell;
     if(edge.x<edge.y)neighbour.x=(cell.x+(within.x<.5?23:1))%24;
     else neighbour.y=clamp(cell.y+(within.y<.5?-1:1),0,11);
     if(texelFetch(tileIndex,neighbour,0).r==0u)weight=smoothstep(0.,.022,min(edge.x,edge.y));
    }
    land=mix(land,tile.b,weight);
    ground=mix(ground,max(0.,(tile.r*255.-128.)/127.),weight);
    shade=mix(shade,tile.g,weight);
   }
  }

  float height=9000.*ground*ground;
  float upland=smoothstep(0.,2400.,height);
  float alpine=smoothstep(2300.,5900.,height);
  vec3 rock=mix(vec3(.46,.55,.40),vec3(.68,.57,.40),upland);
  rock=mix(rock,vec3(.84,.81,.72),alpine);
  float dry=smoothstep(.06,.25,abs(uv.y-.5))*(1.-smoothstep(.24,.34,abs(uv.y-.5)));
  rock=mix(rock,vec3(.66,.60,.42),dry*.35*(1.-upland));
  float ice=smoothstep(.40,.46,abs(uv.y-.5));
  rock=mix(rock,vec3(.78,.82,.80),ice*.8);
  rock*=.60+shade*.79;

  float depth=max(0.,(128.-sampleWorld.r*255.)/128.);
  float shallow=1.-smoothstep(.005,.47,depth);
  vec3 water=mix(vec3(.075,.166,.219),vec3(.15,.31,.34),shallow*.60);
  vec3 base=mix(water,rock,smoothstep(.34,.68,land));
  float light=clamp(dot(direction,normalize(vec3(-.36,.53,.77))),.28,1.);
  base*=.70+light*.36;
  float rim=pow(1.-front,3.);
  color=vec4(mix(base,vec3(.24,.39,.46),rim*.36),1.);
 }`;

 function compile(type,source){
  const shader=gl.createShader(type);
  gl.shaderSource(shader,source);
  gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
  return shader;
 }
 const program=gl.createProgram();
 try {
  gl.attachShader(program,compile(gl.VERTEX_SHADER,vertexSource));
  gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fragmentSource));
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;
 }catch{return null;}
 gl.useProgram(program);

 const cols=24,rows=12,tileSize=902,slots=16;
 const overview=gl.createTexture();
 const details=gl.createTexture();
 const index=gl.createTexture();
 const locations=Object.fromEntries(['centre','radius','rotation','longitude','useDetails'].map(name=>[name,gl.getUniformLocation(program,name)]));
 const layers=new Uint8Array(cols*rows);
 const installed=new Map();
 const pending=new Set();
 const unavailable=new Set();
 let wanted=[];
 let available=null;
 let allocated=false;
 let detailEnabled=gl.getParameter(gl.MAX_TEXTURE_SIZE)>=tileSize&&gl.getParameter(gl.MAX_ARRAY_TEXTURE_LAYERS)>=slots;
 const model={ready:false,paint};
 const root='assets/terrain/';
 gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
 gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);

 // A complete placeholder keeps the shader's samplers valid during loading.
 function configure(unit,target,texture,name,filter,wrap=gl.CLAMP_TO_EDGE){
  gl.activeTexture(gl.TEXTURE0+unit);
  gl.bindTexture(target,texture);
  gl.texParameteri(target,gl.TEXTURE_MIN_FILTER,filter);
  gl.texParameteri(target,gl.TEXTURE_MAG_FILTER,filter);
  gl.texParameteri(target,gl.TEXTURE_WRAP_S,wrap);
  gl.texParameteri(target,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.uniform1i(gl.getUniformLocation(program,name),unit);
 }
 configure(0,gl.TEXTURE_2D,overview,'world',gl.LINEAR,gl.REPEAT);
 configure(1,gl.TEXTURE_2D_ARRAY,details,'details',gl.LINEAR);
 gl.texImage3D(gl.TEXTURE_2D_ARRAY,0,gl.RGB8,1,1,1,0,gl.RGB,gl.UNSIGNED_BYTE,null);
 configure(2,gl.TEXTURE_2D,index,'tileIndex',gl.NEAREST);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.R8UI,cols,rows,0,gl.RED_INTEGER,gl.UNSIGNED_BYTE,layers);

 function loadImage(path){
  return new Promise((resolve,reject)=>{
   const image=new Image();
   image.onload=()=>resolve(image);
   image.onerror=reject;
   image.src=root+path;
  });
 }
 loadImage('world.webp').then(image=>{
  if(gl.isContextLost())return;
  gl.activeTexture(gl.TEXTURE0);
  if(image.width>gl.getParameter(gl.MAX_TEXTURE_SIZE))return;
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB8,gl.RGB,gl.UNSIGNED_BYTE,image);
  model.ready=gl.getError()===gl.NO_ERROR;
  scheduleMap();
 }).catch(()=>{});

 function tileCandidates(width,height,radius,lon,lat){
  const sinLat=Math.sin(lat),cosLat=Math.cos(lat);
  const tileRadian=Math.PI/12;
  const margin=radius*tileRadian*.72;
  const values=[];
  for(const cell of available){
   if(unavailable.has(cell))continue;
   const x=cell%cols,y=Math.floor(cell/cols);
   const angle=(x+.5)*tileRadian-Math.PI-lon;
   const phi=Math.PI/2-(y+.5)*tileRadian;
   const west=Math.cos(phi)*Math.sin(angle);
   const z=Math.cos(phi)*Math.cos(angle);
   const north=Math.sin(phi);
   const up=north*cosLat-z*sinLat;
   const front=north*sinLat+z*cosLat;
   if(front<-.19||Math.abs(west*radius)>width/2+margin||Math.abs(up*radius)>height/2+margin)continue;
   values.push([cell,west*west+up*up+Math.max(0,1-front)*.1]);
  }
  values.sort((a,b)=>a[1]-b[1]);
  return values.slice(0,slots).map(([cell])=>cell);
 }
 function fillTiles(){
  for(const cell of wanted){
   if(pending.size>=4)break;
   if(installed.has(cell)||pending.has(cell)||unavailable.has(cell))continue;
   const col=cell%cols,row=Math.floor(cell/cols);
   pending.add(cell);
   loadImage('detail/'+col+'-'+row+'.webp').then(image=>{
    if(gl.isContextLost()||!detailEnabled||!wanted.includes(cell))return;
    let slot=Array.from({length:slots},(_,i)=>i).find(i=>!layers.includes(i+1));
    if(slot===undefined){
     const old=Array.from(installed.keys()).find(key=>!wanted.includes(key));
     if(old===undefined)return;
     slot=installed.get(old);
     installed.delete(old);
     layers[old]=0;
    }
    gl.activeTexture(gl.TEXTURE1);
    gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,slot,tileSize,tileSize,1,gl.RGB,gl.UNSIGNED_BYTE,image);
    if(gl.getError()!==gl.NO_ERROR){unavailable.add(cell);return;}
    layers[cell]=slot+1;
    installed.set(cell,slot);
   }).catch(()=>unavailable.add(cell)).finally(()=>{
    pending.delete(cell);
    scheduleMap();
   });
  }
 }
 function paint(width,height,scale,lon,lat){
  const scaleX=surface.width/width,scaleY=surface.height/height;
  const longitude=lon*Math.PI/180,latitude=lat*Math.PI/180;
  const close=detailEnabled&&scale*scaleX>740;
  if(close&&available===null){
   available=[];
   fetch(root+'tiles.json').then(response=>{
    if(!response.ok)throw Error('Terrain index unavailable');
    return response.json();
   }).then(items=>{
    available=items.map(key=>{
     const [col,row]=key.split('-').map(Number);
     return row*cols+col;
    });
    scheduleMap();
   }).catch(()=>{detailEnabled=false;});
  }
  if(close&&available?.length&&!allocated){
   gl.activeTexture(gl.TEXTURE1);
   gl.texImage3D(gl.TEXTURE_2D_ARRAY,0,gl.RGB8,tileSize,tileSize,slots,0,gl.RGB,gl.UNSIGNED_BYTE,null);
   allocated=gl.getError()===gl.NO_ERROR;
   if(!allocated)detailEnabled=false;
  }
  wanted=close&&allocated?tileCandidates(width,height,scale,longitude,latitude):[];
  if(wanted.length)fillTiles();

  gl.viewport(0,0,surface.width,surface.height);
  gl.clearColor(0,0,0,0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform2f(locations.centre,surface.width/2,surface.height/2);
  gl.uniform2f(locations.radius,scale*scaleX,scale*scaleY);
  gl.uniform2f(locations.rotation,Math.sin(latitude),Math.cos(latitude));
  gl.uniform1f(locations.longitude,longitude);
  gl.uniform1i(locations.useDetails,Number(Boolean(wanted.length&&installed.size)));
  if(wanted.length&&installed.size){
   gl.activeTexture(gl.TEXTURE2);
   gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,cols,rows,gl.RED_INTEGER,gl.UNSIGNED_BYTE,layers);
  }
  gl.drawArrays(gl.TRIANGLES,0,3);
 }
 return model;
}
