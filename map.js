const canvas = $('#map');
const context = canvas.getContext('2d');
const graticule = d3.geoGraticule10();
const sphere = {type:'Sphere'};
const mapState = {mode:'globe',lon:52,lat:28,scale:1,spin:false};
const flatRaw = d3.geoNaturalEarth1Raw;
const flatBounds = d3.geoPath(d3.geoNaturalEarth1().scale(1)).bounds(sphere);
const flatSize = [flatBounds[1][0]-flatBounds[0][0],flatBounds[1][1]-flatBounds[0][1]];
const radians = Math.PI/180;
const dragThreshold=5;
const pinchThreshold=9;
let drag=null,touchGesture=null;
const maxMapScale = 16;
const terrainViews={
 himalaya:[86.3,28.9,6.2],
 gobi:[104,44.1,4],
 sahara:[11.2,24.8,3]
};
let mapWidth=0,mapHeight=0,mapFrame=0,mapPoints=[],mapLines=[];
let gojoseonMapPoints=[], culturePoints=[];
let spinFrame=0,spinLast=0,screenProjection=null,expandedRecord=null;
function locationOf(eventId) {
 const event=byId.get(eventId);
 return places[eventId] || hubs[event.region];
}
function scheduleMap(){if(!mapFrame)mapFrame=requestAnimationFrame(drawMap);}
function mapProjection(){
 const flat=mapState.mode==='flat';
 const lift=flat||!relief?.ready||iceActive()?0:terrainLift(mapState.scale);
 const projection=flat?d3.geoNaturalEarth1():lift?terrainProjection(mapState.lon,mapState.lat,lift):d3.geoOrthographic().clipAngle(90);
 projection.terrainLift=lift;
 const padding=mapWidth<690?25:54;
 if(flat){
  const [width,height]=flatSize;
  const portrait=mapWidth<690&&mapHeight>mapWidth*.75;
  const fill=portrait?1.5:1;
  projection.scale(Math.min((mapWidth-18)*fill/width,(mapHeight-padding)/height)*mapState.scale);
  projection.rotate([-mapState.lon,0]).center([0,mapState.lat]);
 }else{
  const portrait=mapWidth<690&&mapHeight>mapWidth*1.3;
  const fill=portrait&&state.focus==='all'&&!stopAt()?1.2:1;
  projection.scale(Math.min((mapWidth-14)*fill,mapHeight-padding)*mapState.scale/2);
  projection.rotate([-mapState.lon,-mapState.lat]);
 }
 return projection.translate([mapWidth/2,mapHeight/2]).precision(.65)
  .clipExtent([[0,0],[mapWidth,mapHeight]]);
}
function drawMap(){
 mapFrame=0;
 if(!mapWidth||!mapHeight)return;
 const flat=mapState.mode==='flat';
 const projection=mapProjection();
 screenProjection=projection;
 const path=d3.geoPath(projection,context);
 const isRelief=!flat&&relief?.ready;
 if(isRelief)relief.paint(mapWidth,mapHeight,projection.scale(),mapState.lon,mapState.lat,projection.terrainLift);
 terrainCanvas.hidden=!isRelief;
 context.clearRect(0,0,mapWidth,mapHeight);
 function draw(shape,fill,stroke,width=1){
  context.beginPath();path(shape);
  if(fill){context.fillStyle=fill;context.fill();}
  if(stroke){context.strokeStyle=stroke;context.lineWidth=width;context.stroke();}
 }
 const ocean=context.createRadialGradient(mapWidth*.43,mapHeight*.38,10,mapWidth*.49,mapHeight*.5,Math.min(mapWidth,mapHeight)*.53);
 ocean.addColorStop(0,'#345663');ocean.addColorStop(1,'#23434e');
 if(!isRelief){
  draw(sphere,ocean,'#7b9696',1.1);
  draw(land,'#acae9c','#a3a494',.6);
 }
 const ice=iceActive();
 if(ice)paintPaleoCoast(draw);
 const regionalLayers=state.northernView!=='atlas'&&territoryState.on?northernLayers():[];
 const polities=ice?[]:mapTerritories();
 const showRegionalMap=regionalLayers.some(layer=>!layer.culture);
 const regionalCloseup=showRegionalMap&&(state.focus==='east'||mapState.scale>=4);
 const cultureEvent=regionalLayers.find(layer=>layer.culture)?.culture.event;
 const war=activeWar();
 if(polities.length){
  for(const entry of polities){
   context.globalAlpha=war?.80:regionalCloseup?.34:isRelief?.38:1;
   if(entry.occupied)context.setLineDash([4,3]);
   draw(entry.geometry,entry.color,entry.occupied?'#ffe3b2':isRelief?'#e4dcc0':'#283f3e',entry.occupied?1.45:.65);
   if(entry.occupied)context.setLineDash([]);
  }
  context.globalAlpha=1;
  const selected=territoryState.selected;
  if(selected)draw(selected.geometry,null,'#fff7d6',2);
 }
 if(!isRelief&&mapState.scale<2.6)draw(graticule,null,'#e2ece22b',.65);
 const front=point=>flat||d3.geoDistance(point,[mapState.lon,mapState.lat])<Math.PI/2;
 const spotlight=byId.get(state.id);
 const iceRecord=spotlight&&spotlight.id==='glacial-europe';
 const {rows,currentRoutes}=ice&&!iceRecord?{rows:[],currentRoutes:[]}:visibleMapContent();
 const focusedCultures=state.focus==='med'?'europe':state.focus;
 const activeCultures=culturesAtYear(state.year,focusedCultures==='all'?null:focusedCultures).filter(marker=>
  !(cultureEvent&&marker.to===state.year&&earlyLiaoxiCultures.some(culture=>culture.event===marker.id&&culture.event!==cultureEvent)));
 if(state.year<-1000)activeCultures.sort((a,b)=>Math.abs(byId.get(a.id).year-state.year)-Math.abs(byId.get(b.id).year-state.year));
 const cultureIds=new Set(activeCultures.map(marker=>marker.id));
 const hideCulturalRecord=!state.tour&&!war;
 const markers=rows.filter(row=>!(state.koreaTheme&&row.key==='kr'))
  .filter(row=>!(hideCulturalRecord&&cultureIds.has(row.event?.id))||state.id===row.event?.id)
  .filter(row=>row.key!=='kr'||(!regionalCloseup&&(!cultureEvent||cultureEvent!==row.event?.id))).map(row=>({row,geo:row.event?locationOf(row.event.id):hubs[row.key==='kr'?'kr':regionById.get(row.key).areas[0]]}))
  .filter(({row,geo})=>geo&&front(geo)&&(state.focus==='all'||stopAt()||row.key==='kr'||row.event?.id===state.id||d3.geoDistance(focusRegion().center,geo)<=.7));
 const recordPoints=markers.map(({geo})=>projection(geo));
 const rivers=paintAtlasRivers(draw,projection);
 culturePoints=visibleCulturePoints(activeCultures,projection,front,recordPoints,Boolean(regionalLayers.length));
 drawCultureRoutes(draw);
 const siteLabels=markers.flatMap(({row},index)=>{
  if(!cultureIds.has(row.event?.id))return [];
  const [x,y]=recordPoints[index];
  return [{x,y,name:cultureById.get(row.event.id).name}];
 });
 const marked=[...recordPoints,...culturePoints.map(({x,y})=>[x,y])];
 const labels=drawMapLabels(polities,projection,front,marked,[...siteLabels,...culturePoints]);
 drawCulturePoints(culturePoints);
 gojoseonMapPoints=showRegionalMap?[]:drawGojoseon(projection,front,polities);
 drawNorthernMap(draw,projection,front,regionalLayers);
 drawKoreaMap(draw,projection,front,[...marked,...labels,...northernHits.map(({x,y})=>[x,y])]);
 drawAtlasRiverLabels(rivers,projection,front,[...marked,...labels,...northernHits.map(({x,y})=>[x,y])]);

 mapLines=[];mapPoints=[];
 if(ice)paintIceRoutes(draw,projection,front);
 for(const {route:[,a,b,kind],index} of currentRoutes){
  const coords=[locationOf(a),locationOf(b)];
  context.setLineDash(kind==='exchange'?[5,3]:kind==='conflict'?[2,4]:[]);
  draw({type:'LineString',coordinates:coords},null,relations[kind][1],2.3);
  context.setLineDash([]);
  const interpolate=d3.geoInterpolate(...coords);
  for(let i=0;i<=20;i++){
   const point=interpolate(i/20);
   if(front(point)) mapLines.push([projection(point),index]);
  }
 }
 for(const {row,geo} of markers){
  const id=rowId(row);
  const [x,y]=projection(geo);
  if(x<0||x>mapWidth||y<0||y>mapHeight)continue;
  const selected=id===state.detail||row.key==='tour';
  const korean=row.key==='kr';
  if(selected){
   context.beginPath();context.arc(x,y,15,0,Math.PI*2);
   context.fillStyle=korean?'#ace4d171':'#f8cf8871';context.fill();
  }
  context.beginPath();context.arc(x,y,10,0,Math.PI*2);
  context.fillStyle=korean?'#b7e7d6':'#f5d29d';context.fill();
  context.strokeStyle='#233c42';context.lineWidth=1.5;context.stroke();
  context.font='800 12px sans-serif';context.textBaseline='middle';context.textAlign='center';
  context.fillStyle='#23343c';context.fillText(row.badge||'•',x,y+.5);
  if(row.label){
   context.font='750 13px sans-serif';
   context.textAlign='left';
   context.lineWidth=3.5;
   context.strokeStyle='#21353d';
   context.strokeText(row.label,x+14,y);
   context.fillStyle='#fff7e8';
   context.fillText(row.label,x+14,y);
  }
  mapPoints.push({x,y,id});
 }
}
function visibleCulturePoints(markers,projection,front,recordPoints,hasNorthernMap){
 if(state.tour||activeWar())return [];
 const regional=state.focus!=='all';
 const gap=regional?21:mapState.scale>=2?24:30;
 const points=[];
 for(const {id,name} of markers){
  const position=places[id];
  if(!position||!front(position)||hasNorthernMap&&northernCultureAt(state.year)?.event===id)continue;
  const [x,y]=projection(position);
  if(x<11||x>mapWidth-11||y<198||y>mapHeight-179)continue;
  if(recordPoints.some(([mx,my])=>Math.hypot(mx-x,my-y)<16))continue;
  if(points.some(point=>Math.hypot(point.x-x,point.y-y)<gap))continue;
  points.push({x,y,id,name});
 }
 return points;
}
function drawCultureRoutes(draw){
 if(state.tour||activeWar()||state.focus!=='pacific')return;
 for(const route of cultureRoutes){
  if(state.year<route.from||state.year>route.to)continue;
  const coordinates=route.points||route.ids.map(id=>places[id]);
  context.setLineDash([4,5]);
  draw({type:'LineString',coordinates},null,'#332541e0',3.8);
  draw({type:'LineString',coordinates},null,cultureInk,1.75);
  context.setLineDash([]);
 }
}
function drawCulturePoints(points){
 for(const {x,y} of points){
  context.beginPath();
  context.moveTo(x,y-7);
  context.lineTo(x+7,y);
  context.lineTo(x,y+7);
  context.lineTo(x-7,y);
  context.closePath();
  context.fillStyle=cultureInk;
  context.fill();
  context.strokeStyle='#392b48';
  context.lineWidth=1.6;
  context.stroke();
 }
}
function drawGojoseon(projection,front,polities){
 if(state.year<-500||state.year>-109||state.tour||!territoryState.on)return [];
 if(!['east','all'].includes(state.focus))return [];
 if(!state.koreaTheme||polities.some(entry=>entry.name==='Gojoseon'))return [];
 const geo=[125.75,39.03];
 if(!front(geo))return [];
 const [x,y]=projection(geo);
 if(x<8||x>mapWidth-115||y<165||y>mapHeight-167)return [];
 context.beginPath();
 context.arc(x,y,4,0,Math.PI*2);
 context.fillStyle='#d9d7b8';
 context.fill();
 context.font='700 12px sans-serif';
 context.textAlign='left';
 context.textBaseline='middle';
 context.strokeStyle='#172d32';
 context.lineWidth=3;
 context.strokeText('고조선 관련 지역',x+8,y);
 context.fillText('고조선 관련 지역',x+8,y);
 return [[x,y],[x+42,y]];
}
function resizeMap() {
 const rect=canvas.getBoundingClientRect();
 mapWidth=rect.width;mapHeight=rect.height;
 if(!mapWidth||!mapHeight)return;
 const dpr=Math.min(window.devicePixelRatio||1,3,Math.sqrt(5000000/(mapWidth*mapHeight)));
 const width=Math.round(mapWidth*dpr),height=Math.round(mapHeight*dpr);
 if(canvas.width!==width||canvas.height!==height){
  canvas.width=width;canvas.height=height;
 }
 if(terrainCanvas.width!==width||terrainCanvas.height!==height){
  terrainCanvas.width=width;terrainCanvas.height=height;
 }
 context.setTransform(width/mapWidth,0,0,height/mapHeight,0,0);
 scheduleMap();
}
const clamp=(value,lower,upper)=>Math.max(lower,Math.min(upper,value));
const wrapLongitude=lon=>((lon+180)%360+360)%360-180;
const screenCenter=()=>[mapWidth/2,mapHeight/2];
function relativePoint(event){
 const rect=canvas.getBoundingClientRect();
 return [event.clientX-rect.left,event.clientY-rect.top];
}
function between([x,y],[u,v]){
 return {center:[(x+u)/2,(y+v)/2],distance:Math.hypot(x-u,y-v)};
}
function mapGeoAt(projection,position){
 const geo=projection.invert(position);
 if(!geo?.every(Number.isFinite))return null;
 const pixel=projection(geo);
 if(Math.hypot(pixel[0]-position[0],pixel[1]-position[1])>2)return null;
 if(mapState.mode==='globe'&&d3.geoDistance(geo,[mapState.lon,mapState.lat])>Math.PI/2)return null;
 return geo;
}
function moveCamera(lon,lat){
 mapState.lon=wrapLongitude(lon);
 mapState.lat=clamp(lat,-86,86);
}
function anchorCamera(geo,point,scale){
 const [cx,cy]=screenCenter();
 const [x,y]=[(point[0]-cx)/scale,(cy-point[1])/scale];
 const [lon,lat]=geo;
 const phi=lat*radians;
 if(mapState.mode==='flat'){
  const rawY=flatRaw(0,phi)[1];
  const maxY=flatRaw(0,86*radians)[1];
  const relativeLon=flatRaw.invert(x,rawY)[0]/radians;
  const centerLat=flatRaw.invert(0,clamp(rawY-y,-maxY,maxY))[1]/radians;
  moveCamera(lon-relativeLon,centerLat);
  return;
 }
 const radius=1+(relief?.ready&&!iceActive()?terrainLift(mapState.scale)*terrainHeight(lon*radians,phi):0);
 const cosPhi=Math.cos(phi);
 if(Math.abs(x)>=cosPhi*radius)return;
 const relLon=Math.asin(x/(cosPhi*radius));
 const radial=Math.hypot(Math.sin(phi),cosPhi*Math.cos(relLon));
 if(Math.abs(y)>=radial*radius)return;
 const centerLat=Math.atan2(Math.sin(phi),cosPhi*Math.cos(relLon))-Math.asin(y/(radial*radius));
 moveCamera(lon-relLon/radians,centerLat/radians);
}
function changeMap(from,to,factor=1){
 const before=mapProjection();
 const anchor=mapGeoAt(before,from);
 const scale=clamp(mapState.scale*factor,.55,maxMapScale);
 if(scale===mapState.scale&&from[0]===to[0]&&from[1]===to[1])return;
 mapState.scale=scale;
 const pixelsPerRadian=mapProjection().scale();
 if(anchor&&(mapState.mode==='flat'||factor!==1)){
  anchorCamera(anchor,to,pixelsPerRadian);
 }else{
  const dx=(to[0]-from[0])/pixelsPerRadian/radians;
  const dy=(to[1]-from[1])/pixelsPerRadian/radians;
  moveCamera(mapState.lon-dx,mapState.lat+dy);
 }
 scheduleMap();
}
function zoom(factor,point=screenCenter()){
 toggleSpin(false);
 changeMap(point,point,factor);
}
function spin(time){
 if(!mapState.spin){spinFrame=0;spinLast=0;return;}
 if(spinLast&&!drag&&!touchGesture&&!dialog.open&&mapState.mode==='globe'){
  moveCamera(mapState.lon+Math.min(time-spinLast,80)*.016,mapState.lat);
  scheduleMap();
 }
 spinLast=time;spinFrame=requestAnimationFrame(spin);
}
function toggleSpin(enabled){
 mapState.spin=enabled;$('#spin').setAttribute('aria-pressed',enabled);
 $('#spin').textContent=enabled?'회전 멈춤':'자동 회전';
 if(enabled&&!spinFrame)spinFrame=requestAnimationFrame(spin);
}
function pick(event){
 const [x,y]=relativePoint(event);
 const distance=([xx,yy])=>Math.hypot(xx-x,yy-y);
 const hit=mapPoints.map(p=>({p,distance:distance([p.x,p.y])})).filter(p=>p.distance<12).sort((a,b)=>a.distance-b.distance)[0];
 if(pickKoreaMap(x,y)){
  closeTerritory();
  hideExpandedRecord();
  return;
 }
 const culture=culturePoints.find(point=>distance([point.x,point.y])<14);
 if(culture){
  closeTerritory();
  hideExpandedRecord();
  showCultureDetail(culture.id);
  return;
 }
 if(iceActive()){
  if(hit){showExpandedRecord(hit.p.id);return;}
  pickIceFeature(distance);
  return;
 }
 if(pickNorthernFeature(x,y)){
  closeTerritory();
  hideExpandedRecord();
  return;
 }
 if(gojoseonMapPoints.some(point=>distance(point)<13)){
  closeTerritory();
  hideExpandedRecord();
  northernSeriesGuide('gojoseon');
  return;
 }

 if(hit) {
  closeTerritory();
  showExpandedRecord(hit.p.id);
  return;
 }
 const route=mapLines.map(([point,index])=>({index,distance:distance(point)})).filter(p=>p.distance<9).sort((a,b)=>a.distance-b.distance)[0];
 if(route){
  closeTerritory();
  hideExpandedRecord();
  showRoute(route.index);
  return;
 }
 hideExpandedRecord();
 const geo=screenProjection&&mapGeoAt(screenProjection,[x,y]);
 if(!territoryState.panel||!geo){closeTerritory();return;}
 const territory=mapTerritories().findLast(entry=>d3.geoContains(entry.geometry,geo));
 if(territory)showTerritory(territory);
 else closeTerritory();
}
// Mouse and pen use pointer capture. Mobile uses a single snapshot of all
// contacts, so a two-finger pan does not zoom as each contact moves in turn.
function panFrom(start,last,next){
 changeMap(last||start,next);
 return next;
}
function showMapDrag(){
 canvas.classList.add('dragging');
 toggleSpin(false);
}
function clearMapDrag(){
 if(!drag&&!touchGesture)canvas.classList.remove('dragging');
}
canvas.addEventListener('pointerdown',event=>{
 if(event.pointerType==='touch'||event.button!==0||drag||touchGesture)return;
 drag={id:event.pointerId,start:relativePoint(event),last:null};
 canvas.setPointerCapture(event.pointerId);
 showMapDrag();
});
canvas.addEventListener('pointermove',event=>{
 if(drag?.id!==event.pointerId||touchGesture)return;
 const next=relativePoint(event);
 if(drag.last||between(drag.start,next).distance>=dragThreshold)drag.last=panFrom(drag.start,drag.last,next);
});
function finishPointer(event){
 if(drag?.id!==event.pointerId)return;
 const select=event.type==='pointerup'&&!drag.last&&!touchGesture;
 drag=null;
 clearMapDrag();
 if(select)pick(event);
}
for(const type of ['pointerup','pointercancel','lostpointercapture']){
 canvas.addEventListener(type,finishPointer);
}

