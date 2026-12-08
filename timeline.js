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
 'hun','ottoman','gut','tawan','tonga-lapaha','timbuktu-sankore','goj-early','gogu-daling','bal-high','jang',
 'hongshan-jade','borobudur','charl','maya','tumu-1449','ulugh-beg-tables','vijayanagara-1443','melaka-midcentury'
]);
const timelineTopicIcons = new Set(['state','war','trade','knowledge','rights','society','science']);
const timeline = {year:null,width:null,mobilePeriod:1,resume:null};
const timelineLaneLabels = new Map(timelineLanes.map(([id,label])=>[id,label]));
const timelineArea = new Map(timelineLanes.flatMap(([id,,areas])=>areas.map(area=>[area,id])));
const timelineRecords = new Map(timelineLanes.map(([id])=>[id,[]]));
for(const event of byId.values()){
 const primary=timelineArea.get(event.region);
 const lanes=new Set([primary,...(timelineRelatedRegions[event.id]||[])]);
 for(const id of lanes)timelineRecords.get(id)?.push(event);
}

// Use consecutive positions across the transition from 1 BCE to 1 CE.
const timelinePosition=year=>year>0?year-1:year;
const timelineYear=position=>position>=0?position+1:position;
const timelineLimit=position=>Math.max(startYear,Math.min(timelinePosition(endYear),position));
const timelineWidth=year=>year<=-12000?2000:year<=-3000?500:year<0?200:year<1300?100:year<1900?50:10;
const timelineEraAt=year=>timelineEras.findLast(([, ,start])=>start<=year);
function timelineRangeText(from,to){
 if(from===to)return yearText(from);
 if(to<0)return '기원전 '+count.format(-from)+'–'+count.format(-to)+'년';
 if(from>0)return from+'–'+to+'년';
 return yearText(from)+'–'+yearText(to);
}
function timelinePeriods(){
 const from=timelinePosition(timeline.year)-Math.floor(timeline.width/2);
 return [-1,0,1].map(offset=>{
  const first=from+offset*timeline.width;
  const last=first+timeline.width-1;
  return first>timelinePosition(endYear)||last<startYear?null:[timelineYear(timelineLimit(first)),timelineYear(timelineLimit(last))];
 });
}
function timelineControls(){
 const tiles=timelineEras.map(([id,label,,year,date])=>
  '<button class="timeline-era-button" type="button" data-timeline-era="'+year+'">'+
  '<img src="assets/timeline/'+id+'.webp" width="512" height="512" alt="" decoding="async">'+
  '<span><strong>'+label+'</strong><small>'+date+'</small></span></button>').join('');
 const widths=[10,20,50,100,200,500,1000,2000,5000].map(width=>
  '<option value="'+width+'">한 칸 '+count.format(width)+'년</option>').join('');
 return '<div class="timeline-panel"><nav class="timeline-eras" aria-label="시대 선택">'+tiles+'</nav>'+
  '<div class="timeline-tools">'+
  '<div class="timeline-step" aria-label="기준 연도 이동"><button type="button" data-timeline-step="-1" aria-label="이전 구간">‹</button>'+
  '<output id="timeline-current" aria-live="polite"></output><button type="button" data-timeline-step="1" aria-label="다음 구간">›</button></div>'+
  '<form id="timeline-find-year" class="timeline-year-form"><label class="sr" for="timeline-year-input">기준 연도</label>'+
  '<input id="timeline-year-input" required placeholder="예: 기원전 428"><button type="submit">이동</button></form>'+
  '<label class="timeline-width"><span class="sr">한 칸의 기간</span><select id="timeline-width">'+widths+'</select></label></div>'+
  '<div class="timeline-board"><div id="timeline-ruler" class="timeline-ruler" role="group" aria-label="공통 시간축"></div>'+
  '<div id="timeline-rows"></div></div>'+
  '<details class="timeline-credits"><summary>사진·삽화 출처</summary><div id="timeline-credits"></div></details></div>';
}
function timelineEntries(lane,range){
 if(!range)return [];
 const [from,to]=range;
 const middle=(timelinePosition(from)+timelinePosition(to))/2;
 return timelineRecords.get(lane).flatMap(event=>{
  if(event.year>=from&&event.year<=to)return [{event,year:event.year}];
  const period=cultureById.get(event.id);
  if(!period||period.from>to||period.to<from)return [];
  const year=Math.max(from,period.from,Math.min(timeline.year,to,period.to));
  return [{event,year,continuing:true}];
 }).sort((a,b)=>{
  const rank=entry=>Object.hasOwn(timelineScenes,entry.event.id)||Object.hasOwn(timelineArchivePhotos,entry.event.id)
   ?0:timelineFeatured.has(entry.event.id)?1:entry.continuing?3:2;
  return rank(a)-rank(b)||Math.abs(timelinePosition(a.year)-middle)-Math.abs(timelinePosition(b.year)-middle);
 });
}
function timelineCard({event,year,continuing},lane){
 const artifact=artifactByEvent[event.id]||cultureById.get(event.id)?.artifact;
 const photo=Object.hasOwn(artifactPhotos,artifact)?artifactPhotos[artifact]:null;
 const scene=timelineScenes[event.id];
 const archive=Object.hasOwn(timelineArchivePhotos,event.id);
 const topic=timelineTopicIcons.has(event.topic)?event.topic:'global';
 const path=scene?'assets/timeline/scene-'+scene[0]+'.webp':photo?.[0]||'assets/timeline/topic-'+topic+'.webp';
 const caption=scene?.[1]||photo?.[1]||'';
 const kind=scene?'AI 복원 삽화':archive?'당시 사진':photo?'관련 자료':'';
 const fullDate=dateText(event);
 const date=safe(/^\d{1,2}월/.test(fullDate)?yearText(event.year)+' · '+fullDate:fullDate.split(' · ')[0]);
 const linked=timelineRelatedRegions[event.id]?.filter(id=>id!==lane).map(id=>timelineLaneLabels.get(id));
 return '<button type="button" class="timeline-event'+(scene||archive?' timeline-event-scene':'')+
  '" data-timeline-record="'+safe(event.id)+'" data-timeline-year="'+year+'"'+
  (photo?' data-timeline-photo="'+safe(artifact)+'"':'')+
  ' aria-label="'+safe(event.title)+' · '+safe(fullDate)+(kind?' · '+kind+' · '+safe(caption):'')+' · 지도에서 보기">'+
  '<span class="timeline-event-image"><img loading="lazy" decoding="async" width="100" height="76" src="'+safe(path)+'" alt="'+safe(caption)+'">'+
  (scene||archive?'<small>'+kind+'</small>':'')+'</span>'+
  '<span class="timeline-event-copy"><time>'+date+(continuing?' · 이 구간에도 이어짐':'')+'</time><strong>'+safe(event.title)+'</strong>'+
  (linked?.length?'<small class="timeline-shared">↔ '+linked.map(safe).join('·')+'</small>':'')+'</span><span class="timeline-arrow" aria-hidden="true">↗</span></button>';
}
function timelineCell(lane,range,index){
 const entries=timelineEntries(lane,range);
 let markup='<span class="timeline-empty">수록된 기록 없음</span>';
 if(entries.length){
  const byYear=(a,b)=>a.year-b.year;
  markup=entries.slice(0,2).sort(byYear).map(entry=>timelineCard(entry,lane)).join('');
  if(entries.length>2){
   markup+='<details class="timeline-more"><summary>기록 '+(entries.length-2)+'개 더 보기</summary>'+
    entries.slice(2).sort(byYear).map(entry=>timelineCard(entry,lane)).join('')+'</details>';
  }
 }
 return '<div class="timeline-cell" data-period="'+index+'">'+(range?markup:'')+'</div>';
}
function setTimelineMobilePeriod(index){
 timeline.mobilePeriod=index;
 $('.timeline-board').dataset.activePeriod=index;
 for(const control of document.querySelectorAll('[data-timeline-period]')){
  control.setAttribute('aria-pressed',Number(control.dataset.timelinePeriod)===index);
 }
}
function renderTimeline(){
 const current=timelineEraAt(timeline.year);
 const periods=timelinePeriods();
 for(const button of document.querySelectorAll('[data-timeline-era]')){
  button.setAttribute('aria-pressed',Number(button.dataset.timelineEra)===current[3]);
 }
 $('#timeline-current').textContent=yearText(timeline.year);
 $('#timeline-year-input').value=timeline.year<0?'기원전 '+Math.abs(timeline.year):timeline.year;
 $('#timeline-width').value=timeline.width;
 $('[data-timeline-step="-1"]').disabled=timeline.year===startYear;
 $('[data-timeline-step="1"]').disabled=timeline.year===endYear;
 $('#timeline-ruler').innerHTML='<span class="timeline-lane-key">지역</span>'+periods.map((range,index)=>
  '<button type="button" data-timeline-period="'+index+'"'+(range?'':' disabled')+'>'+
  (range?timelineRangeText(...range):'—')+'</button>').join('');
 $('#timeline-rows').innerHTML=timelineLanes.map(([id,label])=>
  '<section class="timeline-row" aria-label="'+label+'"><h3>'+label+'</h3>'+periods.map((range,index)=>timelineCell(id,range,index)).join('')+'</section>'
 ).join('');
 const used=[...new Set([...document.querySelectorAll('[data-timeline-photo]')].map(button=>button.dataset.timelinePhoto))];
 $('#timeline-credits').innerHTML='<p>시대 삽화와 사건 유형 표식은 AI로 제작했습니다. AI 복원 삽화의 인물과 구도는 생활상을 보여 주기 위해 재구성했습니다.</p>'+
  used.map(id=>{
   const [,caption,author,original,license,licenseUrl]=artifactPhotos[id];
   return '<p>'+safe(caption)+' · '+sourceLink([author,original])+' · '+sourceLink([license,licenseUrl])+' · 웹 표시용 크기 조정</p>';
  }).join('');
 setTimelineMobilePeriod(periods[timeline.mobilePeriod]?timeline.mobilePeriod:1);
}
function showParallelTimeline(){
 const restored=timeline.resume?.year===state.year&&timeline.resume?.id===state.id;
 if(!restored){
  timeline.year=state.year;
  timeline.width=timelineWidth(state.year);
  timeline.mobilePeriod=1;
 }
 showPanel('타임라인',timelineControls());
 renderTimeline();
 const rail=$('.timeline-eras');
 requestAnimationFrame(()=>{
  const chosen=rail.querySelector('[aria-pressed="true"]');
  if(rail.isConnected&&chosen)rail.scrollLeft=chosen.offsetLeft-rail.clientWidth/2+chosen.offsetWidth/2;
 });
}
function setTimelineYear(year,width=timeline.width){
 timeline.year=year;
 timeline.width=width;
 timeline.mobilePeriod=1;
 renderTimeline();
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
$('#open-parallel-timeline').addEventListener('click',showParallelTimeline);
dialog.addEventListener('click',event=>{
 const button=event.target.closest('button');
 if(!button||!button.closest('.timeline-panel'))return;
 const data=button.dataset;
 if(data.timelineEra)setTimelineYear(Number(data.timelineEra),timelineWidth(Number(data.timelineEra)));
 if(data.timelineStep){
  const next=timelineLimit(timelinePosition(timeline.year)+Number(data.timelineStep)*timeline.width);
  setTimelineYear(timelineYear(next));
 }
 if(data.timelinePeriod!==undefined)setTimelineMobilePeriod(Number(data.timelinePeriod));
 if(data.timelineRecord)visitTimelineRecord(byId.get(data.timelineRecord),Number(data.timelineYear));
});
dialog.addEventListener('change',event=>{
 if(event.target.id==='timeline-width')setTimelineYear(timeline.year,Number(event.target.value));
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
 setTimelineYear(year,timelineWidth(year));
});
if(atlasParams.get('timeline')==='1')window.addEventListener('DOMContentLoaded',showParallelTimeline,{once:true});
