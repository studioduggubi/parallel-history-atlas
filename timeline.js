const timelineLanes = [
 ['korea','한반도',['kr']],
 ['east','동아시아',['ea','jp']],
 ['central','중앙유라시아',['st','ca']],
 ['south','남아시아',['sa']],
 ['southeast','동남아시아',['se']],
 ['europe','유럽',['eu']],
 ['west','중동·아나톨리아',['wa','an']],
 ['africa','아프리카',['af']],
 ['americas','아메리카',['am','nam','mes','and']],
 ['oceania','오세아니아',['oc']],
 ['global','여러 지역',['gl']]
];
const timelineEras = [
 ['prehistory','인류의 이동',-50000,-23000,'약 5만 년 전부터'],
 ['antiquity','정착과 고대 문명',-8000,-3500,'기원전 8000년부터'],
 ['kingdoms','왕국과 교역로',500,830,'500년부터'],
 ['oceans','해양 교류와 제국',1400,1453,'1400년부터'],
 ['industry','혁명과 산업화',1750,1876,'1750년부터'],
 ['modern','현대 세계',1900,1945,'1900년부터']
];
const timelineFeatured = new Set([
 'sapiens-dispersal','sahul-settlement','sahul-north','tianyuan-cave','white','willandra-prints','trangan',
 'tepe','giza','uruk','caral','shang','goj','goj-early','rome','jang','maya','aksum','charl','bag',
 'three','mongol','tumu-1449','ottoman','gama','col','imjin','fr','us','ganghwa','haiti','cook',
 'annex','march','mexico','indo','partition','six25','ghana2','apollo','wall','april','june','han-kang','winter26'
]);
const timelineLaneLabels = new Map(timelineLanes.map(([id,label])=>[id,label]));
const timelineArea = new Map(timelineLanes.flatMap(([id,,areas])=>areas.map(area=>[area,id])));
const timelineEvents = [...byId.values()].filter(event=>startYear<=event.year&&event.year<=endYear)
 .sort((a,b)=>a.year-b.year);
