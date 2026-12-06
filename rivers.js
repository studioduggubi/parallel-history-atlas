// Current river courses, generalized by Natural Earth at 1:10 million.
const atlasRivers={enabled:true,overview:null,detail:null,pending:new Set()};

function loadAtlasRivers(tier){
 if(atlasRivers[tier]||atlasRivers.pending.has(tier))return;
 atlasRivers.pending.add(tier);
 fetch('assets/rivers/'+tier+'.json?v=32')
  .then(response=>{
   if(!response.ok)throw new Error('River data unavailable');
   return response.json();
  }).then(rows=>{
   atlasRivers[tier]=rows;
   scheduleMap();
  }).catch(()=>{atlasRivers[tier]=[];})
  .finally(()=>atlasRivers.pending.delete(tier));
}

function riverRankAt(scale){
 return scale<1.8?2:scale<2.8?4:scale<4.4?6:scale<6.2?8:scale<8?9:10;
}

function riverBoundsNear(bounds,latitudeRadius,longitudeRadius){
 const [west,south,east,north]=bounds;
 if(south>mapState.lat+latitudeRadius||north<mapState.lat-latitudeRadius)return false;
 const lon=mapState.lon;
 return [lon,lon-360,lon+360].some(center=>west<=center+longitudeRadius&&east>=center-longitudeRadius);
}

function visibleAtlasRivers(projection){
 if(!atlasRivers.enabled||iceActive())return [];
 loadAtlasRivers('overview');
 const scale=mapState.scale;
 const zoom=riverRankAt(scale);
 if(zoom>=6)loadAtlasRivers('detail');
 const degrees=180/Math.PI;
 const flat=mapState.mode==='flat';
 // Add a margin because the screen's corners cover more than the axis spans.
 const radius=Math.min(180,Math.hypot(mapWidth,mapHeight)/2/projection.scale()*degrees*(flat?1.45:1.24));
 const longitudeRadius=Math.min(180,radius/Math.max(.25,Math.cos(Math.min(89,Math.abs(mapState.lat)+radius)*Math.PI/180)));
 const included=([rank,,bounds])=>(rank<=zoom||scale>=3.6&&rank<=9&&
  bounds[0]>=116&&bounds[2]<=132&&bounds[1]>=33&&bounds[3]<=44)&&
  ((!flat&&radius>=70)||riverBoundsNear(bounds,radius,longitudeRadius));
 return (atlasRivers.overview||[]).filter(included).concat(zoom>=6?(atlasRivers.detail||[]).filter(included):[]);
}

function paintAtlasRivers(draw,projection){
 const rivers=visibleAtlasRivers(projection);
 if(!rivers.length)return rivers;
 const large=[],small=[];
 for(const [rank,,,line] of rivers)(rank<=4?large:small).push(line);
 if(small.length)draw({type:'MultiLineString',coordinates:small},null,'#43859fba',mapState.scale>=6?1.05:.78);
 if(large.length){
  const channels={type:'MultiLineString',coordinates:large};
  if(mapState.scale>=3)draw(channels,null,'#9cc0c296',2.5);
  draw(channels,null,'#226887df',mapState.scale>=4?1.55:1.05);
 }
 return rivers;
}

function drawAtlasRiverLabels(rivers,projection,front,reserved){
 if(mapState.scale<3.6)return;
 const names=new Set();
 const points=[...reserved];
 const limit=mapState.scale>=6?9:5;
 context.font='700 11px sans-serif';
 context.textAlign='center';
 context.textBaseline='middle';
 for(const [rank,name,,line] of [...rivers].sort((a,b)=>a[0]-b[0])){
  if(names.size>=limit)break;
  if(!name||names.has(name)||rank>7&&mapState.scale<5&&name!=='압록강'&&name!=='대릉하'&&name!=='낙동강')continue;
  const half=context.measureText(name).width/2;
  const candidates=[.5,.28,.72].map(portion=>line[Math.floor((line.length-1)*portion)]);
  for(const geo of candidates){
   if(!front(geo))continue;
   const [x,y]=projection(geo);
   if(x-half<12||x+half>mapWidth-12||y<196||y>mapHeight-195||
    points.some(([px,py])=>Math.abs(x-px)<half+34&&Math.abs(y-py)<19))continue;
   context.strokeStyle='#1b4658';
   context.fillStyle='#dbf7ff';
   context.lineWidth=2.7;
   context.lineJoin='round';
   context.strokeText(name,x,y-5);
   context.fillText(name,x,y-5);
   names.add(name);
   points.push([x,y]);
   break;
  }
 }
}
