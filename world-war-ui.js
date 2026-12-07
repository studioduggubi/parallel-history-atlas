let warFocus=null;
function activeWar(){
 const campaign=warFocus&&warCampaigns[warFocus.id];
 return !state.tour&&campaign&&state.year>=campaign.start&&state.year<=campaign.end?campaign:null;
}
function showWars(id,year){
 if(!id){
  const cards=Object.entries(warCampaigns).map(([key,campaign])=>
   '<button type="button" class="ice-stop" data-war-id="'+key+'" data-war-year="'+campaign.defaultYear+'"><strong>'+safe(campaign.name)+'</strong><span>'+
   campaign.start+'~'+campaign.end+'년 · 전쟁과 전후 처리</span></button>').join('');
  showPanel('두 차례 세계대전','<div class="trail-link">'+cards+'</div>');
  return;
 }
 const campaign=warCampaigns[id];
 year??=activeWar()&&warFocus.id===id?state.year:campaign.defaultYear;
 const years=Array.from({length:campaign.end-campaign.start+1},(_,index)=>campaign.start+index);
 const [title,ids]=warYears[year];
 const films=filmsForWar(id).filter(work=>work.from<=year&&work.to>=year);
 const yearButtons=years.map(y=>'<button type="button" data-war-open="'+id+'" data-war-preview="'+y+'" aria-pressed="'+(year===y)+'">'+y+'년</button>').join('');
 const refs=id==='1'?[campaign.source]:[campaign.source,'warPoland','warNazi','warPacific','warKorea'];
 const guide='<details><summary>영토와 점령지 자료 읽기</summary><p>색은 연도별 세력권의 근사치입니다. 한 해 안에서 전선이 움직이고 점령 행정도 달라졌기 때문에 지도와 사건의 월일이 다를 수 있습니다. 국가·식민지·점령지를 원자료에서 같은 색으로 묶는 경우가 있습니다.</p><p>'+
  refs.map(key=>sourceLink(sources[key])).join(' · ')+'</p></details>';
 showPanel(campaign.name,'<div class="modal-actions war-years">'+yearButtons+'</div>'+
  '<h3>'+year+'년 · '+safe(title)+'</h3><div class="modal-actions"><button type="button" data-war-id="'+id+'" data-war-year="'+year+'">이 연도의 영토 보기</button><button type="button" data-war-chooser>두 전쟁 고르기</button></div>'+
  '<div class="record-list">'+ids.map(key=>record(byId.get(key))).join('')+'</div>'+
  '<h3>이 해를 배경으로 한 작품</h3>'+
  (films.length?mediaGroupsHtml(films):'<p>아래에서 이 전쟁을 다룬 작품 전체를 볼 수 있어요.</p>')+
  '<div class="modal-actions"><button type="button" data-war-screen="'+id+'" data-war-preview="'+year+'">'+year+'년 작품 더 찾기</button>'+
  '<button type="button" data-war-films="'+id+'">이 전쟁의 작품 전체 보기</button></div>'+guide);
}
function visitWar(id,year,theater=warFocus?.theater||'europe',event=null){
 const campaign=warCampaigns[id];
 if(!campaign||!Number.isInteger(year)||year<campaign.start||year>campaign.end)return;
 if(!Object.hasOwn(warTheaters,theater))theater='europe';
 const center=Boolean(event)||!activeWar()||warFocus.id!==id||warFocus.theater!==theater;
 if(dialog.open)dialog.close();
 setPlaying(false);
 state.tour=null;
 state.returnTo=null;
 state.icePlace=null;
 state.northernTopic=null;
 state.koreaTheme=null;
 state.northernView='atlas';
 state.region=state.focus='all';
 mediaJourney=null;
 warFocus={id,theater};
 timeMode='war';
 setRecordPanel(false);
 selectYear(year,{center,event,locate:event?.id});
}
function showWarFilms(id){
 const campaign=warCampaigns[id];
 showContextMedia(null,false,{war:id,wholeWar:true,year:activeWar()&&warFocus.id===id?state.year:campaign.defaultYear,title:campaign.name});
}
function warRows(){
 const [,ids]=warYears[state.year];
 const preferred=warFocus.theater;
 const rank=event=>{
  if(event.region==='kr')return preferred==='pacific'?0:1;
  if(preferred==='europe')return ['eu','gl'].includes(event.region)?0:1;
  if(preferred==='africa')return ['af','wa','an'].includes(event.region)?0:1;
  return ['ea','jp','oc','se'].includes(event.region)?0:1;
 };
 const selected=byId.get(state.id);
 const eventsAtYear=[...new Set([...ids.map(id=>byId.get(id)),...(selected?[selected]:[])])];
 return eventsAtYear.sort((a,b)=>rank(a)-rank(b)).map((event,index)=>({
  event,key:event.region==='kr'?'kr':areaTrack.get(event.region).id,badge:event.region==='kr'?'한':String(index+1)
 }));
}
function renderWarControls(){
 const war=activeWar();

 $('#war-key').hidden=!war;
 $('#war-key').textContent=warFocus?.id==='1'?'주황 동맹국 · 청록 협상국':'붉은색 추축국 · 점선 점령지';
 $('#war-controls').hidden=!war;
 $('#war-exit').hidden=!war;
 $('#open-wars').setAttribute('aria-pressed',Boolean(war));
 $('#open-wars').textContent=war?'전쟁 기록':'세계대전';
 document.querySelectorAll('[data-war-theater]').forEach(button=>
  button.setAttribute('aria-pressed',button.dataset.warTheater===warFocus?.theater));
}
function renderWarRecordLinks(){
 const war=activeWar();
 for(const [selector,direction,label] of [['#prev',-1,'전년'],['#next',1,'다음 해']]){
  const year=state.year+direction;
  const summary=year>=war.start&&year<=war.end?{name:warYears[year][0]}:null;
  setEraButton(selector,summary,label);
  if(!summary)$(selector).querySelector('strong').textContent=direction<0?'첫해':'마지막 해';
 }
 setEraButton('#open-chapters',{name:warYears[state.year][0]},war.name+' · '+state.year+'년');
 $('#compare-more').innerHTML='<button type="button" data-war-open="'+warFocus.id+'">연도별 전쟁 기록</button><button type="button" data-war-films="'+warFocus.id+'">전쟁 영화·드라마</button>';
 $('#map-label').textContent=war.name+' · '+warTheaters[warFocus.theater].label;
}
function warTheaterFor(event){
 if(['af','wa','an'].includes(event.region))return 'africa';
 if(['ea','jp','kr','oc','se'].includes(event.region))return 'pacific';
 return 'europe';
}
function visitWarFilm(work,event){
 if(mediaJourney||!warFilmIds.has(work.id))return false;
 const id=Object.keys(warCampaigns).find(key=>filmsForWar(key).includes(work));
 if(!id)return false;
 visitWar(id,event.year,warTheaterFor(event),event);
 setRecordPanel(true);
 return true;
}
