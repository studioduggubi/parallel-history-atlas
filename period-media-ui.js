const mediaById=new Map(periodMedia.map(work=>[work.id,work]));
const mediaByEvent=new Map();
for(const work of periodMedia){
 const group=mediaByEvent.get(work.event)||[];
 group.push(work);
 mediaByEvent.set(work.event,group);
}
const mediaEras=[
 ['prehistory','선사',-50000,-3000],
 ['ancient','고대',-2999,499],
 ['middle','중세',500,1499],
 ['early','1500~1799년',1500,1799],
 ['century19','19세기',1800,1899],
 ['recent','1900년 이후',1900,endYear]
];
const mediaView={view:'now',query:'',era:'',event:null};
let mediaJourney=null;
const warFilmPlaceTerms={
 Japan:/일본|진주만|미드웨이|태평양|이오지마|오키나와/,
 France:/프랑스|덩케르크|노르망디|생말로/,Poland:/폴란드|크라쿠프|아우슈비츠/,
 Germany:/독일|노르망디|스탈린그라드/,'United Kingdom':/영국|덩케르크/,
 'Soviet Union':/독소전|소련|스탈린그라드/,'United States':/미군|미국|진주만/
};

function onScreenYear(work){
 return !work.undated&&state.year>=work.from&&state.year<=work.to;
}
function mediaEventButton(id){
 const works=mediaByEvent.get(id);
 return works?'<button type="button" data-period-event="'+id+'">관련 시대극'+(works.length>1?' '+works.length+'편':'')+'</button>':'';
}
function mediaAge(event){
 const approximate=event.id==='shang-yang'||event.id==='confucius-lu';
 return yearText(event.year)+(approximate?'경':'');
}
function mediaPreview(work,preview=periodMediaPreviews[work.id]){
 if(!preview)return '';
 const [image,url,label,licenseUrl,license]=preview;
 const alt=work.title+' · '+label;
 return '<figure class="work-preview"><a href="'+safe(url)+'" target="_blank" rel="noopener" aria-label="'+safe(alt)+'">'+
  '<img src="'+safe(image)+'" alt="'+safe(alt)+'" loading="lazy" decoding="async" referrerpolicy="strict-origin-when-cross-origin"></a>'+
  '<figcaption>'+safe(label)+(licenseUrl?' · '+sourceLink([license,licenseUrl]):'')+'</figcaption></figure>';
}
document.addEventListener('error',event=>{
 if(event.target instanceof HTMLImageElement){
  const preview=event.target.closest('.work-preview');
  if(preview&&!preview.closest('[data-screen-artwork]'))preview.hidden=true;
 }
},true);
function mediaCard(work){
 const event=byId.get(work.event);
 const historyUrl=sources[event.source]?.[1]||event.source;
 const date=mediaAge(event);
 return '<article class="media-card" tabindex="-1" data-work="'+work.id+'"><div class="work-heading">'+mediaPreview(work)+
  '<div><div class="media-card-meta">'+safe(work.type)+' · '+safe(work.release)+
  '<span>'+safe(work.basis)+'</span></div><h4>'+safe(work.title)+(work.original?' <small>'+safe(work.original)+'</small>':'')+'</h4>'+
  '<p class="media-setting">'+safe(work.setting)+'</p></div></div><p>'+safe(work.plot)+'</p>'+
  '<p class="media-history"><strong>역사로 읽기</strong> '+safe(work.history)+'</p>'+
  '<div class="media-links"><button type="button" data-watch-map="'+work.id+'" aria-label="'+safe(work.title+' · '+date+' 지도에서 보기')+'">'+safe(date)+' 지도에서 보기</button>'+
  sourceLink(['작품 소개',work.url])+sourceLink(['역사 자료',historyUrl])+
  (work.trailer?sourceLink(['공식 예고편',work.trailer]):'')+'</div></article>';
}
function workMatches(work,parts){
 const fields=[work.title,work.original,work.setting,mediaGroups[work.group][1],byId.get(work.event).title,
  work.group==='qin'?'춘추전국 진시황':'',work.group==='kingdoms'?'삼국지':'',
  work.id.startsWith('gladiator')?'글레디에이터 검투사':''].join(' ').toLowerCase();
 return parts.every(part=>fields.includes(part));
}
function mediaGroupsHtml(works){
 const groups=new Map();
 const ordered=[...works].sort((a,b)=>byId.get(a.event).year-byId.get(b.event).year);
 for(const work of ordered){
  const items=groups.get(work.group)||[];
  items.push(work);
  groups.set(work.group,items);
 }
 return [...groups].map(([key,items])=>
  '<section class="media-group" data-media-group="'+key+'"><h3 tabindex="-1">'+safe(mediaGroups[key][1])+
  '</h3><div class="media-cards">'+items.map(mediaCard).join('')+'</div></section>').join('');
}
function mediaJourneyMenu(){
 return '<div class="media-route-cards">'+Object.entries(mediaJourneys).map(([id,route])=>{
  const [first,last]=[route.works[0],route.works.at(-1)].map(key=>byId.get(mediaById.get(key).event));
  return '<button type="button" class="media-route-card" data-media-journey="'+id+'">'+
   '<small>'+safe(yearText(first.year)+' ~ '+yearText(last.year))+' · '+route.works.length+'편</small>'+
   '<strong>'+safe(route.title)+'</strong><span>'+safe(route.intro)+'</span></button>';
 }).join('')+'</div>';
}
function renderMediaResults(){
 const {view,query,era,event}=mediaView;
 const results=$('#media-results');
 const chinaNav=$('#media-sections');
 const eraRange=mediaEras.find(([key])=>key===era);
 const terms=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
 const match=work=>workMatches(work,terms)&&(!eraRange||work.from<=eraRange[3]&&work.to>=eraRange[2]);
 if(view==='journeys'){
  results.innerHTML=mediaJourneyMenu();
  return;
 }
 const pool=event?mediaByEvent.get(event):view==='all'||view==='now'?periodMedia:
  periodMedia.filter(work=>mediaGroups[work.group][0]===view);
 const selected=pool.filter(work=>(view!=='now'||onScreenYear(work))&&match(work));
 if(chinaNav){
  chinaNav.querySelectorAll('[data-media-section]').forEach(b=>b.hidden=!selected.some(work=>work.group===b.dataset.mediaSection));
  chinaNav.hidden=![...chinaNav.children].some(b=>!b.hidden);
 }
 const heading=event?byId.get(event).title:view==='now'?yearText(state.year)+'의 배경 작품':
  view==='all'?'전체 작품':mediaRegions[view]+'의 시대극';
 let body=mediaGroupsHtml(selected);
 if(!body&&view==='now'&&!terms.length&&!eraRange){
  const distance=work=>Math.min(Math.abs(state.year-work.from),Math.abs(state.year-work.to));
  const nearby=[...periodMedia].sort((a,b)=>distance(a)-distance(b)).slice(0,4);
  body='<p class="media-empty">가까운 시대의 작품</p>'+mediaGroupsHtml(nearby);
 }
 results.innerHTML='<p class="media-count" aria-live="polite">'+safe(heading)+' <span>'+selected.length+'편</span></p>'+
  (body||'<p class="media-empty">조건에 맞는 작품이 없어요.</p>');
}
function showPeriodMedia(view='now',focus=null,{event=null,query=''}={}){
 if(!['now','all','journeys'].includes(view)&&!Object.hasOwn(mediaRegions,view))view='now';
 Object.assign(mediaView,{view,query,era:'',event});
 const regionOptions=Object.entries(mediaRegions).map(([id,name])=>
  '<option value="'+id+'"'+(view===id?' selected':'')+'>'+safe(name)+'</option>').join('');
 const eraOptions=mediaEras.map(([id,label])=>'<option value="'+id+'">'+safe(label)+'</option>').join('');
 const quick=(id,label)=>'<button type="button" data-period-media="'+id+'" aria-pressed="'+(view===id&&!event)+'">'+safe(label)+'</button>';
 const chinaSections=view==='china'?'<nav id="media-sections" class="media-sections" aria-label="중국의 시대">'+
  [['spring','춘추'],['qin','전국'],['kingdoms','후한 말·삼국'],['china-modern','청 말·현대']].map(([key,label])=>
   '<button type="button" data-media-section="'+key+'">'+label+'</button>').join('')+'</nav>':'';
 const filters=view==='journeys'?'':'<div class="media-filters"><label class="sr" for="media-search">작품·사건 검색</label>'+
  '<input id="media-search" type="search" value="'+safe(query)+'" placeholder="작품·사건 검색">'+
  '<label class="sr" for="media-era">시대 고르기</label><select id="media-era"><option value="">모든 시대</option>'+eraOptions+'</select></div>';
 showPanel('영화·드라마로 읽는 역사','<div class="media-catalog">'+
  '<nav class="media-nav" aria-label="작품 둘러보기">'+quick('now','지금 연도')+quick('journeys','작품으로 훑기')+quick('all','전체 작품')+
  '<label class="sr" for="media-region">지역 고르기</label><select id="media-region"><option value="">지역 고르기</option>'+regionOptions+'</select></nav>'+
  filters+chinaSections+(view==='now'?'<div class="modal-actions"><button type="button" data-find-map-screen>이 연도 작품 더 찾기</button></div>':'')+
  '<div id="media-results"></div></div>');
 renderMediaResults();
 if(focus==='select')$('#media-region').focus({preventScroll:true});
 if(focus==='quick')$('.media-nav [aria-pressed="true"]')?.focus({preventScroll:true});
 if(focus==='search')$('#media-search')?.focus({preventScroll:true});
}
function showPeriodWork(id){
 const work=mediaById.get(id);
 if(!work)return;
 showPeriodMedia(mediaGroups[work.group][0]);
 const card=$('[data-work="'+id+'"]');
 card.focus({preventScroll:true});
 card.scrollIntoView({block:'nearest'});
}
function visitPeriodWork(id,{journey=false}={}){
 const work=mediaById.get(id);
 if(!work)return;
 const event=byId.get(work.event);
 if(!journey&&visitWarFilm(work,event))return;
 warFocus=null;
 if(dialog.open)dialog.close();
 if(!journey)mediaJourney=null;
 state.tour=null;
 state.returnTo=null;
 state.icePlace=null;
 state.northernTopic=null;
 state.region=state.focus=areaTrack.get(event.region)?.id||'east';
 setPlaying(false);
 timeMode='fine';
 fineRange=fineWindow(event.year);
 const compact=matchMedia('(max-width: 690px)').matches;
 setRecordPanel(!journey&&!compact);
 selectYear(event.year,{event,locate:event.id});
 if(journey){
  $('#media-journey-title').focus({preventScroll:true});
 }else if(compact){
  showExpandedRecord(event.id,{showPhoto:false});
  $('#open-map-record').focus({preventScroll:true});
 }else{
  const detail=$('#inline-detail');
  detail.scrollIntoView({block:'nearest'});
  detail.querySelector('button')?.focus({preventScroll:true});
 }
}
function goMediaJourney(id,index=0){
 const route=mediaJourneys[id];
 const work=route?.works[index];
 if(!work)return;
 mediaJourney={id,index};
 visitPeriodWork(work,{journey:true});
}
function exitMediaJourney(){
 mediaJourney=null;
 renderMediaJourney();
 $('#open-period-media').focus({preventScroll:true});
}
function renderMediaJourney(){
 const panel=$('#media-journey');
 const route=mediaJourney&&mediaJourneys[mediaJourney.id];
 const index=mediaJourney?.index;
 const work=route&&mediaById.get(route.works[index]);
 if(!work||work.event!==state.id||state.tour){
  mediaJourney=null;
  panel.hidden=true;
  return;
 }
 const event=byId.get(work.event);
 const button=(step,label)=>'<button type="button" data-media-step="'+step+'"'+
  (route.works[step]?'':' disabled')+'>'+label+'</button>';
 panel.innerHTML='<div class="media-journey-header"><span>'+safe(route.title)+' · '+(index+1)+' / '+route.works.length+'</span>'+
  '<button type="button" data-media-exit aria-label="작품 탐방 닫기">×</button></div>'+
  '<h2 id="media-journey-title" tabindex="-1">'+safe(work.title)+'</h2><p>'+safe(work.setting)+'</p>'+
  '<div class="media-journey-actions">'+button(index-1,'이전 작품')+button(index+1,'다음 작품')+
  '<button type="button" data-period-work="'+work.id+'">작품 읽기</button>'+
  '<button type="button" data-period-media="journeys">탐방 목록</button></div>';
 panel.hidden=false;
}
function mediaSearchLinks(parts){
 const matches=periodMedia.filter(work=>workMatches(work,parts));
 return matches.length?'<button type="button" data-media-search-query="'+safe(parts.join(' '))+'">관련 영화·드라마 '+matches.length+'편</button>':'';
}

