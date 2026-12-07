function historyDateRange(from,to,format=yearText){
 if(from===to)return format(from);
 if(from<0&&to<0&&from>-10000)return '기원전 '+count.format(-from)+'~'+count.format(-to)+'년';
 if(from>0&&to===endYear)return format(from)+'부터 현재까지';
 return format(from)+'~'+format(to);
}

function entityHistoryMarkup(history,period,label){
 const rows=[
  [label,history?.period||period],
  ['전신·형성',history?.before],
  ['그 이후',history?.after],
  ['오늘날의 연결',history?.modern]
 ].filter(([,text])=>text);
 if(!rows.length)return '';
 return '<dl class="entity-history">'+rows.map(([heading,text])=>
  '<div><dt>'+safe(heading)+'</dt><dd>'+safe(text)+'</dd></div>').join('')+'</dl>';
}

function branchFor(subject){
 const name=koreanPolityKey(subject.polity);
 for(const trail of branchTrails){
  const direct=Object.hasOwn(trail.polities,name)?trail.polities[name]:
   Object.hasOwn(trail.topics||{},subject.topic)?trail.topics[subject.topic]:null;
  if(typeof direct==='string')return {trail,selected:direct};
  if(Array.isArray(direct)){
   const [selected,from,to]=direct;
   if(matchesBranchPeriod({from,to},subject.snapshot??subject.year))return {trail,selected};
  }
  const alias=trail.aliases?.find(([pattern])=>pattern.test(subject.polity||''));
  if(alias)return {trail,selected:alias[1]};
  const record=trail.groups.flatMap(([,rows])=>rows).find(([id])=>id&&id===subject.id);
  if(record)return {trail,selected:record[1]};
 }
 return null;
}

function branchGroup(label,rows){
 return '<section class="branch-group"><h3>'+safe(label)+'</h3><ol>'+rows.join('')+'</ol></section>';
}

function branchRow(title,date,explanation,link='',selected=false){
 return '<li'+(selected?' class="branch-selected" aria-current="true"':'')+'><div><strong>'+safe(title)+'</strong>'+
  (date?'<small>'+safe(date)+'</small>':'')+(explanation?'<p>'+safe(explanation)+'</p>':'')+
  link+'</div></li>';
}

function branchFullMap(name,year){
 const query=new URLSearchParams({year:String(year),polity:name});
 return '<a href="?'+safe(query.toString())+'">지도 상세 열기 ↗</a>';
}

function branchMapLink(item,{from,to}){
 const nameId=polityWikidataIds.indexOf(item);
 const ranges=polityCoverage[nameId];
 if(!ranges?.length)return '';
 const today=state.year;
 const snapshots=territoryYears.filter(year=>matchesBranchPeriod({from,to},year)&&
  ranges.some(([start,end])=>year>=start&&year<=end));
 if(!snapshots.length)return '';
 const year=snapshots.reduce((a,b)=>Math.abs(a-today)<=Math.abs(b-today)?a:b);
 return branchFullMap(territoryNames[nameId],year)+' ';
}

function matchesBranchPeriod({from,to},year){
 return (!from||year>=from)&&(!to||year<=to);
}

function branchRecordLink(id){
 const event=byId.get(id);
 if(!event)return '';
 const track=cultureById.get(id)?.region||areaTrack.get(event.region)?.id||(event.region==='kr'?'east':'all');
 return '<button type="button" data-branch-record="'+safe(id)+'" data-branch-region="'+safe(track)+'">지도에서 보기</button>';
}

function checkedBranchMarkup(trail,selected){
 return '<p class="branch-intro">'+safe(trail.summary)+'</p>'+trail.groups.map(([label,rows])=>branchGroup(label,
  rows.map(([id,title,date,explanation,polity,year])=>
   branchRow(title,date,explanation,id?branchRecordLink(id):branchFullMap(polity,year),title===selected))
 )).join('')+'<div class="modal-actions polity-references">'+trail.sources.map(sourceLink).join('')+'</div>';
}

