const terrainCanvas = document.querySelector('#relief');
const relief = createRelief(terrainCanvas);

function createRelief(surface) {
 const gl = surface.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:false});
 if(!gl)return null;
 const vertexSource = `#version 300 es
 precision highp float;
 in vec2 position;
 uniform sampler2D heights;
 uniform vec2 angles;
 uniform vec2 radius;
 out vec2 uv;
 out float front;
 out vec3 direction;
 float metres(vec2 coords) {
  vec2 code=texture(heights,coords).rg;
  return dot(code,vec2(65280.,255.))-32768.;
 }
 void main(){
  float lon=(position.x-0.5)*6.28318530718;
  float lat=(0.5-position.y)*3.14159265359;
  float a=lon-angles.x;
  float c=cos(lat);
  float z=c*cos(a);
  float north=sin(lat);
  vec3 p=vec3(c*sin(a),north*cos(angles.y)-z*sin(angles.y),north*sin(angles.y)+z*cos(angles.y));
  float height=max(0.,metres(position));
  float extra=height*0.0000021;
  uv=position;
  front=p.z;
  direction=p;
  gl_Position=vec4(p.xy*radius*(1.+extra),-p.z*.78,1.);
 }`;
 const fragmentSource = `#version 300 es
 precision highp float;
 uniform sampler2D heights;
 in vec2 uv;
 in float front;
 in vec3 direction;
 out vec4 color;
 void main(){
  if(front<0.)discard;
  vec3 rgb=texture(heights,uv).rgb;
  float height=dot(rgb.rg,vec2(65280.,255.))-32768.;
  vec3 base=vec3(0.095,0.209,0.262);
  if(height>0.){
   float upland=smoothstep(0.,2500.,height);
   float alpine=smoothstep(2300.,5900.,height);
   base=mix(vec3(.47,.55,.43),vec3(.67,.57,.41),upland);
   base=mix(base,vec3(.80,.78,.69),alpine);
   float dry=smoothstep(.06,.25,abs(uv.y-.5))*(1.-smoothstep(.24,.34,abs(uv.y-.5)));
   base=mix(base,vec3(.66,.60,.42),dry*.37*(1.-upland));
   float ice=smoothstep(.37,.46,abs(uv.y-.5));
   base=mix(base,vec3(.78,.82,.80),ice*.8);
   base*=.70+rgb.b*.66;
  }else{
   float shallow=1.-smoothstep(0.,4200.,-height);
   base=mix(base,vec3(.17,.32,.35),shallow*.63);
  }
  float light=clamp(dot(normalize(direction),normalize(vec3(-.36,.53,.77))),.28,1.);
  base*=.68+light*.38;
  float rim=pow(1.-max(0.,front),3.);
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
 try{
  gl.attachShader(program,compile(gl.VERTEX_SHADER,vertexSource));
  gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fragmentSource));
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;
 }catch{return null;}
 gl.useProgram(program);
 const steps=[720,360];
 const vertices=new Float32Array((steps[0]+1)*(steps[1]+1)*2);
 const indices=new Uint32Array(steps[0]*steps[1]*6);
 let offset=0;
 for(let y=0;y<=steps[1];y++){
  for(let x=0;x<=steps[0];x++){
   vertices[offset++]=x/steps[0];
   vertices[offset++]=y/steps[1];
  }
 }
 const stride=steps[0]+1;
 offset=0;
 for(let y=0;y<steps[1];y++){
  for(let x=0;x<steps[0];x++){
   const a=y*stride+x,b=a+stride;
   indices.set([a,b,a+1,a+1,b,b+1],offset);
   offset+=6;
  }
 }
 const coordinates=gl.createBuffer();
 gl.bindBuffer(gl.ARRAY_BUFFER,coordinates);
 gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
 const position=gl.getAttribLocation(program,'position');
 gl.enableVertexAttribArray(position);
 gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);
 const triangles=gl.createBuffer();
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,triangles);
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);

 const texture=gl.createTexture();
 gl.bindTexture(gl.TEXTURE_2D,texture);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 const angles=gl.getUniformLocation(program,'angles');
 const radius=gl.getUniformLocation(program,'radius');
 const model={ready:false,paint,clear};
 const image=new Image();
 image.onload=()=>{
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,image);
  model.ready=true;
  scheduleMap();
 };
 image.src='assets/relief-etopo5.png';
 surface.addEventListener('webglcontextlost',event=>{
  event.preventDefault();
  model.ready=false;
  scheduleMap();
 });
 function clear(){
  gl.viewport(0,0,surface.width,surface.height);
  gl.clearColor(0,0,0,0);
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 }
 function paint(width,height,scale,lon,lat){
  clear();
  gl.enable(gl.DEPTH_TEST);
  gl.uniform2f(angles,lon*Math.PI/180,lat*Math.PI/180);
  gl.uniform2f(radius,2*scale/width,2*scale/height);
  gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_INT,0);
 }
 return model;
}