const timeline = {
 year:null,track:'world',left:'europe',right:'korea',paired:true,exact:false,
 life:false,comparison:false,nearby:false,resume:null
};
const timelineConnectionKinds={
 exchange:'교류',culture:'전파',conflict:'충돌',migration:'강제 이주'
};
const timelineConnectionTrack=new Map([
 ['balhae-nara','east'],['tumu-1449','east'],['war-gallipoli','west'],['pearl','oceania']
]);
const timelineLinks=timelineConnections.map(([id,a,b,kind,title,detail,refs])=>({
 id,a:byId.get(a),b:byId.get(b),kind,title,detail,refs
})).filter(link=>link.a&&link.b);
let timelineConnectionReturn=null;
const timelineRange = year=>year<=-12000?2000:year<=-3000?500:year<0?200:year<1300?100:year<1900?50:10;
function timelineEraFor(year){
 return timelineEras.findLast(([, ,start])=>start<=year);
}
function timelineHasLife(id){
 return Object.hasOwn(timelineScenes,id)||Object.hasOwn(timelineArchivePhotos,id);
}
function timelineEventTracks(event){
 return [timelineArea.get(event.region),...(timelineRelatedRegions[event.id]||[])];
}
function timelineControls(){
 const tiles=timelineEras.map(([id,label,,year,date])=>
  '<button class="timeline-era-button" type="button" data-timeline-era="'+year+'">'+
  '<img src="assets/timeline/'+id+'.webp" width="512" height="512" alt="" decoding="async">'+
  '<span><strong>'+label+'</strong><small>'+date+'</small></span></button>').join('');
 const regions=timelineLanes.map(([id,label])=>'<option value="'+id+'">'+label+'</option>').join('');
 return '<div class="timeline-panel"><nav class="timeline-eras" aria-label="시대 선택">'+tiles+'</nav>'+
  '<div class="timeline-tools">'+
  '<div class="timeline-pair-controls" role="group" aria-label="비교할 두 지역">'+
  '<label><span class="sr">왼쪽 지역</span><select id="timeline-left">'+regions+'</select></label>'+
  '<button type="button" id="timeline-swap" aria-label="왼쪽과 오른쪽 지역 바꾸기" title="왼쪽과 오른쪽 지역 바꾸기">⇄</button>'+
  '<label><span class="sr">오른쪽 지역</span><select id="timeline-right">'+regions+'</select></label></div>'+
  '<label class="timeline-track"><span class="sr">문화권 줄기</span><select id="timeline-track"><option value="world">세계의 흐름</option>'+
  regions+'</select></label>'+
  '<label class="timeline-era-select"><span class="sr">시대로 이동</span><select id="timeline-era-select" aria-label="시대로 이동">'+
  timelineEras.map(([,label,,year])=>'<option value="'+year+'">'+safe(label)+'</option>').join('')+'</select></label>'+
  '<button type="button" id="timeline-life" aria-pressed="false">생활 장면</button>'+eastPortraitEntry('','timeline','동아시아 그림')+
  '<button type="button" id="timeline-compare" aria-pressed="false">같은 시대 세계</button>'+
  '<button type="button" id="timeline-pair" aria-pressed="true">한 줄기 보기</button>'+
  '<form id="timeline-find-year" class="timeline-year-form"><label class="sr" for="timeline-year-input">기준 연도</label>'+
  '<input id="timeline-year-input" required placeholder="예: 기원전 428"><button type="submit">이동</button>'+
  '<button type="button" id="timeline-exact" aria-pressed="false" title="공통 축의 표시 단위">연도별</button></form>'+
  '<button type="button" class="timeline-reigns" data-reign-open data-reign-origin="timeline" hidden></button>'+
  '<details class="timeline-link-index" hidden><summary></summary><div id="timeline-link-list"></div></details></div>'+
  '<div id="timeline-trail"></div>'+
  '<details class="timeline-credits"><summary>사진·삽화 출처</summary><div id="timeline-credits"></div></details></div>';
}
function timelineMedia(event){
 const scene=timelineScenes[event.id];
 const artifact=artifactByEvent[event.id]||cultureById.get(event.id)?.artifact;
 const photo=Object.hasOwn(artifactPhotos,artifact)?artifactPhotos[artifact]:null;
 const archive=Object.hasOwn(timelineArchivePhotos,event.id);
 if(scene)return {path:'assets/timeline/scene-'+scene[0]+'.webp',caption:scene[1],kind:'AI 복원 삽화',artifact:photo?artifact:null};
 if(!photo)return null;
 return {path:photo[0],caption:photo[1],kind:archive?'당시 사진':'관련 자료',artifact};
}
function timelineRulerLabel(id){
 const rulers=timelineRulers.get(id);
 return rulers?'<span class="timeline-ruler-tag"><span>당시 통치자</span>'+safe(rulers.label)+'</span>':'';
}
function timelineCard(event,year,active){
 const media=timelineMedia(event);
 const date=dateText(event);
 const displayDate=year!==event.year?'이어진 기록 · '+yearText(year):
  /^\d{1,2}월/.test(date)?yearText(event.year)+' · '+date:date.split(' · ')[0];
 const label=timelineLaneLabels.get(timelineArea.get(event.region))||'여러 지역';
 const activeHeading=active?' aria-current="true"':'';
 return '<li class="timeline-stop'+(active?' timeline-stop-active':'')+'" data-stop-year="'+year+'"'+activeHeading+'>'+
  '<time>'+safe(displayDate)+'</time>'+
  '<article class="timeline-trip'+(media?' timeline-trip-with-photo':'')+'">'+
  (media?'<figure class="timeline-trip-photo"'+(media.artifact?' data-timeline-photo="'+safe(media.artifact)+'"':'')+'>'+
   '<img loading="lazy" decoding="async" width="420" height="300" src="'+safe(media.path)+'" alt="'+safe(media.caption)+'">'+
   '<figcaption><small>'+media.kind+'</small><span>'+safe(media.caption)+'</span></figcaption></figure>':'')+
  '<div class="timeline-trip-content"><span class="timeline-trip-region">'+safe(label)+'</span><h4>'+safe(event.title)+'</h4>'+
  (year===event.year?timelineRulerLabel(event.id):'')+
  (timelineHasLife(event.id)?'<p>'+safe(event.detail)+'</p>':'')+
  '<div class="timeline-trip-actions"><button type="button" data-timeline-record="'+safe(event.id)+'" data-timeline-year="'+year+'">지도에서 보기 ↗</button>'+
  (timeline.comparison?'':'<button type="button" data-timeline-peer="'+year+'" aria-label="'+safe(yearText(year))+'에 다른 지역 살펴보기">같은 시대</button>')+
  '</div></div></article></li>';
}
function timelineCompareEvents(){
 const span=timelineRange(timeline.year)*(timeline.nearby?4:1);
 const start=timeline.year-Math.floor(span/2);
 const end=timeline.year+Math.floor(span/2);
 const nearest=new Map();
 for(const event of timelineEvents){
  const period=cultureById.get(event.id);
  const continuing=event.year<start||event.year>end;
  if(continuing&&(!period||period.from>timeline.year||period.to<timeline.year))continue;
  if(timeline.life&&!timelineHasLife(event.id))continue;
  const track=timelineArea.get(event.region);
  const year=continuing?timeline.year:event.year;
  const distance=Math.abs(event.year-timeline.year);
  const score=(timelineHasLife(event.id)?0:1)*span+(continuing?span/2:distance);
  if(!nearest.has(track)||score<nearest.get(track).score)nearest.set(track,{event,year,score});
 }
 return [...nearest.values()].sort((a,b)=>a.year-b.year||a.score-b.score);
}
function timelineTrailEvents(){
 if(timeline.comparison)return timelineCompareEvents();
 const chosen=timelineEvents.filter(event=>{
  if(timeline.life)return timelineHasLife(event.id)&&(timeline.track==='world'||timelineEventTracks(event).includes(timeline.track));
  if(timeline.track!=='world')return timelineEventTracks(event).includes(timeline.track);
  return timelineHasLife(event.id)||timelineFeatured.has(event.id);
 });
 // An exact map record remains reachable in the world highlights.
 const focused=byId.get(state.id);
 if(timeline.track==='world'&&!timeline.life&&focused?.year===timeline.year&&!chosen.includes(focused)){
  chosen.push(focused);
  chosen.sort((a,b)=>a.year-b.year);
 }
 return chosen.map(event=>({event,year:event.year}));
}
// A single chronological axis groups both sides into the same date ranges.
// Use consecutive positions at the transition from 1 BCE to 1 CE.
const timelinePosition=year=>year>0?year-1:year;
const timelineYear=position=>position>=0?position+1:position;
const timelinePairWidths=[4000,500,100,50,25,10];