const branchKnowledge=new Map();
function wikidataYears(claims){
 const date=property=>{
  const years=new Set((claims[property]||[]).flatMap(claim=>{
   const value=claim.mainsnak?.datavalue?.value;
   const match=value?.time?.match(/^([+-])(\d+)-/);
   if(claim.rank==='deprecated'||!match||value.precision<9)return [];
   // Wikibase writes historical BCE dates with no year zero.
   const year=Number(match[2])*(match[1]==='-'?-1:1);
   return year&&Math.abs(year)<100000?[year]:[];
  }));
  return years.size===1?years.values().next().value:null;
 };
 const from=date('P571'),to=date('P576');
 if(from&&to&&from>to)return {};
 return {from,to};
}
function wikidataBranch(id){
 if(!branchKnowledge.has(id)){
  const query=new URLSearchParams({action:'wbgetentities',ids:id,props:'claims',format:'json',origin:'*'});
  const results=fetch('https://www.wikidata.org/w/api.php?'+query,{credentials:'omit',signal:AbortSignal.timeout(6500)})
   .then(response=>{
    if(!response.ok)throw new Error('Wikidata request failed');
    return response.json();
   }).then(async result=>{
    const claims=result.entities?.[id]?.claims||{};
    const relation=property=>(claims[property]||[])
     .filter(claim=>claim.rank!=='deprecated'&&claim.mainsnak?.snaktype==='value')
     .map(claim=>claim.mainsnak.datavalue?.value?.id)
     .filter(value=>/^Q[1-9]\d*$/.test(value)&&value!==id);
    const before=relation('P1365'),after=relation('P1366');
    const ids=[...new Set([...before,...after])].slice(0,16);
    const dates=wikidataYears(claims);
    if(!ids.length)return {before:[],after:[],dates};
    const labelsQuery=new URLSearchParams({action:'wbgetentities',ids:ids.join('|'),props:'labels|claims',languages:'ko|en',format:'json',origin:'*'});
    const labelsResponse=await fetch('https://www.wikidata.org/w/api.php?'+labelsQuery,{credentials:'omit',signal:AbortSignal.timeout(6500)});
    if(!labelsResponse.ok)throw new Error('Wikidata labels failed');
    const {entities}=await labelsResponse.json();
    const titles=items=>ids.filter(item=>items.includes(item)).flatMap(item=>{
     const labels=entities?.[item]?.labels;
     const name=labels?.ko?.value||labels?.en?.value;
     return name?[[item,name,wikidataYears(entities?.[item]?.claims||{})]]:[];
    });
    return {before:titles(before),after:titles(after),dates};
   }).catch(error=>{branchKnowledge.delete(id);throw error;});
  if(branchKnowledge.size>=100)branchKnowledge.delete(branchKnowledge.keys().next().value);
  branchKnowledge.set(id,results);
 }
 return branchKnowledge.get(id);
}

function bibliographyBranches(result,id){
 const section=(title,rows)=>rows.length?branchGroup(title,rows.map(([item,name,dates])=>
  branchRow(name,'','',branchMapLink(item,dates)+sourceLink(['자료 보기 ↗','https://www.wikidata.org/wiki/'+item]))
 )):'';
 const {from,to}=result.dates;
 const dates=[from&&'성립 '+yearText(from),to&&'종료 '+yearText(to)].filter(Boolean).join(' · ');
 return entityHistoryMarkup(null,dates,'자료에 기록된 시기')+
  section('자료에 기록된 전신',result.before)+section('자료에 기록된 후속 항목',result.after)+
  '<div class="modal-actions">'+sourceLink(['Wikidata · 전후 관계 원문','https://www.wikidata.org/wiki/'+id])+'</div>';
}

