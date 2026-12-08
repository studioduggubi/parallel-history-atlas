const [territoryNames, territoryChunks] = territoryIndex;
const territoryNameIds = new Map(territoryNames.map((name,id)=>[name,id]));
const territoryYears = Object.keys(territoryChunks).map(Number).sort((a, b) => a - b);
const territoryColors = ['#bf876d','#b49d68','#76a38d','#879db2','#c69f82','#939a71','#ac87a3','#75a6a6','#d2a970','#b1a88e','#8692a3','#72a197','#b18e7d','#a39bbc'];
const koreanTerritoryNames = new Map(Object.entries({
 ...additionalKoreanTerritoryNames,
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
const warPalette={
 central:'#ce835b',entente:'#75b5c7',axis:'#d77c61',allies:'#67aebf',soviet:'#b194cc',occupation:'#f3ab83'
};
const ww1Central=new Set(['German Empire','German Africa','Austria-Hungary','Ottoman Empire','Principality of Bulgaria']);
const ww1Entente=new Set(['Kingdom of Great Britain','British Colonial Empire','British Africa','British Raj','French Third Republic','French Africa','French Indochina','Kingdom of Belgium','Belgian Congo','Serbs','Serbia','Russian Empire','Empire of Japan']);
const ww2Axis=new Set(['Nazi Germany','Empire of Japan','Independent State of Croatia','Kingdom of Italy','Hungarian Republic','Kingdom of Romania','Principality of Bulgaria']);
const ww2Allies=new Set(['Kingdom of Great Britain','British Africa','British Colonial Empire','British Raj','Canada','Commonwealth of Australia','French Third Republic','French Fourth Republic','Free French','Republic of China','Communist Party of China','Second Polish Republic','Netherlands','Dutch East Indies','Kingdom of Belgium','Belgian Congo','Kingdom of Norway','Kingdom of Greece','Yugoslav Partisans']);
const warTerritoryLabels={
 'German Empire':'독일 제국','German Africa':'독일령 아프리카','Austria-Hungary':'오스트리아·헝가리 제국',
 'Serbs':'세르비아','Serbia':'세르비아','Russian Republic':'러시아 공화국','French Third Republic':'프랑스 제3공화국',
 'French Fourth Republic':'프랑스','Free French':'자유 프랑스','British Raj':'영국령 인도','Kingdom of Great Britain':'영국',
 'British Africa':'영국령 아프리카','British Colonial Empire':'영국 식민지','French Africa':'프랑스령 아프리카',
 'French Indochina':'프랑스령 인도차이나','Dutch East Indies':'네덜란드령 동인도','Kingdom of Italy':'이탈리아',
 'Hungarian Republic':'헝가리','Kingdom of Romania':'루마니아','Principality of Bulgaria':'불가리아',
 'Second Polish Republic':'폴란드 제2공화국','Nazi Germany':'나치 독일','Vichy France':'비시 프랑스',
 'Republic of China':'중화민국','Kingdom of Norway':'노르웨이','Kingdom of Belgium':'벨기에',
 'Mongolian People\'s Republic':'몽골 인민공화국','Republic of Finland':'핀란드','Czechoslovakia':'체코슬로바키아',
 'Western Allies in liberated Europe':'연합군이 해방한 서유럽','German-held Europe':'독일 점령·병합 지역','German-held Poland':'독일 점령·병합 지역 · 폴란드',
 'Soviet-held Poland':'소련 점령 지역 · 폴란드','Protectorate of Bohemia and Moravia':'독일 점령 · 보헤미아·모라바',
 'Japan under Allied occupation':'일본 · 연합국 점령','Japanese-held Asia':'일본군 점령 지역',
 'Korea south of 38':'38선 이남 · 미군 진주','Korea north of 38':'38선 이북 · 소련군 진주',
 'Germany under Allied occupation':'독일 · 연합국 분할 점령'
};
const territoryCache = new Map();
for(const [name,label] of Object.entries(historicalKoreanNames))koreanTerritoryNames.set(name,label);
for(const [name,label] of Object.entries(warTerritoryLabels))koreanTerritoryNames.set(name,label);
const territoryState = {on:true, dense:false, wanted:null, panel:null, era:null, selected:null, timer:0};
function territoryDate(year) {
 return year === 0 ? '기원전·서기 전환기' : yearText(year);
}
function territoryCoverage(entry,era){
 if(!Number.isInteger(era))return '';
 const ranges=polityCoverage[territoryNameIds.get(entry.name)]||[];
 const range=ranges.find(([from,to])=>from<=era&&era<=to);
 return range?historyDateRange(...range,territoryDate):'';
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
function territoryName(name,year=state.year){
 if(name==='Duchy of Bavaria'&&year>=1623&&year<=1805)return '바이에른 선제후국';
 if(name==='Swiss Confederation'&&year<1798)return '스위스 구연방';
 if(name==='Later Zhou'&&year<0)return '동주';
 return koreanTerritoryNames.get(name)||name;
}
const linkedPolity = atlasParams.get('polity');
let openedLinkedPolity = false;
function showTerritoryDetail(entry,{films=false,branches=false}={}){
 const title=territoryName(entry.name);
 const key=koreanPolityKey(entry.name);
 const history=Object.hasOwn(polityHistories,key)?polityHistories[key]:null;
 const profile=polityProfiles.find(item=>item.name===entry.name&&item.from<=state.year&&state.year<=item.to);
 const story=europeanPolity(entry,state.year)||ancientEuropeanPolities.find(item=>
  item.names.includes(entry.name)&&item.from<=state.year&&state.year<=item.to);
 const refs=[...(history?.sources||[]),...(profile?.references||story?.refs.map(id=>sources[id])||[])];
 const records=(koreaRelatedPolities.get(key)||story?.records||[]).map(id=>byId.get(id)).filter(Boolean);
 const ref=entry.source?sources[entry.source]:['Cliopatria · 역사 지도 자료','https://doi.org/10.1038/s41597-025-04516-9'];
 const detail=profile?.detail||story?.detail||entry.note||'';
 const [lon,lat]=entry.center;
 const region=records[0]?.region||(lon>=-11&&lon<=43&&lat>=35&&lat<=70?'eu':null);
 const article=entry.name==='Duchy of Bavaria'&&state.year>=1623&&state.year<=1805?'Electorate of Bavaria':
  entry.name==='Swiss Confederation'&&state.year<1798?'Old Swiss Confederacy':
  entry.name==='Later Zhou'&&state.year<0?'Eastern Zhou':entry.name;
 const coverage=territoryCoverage(entry,territoryState.era);
 const portrait=eastPortraitForPolity(entry.name,title,state.year);
 historyDetail={polity:entry.name,territoryEntry:entry,title,year:state.year,detail,region,records,photo:profile?.photo,article,
  history,artifact:history?.artifact,historyGuide:!history,period:coverage,snapshot:territoryState.era,
  wikidata:polityWikidataIds[territoryNameIds.get(entry.name)]};
 closeTerritory();
 if(films){showContextMedia(historyDetail,true);return;}
 const label=Number.isInteger(territoryState.era)?' · '+territoryDate(territoryState.era)+' 경계 자료':'';
 showPanel(title,'<p class="card-label">'+safe(yearText(state.year)+label)+'</p>'+branchEntry()+
  koreanPolityReigns(key,state.year)+entityHistoryMarkup(history,history?'':coverage,history?'존속 시기':'지도 자료에 나타나는 시기')+
  (!history&&coverage?'<p class="entity-history-note">경계 자료에 기록된 연도 범위입니다. 실제 건국·소멸 시기는 자료마다 다를 수 있어요.</p>':'')+
  (detail?'<p>'+safe(detail)+'</p>':'')+
  eastPortraitPolityPreview(portrait,state.year)+
  ((portrait&&eastPortraits[portrait].from<=state.year&&state.year<=eastPortraits[portrait].to)?'':timelinePolityMarkup(key,state.year))+
  '<div class="polity-photos">'+detailPhotoMarkup({polity:entry.name,artifact:history?.artifact,photo:profile?.photo,article,query:article+' history'})+'</div>'+
  contextualActions(history?'':'AI로 역사 흐름 보기')+
  (records.length?'<div class="record-list">'+records.map(event=>record(event)).join('')+'</div>':'')+
  '<div class="modal-actions polity-references">'+[...refs,ref].map(sourceLink).join('')+
  (key==='Gojoseon'?'<button type="button" data-korean-stop="gojoseon">윤명철 문명권 지도</button><button type="button" data-north-guide="gojoseon">고조선 시대 선택</button>':'')+
  '<span data-polity-article="'+safe(article)+'"></span>'+
  (story||region==='eu'?'<button type="button" data-region-timeline="europe">유럽 연표</button>':'')+'</div>');
 loadPolityArticle($('#dialog-body'));
 if(branches)showEntityBranches(historyDetail);
}
function showTerritory(entry) {
 territoryState.selected = entry;
 $('#territory-name').textContent = territoryName(entry.name);
 $('#territory-year').textContent = territoryDate(territoryState.era) +
  (entry.name==='Gojoseon'?' 경계 추정 · 고조선 후기':' 경계');
 const photoId=artifactByPolity[entry.name];
 if(activeWar())$('#territory-year').textContent=entry.note||territoryDate(territoryState.era)+' · 세력권 근사';
 $('#territory-photo').innerHTML=renderArtifact(photoId)+(entry.source?sourceLink(sources[entry.source]):'');
 $('#territory-story').onclick=()=>showTerritoryDetail(entry);
 $('#territory-branches').onclick=()=>showTerritoryDetail(entry,{branches:true});
 $('#territory-popover').hidden = false;
 scheduleMap();
}
function applyTerritories(data, year) {
 if (!territoryState.on || territoryState.wanted !== year) return;
 territoryState.panel = readTerritoryPanel(data, year);
 territoryState.era = year;
 if(linkedPolity&&!openedLinkedPolity&&!dialog.open){
  const entry=territoryState.panel.find(item=>item.name===linkedPolity);
  if(entry){
   openedLinkedPolity=true;
   if(!Object.hasOwn(regionalExplore,atlasParams.get('region'))&&!activeWar()){
    moveCamera(...entry.center);
    mapState.scale=2.35;
   }
   showTerritoryDetail(entry,{films:atlasParams.get('films')==='1',branches:atlasParams.get('branches')==='1'});
  }
 }
 indicateTerritories(territoryDate(year) + ' 경계 자료');
 $('#territory-density').hidden=Boolean(activeWar());
 scheduleMap();
}
function missingTerritoryStatus(){
 if(northernActive()&&state.northernView!=='atlas'){
  if(state.northernTopic==='gojoseon'&&state.year>=-2333&&state.year<-900)return '유적과 초기 문명권 견해';
  if(northernCultureAt(state.year))return '유적 분포 자료';
 }
 return '이 시기의 경계 자료 없음';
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
  indicateTerritories(missingTerritoryStatus());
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

function warEntry(name,coordinates,color,source,note,extra={}){
 const geometry={type:'MultiPolygon',coordinates};
 return {name,geometry,color,source,note,center:d3.geoCentroid(geometry),area:d3.geoArea(geometry)*6371**2,...extra};
}
const warPolityPriority=new Set([...ww1Central,...ww1Entente,...ww2Axis,...ww2Allies,'Union of Soviet Socialist Republics','United States of America','Vichy France']);
function warColor(entry,year){
 const {name}=entry;
 if(warFocus.id==='1'){
  if(ww1Central.has(name)&&!(name==='Principality of Bulgaria'&&year===1914)&&year!==1919)return warPalette.central;
  if(ww1Entente.has(name)||name==='Kingdom of Italy'&&year>=1915||name==='United States of America'&&year>=1917)return warPalette.entente;
 }else{
  if(name==='Union of Soviet Socialist Republics')return year<1941?warPalette.soviet:warPalette.allies;
  const earlier=year===1939&&name==='Kingdom of Italy'||year<1940&&['Hungarian Republic','Kingdom of Romania'].includes(name)||year<1941&&name==='Principality of Bulgaria';
  const later=year>=1944&&name==='Kingdom of Italy'||year>=1945||year>=1944&&['Kingdom of Romania','Principality of Bulgaria'].includes(name);
  if(ww2Axis.has(name)&&!earlier&&!later)return warPalette.axis;
  if(ww2Allies.has(name)||name==='United States of America'&&year>=1941)return warPalette.allies;
 }
 return '#9b9a89';
}
let warPanelCache=null;
function warPanel(panel,year){
 const key=warFocus.id+'-'+year;
 if(warPanelCache?.key===key&&warPanelCache.original===panel)return warPanelCache.entries;
 const paint=(entry)=>({...entry,color:warColor(entry,year)});
 const geo=warGeography[year];
 let entries=panel.map(paint);
 const after=[];
 if(geo){
  const replaced=new Set(year===1939?['Nazi Germany','Second Polish Republic']:['Nazi Germany','Empire of Japan']);
  entries=entries.filter(entry=>!replaced.has(entry.name));
  if(year===1939){
   after.push(
    warEntry('Nazi Germany',geo[0],warPalette.axis,'warPoland','1939년 · 독일 본토와 병합된 오스트리아의 근사 범위'),
    warEntry('Protectorate of Bohemia and Moravia',geo[1],warPalette.occupation,'warPoland','1939년 3월 이후 · 독일 보호령', {occupied:true}),
    warEntry('German-held Poland',geo[2],warPalette.occupation,'warPoland','1939년 가을 이후 · 분할 점령 추정', {occupied:true}),
    warEntry('Soviet-held Poland',geo[3],warPalette.soviet,'warPoland','1939년 가을 이후 · 분할 점령 추정', {occupied:true})
   );
  }else{
   after.push(
    warEntry('Nazi Germany',geo[0],warPalette.axis,'warNazi',year+'년 · 독일 본토와 오스트리아의 근사 범위'),
    warEntry('German-held Europe',geo[1],warPalette.occupation,'warNazi',year+'년 · 자료에 포함된 독일 점령·병합 지역', {occupied:true}),
    warEntry('Empire of Japan',geo[2],warPalette.axis,'warPacific',year+'년 · 일본 제국의 1940년 기준 범위와 겹치는 부분'),
    warEntry('Japanese-held Asia',geo[3],warPalette.occupation,'warPacific',year+'년 · 1940년 기준 범위 이후 추가로 넓어진 일본군 점령지', {occupied:true})
   );
   if(year===1944)after.unshift(warEntry('Western Allies in liberated Europe',geo[4],warPalette.allies,'warRhineland','1944년 말 · 연합군이 해방한 서유럽 일부의 개략 범위'));
  }
 }
 if(year>=1945&&warFocus.id==='2'){
  entries=entries.filter(entry=>entry.name!=='Empire of Japan');
  after.push(...warPostwar.map(({name,coordinates,source,note,color='occupation'})=>
   warEntry(name,coordinates,warPalette[color],source,year+'년 · '+note,{occupied:true})));
 }
 const prioritized=entries.filter(entry=>warPolityPriority.has(entry.name));
 const remaining=entries.filter(entry=>!warPolityPriority.has(entry.name));
 const result=[...remaining,...prioritized,...after.filter(entry=>entry.area>10)];

 warPanelCache={key,original:panel,entries:result};
 return result;
}
const featuredPolities = new Set(['Joseon','Goryeo','Goguryeo','Baekje','Silla','Balhae','Unified Silla','Gojoseon','Korean Empire',
 'Ottoman Empire','Ottoman Beylik','Byzantine Empire','Republic of Korea',"Democratic People's Republic of Korea",
 'Early Dynastic Period of Egypt','Sumerian City-States','Mamluk Sultanate','Republic of Turkey']);
function mapTerritories(layers=territoryState.on&&state.northernView!=='atlas'?northernLayers():[]){
 const panel=territoryState.panel;
 if(!panel)return [];
 if(activeWar())return warPanel(panel,territoryState.era);
 const drawn=new Set(layers.map(layer=>layer.topic));
 const active=panel.filter(entry=>{
  if(entry.name==='Gojoseon')return state.year<=-109&&!drawn.has('gojoseon');
  if(entry.name==='Goguryeo'||entry.name==='Kingdom of Goguryeo')return !drawn.has('goguryeo');
  if(entry.name==='Balhae'||entry.name==='Balhae Kingdom')return !drawn.has('balhae');
  return true;
 });
 if(territoryState.dense)return active;
 const zoom=mapState.scale;
 const minArea=zoom>=10?0:180000/Math.max(1,zoom)**2;
 const selectionLimit=zoom<2?24:zoom<3?60:Infinity;
 let kept=0;
 return active.filter(entry=>{
  if(state.koreaTheme&&koreaRelatedPolities.has(koreanPolityKey(entry.name)))return true;
  if(featuredPolities.has(entry.name)&&entry.area>10000)return true;
  if(entry.area<minArea||kept>=selectionLimit)return false;
  kept++;
  return true;
 });
}
function drawMapLabels(polities,projection,front,markers,sites=[]){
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
 for(const site of sites){
  const geo=projection.invert([site.x,site.y-20]);
  label(site.name,geo);
 }
 if(mapState.mode==='globe'&&relief?.ready&&state.focus!=='all'){
  for(const item of landscapeLabels){
   if(mapState.scale>=item.min)label(item.name,item.point,true);
  }
 }
 const distinct=entry=>featuredPolities.has(entry.name)||Boolean(state.koreaTheme&&koreaRelatedPolities.has(koreanPolityKey(entry.name)))||
  Boolean(activeWar()&&(warPolityPriority.has(entry.name)||entry.occupied));
 const prominent=polities.filter(distinct);
 for(const entry of [...prominent,...polities.filter(entry=>!distinct(entry))]){
  if(mapState.scale<4&&entry.area<85000/Math.max(1,mapState.scale/2)**2&&!distinct(entry))continue;
  const name=territoryName(entry.name);
  if(!name)continue;
  const point=projection(entry.center);
  const markerNearby=markers.some(([x,y])=>Math.abs(x-point[0])<55&&Math.abs(y-point[1])<19);
  const geo=markerNearby?projection.invert([point[0],point[1]-21]):entry.center;
  label(name,geo);
 }
 return used.map(({x,y})=>[x,y]);
}
