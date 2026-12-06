const terrainCanvas = document.querySelector('#relief');
let relief = createRelief(terrainCanvas);
terrainCanvas.addEventListener('webglcontextlost',event=>{
 event.preventDefault();
 relief=null;
 scheduleMap();
});
terrainCanvas.addEventListener('webglcontextrestored',()=>{
 terrainHeightGrid.pixels=null;
 relief=createRelief(terrainCanvas);
 scheduleMap();
});

const terrainHeightGrid={width:0,height:0,pixels:null};
const terrainRadian=Math.PI/180;
const terrainWrap=(n,size)=>((n%size)+size)%size;

function terrainHeight(lon,lat){
 const {width,height,pixels}=terrainHeightGrid;
 if(!pixels)return 0;
 const x=terrainWrap(lon/(2*Math.PI)+.5,1)*width-.5;
 const y=Math.min(height-1,Math.max(0,(.5-lat/Math.PI)*height-.5));
 const i=Math.floor(x),j=Math.floor(y);
 const west=terrainWrap(i,width),east=(west+1)%width;
 const south=Math.min(j+1,height-1);
 const fx=x-i,fy=y-j;
 const top=pixels[j*width+west]*(1-fx)+pixels[j*width+east]*fx;
 const bottom=pixels[south*width+west]*(1-fx)+pixels[south*width+east]*fx;
 return (top*(1-fy)+bottom*fy)/65535;
}

function terrainLift(scale){
 return terrainHeightGrid.pixels ? .026+.027*Math.min(1,Math.max(0,(scale-1)/5)) : 0;
}