let branchBack=null;
function followBranchRecord(id,region){
 const record=byId.get(id);
 if(!record)return;
 const gojoseonStep=northernSeries.gojoseon.find(([,key])=>key===id);
 if(gojoseonStep){
  visitNorthern('gojoseon',gojoseonStep[0]);
  showEvent(id);
  return;
 }
 if(id==='tianyuan-cave'||northeastIceSites.some(([site])=>site===id)){
  openIceMap({id,year:record.year},'northeast');
  showEvent(id);
  return;
 }
 const theme=Object.entries(koreaThemes).find(([,item])=>item.ids.includes(id));
 if(theme){visitKoreaRecord(theme[0],id);return;}
 chooseRegion(region);
 selectYear(record.year,{event:record,locate:id});
 const marker=cultureById.get(id);
 if(marker)showCultureDetail(id);
 else showEvent(id,region==='all'?null:region);
}

function showEntityBranches(subject){
 const checked=branchFor(subject);
 const relatedTrail=checked?null:lineage.find(entry=>entry.columns.some(column=>column.includes(subject.id)));
 const canLookup=Boolean(subject.wikidata||subject.article);
 const history=subject.history;
 const period=subject.period;
 const periodLabel=subject.polity?(history?'존속 시기':'지도 자료에 나타나는 시기'):'자료로 보는 시기';
 const base=history||period?entityHistoryMarkup(history,period,periodLabel):
  '<p class="branch-intro">'+safe(subject.detail||dateText(subject))+'</p>';
 const ref=sources[subject.source]||(subject.source?.startsWith('https:')?['참고 자료',subject.source]:null);
 const refs=history?.sources||(ref?[ref]:[]);
 const links=refs.length?'<div class="modal-actions polity-references">'+refs.map(sourceLink).join('')+'</div>':'';
 const currentTitle=$('#dialog-title').textContent;
 const currentBody=$('#dialog-body').innerHTML.replaceAll(' data-photo-started=""','');
 const currentSubject=historyDetail;
 branchBack=()=>{
  historyDetail=currentSubject;
  showPanel(currentTitle,currentBody);
  loadPolityArticle($('#dialog-body'));
 };
 showPanel(checked?.trail.title||subject.title+' · 계보',
  '<div class="modal-actions branch-actions"><button type="button" data-back-branches>상세로 돌아가기</button></div>'+
  (checked?checkedBranchMarkup(checked.trail,checked.selected):base+
   (relatedTrail?'<h3>'+safe(relatedTrail.title)+'</h3>'+trailGraph(relatedTrail):'')+
   (canLookup?'<div data-branch-relations aria-live="polite"><p class="branch-intro">자료에서 전후 연결을 찾는 중…</p></div>':'')+
   links+'<div class="modal-actions"><button type="button" data-branch-ai>AI에 전후 흐름 묻기</button></div>'));
 if(!canLookup||checked)return;
 const slot=$('[data-branch-relations]');
 const empty='<p class="branch-intro">연결된 외부 자료에서 전신·후속 항목을 찾지 못했어요.</p>';
 const item=subject.wikidata?Promise.resolve(subject.wikidata):
  lookupWikipediaArticle(subject.article,'en').then(page=>page?.pageprops?.wikibase_item);
 item.then(async id=>{
  if(!slot.isConnected)return;
  const found=/^Q[1-9]\d*$/.test(id)?await wikidataBranch(id):null;
  const result=found&&(!subject.polity||matchesBranchPeriod(found.dates,subject.snapshot??subject.year))?found:null;
  const hasRelations=result&&(result.before.length||result.after.length);
  const hasDates=result&&(result.dates.from||result.dates.to);
  if(slot.isConnected)slot.innerHTML=hasRelations||hasDates?bibliographyBranches(result,id)+(hasRelations?'':empty):empty;
 }).catch(()=>{if(slot.isConnected)slot.innerHTML='<p class="branch-intro">외부 자료에 잠시 연결되지 않았어요.</p>';});
}