function linksForTimelinePair({life=timeline.life}={}){
 if(timeline.left===timeline.right)return [];
 const region=event=>timelineConnectionTrack.get(event.id)||timelineArea.get(event.region);
 return timelineLinks.flatMap(link=>{
  if(life&&(!timelineHasLife(link.a.id)||!timelineHasLife(link.b.id)))return [];
  if(region(link.a)===timeline.left&&region(link.b)===timeline.right)return [{...link,left:link.a,right:link.b}];
  if(region(link.b)===timeline.left&&region(link.a)===timeline.right)return [{...link,left:link.b,right:link.a}];
  return [];
 });
}

function timelinePairEvents(links){
 const chapters=timelineEras.map(()=>new Map());
 function bandAt(year){
  const index=timelineEras.findLastIndex(([, ,from])=>from<=year);
  const from=timelinePosition(timelineEras[index][2]);
  const end=timelinePosition(timelineEras[index+1]?.[2]??endYear+1)-1;
  const width=timeline.exact?1:timelinePairWidths[index];
  const position=timelinePosition(year);
  const half=Math.floor(width/2);
  const center=from+Math.floor((position-from+half)/width)*width;
  const bands=chapters[index];
  if(!bands.has(center))bands.set(center,{
   from:timelineYear(Math.max(from,center-half)),
   to:timelineYear(Math.min(end,center-half+width-1)),
   left:[],right:[],links:[]
  });
  return bands.get(center);
 }
 for(const event of timelineEvents){
  if(timeline.life&&!timelineHasLife(event.id))continue;
  const regions=timelineEventTracks(event);
  const left=regions.includes(timeline.left),right=regions.includes(timeline.right);
  if(!left&&!right)continue;
  const band=bandAt(event.year);
  if(left)band.left.push(event);
  if(right)band.right.push(event);
 }
 for(const link of links){
  const left=bandAt(link.left.year),right=bandAt(link.right.year);
  left.links.push({link,left:link.left,right:left===right?link.right:null});
  left.left=left.left.filter(event=>event!==link.left);
  left.right=left.right.filter(event=>event!==link.left);
  right.right=right.right.filter(event=>event!==link.right);
  right.left=right.left.filter(event=>event!==link.right);
  if(left!==right)right.links.push({link,left:null,right:link.right});
 }
 const active=bandAt(timeline.year);
 return {active,chapters:chapters.map(bands=>[...bands.values()].sort((a,b)=>a.from-b.from))};
}

