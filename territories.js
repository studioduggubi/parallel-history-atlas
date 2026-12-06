const [territoryNames, territoryChunks] = territoryIndex;
const territoryYears = Object.keys(territoryChunks).map(Number).sort((a, b) => a - b);
const territoryColors = ['#bf876d','#b49d68','#76a38d','#879db2','#c69f82','#939a71','#ac87a3','#75a6a6','#d2a970','#b1a88e','#8692a3','#72a197','#b18e7d','#a39bbc'];
const koreanTerritoryNames = new Map(Object.entries({
 'Joseon':'조선', 'Joseon Dynasty':'조선', 'Korean Empire':'대한제국',
 'Goryeo':'고려', 'Goguryeo':'고구려', 'Koguryo':'고구려', 'Baekje':'백제', 'Silla':'신라',
 'Unified Silla':'통일신라', 'Balhae':'발해', 'Gojoseon':'고조선', 'Japanese Korea':'일본령 조선',
 'Republic of Korea':'대한민국', "Democratic People's Republic of Korea":'조선민주주의인민공화국',
 'Ottoman Empire':'오스만 제국', 'Ottoman Beylik':'오스만 베이국', 'Republic of Turkey':'튀르키예 공화국',
 'Byzantine Empire':'비잔티움 제국', 'Roman Empire':'로마 제국', 'Ming Dynasty':'명', 'Qing Dynasty':'청',
 'Yuan Dynasty':'원', 'Song Dynasty':'송', 'Han Dynasty':'한', 'Tang Dynasty':'당',
 'Mongol Empire':'몽골 제국', 'Golden Horde':'주치 울루스', 'Ilkhanate':'일한국',
 'Timurid Empire':'티무르 제국', 'Safavid Iran':'사파비 왕조', 'Mamluk Sultanate':'맘루크 술탄국',
 'Mamluk Sultanate of Egypt':'맘루크 술탄국', 'Kingdom of England':'잉글랜드 왕국',
 'Kingdom of France':'프랑스 왕국', 'Holy Roman Empire':'신성 로마 제국',
 'Kingdom of Portugal':'포르투갈 왕국', 'Kingdom of Castile':'카스티야 왕국', 'Crown of Castile':'카스티야 왕국',
 'Inca Empire':'잉카 제국', 'Aztec Empire':'아스테카 제국', 'Mali Empire':'말리 제국',
 'Sumerian City-States':'수메르 도시국가들', 'British Empire':'대영 제국',
 'United States of America':'미국', 'United States':'미국', "People's Republic of China":'중화인민공화국',
 'Union of Soviet Socialist Republics':'소련', 'Soviet Union':'소련', 'Russian Empire':'러시아 제국',
 'Russian Federation':'러시아 연방', 'Empire of Japan':'일본 제국', 'Japan':'일본',
 'United Kingdom':'영국', 'French Republic':'프랑스', 'Arab Republic of Egypt':'이집트',
 'Socialist Republic of Vietnam':'베트남', 'Republic of India':'인도'
}));
const territoryCache = new Map();
for(const [name,label] of Object.entries(historicalKoreanNames))koreanTerritoryNames.set(name,label);
const territoryState = {on:true, dense:false, wanted:null, panel:null, era:null, selected:null, timer:0};
function territoryDate(year) {
 return year === 0 ? '기원전·서기 전환기' : yearText(year);
}
function territorySnapshot(year) {
 return territoryYears.findLast(date => date <= year) ?? null;
}
function territoryColor(name) {
 let hash = 0;
 for (const letter of name) hash = (Math.imul(hash, 31) + letter.charCodeAt(0)) >>> 0;
 return territoryColors[hash % territoryColors.length];
}
function readTerritoryPanel([panels, shapes], year) {
 return panels[year].map(([nameId, shapeId, area]) => {
  const name = territoryNames[nameId];
  const geometry = {type:'MultiPolygon', coordinates:shapes[shapeId]};
  const center=d3.geoCentroid(geometry);
  return {name, area, geometry, center, color:territoryColor(name)};
 }).sort((a, b) => b.area - a.area);
}
function indicateTerritories(text) {
 $('#territory-status').textContent = text;
}
function closeTerritory() {
 const wasSelected = territoryState.selected;
 territoryState.selected = null;
 $('#territory-popover').hidden = true;
 if (wasSelected) scheduleMap();
}
function showTerritory(entry) {
 territoryState.selected = entry;
 const translated = koreanTerritoryNames.get(entry.name);
 $('#territory-name').textContent = translated || entry.name;
 $('#territory-year').textContent = territoryDate(territoryState.era) +
  (entry.name==='Gojoseon'?' 경계 추정 · 고조선 후기':' 경계');
 const photoId=artifactByPolity[entry.name];
 $('#territory-photo').innerHTML=renderArtifact(photoId);
 $('#territory-popover').hidden = false;
 scheduleMap();
}
function applyTerritories(data, year) {
 if (!territoryState.on || territoryState.wanted !== year) return;
 territoryState.panel = readTerritoryPanel(data, year);
 territoryState.era = year;
 indicateTerritories(territoryDate(year) + ' 경계 자료');
 $('#territory-density').hidden=false;
 scheduleMap();
}
function refreshTerritories(immediate = false) {
 const year = territoryState.on ? territorySnapshot(state.year) : null;
 const chunk = territoryChunks[year];
 if (territoryState.wanted === year && (territoryState.panel || territoryState.timer || territoryCache.get(chunk) instanceof Promise)) return;
 clearTimeout(territoryState.timer);
 territoryState.timer = 0;
 closeTerritory();
 territoryState.wanted = year;
 territoryState.era = null;
 territoryState.panel = null;
 if (!territoryState.on) {
  $('#territory-density').hidden=true;
  indicateTerritories('영토 숨김');
  return;
 }
 if (year === null) {
  $('#territory-density').hidden=true;
  indicateTerritories('이 시기의 경계 자료 없음');
  return;
 }
 const cached = territoryCache.get(chunk);
 if (cached && !(cached instanceof Promise)) {
  applyTerritories(cached, year);
  return;
 }
 indicateTerritories('경계 불러오는 중');
 function loadPanel() {
  territoryState.timer = 0;
  const request = territoryCache.get(chunk) || fetch('assets/territories/' + chunk + '.json').then(response => {
   if (!response.ok) throw Error('Territory data could not be loaded');
   return response.json();
  });
  territoryCache.set(chunk, request);
  Promise.resolve(request).then(data => {
   territoryCache.delete(chunk);
   territoryCache.set(chunk, data);
   if (territoryCache.size > 10) territoryCache.delete(territoryCache.keys().next().value);
   applyTerritories(data, year);
  }).catch(() => {
   if (territoryCache.get(chunk) === request) territoryCache.delete(chunk);
   if (territoryState.on && territoryState.wanted === year) indicateTerritories('경계 자료 로딩 실패');
  });
 }
 if (immediate) loadPanel();
 else territoryState.timer = setTimeout(loadPanel, 105);
}