function contextualMediaRegions(subject,year){
 const region=subject?.region;
 if(region==='eu')return year<500?['mediterranean']:['europe','anatolia'];
 if(region==='af')return year<500||/카르타고/i.test(subject?.title)?['mediterranean','africa']:['africa'];
 if(region==='ea'){
  if(/중국|춘추|전국|진나라|진시황|황허|장강|삼국|당나라|청나라|명나라/.test(subject?.title))return ['china'];
  return ['china','korea','steppe'];
 }
 const groups={kr:['korea'],jp:['japan'],an:['anatolia','mediterranean','west'],wa:['west','mediterranean'],
  st:['steppe','china'],sa:['south'],se:['southeast'],nam:['north'],mes:['north'],and:['andes'],oc:['pacific']};
 if(groups[region])return groups[region];
 if(activeWar())return {europe:['europe'],africa:['africa','west'],pacific:['pacific','japan','china']}[warFocus.theater];
 return ({east:['korea','china','japan','steppe'],med:['mediterranean','anatolia','europe'],west:['west','anatolia'],
  europe:year<500?['mediterranean']:['europe'],all:[]})[state.focus]||
  groups[regionById.get(state.focus)?.areas[0]]||[];
}
const kingdomFeaturedWorks=new Map([
 ['Cao Wei',new Set(['advisors-rise','advisors-alliance'])],
 ['Shu Han',new Set(['three-kingdoms-dragon'])],
 ['Eastern Wu',new Set(['red-cliff'])]
]);
function rankContextMedia(year,subject,options={}){
 const {topic,war,theater,wholeWar,exactPlace}=screenSearchContext(year,subject,options);
 const regions=contextualMediaRegions(subject,year);
 return periodMedia.flatMap(work=>{
  const linked=work.event===subject?.id;
  const event=byId.get(work.event);
  const warWork=war&&warFilmIds.has(work.id)&&worldWarAt(event.year)===war;
  const theaterMatch=!theater||warTheaterFor(event)===theater;
  const workText=work.setting+' '+work.history;
  const subjectMatch=!exactPlace||Boolean(warFilmPlaceTerms[exactPlace]?.test(workText));
  const warTopicMatch=!topic?.warEvidence||topic.warEvidence.test(work.original||'')||
   (topic.term==='Pearl Harbor'&&/진주만/.test(workText))||(topic.term==='Normandy landings'&&/노르망디/.test(workText))||
   (topic.term==='Holocaust'&&/게토|홀로코스트|아우슈비츠/.test(workText));
  const distance=Math.max(0,work.from-year,year-work.to);
  const relevant=topic?topic.groups.includes(work.group)&&warTopicMatch:war?warWork&&theaterMatch&&subjectMatch:
   subject?.polity?false:regions.includes(mediaGroups[work.group][0])||(!subject&&!regions.length);
  const limit=topic?.near??(war?0:year<500?65:year<1900?45:18);
  if(!linked&&(!relevant||(!wholeWar&&!work.undated&&distance>limit)))return [];
  const reach=work.reach??(officialMediaReach.test(work.url)?4:2);
  const featured=kingdomFeaturedWorks.get(subject?.polity)?.has(work.id)?95:0;
  const periodScore=linked?400:wholeWar?250:work.undated?20:distance===0?220:170-Math.min(distance,145);
  return [{work,years:distance,linked,wholeWar,score:periodScore+reach*4+featured}];
 }).sort((a,b)=>b.score-a.score||a.years-b.years);
}
function renderContextMedia(items,year){
 return '<div class="context-works">'+items.map(({work,years,linked,wholeWar})=>{
  const relation=work.undated?'관련 전승·문화':linked?'직접 관련':wholeWar?'전쟁과 관련':years===0?'같은 시기':('약 '+count.format(years)+'년 '+(work.from>year?'뒤':'앞'));
  return '<article class="media-card context-work" data-work="'+work.id+'"><div class="work-heading">'+mediaPreview(work)+
   '<div><div class="media-card-meta">'+safe(relation)+' · '+safe(work.type)+'</div>'+
   '<h4>'+safe(work.title)+' <small>'+safe(work.release)+'</small></h4><p class="media-setting">'+safe(work.setting)+'</p></div></div>'+
   '<p>'+safe(work.history)+'</p>'+
   '<div class="media-links"><button type="button" data-watch-map="'+work.id+'">배경 지도로</button>'+
   sourceLink(['작품 출처',work.url])+'</div></article>';
 }).join('')+'</div>';
}
function contextMediaMarkup(matches,year){
 const cards=renderContextMedia(matches.slice(0,8),year);
 return matches.length>8?cards+'<details class="screen-more-local"><summary>다른 관련 작품 '+(matches.length-8)+'편</summary>'+
  renderContextMedia(matches.slice(8),year)+'</details>':matches.length?cards:'';
}
function showContextMedia(subject=null,useMapYear=false,options={}){
 const year=options.year??(useMapYear?state.year:subject?.year??state.year);
 const switchYear=subject&&subject.year!==state.year&&!options.war
  ?'<button type="button" data-media-change-year>'+safe(yearText(useMapYear?subject.year:state.year))+
    (useMapYear?' 기록 연도로 보기':' 지도 연도로 보기')+'</button>':'';
 const context=screenSearchContext(year,subject,options);
 const matches=rankContextMedia(year,subject,options);
 const label=options.wholeWar?(options.war==='2'?'1939~1945년':'1914~1918년'):yearText(year);
 const warBack=options.war?'<button type="button" data-war-open="'+safe(options.war)+'" data-war-preview="'+year+'">전쟁 연표</button>':'';
 showPanel(options.wholeWar?context.title+'의 영화와 드라마':context.topic?.groups.includes('kingdoms')?'삼국지 영화·드라마·게임':'이 시대 영화·드라마',
  '<div class="dialog-film-list"><p class="card-label">'+safe(label)+' · '+safe(context.title)+'</p>'+
  '<div class="modal-actions">'+switchYear+warBack+'<button type="button" data-period-media="all">전체 작품</button>'+
  '<button type="button" data-jump-online>온라인 작품</button></div>'+
  contextMediaMarkup(matches,year)+screenOnlineSlot()+'</div>');
 beginScreenDiscovery($('#dialog-body [data-screen-online]'),context,matches.map(item=>item.work));
 return {subject,useMapYear};
}