function terrainProjection(lon,lat,lift){
 const rotation=lon*terrainRadian;
 const sinLat=Math.sin(lat*terrainRadian),cosLat=Math.cos(lat*terrainRadian);
 function heightAt(x,y,z){
  const phi=Math.asin(Math.max(-1,Math.min(1,y*cosLat+z*sinLat)));
  return 1+lift*terrainHeight(rotation+Math.atan2(x,z*cosLat-y*sinLat),phi);
 }
 function raw(lambda,phi){
  const x=Math.cos(phi)*Math.sin(lambda),y=Math.sin(phi),z=Math.cos(phi)*Math.cos(lambda);
  const radius=heightAt(x,y,z);
  return [x*radius,y*radius];
 }
 raw.invert=(x,y)=>{
  const square=x*x+y*y;
  let low=Math.max(1,Math.sqrt(square)),high=1+lift;
  if(low>high)return [NaN,NaN];
  for(let i=0;i<7;i++){
   const radius=(low+high)/2;
   const z=Math.sqrt(Math.max(0,1-square/(radius*radius)));
   if(radius>heightAt(x/radius,y/radius,z))high=radius;
   else low=radius;
  }
  const radius=(low+high)/2;
  const sinPhi=Math.max(-1,Math.min(1,y/radius));
  return [Math.atan2(x/radius,Math.sqrt(Math.max(0,1-square/(radius*radius)))),Math.asin(sinPhi)];
 };
 return d3.geoProjection(raw).clipAngle(90);
}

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
 uniform sampler2D biomes;
 uniform sampler2D heights;
 uniform sampler2DArray details;
 uniform usampler2D tileIndex;
 uniform bool useDetails;
 uniform float lift;
 uniform vec2 centre;
 uniform vec2 radius;
 uniform vec2 rotation;
 uniform float longitude;
 out vec4 color;

 const float PI=3.14159265359;
 const vec3 daylight=vec3(-.57,.50,.65);

 vec2 globeUV(vec3 direction){
  float north=direction.y*rotation.y+direction.z*rotation.x;
  float forward=direction.z*rotation.y-direction.y*rotation.x;
  float lon=atan(direction.x,forward)+longitude;
  return vec2(fract(lon/(2.*PI)+.5),.5-asin(clamp(north,-1.,1.))/PI);
 }

 float sphereHeight(vec3 direction){
  vec2 sampleHeight=texture(heights,globeUV(direction)).rg;
  return dot(sampleHeight,vec2(65280.,255.))/65535.;
 }

 vec3 viewDirection(vec2 p){
  float square=dot(p,p);
  float depth=1.;
  if(lift>0.){
   float low=max(1.,sqrt(square)),high=1.+lift;
   // Invert the same raised sphere used by the map's vector projection.
   for(int i=0;i<7;i++){
    depth=(low+high)*.5;
    vec3 view=vec3(p/depth,sqrt(max(0.,1.-square/(depth*depth))));
    if(depth>1.+lift*sphereHeight(view))high=depth;
    else low=depth;
   }
   depth=(low+high)*.5;
  }
  return vec3(p/depth,sqrt(max(0.,1.-square/(depth*depth))));
 }

 float aboveSea(float code){
  float h=max(0.,(code*255.-128.)/127.);
  return 9000.*h*h;
 }

 vec2 worldSlope(vec2 uv,float cosLat){
  vec2 offset=1.25/vec2(textureSize(world,0));
  float left=aboveSea(texture(world,uv-vec2(offset.x,0.)).r);
  float right=aboveSea(texture(world,uv+vec2(offset.x,0.)).r);
  float up=aboveSea(texture(world,uv-vec2(0.,offset.y)).r);
  float down=aboveSea(texture(world,uv+vec2(0.,offset.y)).r);
  return vec2((right-left)/cosLat,up-down)/27798.;
 }

 vec2 detailSlope(vec2 texel,float layer,float cosLat){
  float offset=1.35/902.;
  float left=aboveSea(texture(details,vec3(texel-vec2(offset,0.),layer)).r);
  float right=aboveSea(texture(details,vec3(texel+vec2(offset,0.),layer)).r);
  float up=aboveSea(texture(details,vec3(texel-vec2(0.,offset),layer)).r);
  float down=aboveSea(texture(details,vec3(texel+vec2(0.,offset),layer)).r);
  return vec2((right-left)/cosLat,up-down)/5004.;
 }

 void main(){
  vec2 p=(gl_FragCoord.xy-centre)/radius;
  float distance2=dot(p,p);
  if(distance2>(1.+lift)*(1.+lift))discard;
  vec3 direction=viewDirection(p);
  vec2 uv=globeUV(direction);
  float outside=length(p)-1.;
  if(outside>0.&&outside>lift*sphereHeight(direction))discard;

  vec3 sampleWorld=texture(world,uv).rgb;
  float land=sampleWorld.b;
  float height=aboveSea(sampleWorld.r);
  float shade=sampleWorld.g;
  float cosLat=max(.16,cos((.5-uv.y)*PI));
  vec2 slope=worldSlope(uv,cosLat);

  if(useDetails){
   vec2 grid=min(uv*vec2(24.,12.),vec2(23.99999,11.99999));
   ivec2 cell=ivec2(grid);
   uint layer=texelFetch(tileIndex,cell,0).r;
   if(layer>0u){
    vec2 within=fract(grid);
    vec2 texel=(within*900.+1.)/902.;
    float layerIndex=float(layer-1u);
    vec3 tile=texture(details,vec3(texel,layerIndex)).rgb;
    vec2 edge=min(within,1.-within);
    float weight=1.;
    if(min(edge.x,edge.y)<.022){
     ivec2 neighbour=cell;
     if(edge.x<edge.y)neighbour.x=(cell.x+(within.x<.5?23:1))%24;
     else neighbour.y=clamp(cell.y+(within.y<.5?-1:1),0,11);
     if(texelFetch(tileIndex,neighbour,0).r==0u)weight=smoothstep(0.,.022,min(edge.x,edge.y));
    }
    land=mix(land,tile.b,weight);
    height=mix(height,aboveSea(tile.r),weight);
    shade=mix(shade,tile.g,weight);
    slope=mix(slope,detailSlope(texel,layerIndex,cosLat),weight);
   }
  }

  vec3 biome=texture(biomes,uv).rgb;
  vec3 plain=mix(vec3(.245,.401,.247),vec3(.564,.611,.323),biome.g);
  vec3 sand=mix(vec3(.686,.517,.317),vec3(.884,.701,.457),biome.r);
  plain=mix(plain,sand,biome.r);
  float cold=max(biome.b,smoothstep(.422,.458,abs(uv.y-.5))*.6);
  plain=mix(plain,vec3(.70,.76,.72),cold*.79);
  float slopeSize=length(slope);
  float foothill=smoothstep(1000.,4100.,height)*(.33+.57*smoothstep(.028,.23,slopeSize));
  vec3 rock=mix(plain,vec3(.63,.515,.383),foothill);
  float snowLine=mix(5400.,1500.,smoothstep(.105,.375,abs(uv.y-.5)));
  float snow=smoothstep(snowLine-400.,snowLine+850.,height)*(1.-smoothstep(.43,.85,slopeSize)*.35);
  rock=mix(rock,vec3(.937,.953,.932),snow);
  rock=mix(rock,vec3(.89,.93,.91),smoothstep(.77,1.,cold)*.85);

  // Slope normals light sun-facing ridges and shade the adjoining valleys.
  float contrast=.68+.32*smoothstep(200.,1500.,height);
  vec3 normal=normalize(vec3(-slope*(5.7+contrast*4.5),1.));
  float sun=clamp(dot(normal,daylight),-.23,1.);
  float directional=mix(1.,.49+sun*.85,contrast);
  float valley=mix(1.,.64+shade*.66,smoothstep(.07,.28,slopeSize));
  rock*=directional*valley;
  rock=mix(rock,rock*vec3(.77,.88,1.13),max(0.,.48-sun)*.48);

  float depth=max(0.,(128.-sampleWorld.r*255.)/128.);
  float shallow=1.-smoothstep(.005,.47,depth);
  vec3 water=mix(vec3(.055,.138,.195),vec3(.098,.278,.317),shallow*.69);
  vec3 base=mix(water,rock,smoothstep(.34,.68,land));
  float light=clamp(dot(direction,normalize(vec3(-.36,.53,.77))),.26,1.);
  base*=.82+light*.23;
  float rim=pow(1.-direction.z,3.);
  color=vec4(mix(base,vec3(.24,.39,.46),rim*.27),1.);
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
 const biomes=gl.createTexture();
 const heights=gl.createTexture();
 const locations=Object.fromEntries(['centre','radius','rotation','longitude','useDetails','lift'].map(name=>[name,gl.getUniformLocation(program,name)]));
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
 configure(3,gl.TEXTURE_2D,biomes,'biomes',gl.LINEAR,gl.REPEAT);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB8,1,1,0,gl.RGB,gl.UNSIGNED_BYTE,new Uint8Array([0,45,0]));
 configure(4,gl.TEXTURE_2D,heights,'heights',gl.LINEAR,gl.REPEAT);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB8,1,1,0,gl.RGB,gl.UNSIGNED_BYTE,new Uint8Array(3));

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
 loadImage('biomes.webp?v=33').then(image=>{
  if(gl.isContextLost())return;
  gl.activeTexture(gl.TEXTURE3);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB8,gl.RGB,gl.UNSIGNED_BYTE,image);
  if(gl.getError()===gl.NO_ERROR)scheduleMap();
 }).catch(()=>{});
 loadImage('heights.webp?v=33').then(image=>{
  if(gl.isContextLost())return;
  const reader=document.createElement('canvas');
  reader.width=image.width;
  reader.height=image.height;
  const read=reader.getContext('2d',{willReadFrequently:true});
  read.drawImage(image,0,0);
  const bytes=read.getImageData(0,0,reader.width,reader.height).data;
  const pixels=new Uint16Array(reader.width*reader.height);
  for(let i=0;i<pixels.length;i++)pixels[i]=bytes[i*4]*256+bytes[i*4+1];
  gl.activeTexture(gl.TEXTURE4);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB8,gl.RGB,gl.UNSIGNED_BYTE,image);
  if(gl.getError()!==gl.NO_ERROR)return;
  Object.assign(terrainHeightGrid,{width:reader.width,height:reader.height,pixels});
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
 function paint(width,height,scale,lon,lat,lift){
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
  gl.uniform1f(locations.lift,lift);
  gl.uniform1i(locations.useDetails,Number(Boolean(wanted.length&&installed.size)));
  if(wanted.length&&installed.size){
   gl.activeTexture(gl.TEXTURE2);
   gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,cols,rows,gl.RED_INTEGER,gl.UNSIGNED_BYTE,layers);
  }
  gl.drawArrays(gl.TRIANGLES,0,3);
 }
 return model;
}