const featuredPolities = new Set(['Joseon','Goryeo','Goguryeo','Baekje','Silla','Balhae','Unified Silla','Gojoseon','Korean Empire',
 'Ottoman Empire','Ottoman Beylik','Byzantine Empire','Republic of Korea',"Democratic People's Republic of Korea",
 'Early Dynastic Period of Egypt','Sumerian City-States','Mamluk Sultanate','Republic of Turkey']);
function mapTerritories(){
 const panel=territoryState.panel;
 if(!panel)return [];
 const customized=northernActive()&&state.northernView!=='atlas';
 const active=panel.filter(entry=>{
  if(entry.name==='Gojoseon')return state.year<=-109&&!customized;
  if(!customized)return true;
  if(entry.name==='Goguryeo'||entry.name==='Kingdom of Goguryeo')return !northeastStageAt('goguryeo',state.year);
  if(entry.name==='Balhae'||entry.name==='Balhae Kingdom')return !northeastStageAt('balhae',state.year);
  return true;
 });
 if(territoryState.dense)return active;
 const nearby=stopAt()?null:state.focus==='all'?null:focusRegion().center;
 const minArea=mapState.scale>2?85000:180000;
 let kept=0;
 return active.filter(entry=>{
  if(nearby&&d3.geoDistance(entry.center,nearby)>1.05)return false;
  if(featuredPolities.has(entry.name)&&entry.area>10000)return true;
  if(entry.area<minArea||kept>=(nearby?23:24))return false;
  kept++;
  return true;
 });
}
function drawMapLabels(polities,projection,front,markers){
 const used=[];
 const maxLabels=state.focus==='all'?9:11;
 function label(text,geo,terrain=false){
  if(!text||!geo?.every(Number.isFinite)||!front(geo)||used.length>=maxLabels)return;
  const [x,y]=projection(geo);
  context.font=terrain?'600 12px sans-serif':'750 13px sans-serif';
  const reach=context.measureText(text).width/2+5;
  if(x-reach<14||x+reach>mapWidth-14||y<139||y>mapHeight-190)return;
  if(markers.some(([mx,my])=>Math.abs(mx-x)<reach+12&&Math.abs(my-y)<16))return;
  if(used.some(item=>Math.abs(item.x-x)<item.reach+reach&&Math.abs(item.y-y)<23))return;
  context.textAlign='center';
  context.textBaseline='middle';
  context.lineWidth=terrain?2.7:3.8;
  context.lineJoin='round';
  context.strokeStyle='#10242c';
  context.strokeText(text,x,y);
  context.fillStyle=terrain?'#f9dfaa':'#fffae8';
  context.fillText(text,x,y);
  used.push({x,y,reach});
 }
 if(mapState.mode==='globe'&&relief?.ready&&state.focus!=='all'){
  for(const item of landscapeLabels){
   if(mapState.scale>=item.min)label(item.name,item.point,true);
  }
 }
 const prominent=polities.filter(entry=>featuredPolities.has(entry.name));
 for(const entry of [...prominent,...polities.filter(entry=>!featuredPolities.has(entry.name))]){
  if(entry.area<85000&&!featuredPolities.has(entry.name))continue;
  const name=koreanTerritoryNames.get(entry.name);
  if(!name||entry.name==='Gojoseon')continue;
  const point=projection(entry.center);
  const markerNearby=markers.some(([x,y])=>Math.abs(x-point[0])<55&&Math.abs(y-point[1])<19);
  const geo=markerNearby?projection.invert([point[0],point[1]-21]):entry.center;
  label(name,geo);
 }
}
