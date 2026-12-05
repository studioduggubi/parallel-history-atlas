const shelfCache = new Map();
let icePickPoints = [];
let iceHoverRoutes = [];

function shelfFor(depth) {
 if (!shelfCache.has(depth)) {
  fetch('assets/paleo/shelf-'+depth+'.json').then(response=>{
   if(!response.ok)throw Error('Shelf geometry unavailable');
   return response.json();
  }).then(coordinates=>{
   shelfCache.set(depth,{type:'MultiPolygon',coordinates});
   if(iceActive())scheduleMap();
  }).catch(()=>{
   shelfCache.set(depth,false);
   if(iceActive())scheduleMap();
  });
  shelfCache.set(depth,null);
 }
 return shelfCache.get(depth);
}

function paintPaleoCoast(draw) {
 const status=$('#ice-map-status');
 const sea=iceSeaLevel(state.year);
 const depth=Math.min(130,Math.round(-sea/10)*10);
 const geometry=iceLayers.coast&&depth?shelfFor(depth):null;
 if(geometry)draw(geometry,'#bd9a5c','#dbba7866',.65);
 const level=depth?'해수면 약 −'+depth+'m':'해수면 약 0m';
 const overlays=iceLayers.coast
  ?(depth?(geometry?'금색 · 드러난 땅':geometry===false?'해안선 자료를 불러오지 못했어요':'해안선 불러오는 중'):'현재에 가까운 해안')
  :'현재 해안선';
 const layers=[level,overlays];
 if(iceLayers.routes)layers.push('점선 · 추정 이동 방향');
 if(state.icePlace==='bering'&&state.year>=-46000&&state.year<-35700){
  layers.push('이 시기 베링해협이 열려 있었다는 퇴적물 증거가 있어요');
 }
 const text=layers.join(' · ');
 if(status.textContent!==text)status.textContent=text;
}

function paintIceRoutes(draw,projection,front) {
 icePickPoints=[];
 iceHoverRoutes=[];
 const placed=[];
 const inView=([x,y])=>x>10&&x<mapWidth-10&&y>80&&y<mapHeight-143;
 function caption(label,[x,y],strong){
  context.textAlign='left';
  context.textBaseline='middle';
  context.font=strong?'750 12px sans-serif':'650 12px sans-serif';
  const width=context.measureText(label).width;
  const left=x+9+width>mapWidth-8?x-10-width:x+9;
  if(left<6||placed.some(([px,py,pw])=>Math.abs(y-py)<15&&left<px+pw+6&&left+width>px-6))return;
  context.strokeStyle='#142933';
  context.lineJoin='round';
  context.lineWidth=3.2;
  context.strokeText(label,left,y);
  context.fillStyle=strong?'#ffefca':'#f4d39c';
  context.fillText(label,left,y);
  placed.push([left,y,width]);
 }
 if(iceLayers.routes){
  for(const route of iceRoutes){
   if(state.year<route.year)continue;
   context.setLineDash([4,5]);
   draw({type:'LineString',coordinates:route.points},null,'#112a33aa',3.4);
   draw({type:'LineString',coordinates:route.points},null,'#86ede4',1.8);
   context.setLineDash([]);
   for(let i=1;i<route.points.length;i++){
    const tween=d3.geoInterpolate(route.points[i-1],route.points[i]);
    for(let t=0;t<1;t+=.17){
     const geo=tween(t);
     if(front(geo))iceHoverRoutes.push([projection(geo),route.id]);
    }
   }
   const end=route.points.at(-1);
   if(!front(end))continue;
   const tween=d3.geoInterpolate(route.points.at(-2),end);
   const [x,y]=projection(tween(.75)),[tx,ty]=projection(tween(.67));
   if(!inView([x,y])||Math.hypot(x-tx,y-ty)>mapWidth/2)continue;
   const a=Math.atan2(y-ty,x-tx);
   context.beginPath();
   context.moveTo(x-6*Math.cos(a-.55),y-6*Math.sin(a-.55));
   context.lineTo(x,y);
   context.lineTo(x-6*Math.cos(a+.55),y-6*Math.sin(a+.55));
   context.lineWidth=1.8;
   context.strokeStyle='#86ede4';
   context.stroke();
  }
  for(const [year,id,label] of icePoints){
   if(state.year<year)continue;
   const geo=locationOf(id);
   if(!front(geo))continue;
   const point=projection(geo);
   if(!inView(point))continue;
   const [x,y]=point;
   context.beginPath();
   context.arc(x,y,id===state.id?5.8:4.4,0,Math.PI*2);
   context.fillStyle='#f8e4b2';
   context.fill();
   context.lineWidth=1.6;
   context.strokeStyle='#142933';
   context.stroke();
   caption(label,point,true);
   icePickPoints.push([point,id]);
  }
 }
 if(iceLayers.coast){
  for(const [place,geo,label,id] of iceGeography){
   if(!front(geo)||(state.icePlace!==place&&mapState.scale<2.25))continue;
   const point=projection(geo);
   if(!inView(point))continue;
   const [x,y]=point;
   context.fillStyle='#ffdb98';
   context.fillRect(x-2,y-2,4,4);
   caption(label,point,false);
   if(id)icePickPoints.push([point,id]);
  }
 }
}

function pickIceFeature(distance){
 const point=icePickPoints.find(([xy])=>distance(xy)<11);
 if(point){
  showEvent(point[1]);
  return true;
 }
 const route=iceHoverRoutes.find(([xy])=>distance(xy)<7);
 if(!route)return false;
 const event=byId.get(route[1]);
 showPanel('추정 이동 방향','<p>점선은 유적과 유전 연구를 바탕으로 그린 넓은 방향입니다. 출발지와 경유지, 통과 시기에는 여러 가설이 있습니다.</p>'+
  '<div class="record-list">'+record(event)+'</div>'+iceMethod());
 return true;
}
