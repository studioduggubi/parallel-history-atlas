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
 const regional=state.icePlace==='northeast';
 const layers=[level,regional&&geometry?'금색 · 옛 육지':overlays];
 if(iceLayers.routes){
  if(regional){
   layers.push('● 고대 DNA · ◆ 석기');
   if(state.year>=-14000)layers.push('청록 점선 · DNA 비교');
   if(showBaikalHypothesis&&state.year>=-14000)layers.push('보라 점선 · 이동 견해');
  }else layers.push('점선 · 추정 이동 방향');
 }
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
   if(state.icePlace==='northeast')continue;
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
  if(state.icePlace==='northeast'){
   const {evidence,hypothesis}=northeastConnections;
   const paths=evidence.filter(({from})=>from<=state.year).map(route=>({...route,kind:'evidence'}));
   if(showBaikalHypothesis&&state.year>=-14000)paths.push({...hypothesis,kind:'hypothesis'});
   for(const {points,id,kind} of paths){
    context.setLineDash(kind==='evidence'?[2,6]:[9,6]);
    draw({type:'LineString',coordinates:points},null,'#142933cc',4);
    draw({type:'LineString',coordinates:points},null,kind==='evidence'?'#92f2e6':'#e2b5ff',2.2);
    context.setLineDash([]);
    for(let i=1;i<points.length;i++){
     const tween=d3.geoInterpolate(points[i-1],points[i]);
     for(let t=0;t<1;t+=.13){
      const geo=tween(t);
      if(front(geo))iceHoverRoutes.push([projection(geo),id,kind]);
     }
    }
   }
  }
  const regionalSites=northeastIceSites.map(row=>[row[1],row[0],...row.slice(-2)]);
  const visiblePoints=state.icePlace==='northeast'
   ?[...regionalSites,[-40000,'tianyuan-cave','톈위안','dna']]
   :[...icePoints,...regionalSites];
  for(const [year,id,label,kind] of visiblePoints){
   if(state.year<year)continue;
   const geo=locationOf(id);
   if(!front(geo))continue;
   const point=projection(geo);
   if(!inView(point))continue;
   const [x,y]=point;
   const radius=id===state.id?5.8:4.4;
   context.beginPath();
   if(kind==='tool'){
    context.moveTo(x,y-radius);
    context.lineTo(x+radius,y);
    context.lineTo(x,y+radius);
    context.lineTo(x-radius,y);
    context.closePath();
   }else context.arc(x,y,radius,0,Math.PI*2);
   context.fillStyle=kind==='dna'?'#a7efdf':'#f8e4b2';
   context.fill();
   context.lineWidth=1.6;
   context.strokeStyle='#142933';
   context.stroke();
   caption(label,point,true);
   icePickPoints.push([point,id]);
  }
  if(state.icePlace==='northeast'){
   const lake=projection([108.3,53.35]);
   if(inView(lake))caption('바이칼호',lake,false);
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
 const point=icePickPoints.filter(([xy])=>distance(xy)<11).sort(([a],[b])=>distance(a)-distance(b))[0];
 if(point){
  showEvent(point[1]);
  return true;
 }
 const route=iceHoverRoutes.filter(([xy])=>distance(xy)<7).sort(([a],[b])=>distance(a)-distance(b))[0];
 if(!route)return false;
 if(route[2]==='hypothesis'){
  showPanel('바이칼과 한반도 · 윤명철의 견해','<p>윤명철은 바이칼 주변과 한반도 인구의 역사적 연관을 살펴봤습니다. 이 선은 그 관점에서 비교할 지역을 잇는 개략도입니다. 이동 시기·규모·경유지를 확인할 자료는 더 필요합니다.</p>'+
   '<div class="modal-actions"><button type="button" data-northeast-ice-guide>유적과 고대 DNA 비교</button>'+sourceLink(sources.yoonBaikal)+'</div>');
  return true;
 }
 const event=byId.get(route[1]);
 if(route[2]==='evidence'){
  showPanel('고대 DNA에서 비교한 지역','<p>청록 점선은 연구에서 비교한 지역을 잇습니다. 각 지역에서 발견된 인골의 시기와 조상 성분을 눌러 확인할 수 있어요.</p><div class="record-list">'+
   record(event)+'</div><div class="modal-actions"><button type="button" data-northeast-ice-guide>동북아 선사 탐방</button></div>');
  return true;
 }
 showPanel('추정 이동 방향','<p>점선은 유적과 유전 연구를 바탕으로 그린 넓은 방향입니다. 출발지와 경유지, 통과 시기에는 여러 가설이 있습니다.</p>'+
  '<div class="record-list">'+record(event)+'</div>'+iceMethod());
 return true;
}