function timelineBandDate(from,to){
 if(from===to)return yearText(from);
 if(to<0&&from>-10000)return '기원전 '+count.format(-from)+'–'+count.format(-to)+'년';
 if(from>=1)return from+'–'+to+'년';
 return yearText(from)+'–'+yearText(to);
}

function timelinePairCard(event){
 const media=timelineMedia(event);
 const date=dateText(event);
 const shortDate=/^\d{1,2}월/.test(date)?yearText(event.year)+' · '+date:date.split(' · ')[0];
 const rulers=timelineRulers.get(event.id);
 const label=[event.title,dateText(event),rulers?.label,'지도에서 보기'].filter(Boolean).join(' · ');
 return '<button type="button" class="timeline-pair-card" data-timeline-record="'+safe(event.id)+
  '" data-timeline-year="'+event.year+'" aria-label="'+safe(label)+'">'+
  (media?'<span class="timeline-pair-image"><img loading="lazy" decoding="async" width="420" height="300" src="'+
   safe(media.path)+'" alt="'+safe(media.caption)+'"'+(media.artifact?' data-timeline-photo="'+safe(media.artifact)+'"':'')+'>'+
   '<small>'+media.kind+'</small></span>':'')+
  '<span class="timeline-pair-caption"><time>'+safe(shortDate)+'</time><strong>'+safe(event.title)+'</strong>'+
  '<span class="timeline-pair-map" aria-hidden="true">지도 ↗</span>'+timelineRulerLabel(event.id)+'</span></button>';
}

function timelinePairSide(events,side){
 const name=timelineLaneLabels.get(timeline[side]);
 if(!events.length)return '<div class="timeline-pair-side" data-side="'+side+'" aria-label="'+name+'">'+
  '<span class="timeline-pair-gap">—<span class="sr">수록된 기록 없음</span></span></div>';
 const shown=[...events].sort((a,b)=>Number(timelineHasLife(b.id))-Number(timelineHasLife(a.id))).slice(0,2)
  .sort((a,b)=>a.year-b.year);
 const more=events.filter(event=>!shown.includes(event));
 return '<div class="timeline-pair-side" data-side="'+side+'" aria-label="'+name+'">'+shown.map(timelinePairCard).join('')+
  (more.length?'<details><summary>기록 '+more.length+'개 더</summary>'+more.map(timelinePairCard).join('')+'</details>':'')+'</div>';
}

function timelineBridge({link,left,right}){
 const side=left&&right?'both':left?'left':'right';
 const other=left?link.right:link.left;
 const otherYear=yearText(other.year);
 const direction=other.year>(left??right).year?' ↓':' ↑';
 return '<div class="timeline-bridge" data-ends="'+side+'" data-kind="'+link.kind+'">'+
  (left?'<div class="timeline-bridge-left">'+timelinePairCard(left)+'</div>':'')+
  '<button class="timeline-bridge-button" type="button" data-timeline-link="'+link.id+'" aria-label="'+safe(link.title)+' · 연결 설명">'+
  '<span>'+timelineConnectionKinds[link.kind]+'</span>'+
  (side==='both'?'':'<small>'+safe(otherYear)+direction+'</small>')+'</button>'+
  (right?'<div class="timeline-bridge-right">'+timelinePairCard(right)+'</div>':'')+'</div>';
}

