const cultureInk='#e8c1ff';

function culturesAtYear(year,region){
 const markers=region?cultureMarkers.filter(marker=>marker.region===region):cultureMarkers;
 return markers.filter(marker=>marker.from<=year&&year<=marker.to);
}
function cultureButtons(markers){
 return '<div class="trail-link">'+markers.map(marker=>
  '<button type="button" class="ice-stop" data-culture-open="'+safe(marker.id)+'"><strong>'+safe(marker.name)+'</strong>'+
  '<span>'+safe(dateText(byId.get(marker.id)))+'</span></button>').join('')+'</div>';
}
function showCultureIndex(){
 const year=state.year;
 const regions=Object.entries(culturalRegions).map(([id,[title,detail]])=>{
  const active=culturesAtYear(year,id).sort((a,b)=>Math.abs(byId.get(a.id).year-year)-Math.abs(byId.get(b.id).year-year));
  const preview=active.slice(0,3).map(marker=>marker.name).join(' · ');
  return '<button type="button" class="ice-stop" data-culture-region="'+id+'"><strong>'+safe(title)+'</strong>'+
   '<span>'+safe(preview||detail)+'</span>'+(active.length?'<small>이 무렵의 기록 '+active.length+'곳</small>':'')+'</button>';
 });
 showPanel('같은 시대, 세계의 문화', '<p class="card-label">'+safe(yearText(year))+' · 연도를 유지한 채 지역을 둘러보세요.</p>'+
  '<div class="modal-actions">'+eastPortraitEntry('','cultures')+'</div><div class="trail-link">'+regions.join('')+'</div>');
}
function showCultureRegion(region){
 const [title,detail]=culturalRegions[region];
 const active=culturesAtYear(state.year,region).sort((a,b)=>a.from-b.from);
 const all=cultureMarkers.filter(marker=>marker.region===region).sort((a,b)=>a.from-b.from);
 const current=new Set(active.map(marker=>marker.id));
 const other=all.filter(marker=>!current.has(marker.id));
 showPanel(title,'<p class="card-label">'+safe(yearText(state.year))+' · '+safe(detail)+'</p>'+
  '<div class="modal-actions"><button type="button" data-culture-map="'+region+'">이 연도의 지도</button>'+
  '<button type="button" data-culture-index>같은 시대 다른 지역</button>'+(region==='east'?eastPortraitEntry('','culture-east'):'')+'</div>'+
  (active.length?'<h3>이 무렵의 문화</h3>'+cultureButtons(active):'')+
  (other.length?'<details'+(active.length?'':' open')+'><summary>다른 시대의 문화 '+other.length+'곳</summary>'+
   cultureButtons(other)+'</details>':''));
}
function cultureDateLink(marker){
 const event=byId.get(marker.id);
 return '<button type="button" data-culture-visit="'+safe(marker.id)+'">'+
  safe(yearText(event.year))+' 지도로</button>';
}
function showCultureDetail(id){
 const marker=cultureById.get(id);
 const event=byId.get(id);
 if(!marker||!event)return;
 const year=state.year;
 const active=marker.from<=year&&year<=marker.to;
 const label=culturalRegions[marker.region][0];
 const routeNote=marker.region==='pacific'&&/lapita/.test(id)?'<p class="card-label">지도 점선은 여러 세대에 걸친 항해 방향을 보여 줍니다.</p>':'';
 const ref=sources[cultureSourceOverrides[id]||event.source]||
  (event.source?.startsWith('https:')?['자료 출처',event.source]:null);
 const article=marker.article;
 const history=cultureHistories[id];
 const period=historyDateRange(marker.from,marker.to);
 const portrait=eastPortraitForRecord(id);
 historyDetail={...event,article,artifact:marker.artifact,history,period,historyGuide:!history};
 showPanel(event.title,'<p class="card-label">'+safe(label)+' · '+safe(dateText(event))+'</p>'+branchEntry()+
  timelineRulerDetails(event.id)+entityHistoryMarkup(history,period,'자료로 보는 시기')+
  timelineSceneMarkup(id)+detailPhotoMarkup({record:event,artifact:marker.artifact,article,language:article?'en':'ko',query:article||event.title})+
  '<p>'+safe(event.detail)+'</p>'+routeNote+
  (portrait?'<div class="modal-actions">'+eastPortraitEntry(portrait,'culture:'+id,'생활 그림 비교')+'</div>':'')+
  contextualActions(history?'':'AI로 역사 흐름 보기')+
  '<div class="modal-actions">'+(active?'<button type="button" data-culture-visit="'+safe(id)+'" data-culture-current>같은 해 지도에서 확대</button>':'')+
  (!active||year!==event.year?cultureDateLink(marker):'')+
  '<button type="button" data-culture-region="'+marker.region+'">지역 문화 목록</button>'+
  timelineLifeLink(active?year:event.year)+'<button type="button" data-culture-index>같은 시대 세계 문화</button>'+
  '<button type="button" data-save="'+safe(id)+'">'+(saved.has(id)?'저장 취소':'기록 저장')+'</button>'+
  sourceLink(ref)+(history?.sources||[]).filter(item=>item?.[1]!==ref?.[1]).map(sourceLink).join('')+'</div>');
}
function visitCulture(id,keepYear){
 const marker=cultureById.get(id);
 if(!marker)return;
 if(dialog.open)dialog.close();
 const event=byId.get(id);
 Object.assign(state,{tour:null,returnTo:null,region:marker.region,focus:marker.region,icePlace:null,northernTopic:null});
 warFocus=null;
 setRecordPanel(false);
 const year=keepYear?state.year:event.year;
 fineRange=fineWindow(year);
 selectYear(year,{event,locate:id});
}
function renderCultureControls(){
 const local=culturalRegions[state.focus];
 const button=$('#open-cultures');
 button.textContent=local?local[0]+' 문화':'세계의 문화';
 button.setAttribute('aria-label',local?local[0]+' 문화 목록':'세계의 문화 목록');
 button.hidden=Boolean(state.tour||activeWar());
}
