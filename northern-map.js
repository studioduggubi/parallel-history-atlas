const northernColors={gojoseon:'#efc57d',buyeo:'#8ce0ca',goguryeo:'#f0af87',balhae:'#94dded',liaoxi:'#dbb6ff'};
let northernHits=[];
let northernShapes=[];

function northernLayers(){
 const overview=showNorthernOverview();
 if(!overview&&!northernActive())return [];
 const year=state.year;
 const layers=[];
 const culture=northernCultureAt(year);
 if(culture&&!overview){
  layers.push({topic:'liaoxi',label:culture.name,labelPoint:culture.labelPoint,
   sites:culture.sites,comparison:culture.sites,links:[],culture});
 }
 if((overview||state.northernTopic==='gojoseon')&&year>=-2333&&year<-900){
  const sites=['earlyLiaodong','earlyDaedong'];
  layers.push({topic:'gojoseon',label:'고조선 문명권 · 형성 배경',labelPoint:[124.45,39.6],reach:earlyGojPerspective,
   sites,comparison:sites,links:[['earlyLiaodong','earlyDaedong']]});
 }
 if(year>=-900&&year<-108){
  const later=year>=-194;
  const reach=northernInfluenceAt('gojoseon',year);
  layers.push({
   topic:'gojoseon',label:'고조선 문명권',labelPoint:[119.85,39.1],reach,
   sites:later?['liaoyang','haicheng','west','liao','yalu','pyongyang','bay','shandong']:['west','liao','yalu','pyongyang','bay','shandong','jilin',...(reach?['chaoyangBronze','songgukri']:[])],
   comparison:later?['liaoyang','haicheng','pyongyang']:['west','liao','pyongyang'],
   links:[['west','liao','yalu','pyongyang'],['liao','bay','shandong'],['bay','pyongyang'],...(later?[]:[['liao','jilin']])]
  });
 }
 if(!overview&&year>=-194&&year<494){
  const late=year>=330;
  layers.push({
   topic:'buyeo',label:late?'후기 부여':'부여 생활권',labelPoint:late?[124.1,44.85]:[123.5,45.8],
   sites:late?['nangang','jilin','jolbon']:['daan','nangang','jilin','qiqihar','songnen'],
   comparison:late?['nangang','jilin']:['daan','nangang','qiqihar','jilin'],
   links:late?[['nangang','jilin','jolbon']]:[['qiqihar','daan','nangang','jilin'],['daan','songnen']]
  });
 }
 if(!overview&&year>=494&&year<=538){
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
   topic,label:stage.name,labelPoint:stage.labelPoint,reach:northernInfluenceAt(topic,year),
   sites:topic==='goguryeo'&&year>=405&&year<600?[...stage.sites,'sukgun','yiliu','easternMohe']:stage.sites,
   comparison:stage.sites.filter(id=>!['changshan','amur','dengzhou','noto'].includes(id)),
   links:stage.links
  });
 }
 return layers;
}

