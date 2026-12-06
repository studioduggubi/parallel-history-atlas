const northernColors={gojoseon:'#efc57d',buyeo:'#8ce0ca',goguryeo:'#f0af87',balhae:'#94dded'};
let northernHits=[];
let northernShapes=[];

function northernLayers(){
 if(!northernActive())return [];
 const year=state.year;
 const layers=[];
 if(year<-108){
  const later=year>=-200;
  layers.push({
   topic:'gojoseon',label:'고조선 문명권',labelPoint:[119.85,39.1],
   sites:later?['liaoyang','haicheng','west','liao','yalu','pyongyang','bay','shandong']:['west','liao','yalu','pyongyang','bay','shandong','jilin'],
   comparison:later?['liaoyang','haicheng','pyongyang']:['west','liao','pyongyang'],
   links:[['west','liao','yalu','pyongyang'],['liao','bay','shandong'],['bay','pyongyang'],...(later?[]:[['liao','jilin']])]
  });
 }
 if(year>=-194&&year<494){
  const late=year>=330;
  layers.push({
   topic:'buyeo',label:late?'후기 부여':'부여 생활권',labelPoint:late?[124.1,44.85]:[123.5,45.8],
   sites:late?['nangang','jilin','jolbon']:['daan','nangang','jilin','qiqihar','songnen'],
   comparison:late?['nangang','jilin']:['daan','nangang','qiqihar','jilin'],
   links:late?[['nangang','jilin','jolbon']]:[['qiqihar','daan','nangang','jilin'],['daan','songnen']]
  });
 }
 if(year>=494&&year<=538){
  layers.push({
   topic:'buyeo',label:year===538?'부여의 계승':'부여의 귀부',labelPoint:[121.9,44.25],
   sites:year===538?['nangang','jilin','jolbon','sabi']:['nangang','jilin','jolbon'],
   comparison:year===538?['nangang','jilin','sabi']:['nangang','jilin','jolbon'],
   links:year===538?[['jilin','jolbon'],['jolbon','sabi']]:[['nangang','jolbon']]
  });
 }
 for(const topic of Object.keys(northeastStages)){
  const stage=northeastStageAt(topic,year);
  if(!stage)continue;
  layers.push({
   topic,label:stage.name,labelPoint:stage.labelPoint,sites:stage.sites,
   comparison:stage.sites.filter(id=>!['changshan','amur','dengzhou','noto'].includes(id)),
   links:stage.links
  });
 }
 return layers;
}

function drawNorthernMap(draw,projection,front,layers){
 northernHits=[];
 northernShapes=[];
 if(!layers.length)return;
 const comparison=state.northernView==='comparison';
 const placed=[];
 const showAreas=state.northernView==='yoon';
 northernShapes=showAreas?layers.flatMap(layer=>{
  const extent=northernExtentFor(layer.topic,state.year);
  return extent?[{topic:layer.topic,extent,geometry:{type:'Polygon',coordinates:[extent.outline]}}]:[];
 }):[];
 for(const {topic,extent,geometry} of northernShapes){
  const color=northernColors[topic];
  const soft=extent.strength==='low';
  const broad=topic==='goguryeo'||topic==='balhae';
  draw(geometry,color+(soft?'73':broad?'9b':'a5'),null);
  context.setLineDash(soft?[3,6]:[7,4]);
  draw(geometry,null,'#193136',3.4);
  draw(geometry,null,color,1.9);
  context.setLineDash([]);
 }
 function label(value,x,y,color,bold=false){
  context.textAlign='center';
  context.textBaseline='middle';
  context.font=bold?'800 16px sans-serif':'700 12px sans-serif';
  const half=context.measureText(value).width/2;
  const top=mapWidth<=690?184:149;
  if(x-half<8||x+half>mapWidth-8||y<top||y>mapHeight-181)return null;
  if(placed.some(box=>Math.abs(y-box.y)<17&&Math.abs(x-box.x)<half+box.half+8))return null;
  context.lineWidth=bold?4.5:3.1;
  context.lineJoin='round';
  context.strokeStyle='#112932';
  context.strokeText(value,x,y);
  context.fillStyle=color;
  context.fillText(value,x,y);
  const box={x,y,half};
  placed.push(box);
  return box;
 }
 for(const layer of layers){
  const color=northernColors[layer.topic];
  const routeView=state.northernView==='routes';
  const regionalView=state.focus==='east'||mapState.scale>=4;
  if(routeView||(showAreas&&regionalView&&layer.topic!=='buyeo')){
   for(const link of layer.links){
    const path={type:'LineString',coordinates:link.map(id=>northernSites[id].geo)};
    if(routeView){
     context.lineCap='round';
     draw(path,null,color+'48',mapWidth<690?14:21);
     context.lineCap='butt';
    }
    context.setLineDash([2,6]);
    draw(path,null,'#1c394bdb',3);
    draw(path,null,color+'ea',1.5);
    context.setLineDash([]);
   }
  }
  if(front(layer.labelPoint)){
   const extent=showAreas?northernExtentFor(layer.topic,state.year):null;
   const place=extent?(layer.topic==='gojoseon'?[124.25,40.45]:layer.labelPoint):layer.labelPoint;
   const [x,y]=projection(place);
   const title=extent?extent.name:comparison?northernGuides[layer.topic].name:layer.label;
   const box=label(title,x,y,color,true);
   if(box)northernHits.push({...box,topic:layer.topic});
  }
  if(!regionalView&&!routeView&&!comparison)continue;
  for(const id of comparison?layer.comparison:layer.sites){
   const place=northernSites[id];
   if(!front(place.geo))continue;
   const [x,y]=projection(place.geo);
   if(x<5||x>mapWidth-5||y<8||y>mapHeight-8)continue;
   const candidate=place.kind==='candidate';
   const contrasted=comparison&&['jilin','pyongyang'].includes(id);
   const ink=contrasted?'#c1d8ff':color;
   context.beginPath();
   context.arc(x,y,candidate?4.6:3.3,0,Math.PI*2);
   context.strokeStyle=ink;
   context.fillStyle=candidate?'#203641':ink;
   context.lineWidth=1.5;
   context.fill();
   context.stroke();
   const offsets=id==='haicheng'?[12,25,-14]:[-11,12,-25,25];
   let anchor=null;
   for(const offset of offsets){
    anchor=label(place.name,x,y+offset,ink);
    if(anchor)break;
   }
   northernHits.push({x,y,half:0,id});
   if(anchor)northernHits.push({...anchor,id});
  }
 }
}
function pickNorthernFeature(x,y){
 const hits=northernHits.filter(point=>Math.abs(x-point.x)<=point.half+8&&Math.abs(y-point.y)<=10);
 const hit=hits.find(point=>point.id)||hits[0];
 if(hit?.id){showNorthernSite(hit.id);return true;}
 if(hit){
  if(state.northernView==='yoon')showNorthernExtent(hit.topic);
  else northernSeriesGuide(hit.topic);
  return true;
 }
 if(!northernShapes.length)return false;
 const geo=screenProjection&&mapGeoAt(screenProjection,[x,y]);
 const containing=geo?northernShapes.filter(item=>d3.geoContains(item.geometry,geo)):[];
 const area=containing.find(item=>item.topic===state.northernTopic)||containing.at(-1);
 if(!area)return false;
 showNorthernExtent(area.topic);
 return true;
}