function timelinePairMarkup(links){
 const {chapters,active}=timelinePairEvents(links);
 return chapters.map((bands,index)=>{
  if(!bands.length)return '';
  const [id,label]=timelineEras[index];
  return '<section class="timeline-pair-chapter" data-timeline-chapter="'+id+'"><h3>'+label+'</h3>'+
   '<ol class="timeline-pair-spine">'+bands.map(band=>{
    const current=band===active?' aria-current="true"':'';
    const {from,to,left,right,links}=band;
    const ordinary=left.length||right.length||!links.length;
    return '<li class="timeline-pair-band"'+current+' data-pair-from="'+from+'" data-pair-to="'+to+'">'+
     '<div class="timeline-pair-date"><time>'+safe(timelineBandDate(from,to))+'</time></div>'+
     (links.length?'<div class="timeline-bridge-list">'+links.map(timelineBridge).join('')+'</div>':'')+
     (ordinary?'<div class="timeline-pair-records">'+timelinePairSide(left,'left')+timelinePairSide(right,'right')+'</div>':'')+'</li>';
   }).join('')+'</ol></section>';
 }).join('');
}

function showTimelineConnection(link,button=null){
 timelineConnectionReturn={
  scroll:dialog.scrollTop,
  origin:button?.closest('.timeline-bridge')?.closest('.timeline-pair-band')?.dataset.pairFrom,
  indexOpen:$('.timeline-link-index').open
 };
 const endpoint=(event,side)=>{
  const media=timelineMedia(event);
  return '<section class="timeline-connection-end"><span>'+safe(timelineLaneLabels.get(timeline[side]))+'</span>'+
   (media?'<figure><img src="'+safe(media.path)+'" alt="'+safe(media.caption)+'"><figcaption>'+safe(media.kind)+'</figcaption></figure>':'')+
   '<time>'+safe(dateText(event))+'</time><h3>'+safe(event.title)+'</h3>'+timelineRulerDetails(event.id)+
   '<button type="button" data-timeline-record="'+safe(event.id)+'" data-timeline-year="'+event.year+'">지도에서 보기 ↗</button>'+
   (link.left.year===link.right.year?'':'<button type="button" data-timeline-link-year="'+event.year+'">이 연도의 연결 보기</button>')+'</section>';
 };
 showPanel('두 지역의 연결','<div class="timeline-connection-detail" data-kind="'+link.kind+'">'+
  '<button type="button" class="timeline-life-open" data-timeline-link-back="'+link.id+'">‹ 타임라인으로</button>'+
  '<p class="timeline-connection-kind">'+timelineConnectionKinds[link.kind]+'</p><h3>'+safe(link.title)+'</h3>'+
  '<p>'+safe(link.detail)+'</p>'+
  '<div class="timeline-connection-ends">'+endpoint(link.left,'left')+endpoint(link.right,'right')+'</div>'+
  '<div class="modal-actions">'+link.refs.map(ref=>sourceLink(timelineConnectionSources[ref])).join('')+'</div></div>');
}

function returnFromTimelineConnection(id){
 const {scroll,origin,indexOpen}=timelineConnectionReturn;
 showPanel('타임라인',timelineControls());
 renderTimeline();
 $('.timeline-link-index').open=indexOpen;
 dialog.scrollTop=scroll;
 const buttons=[...document.querySelectorAll('[data-timeline-link]')];
 const button=buttons.find(el=>el.dataset.timelineLink===id&&el.closest('.timeline-pair-band')?.dataset.pairFrom===origin);
 button?.focus({preventScroll:true});
 timelineConnectionReturn=null;
}