function drawNorthernMap(draw,projection,front,layers,occupied){
 northernHits=[];
 northernShapes=[];
 if(!layers.length)return;
 const comparison=state.northernView==='comparison';
 const placed=[];
 const overview=showNorthernOverview();
 const showAreas=overview||state.northernView==='yoon';
 const shape=(topic,extent,kind)=>({topic,extent,kind,geometry:{type:'Polygon',coordinates:[extent.outline]}});
 const outer=showAreas?layers.filter(layer=>layer.reach).map(({topic,reach})=>shape(topic,reach,'reach')):[];
 const inner=layers.flatMap(layer=>{
  if(layer.culture)return [shape(layer.topic,layer.culture,'culture')];
  const extent=showAreas&&northernExtentFor(layer.topic,state.year);
  return extent?[shape(layer.topic,extent,'territory')]:[];
 });
 northernShapes=[...outer,...inner];
 for(const {topic,extent,kind,geometry} of northernShapes){
  const color=northernColors[topic];
  const soft=extent.strength==='low';
  const opacity=kind==='reach'?'25':kind==='culture'?'53':soft?'58':'68';
  draw(geometry,color+opacity,null);
  context.setLineDash(kind==='reach'?[2,5]:kind==='culture'?[5,4]:soft?[5,3]:[]);
  draw(geometry,null,'#193136',2.25);
  draw(geometry,null,color+'e8',kind==='reach'?1.25:1.65);
  context.setLineDash([]);
 }
 const toolbarBottom=$('.ice-tools').getBoundingClientRect().bottom-canvas.getBoundingClientRect().top+10;
 function label(value,x,y,color,bold=false){
  context.textAlign='center';
  context.textBaseline='middle';
  context.font=bold?'750 13px sans-serif':'650 12px sans-serif';
  const half=context.measureText(value).width/2;
  const top=Math.max(mapWidth<=690?184:149,toolbarBottom);
  if(x-half<8||x+half>mapWidth-8||y<top||y>mapHeight-181)return null;
  if(placed.some(box=>Math.abs(y-box.y)<17&&Math.abs(x-box.x)<half+box.half+8))return null;
  if(overview&&occupied.some(([ox,oy])=>Math.abs(y-oy)<15&&Math.abs(x-ox)<half+9))return null;
  context.lineWidth=bold?3.8:3.1;
  context.lineJoin='round';
  context.strokeStyle='#112932';
  context.strokeText(value,x,y);
  context.fillStyle=color;
  context.fillText(value,x,y);
  const box={x,y,half};
  placed.push(box);
  return box;
 }
 const routeView=state.northernView==='routes';
 const regionalView=state.focus==='east'||mapState.scale>=4;
 for(const layer of layers){
  const color=northernColors[layer.topic];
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
 }
 for(const layer of layers){
  const color=northernColors[layer.topic];
  const extent=showAreas?northernExtentFor(layer.topic,state.year):null;
  if(layer.reach===earlyGojPerspective&&showAreas)continue;
  const place=extent&&layer.topic==='gojoseon'?[124.25,40.45]:layer.labelPoint;
  if(front(place)){
   const [x,y]=projection(place);
   const text=extent===northernExtents.wiman&&overview?'위만조선(고조선)':extent?.name||layer.label;
   const offsets=overview?[0,-23,23,-39,39]:[0];
   for(const offset of offsets){
    const box=label(text,x,y+offset,color,true);
    if(!box)continue;
    northernHits.push({...box,topic:layer.topic,culture:layer.culture,extent});
    break;
   }
  }
 }
 for(const layer of layers){
  const color=northernColors[layer.topic];
  if(showAreas&&(regionalView||layer.reach===earlyGojPerspective)&&layer.reach&&front(layer.reach.labelPoint)){
   const box=label(layer.reach.label,...projection(layer.reach.labelPoint),color,layer.reach===earlyGojPerspective);
   if(box)northernHits.push({...box,topic:layer.topic,reach:layer.reach});
  }
  if(overview||!regionalView&&!routeView&&!comparison)continue;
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
 const hit=hits.sort((a,b)=>Math.hypot(x-a.x,y-a.y)-Math.hypot(x-b.x,y-b.y))[0];
 if(hit?.id){showNorthernSite(hit.id);return true;}
 if(hit){
  if(hit.culture)showNorthernCulture(hit.culture);
  else if(hit.reach)showNorthernReach(hit.topic,hit.reach);
  else if(hit.extent)showNorthernExtent(hit.topic);
  else northernSeriesGuide(hit.topic);
  return true;
 }
 if(!northernShapes.length)return false;
 const geo=screenProjection&&mapGeoAt(screenProjection,[x,y]);
 const containing=geo?northernShapes.filter(item=>d3.geoContains(item.geometry,geo)):[];
 const local=containing.filter(item=>item.kind!=='reach');
 const area=local.find(item=>item.topic===state.northernTopic)||local.at(-1)||containing.at(-1);
 if(!area)return false;
 if(area.kind==='culture')showNorthernCulture(area.extent);
 else if(area.kind==='reach')showNorthernReach(area.topic,area.extent);
 else showNorthernExtent(area.topic);
 return true;
}