function touchSample(touches){
 const points=Array.from(touches,relativePoint);
 if(points.length===1)return {center:points[0],distance:0};
 if(points.length===2)return between(...points);
 return null;
}
function resetTouchSample(touches){
 touchGesture.count=touches.length;
 touchGesture.start=touchSample(touches);
 touchGesture.previous=touchGesture.start;
 touchGesture.mode=touches.length===1&&touchGesture.moved?'pan':null;
}
function preventNativeMapGesture(event){
 if(event.cancelable)event.preventDefault();
}
canvas.addEventListener('touchstart',event=>{
 preventNativeMapGesture(event);
 const touches=event.targetTouches;
 if(!touchGesture)touchGesture={moved:false};
 if(touches.length>1)touchGesture.moved=true;
 resetTouchSample(touches);
 showMapDrag();
},{passive:false});
canvas.addEventListener('touchmove',event=>{
 if(!touchGesture)return;
 preventNativeMapGesture(event);
 const touches=event.targetTouches;
 if(touches.length!==touchGesture.count)resetTouchSample(touches);
 const {start,previous}=touchGesture;
 const next=touchSample(touches);
 if(!start||!next)return;
 if(!touchGesture.mode){
  const pinch=Math.abs(next.distance-start.distance);
  const pan=between(next.center,start.center).distance;
  if(touches.length===2&&pinch>=pinchThreshold&&pinch>pan*.75)touchGesture.mode='pinch';
  else if(pan>=dragThreshold)touchGesture.mode='pan';
  else return;
 }
 const factor=touchGesture.mode==='pinch'&&previous.distance>1?next.distance/previous.distance:1;
 changeMap(previous.center,next.center,factor);
 touchGesture.previous=next;
 touchGesture.moved=true;
},{passive:false});
function finishTouch(event){
 if(!touchGesture)return;
 preventNativeMapGesture(event);
 if(event.type==='touchcancel')touchGesture.moved=true;
 if(event.targetTouches.length){
  resetTouchSample(event.targetTouches);
  return;
 }
 const select=!touchGesture.moved&&event.type==='touchend';
 touchGesture=null;
 clearMapDrag();
 if(select&&event.changedTouches.length===1)pick(event.changedTouches[0]);
}
for(const type of ['touchend','touchcancel']){
 canvas.addEventListener(type,finishTouch,{passive:false});
}
// Safari can dispatch native gesture events alongside touch events.
for(const type of ['gesturestart','gesturechange']){
 canvas.addEventListener(type,event=>{
  if(touchGesture)preventNativeMapGesture(event);
 },{passive:false});
}
canvas.addEventListener('wheel',event=>{
 if(!event.deltaY&&!event.deltaX)return;
 event.preventDefault();
 if(touchGesture)return;
 const unit=[1,18,mapHeight][event.deltaMode]||1;
 if(!event.ctrlKey&&Math.abs(event.deltaX)>Math.abs(event.deltaY)){
  const point=relativePoint(event);
  toggleSpin(false);
  changeMap(point,[point[0]-event.deltaX*unit,point[1]]);
  return;
 }
 const pixels=event.deltaY*unit;
 zoom(Math.exp(-clamp(pixels,-250,250)*.0031),relativePoint(event));
},{passive:false});
canvas.addEventListener('keydown',event=>{
 const directions={ArrowLeft:[48,0],ArrowRight:[-48,0],ArrowUp:[0,48],ArrowDown:[0,-48]};
 const direction=directions[event.key];
 if(direction){
  event.preventDefault();
  const center=screenCenter();
  toggleSpin(false);
  changeMap(center,[center[0]+direction[0],center[1]+direction[1]]);
 }else if(event.key==='+'||event.key==='='){
  event.preventDefault();
  zoom(1.25);
 }else if(event.key==='-'){
  event.preventDefault();
  zoom(1/1.25);
 }else if(event.key==='0'){
  event.preventDefault();
  $('#map-reset').click();
 }
});
document.querySelectorAll('[data-map-mode]').forEach(button=>button.onclick=()=>{
 if(mapState.mode===button.dataset.mapMode)return;
 mapState.mode=button.dataset.mapMode;
 document.querySelectorAll('[data-map-mode]').forEach(b=>b.setAttribute('aria-pressed',b===button));
 const flat=mapState.mode==='flat';
 $('#spin').hidden=flat;
 if(flat)toggleSpin(false);
 closeTerritory();
 hideExpandedRecord();
 centerComparison();
 scheduleMap();
});
$('#spin').onclick=()=>toggleSpin(!mapState.spin);
$('#zoom-in').onclick=()=>zoom(1.35);
$('#zoom-out').onclick=()=>zoom(1/1.35);
function centerComparison(id){
 if(id&&cultureById.has(id)){
  Object.assign(mapState,{lon:places[id][0],lat:places[id][1],scale:mapState.mode==='flat'?7.5:6.4});
  return;
 }
 const icePlace=iceActive()&&icePlaces[state.icePlace];
 if(icePlace){
  const scale=state.icePlace==='northeast'&&mapState.mode==='flat'?icePlace.scale*1.35:icePlace.scale;
  Object.assign(mapState,{lon:icePlace.lon,lat:icePlace.lat,scale});
  return;
 }
 const stop=stopAt();
 if(!id&&activeWar()){
  const [lon,lat,scale]=warTheaters[warFocus.theater].camera;
  Object.assign(mapState,{lon,lat,scale:scale*(mapState.mode==='flat'?1.34:1)});
  return;
 }
 if(!state.tour&&state.koreaTheme){Object.assign(mapState,koreaCamera());return;}
 if(!id&&northernActive()&&state.northernTopic){
  if(state.northernTopic==='gojoseon'){
   if(state.gojoseonWide){
    Object.assign(mapState,{lon:120.2,lat:37.2,scale:mapState.mode==='flat'?6.4:4.9});
    return;
   }
   const culture=state.year<-2333?northernCultureAt(state.year):null;
   const [lon,lat]=culture?[121.7,41.0]:[122.7,40.6];
   const scale=(culture?8.2:7.5)*(mapState.mode==='flat'?1.3:1);
   Object.assign(mapState,{lon,lat,scale});
   return;
  }
  const stage=northeastStages.balhae[0].from<=state.year
   ?northeastStageAt('balhae',state.year):northeastStageAt('goguryeo',state.year);
  const culture=northernCultureAt(state.year);
  if(culture){
   const [lon,lat]=culture.labelPoint;
   Object.assign(mapState,{lon,lat,scale:mapState.mode==='flat'?15:12});
   return;
  }
  const early=state.year<-194;
  const useStage=stage&&state.northernTopic!=='buyeo';
  const [lon,lat]=useStage?stage.center:early?[122.3,41.0]:[123.8,42.6];
  const scale=(useStage?6.6:early?6.7:4.65)*(mapState.mode==='flat'?1.38:1);
  Object.assign(mapState,{lon,lat,scale});
  return;
 }
 const row=id&&recordSet().find(item=>rowId(item)===id);
 const focus=focusRegion();
 const gojoseon=['goj','goj-early','wiman','goj-war','fallgo'].includes(state.id);
 const [lon,lat]=stop?locationOf(stop.id):gojoseon?[125,39]:row?.event?locationOf(row.event.id):focus.center;
 const widePacific=state.focus==='pacific'&&canvas.clientWidth>=690;
 const zoom=stop?stop.zoom:gojoseon?3.4:widePacific?1.45:focus.scale;
 Object.assign(mapState,{lon,lat,scale:zoom});
}
$('#map-reset').onclick=()=>{centerComparison();toggleSpin(false);closeTerritory();hideExpandedRecord();scheduleMap();};
$('#toggle-rivers').onclick=()=>{
 atlasRivers.enabled=!atlasRivers.enabled;
 $('#toggle-rivers').setAttribute('aria-pressed',atlasRivers.enabled);
 scheduleMap();
};
$('#territory-density').onclick=()=>{
 territoryState.dense=!territoryState.dense;
 $('#territory-density').setAttribute('aria-pressed',territoryState.dense);
 $('#territory-density').textContent=territoryState.dense?'영토 전체':'주요 영토';
 closeTerritory();
 scheduleMap();
};
$('#toggle-territories').onclick=()=>{
 territoryState.on=!territoryState.on;
 $('#toggle-territories').setAttribute('aria-pressed',territoryState.on);
 refreshTerritories(true);
 scheduleMap();
};
$('#close-territory').onclick=()=>{closeTerritory();canvas.focus({preventScroll:true});};
function hideExpandedRecord(){
 expandedRecord=null;
 $('#map-record-popover').hidden=true;
}
function showExpandedRecord(id,{showPhoto=true}={}){
 const row=visibleMapContent().rows.find(item=>rowId(item)===id);
 if(!row)return;
 expandedRecord=id;
 $('#map-record-title').textContent=rowTitle(row);
 $('#map-record-meta').textContent=row.key==='tour'?yearText(state.year):rowLabel(row);
 $('#map-record-photo').innerHTML=showPhoto?renderArtifact(artifactByEvent[row.event?.id]):'';
 $('#map-record-media').innerHTML=mediaEventButton(row.event?.id);
 $('#map-record-popover').hidden=false;
}
$('#dismiss-map-record').onclick=hideExpandedRecord;
$('#open-map-record').onclick=()=>{
 if(!expandedRecord)return;
 const id=expandedRecord;
 hideExpandedRecord();
 if(!state.tour&&cultureById.has(id))showCultureDetail(id);
 else if(!state.tour&&byId.has(id))showEvent(id,areaTrack.get(byId.get(id).region)?.id);
 else clickMapRecord(id);
};
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&!dialog.open){
  closeTerritory();
  hideExpandedRecord();
  if(!$('#compare').hidden)setRecordPanel(false,true);
 }
});
window.addEventListener('atlas:update',e=>{
 refreshTerritories();
 $('#territory-density').hidden=Boolean(activeWar())||!territoryState.panel;
 if(expandedRecord&&!visibleMapContent().rows.some(row=>rowId(row)===expandedRecord))hideExpandedRecord();
 if(e.detail.center){
  toggleSpin(false);
  closeTerritory();
  hideExpandedRecord();
  if(e.detail.locate)centerComparison(e.detail.locate);
  else if(stopAt()||iceActive()||!e.detail.focus)centerComparison(e.detail.focus);
 }
 scheduleMap();
});
if(!relief)$('[data-map-mode="globe"]').textContent='지구본';
new ResizeObserver(resizeMap).observe(canvas);
centerComparison();
const terrainView=atlasParams.get('terrain');
if(Object.hasOwn(terrainViews,terrainView)){
 const [lon,lat,scale]=terrainViews[terrainView];
 Object.assign(mapState,{lon,lat,scale});
}
refreshTerritories(true);
resizeMap();
