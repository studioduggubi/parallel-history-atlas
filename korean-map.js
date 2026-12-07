const koreaSiteColors={
 mahan:'#efe3be',okjeo:'#efe3be',dongye:'#efe3be',baekje:'#f1d49d',silla:'#dfce9d',
 gaya:'#c4dacf',balhae:'#bbd8dc',hubaekje:'#e6c7a4',taebong:'#c8c9dc',goryeo:'#c7dfc8',
 tamna:'#c1dfe0',joseon:'#d6dec4',frontier:'#e0d2b6',island:'#bce3df'
};
let koreaMapHits=[];

function koreaCamera(){
 const theme=koreaThemes[state.koreaTheme];
 const view=state.id==='bering-alloy'?'pacific':state.id==='goryeo-ssangseong'?'north':theme?.view||'peninsula';
 const {center,scale}=koreaViews[view];
 return {lon:center[0],lat:center[1],scale:scale*(mapState.mode==='flat'?1.3:1)};
}

function drawKoreaMap(draw,projection,front,occupied){
 koreaMapHits=[];
 if(iceActive()||state.tour||activeWar())return;
 const main=Boolean(state.koreaTheme);
 const close=mapState.scale>=4.4;
 const sea=[135.5,39.35],dokdo=places['dokdo-present'];
 const [x,y]=projection(dokdo);
 const showSea=(main||state.focus==='east'||mapState.scale>=2.75)&&front(sea);
 if(!main&&!close&&!showSea)return;
 const top=Math.max(130,$('.ice-tools').getBoundingClientRect().bottom-canvas.getBoundingClientRect().top+18);
 const inView=([x,y])=>x>=12&&x<=mapWidth-12&&y>=top&&y<=mapHeight-165;
 const used=occupied.map(([x,y])=>[x-10,y,x+10]);
 const small=mapWidth<690;
 function placeLabel(content,[x,y],color,separate=false){
  context.textBaseline='middle';
  context.textAlign='left';
  context.font=separate?'650 13px sans-serif':'700 12px sans-serif';
  const width=context.measureText(content).width;
  const offsets=separate?[[0,0],[-16,-17],[0,18]]:[[8,0],[-width-8,0],[-width/2,-12],[-width/2,14],[8,-19],[-width-8,19]];
  for(const [dx,dy] of offsets){
   const left=x+dx, row=y+dy;
   if(left<6||left+width>mapWidth-6||row<top||row>mapHeight-165)continue;
   if(used.some(([a,b,c])=>Math.abs(row-b)<14&&left<c+5&&left+width>a-5))continue;
   context.lineJoin='round';
   context.lineWidth=3.4;
   context.strokeStyle='#142b34';
   context.fillStyle=color;
   context.strokeText(content,left,row);
   context.fillText(content,left,row);
   used.push([left,row,left+width]);
   return {x:left+width/2,y:row,radius:Math.max(8,width/2+2)};
  }
  return null;
 }
 function site(id,geo,label,color,priority=false){
  if(!front(geo))return;
  const point=projection(geo);
  if(!inView(point))return;
  const [x,y]=point;
  if(!priority&&koreaMapHits.some(hit=>hit.point&&Math.hypot(hit.x-x,hit.y-y)<(small?14:12)))return;
  context.beginPath();
  context.arc(x,y,priority?4.5:3.5,0,Math.PI*2);
  context.fillStyle=color;
  context.strokeStyle='#132b34';
  context.lineWidth=1.6;
  context.fill();
  context.stroke();
  koreaMapHits.push({x,y,id,radius:9,point:true});
  const anchor=placeLabel(label,point,color);
  if(anchor)koreaMapHits.push({...anchor,id});
 }
 const year=state.year;
 if(year>=1948&&front(dokdo)&&inView([x,y]))site('dokdo-present',dokdo,close?'독도 · 대한민국':'독도','#c4ede3',true);
 if(state.koreaTheme==='dokdo'&&year>=1101)site('usanguk-512',places['usanguk-512'],'울릉도','#c4ede3');
 if(state.koreaTheme==='alliance'&&year>=433&&year<=553){
  const west=places[year<475?'baekje-hanseong':year<538?'baekje-ungjin':'buyeo-sabi'];
  const east=places['silla-gyeongju'];
  context.setLineDash([4,5]);
  draw({type:'LineString',coordinates:[west,east]},null,year===553?'#e3a48e':'#bbddd1',1.6);
  context.setLineDash([]);
  // The line connects the two courts, with the rupture shown at 553.
  const mid=d3.geoInterpolate(west,east)(.52);
  const id=year===553?'naje-553':year>=551?'naje-551':year>=493?'naje-493':'naje-433';
  if(front(mid)&&inView(projection(mid))){
   site(id,mid,year===553?'동맹 결렬':'나제동맹',year===553?'#f4baa8':'#d9efe6',true);
  }
 }
 if(state.koreaTheme==='north'&&year>=727&&year<=919){
  const stops=year<=728?['balhae-kraskino','balhae-dewa','balhae-nara']:['balhae-kraskino','balhae-nara'];
  context.setLineDash([3,5]);
  draw({type:'LineString',coordinates:stops.map(id=>places[id])},null,'#b5dce4',1.4);
  context.setLineDash([]);
  const crossing=[134.4,38.2];
  if(front(crossing)&&inView(projection(crossing))){
   const label=placeLabel('사절 교류 · 개략',projection(crossing),'#c9e1e7');
   if(label)koreaMapHits.push({...label,id:'balhae-dewa'});
  }
 }
 if(main&&koreaSiteNames.has(state.id)&&state.id!=='dokdo-present'){
  site(state.id,places[state.id],koreaSiteNames.get(state.id),'#f9edd2',true);
 }
 const related=koreaThemes[state.koreaTheme]?.ids;
 if(main||close&&state.focus==='east'){
  const active=koreaSites.filter(([from,to])=>from<=year&&year<=to);
  if(related)active.sort((a,b)=>Number(related.includes(b[2]))-Number(related.includes(a[2])));
  for(const [, ,id,polity,alternate] of active){
   if(id===state.id&&main&&koreaSiteNames.has(id))continue;
   if(northernHits.some(hit=>hit.id==='sanggyeong')&&polity==='balhae'&&id==='bal-capital')continue;
   site(id,places[id],alternate||koreaSiteNames.get(id),koreaSiteColors[polity]);
  }
 }
 if(state.northernTopic==='gojoseon'&&state.gojoseonWide){
  for(const [label,id] of gojoseonPeers(year)||[]){
   if(!places[id]||culturePoints.some(point=>point.id===id)||id===northernCultureAt(year)?.event)continue;
   site(id,places[id],label,'#e3ddbc');
  }
 }
 if(showSea&&inView(projection(sea))){
  const label=placeLabel('동해',projection(sea),'#c9e1e7',true);
  if(label)koreaMapHits.push({...label,id:'east-sea'});
 }
 if(['north','gando'].includes(state.koreaTheme)){
  const point=[126.2,45.1];
  if(front(point)&&inView(projection(point)))placeLabel('만주',projection(point),'#d1e4d4',true);
 }
}

function pickKoreaMap(x,y){
 const hit=koreaMapHits.filter(point=>Math.abs(x-point.x)<=point.radius&&Math.abs(y-point.y)<=9)
  .sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];
 if(!hit)return false;
 if(hit.id==='east-sea'){
  showPanel('동해','<p>한반도 동쪽 바다입니다. 울릉도와 독도가 이 바다에 있습니다. 지도에는 한국에서 쓰는 이름인 ‘동해’를 표기합니다.</p>'+
   '<div class="modal-actions"><button type="button" data-korea-theme="dokdo">울릉도·독도 기록</button>'+sourceLink(sources.eastSeaAtlas)+'</div>');
 }else showEvent(hit.id);
 return true;
}