function renderTimeline({scroll=false,focus=false}={}){
 const nodes=timeline.paired?[]:timelineTrailEvents();
 const links=timeline.paired?linksForTimelinePair():[];
 const indexLinks=timeline.paired&&timeline.life?linksForTimelinePair({life:false}):links;
 const index=$('.timeline-link-index');
 index.hidden=!indexLinks.length;
 index.querySelector('summary').textContent='연결 '+indexLinks.length+'개';
 $('#timeline-link-list').innerHTML=indexLinks.map(link=>
  '<button type="button" data-timeline-link="'+link.id+'">'+safe(link.title)+'</button>').join('');
 const era=timelineEraFor(timeline.year);
 const eraNav=$('.timeline-eras');
 for(const button of eraNav.querySelectorAll('[data-timeline-era]')){
  button.setAttribute('aria-pressed',Number(button.dataset.timelineEra)===era[3]);
 }
 $('#timeline-year-input').value=timeline.year<0?'기원전 '+Math.abs(timeline.year):timeline.year;
 const tools=$('.timeline-tools');
 const reignButton=tools.querySelector('.timeline-reigns');
 const hasKorea=timeline.paired?[timeline.left,timeline.right].includes('korea'):
  timeline.track==='korea'||timeline.track==='world'||timeline.comparison;
 const reignLabel=koreanReignShortcut(timeline.year);
 reignButton.hidden=!hasKorea;
 reignButton.textContent=reignLabel?'한반도 · '+reignLabel+' ↗':'한반도 왕계 ↗';
 reignButton.setAttribute('aria-label',yearText(timeline.year)+' 한국 왕계');
 tools.dataset.paired=timeline.paired;
 $('#timeline-left').value=timeline.left;
 const exact=$('#timeline-exact');
 exact.setAttribute('aria-pressed',timeline.exact);
 exact.textContent=timeline.exact?'기간별':'연도별';
 $('#timeline-right').value=timeline.right;
 $('#timeline-track').value=timeline.track;
 const pair=$('#timeline-pair');
 pair.setAttribute('aria-pressed',timeline.paired);
 pair.textContent=timeline.paired?'한 줄기 보기':'두 지역 비교';
 $('#timeline-era-select').value=era[3];
 $('#timeline-life').setAttribute('aria-pressed',timeline.life);
 const compare=$('#timeline-compare');
 compare.setAttribute('aria-pressed',timeline.comparison);
 compare.textContent=timeline.comparison?'긴 줄기 보기':'같은 시대 세계';
 const closest=nodes.reduce((best,node)=>{
  if(!best)return node;
  return Math.abs(node.year-timeline.year)<Math.abs(best.year-timeline.year)?node:best;
 },null);
 if(timeline.paired){
  $('#timeline-trail').className='timeline-pair-trail';
  $('#timeline-trail').innerHTML=timelinePairMarkup(links);
 }else if(timeline.comparison){
  $('#timeline-trail').className='';
  const span=timelineRange(timeline.year)*(timeline.nearby?4:1);
  $('#timeline-trail').innerHTML='<section class="timeline-compare-chapter" tabindex="-1"><h3>'+safe(yearText(timeline.year))+' 무렵의 세계</h3>'+
   '<p class="timeline-compare-range">기준 연도 앞뒤 '+count.format(Math.floor(span/2))+'년</p>'+
   (nodes.length?'<ol class="timeline-spine">'+nodes.map(node=>timelineCard(node.event,node.year,node===closest)).join('')+'</ol>':
    '<p>이 범위에 등록된 기록이 없어요.</p>')+
   '<button type="button" class="timeline-life-open" id="timeline-nearby" aria-pressed="'+timeline.nearby+'">'+
   (timeline.nearby?'가까운 시기로 좁히기':'앞뒤 시대까지 넓히기')+'</button></section>';
 }else{
  $('#timeline-trail').className='';
  $('#timeline-trail').innerHTML=timelineEras.map(([id,label,from,,date],index)=>{
   const end=timelineEras[index+1]?.[2]||endYear+1;
   const chapter=nodes.filter(node=>node.year>=from&&node.year<end);
   if(!chapter.length)return '';
   return '<section class="timeline-chapter" data-timeline-chapter="'+id+'"><header>'+
    '<img src="assets/timeline/'+id+'.webp" width="64" height="55" alt="" loading="lazy">'+
    '<div><p>'+date+'</p><h3>'+label+'</h3></div></header><ol class="timeline-spine">'+
    chapter.map(node=>timelineCard(node.event,node.year,node===closest)).join('')+'</ol></section>';
  }).join('')||'<p class="timeline-no-scenes">이 문화권에는 아직 등록된 생활 장면이 없어요.</p>';
 }
 const used=[...new Set([...$('#timeline-trail').querySelectorAll('[data-timeline-photo]')].map(figure=>figure.dataset.timelinePhoto))];
 $('#timeline-credits').innerHTML='<p>AI 복원 삽화는 알려진 환경과 물건을 토대로 당시 생활을 그린 장면입니다.</p>'+
  used.map(id=>{
   const [,caption,author,original,license,licenseUrl]=artifactPhotos[id];
   return '<p>'+safe(caption)+' · '+sourceLink([author,original])+' · '+sourceLink([license,licenseUrl])+' · 웹 표시용 크기 조정</p>';
  }).join('');
 requestAnimationFrame(()=>{
  if(!eraNav.isConnected)return;
  const chosen=eraNav.querySelector('[aria-pressed="true"]');
  eraNav.scrollLeft=chosen.offsetLeft-eraNav.clientWidth/2+chosen.offsetWidth/2;
  if(scroll){
   const target=timeline.paired?$('.timeline-pair-band[aria-current="true"]'):
    timeline.comparison?$('.timeline-compare-chapter'):
    $('.timeline-stop-active')||$('[data-timeline-chapter="'+era[0]+'"]');
   if(!target)return;
   const headingHeight=dialog.querySelector('.dialog-head').offsetHeight;
   const toolbarHeight=$('.timeline-tools').offsetHeight;
   const top=target.getBoundingClientRect().top-dialog.getBoundingClientRect().top;
   dialog.scrollTop+=top-headingHeight-toolbarHeight-17;
   if(focus)target.focus({preventScroll:true});
  }
 });
}
function showParallelTimeline({scroll=true,...options}={}){
 const restored=timeline.resume?.year===state.year&&timeline.resume?.id===state.id;
 if(!restored){
  timeline.year=state.year;
  timeline.comparison=false;
  timeline.nearby=false;
 }
 Object.assign(timeline,options);
 showPanel('타임라인',timelineControls());
 renderTimeline({scroll});
}
function visibleTimelineYear(){
 const lowerEdge=$('.timeline-tools').getBoundingClientRect().bottom;
 const active=$('.timeline-pair-band[aria-current="true"]');
 if(active){
  const top=active.getBoundingClientRect().top;
  if(top>=lowerEdge-8&&top<=lowerEdge+28)return timeline.year;
 }
 const band=[...document.querySelectorAll('.timeline-pair-band')].find(row=>row.getBoundingClientRect().bottom>lowerEdge+4);
 if(!band)return timeline.year;
 const from=Number(band.dataset.pairFrom),to=Number(band.dataset.pairTo);
 return Math.max(from,Math.min(to,timeline.year));
}
function visitTimelineRecord(event,year){
 if(timeline.paired)timeline.year=year;
 const region=areaTrack.get(event.region)?.id||'east';
 Object.assign(state,{
  focus:region,region,tour:null,returnTo:null,icePlace:null,northernTopic:null,northernView:'overview',
  koreaTheme:null,gojoseonWide:false,timelineRecord:{id:event.id,year}
 });
 warFocus=null;
 mediaJourney=null;
 setPlaying(false);
 setRecordPanel(false);
 timeMode=isIceYear(year)?'ice':'fine';
 fineRange=fineWindow(year);
 if(dialog.open)dialog.close();
 selectYear(year,{event,locate:event.id});
 showExpandedRecord(event.id,{showPhoto:false});
 timeline.resume={year,id:event.id};
}
$('#open-parallel-timeline').addEventListener('click',()=>showParallelTimeline());
dialog.addEventListener('click',event=>{
 const button=event.target.closest('button');
 if(!button)return;
 const data=button.dataset;
 if(data.timelineLifeYear){
  showParallelTimeline({year:Number(data.timelineLifeYear),paired:false,life:true,comparison:true,nearby:false,scroll:true});
  return;
 }
 if(data.timelineLinkBack){
  returnFromTimelineConnection(data.timelineLinkBack);
  return;
 }
 if(data.timelineLinkYear){
  showParallelTimeline({year:Number(data.timelineLinkYear),life:false});
  timelineConnectionReturn=null;
  return;
 }
 if(!button.closest('.timeline-panel,.timeline-connection-detail'))return;
 if(data.timelineRecord){
  visitTimelineRecord(byId.get(data.timelineRecord),Number(data.timelineYear));
  return;
 }
 if(data.timelineLink){
  const link=linksForTimelinePair({life:false}).find(item=>item.id===data.timelineLink);
  if(link)showTimelineConnection(link,button);
  return;
 }
 if(data.timelineEra){
  timeline.year=Number(data.timelineEra);
  renderTimeline({scroll:true});
 }else if(data.timelinePeer){
  timeline.year=Number(data.timelinePeer);
  timeline.comparison=true;
  timeline.nearby=false;
  renderTimeline({scroll:true,focus:true});
 }else if(button.id==='timeline-pair'){
  if(timeline.paired)timeline.year=visibleTimelineYear();
  timeline.paired=!timeline.paired;
  timeline.comparison=false;
  renderTimeline({scroll:true});
 }else if(button.id==='timeline-exact'){
  timeline.year=visibleTimelineYear();
  timeline.exact=!timeline.exact;
  renderTimeline({scroll:true});
 }else if(button.id==='timeline-swap'){
  timeline.year=visibleTimelineYear();
  [timeline.left,timeline.right]=[timeline.right,timeline.left];
  renderTimeline({scroll:true});
 }else if(button.id==='timeline-compare'){
  timeline.comparison=!timeline.comparison;
  timeline.nearby=false;
  renderTimeline({scroll:true});
 }else if(button.id==='timeline-nearby'){
  timeline.nearby=!timeline.nearby;
  renderTimeline({scroll:true,focus:true});
 }else if(button.id==='timeline-life'){
  if(timeline.paired)timeline.year=visibleTimelineYear();
  timeline.life=!timeline.life;
  renderTimeline({scroll:timeline.paired});
 }
});
dialog.addEventListener('change',event=>{
 if(event.target.id==='timeline-track'){
  timeline.track=event.target.value;
  timeline.comparison=false;
  renderTimeline();
 }else if(event.target.id==='timeline-left'||event.target.id==='timeline-right'){
  timeline.year=visibleTimelineYear();
  const side=event.target.id==='timeline-left'?'left':'right';
  timeline[side]=event.target.value;
  renderTimeline({scroll:true});
 }else if(event.target.id==='timeline-era-select'){
  timeline.year=Number(event.target.value);
  renderTimeline({scroll:true});
 }
});
dialog.addEventListener('input',event=>{
 if(event.target.id==='timeline-year-input')event.target.setCustomValidity('');
});
dialog.addEventListener('submit',event=>{
 if(event.target.id!=='timeline-find-year')return;
 event.preventDefault();
 const input=$('#timeline-year-input');
 const year=parseYear(input.value);
 if(!Number.isInteger(year)||year===0||year<startYear||year>endYear){
  input.setCustomValidity('약 5만 년 전부터 '+endYear+'년 사이의 연도를 입력해 주세요.');
  input.reportValidity();
  return;
 }
 timeline.year=year;
 renderTimeline({scroll:true});
});
if(atlasParams.get('timeline')==='1')window.addEventListener('DOMContentLoaded',()=>{
 const track=atlasParams.get('track'),left=atlasParams.get('left'),right=atlasParams.get('right');
 const comparison=atlasParams.get('compare')==='1';
 const paired=Boolean(left||right)||(!track&&!comparison);
 showParallelTimeline({
  paired,exact:atlasParams.get('scale')==='year',
  left:timelineLaneLabels.has(left)?left:'europe',right:timelineLaneLabels.has(right)?right:'korea',
  track:timelineLaneLabels.has(track)?track:'world',
  life:atlasParams.get('life')==='1',
  comparison:comparison&&!paired
 });
 const requested=atlasParams.get('link');
 const linked=requested&&paired&&linksForTimelinePair({life:false}).find(link=>link.id===requested);
 if(linked){
  // Let the timeline settle so Back returns to the selected year.
  requestAnimationFrame(()=>showTimelineConnection(linked));
 }
},{once:true});
