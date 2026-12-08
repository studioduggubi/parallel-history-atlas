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
const timeline = {year:null,track:'world',life:false,comparison:false,nearby:false,resume:null};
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
 return '<div class="timeline-panel"><nav class="timeline-eras" aria-label="시대 선택">'+tiles+'</nav>'+
  '<div class="timeline-tools">'+
  '<label class="timeline-track"><span class="sr">문화권 줄기</span><select id="timeline-track"><option value="world">세계의 흐름</option>'+
  timelineLanes.map(([id,label])=>'<option value="'+id+'">'+label+'</option>').join('')+'</select></label>'+
  '<label class="timeline-era-select"><span class="sr">시대로 이동</span><select id="timeline-era-select" aria-label="시대로 이동">'+
  timelineEras.map(([,label,,year])=>'<option value="'+year+'">'+safe(label)+'</option>').join('')+'</select></label>'+
  '<button type="button" id="timeline-life" aria-pressed="false">생활 장면</button>'+
  '<button type="button" id="timeline-compare" aria-pressed="false">같은 시대 세계</button>'+
  '<form id="timeline-find-year" class="timeline-year-form"><label class="sr" for="timeline-year-input">기준 연도</label>'+
  '<input id="timeline-year-input" required placeholder="예: 기원전 428"><button type="submit">이동</button></form></div>'+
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
function renderTimeline({scroll=false,focus=false}={}){
 const nodes=timelineTrailEvents();
 const era=timelineEraFor(timeline.year);
 const eraNav=$('.timeline-eras');
 for(const button of eraNav.querySelectorAll('[data-timeline-era]')){
  button.setAttribute('aria-pressed',Number(button.dataset.timelineEra)===era[3]);
 }
 $('#timeline-year-input').value=timeline.year<0?'기원전 '+Math.abs(timeline.year):timeline.year;
 $('#timeline-track').value=timeline.track;
 $('#timeline-era-select').value=era[3];
 $('#timeline-life').setAttribute('aria-pressed',timeline.life);
 const compare=$('#timeline-compare');
 compare.setAttribute('aria-pressed',timeline.comparison);
 compare.textContent=timeline.comparison?'긴 줄기 보기':'같은 시대 세계';
 const closest=nodes.reduce((best,node)=>{
  if(!best)return node;
  return Math.abs(node.year-timeline.year)<Math.abs(best.year-timeline.year)?node:best;
 },null);
 if(timeline.comparison){
  const span=timelineRange(timeline.year)*(timeline.nearby?4:1);
  $('#timeline-trail').innerHTML='<section class="timeline-compare-chapter" tabindex="-1"><h3>'+safe(yearText(timeline.year))+' 무렵의 세계</h3>'+
   '<p class="timeline-compare-range">기준 연도 앞뒤 '+count.format(Math.floor(span/2))+'년</p>'+
   (nodes.length?'<ol class="timeline-spine">'+nodes.map(node=>timelineCard(node.event,node.year,node===closest)).join('')+'</ol>':
    '<p>이 범위에 등록된 기록이 없어요.</p>')+
   '<button type="button" class="timeline-life-open" id="timeline-nearby" aria-pressed="'+timeline.nearby+'">'+
   (timeline.nearby?'가까운 시기로 좁히기':'앞뒤 시대까지 넓히기')+'</button></section>';
 }else{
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
   const target=timeline.comparison?$('.timeline-compare-chapter'):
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
function visitTimelineRecord(event,year){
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
  showParallelTimeline({year:Number(data.timelineLifeYear),life:true,comparison:true,nearby:false,scroll:true});
  return;
 }
 if(!button.closest('.timeline-panel'))return;
 if(data.timelineRecord){
  visitTimelineRecord(byId.get(data.timelineRecord),Number(data.timelineYear));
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
 }else if(button.id==='timeline-compare'){
  timeline.comparison=!timeline.comparison;
  timeline.nearby=false;
  renderTimeline({scroll:true});
 }else if(button.id==='timeline-nearby'){
  timeline.nearby=!timeline.nearby;
  renderTimeline({scroll:true,focus:true});
 }else if(button.id==='timeline-life'){
  timeline.life=!timeline.life;
  renderTimeline();
 }
});
dialog.addEventListener('change',event=>{
 if(event.target.id==='timeline-track'){
  timeline.track=event.target.value;
  timeline.comparison=false;
  renderTimeline();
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
 const track=atlasParams.get('track');
 showParallelTimeline({
  track:timelineLaneLabels.has(track)?track:'world',
  life:atlasParams.get('life')==='1',
  comparison:atlasParams.get('compare')==='1'
 });
},{once:true});
