// An empty endpoint enables the built-in record guide. Any configured
// endpoint is public. Only the server reads the model credential.
const historyAskEndpoint=document.querySelector('meta[name="history-ask-endpoint"]')?.content.trim()||'';
const historyAskUsesAppsScript=historyAskEndpoint.startsWith('https://script.google.com/');
const historyAsk = {turns:[],pending:null,subject:null};
const historySummaries=new Map();
let activeContextMedia=null;

function askContext(subject=historyAsk.subject){
 const event=subject?.polity?null:subject||byId.get(state.id)||null;
 return {
  year:subject?.year??state.year,
  region:laneById.get(subject?.region)?.[1]||(activeWar()?warTheaters[warFocus.theater].label:focusRegion().label),
  scene:subject?.title||currentChapter().name,
  event,
  subject
 };
}
const askNormalize=text=>text.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
function answerFromAtlas(question,previous) {
 const text=askNormalize(question);
 const brief=atlasAnswers.find(item=>item.subject.some(word=>text.includes(word))&&item.intent.some(word=>text.includes(word)));
 if(brief)return brief;
 if(previous?.id==='ottoman-republic'&&/로잔|앙카라|초대|칼리프|192[234]|술탄|수도|그 뒤/.test(text))return previous;
 return null;
}

const historyTerms = ['오스만','터키','튀르키예','로잔','술탄','앙카라','콘스탄티노폴리스','이스탄불',
 '고조선','고구려','부여','발해','신라','백제','조선','고려','세계대전','미드웨이','캐나다','마야','로마','카르타고','아프리카','사피엔스'];
const askAliases = [
 [/오스만|ottoman|터키|튀르키예|케말|아타튀르크|로잔/,'오스만 튀르키예 술탄제 로잔 공화국'],
 [/이스탄불|콘스탄티노플|constantinople/,'콘스탄티노폴리스'],
 [/1차 대전|1차대전|ww1/,'제1차 세계대전'],
 [/2차 대전|2차대전|ww2/,'제2차 세계대전'],
 [/빙하기|사피엔스|인류의 이동/,'호모 사피엔스']
];
function askRecords(question,context,brief) {
 const query=askNormalize(question);
 const tokens=query.split(' ').map(word=>word.replace(/(?:에서는|이라면|에서|까지|으로|에게|라도|하고|이란|인가|은|는|이|가|의|과|와|를|을|에)$/u,''))
  .filter(word=>word.length>=2&&!/^(어떻게|뭐야|어디|무엇|같은|시대|대해|알려줘|언제|궁금해|설명|역사|어떻게|있었|있어)$/.test(word));
 const keywords=new Set([...tokens,...historyTerms.filter(word=>query.includes(word)),
  ...askAliases.filter(([pattern])=>pattern.test(query)).flatMap(([,words])=>words.split(' '))]);
 const exactYear=query.match(/(?:기원전\s*)?\b\d{1,4}\s*년/u)?.[0];
 const year=exactYear?parseYear(exactYear):context.year;
 const scored=events.map(event=>{
  const title=askNormalize(event.title);
  const body=askNormalize(event.detail);
  let score=title.length>3&&query.includes(title)?14:0;
  for(const word of keywords)score+=title.includes(word)?5:body.includes(word)?1:0;
  if(exactYear&&year===event.year)score+=6;
  return {event,score};
 }).filter(item=>item.score>=4).sort((a,b)=>b.score-a.score||Math.abs(year-a.event.year)-Math.abs(year-b.event.year));
 const contextRecords=[context.event,...(context.subject?.records||[])].filter(Boolean);
 const matching=scored.slice(0,8).map(item=>item.event);
 const nearby=/이\s*(?:때|시기|시대|무렵)|같은\s*시대|당시|동시대/.test(query)
  ?recordSet({worldwide:true}).map(row=>row.event).filter(Boolean)
  :[];
 const pinned=(brief?.records||[]).map(id=>byId.get(id)).filter(Boolean);
 return [...new Set([...pinned,...contextRecords,...matching,...nearby])].slice(0,8);
}
function askSuggestionMarkup(){
 return '<div class="ask-suggestions" aria-label="예시 질문"><button type="button" data-ask-movies>이 시대 문화권 관련 영화</button>'+
  atlasAnswers.map(item=>'<button type="button" data-ask-prompt="'+safe(item.id)+'">'+safe(item.question)+'</button>').join('')+'</div>';
}
function showHistoryAsk(subject=null,{fresh=false}={}){
 if(fresh||subject!==historyAsk.subject){
  historyAsk.pending?.abort();
  historyAsk.pending=null;
  historyAsk.turns=[];
 }
 historyAsk.subject=subject;
 const context=askContext();
 const label=subject?(subject.polity?yearText(subject.year):dateText(subject)):'지금 보는 지도 · '+yearText(state.year);
 const photo=subject?.polity?detailPhotoMarkup({polity:subject.polity,artifact:subject.artifact,photo:subject.photo,article:subject.article,query:(subject.article||subject.polity)+' history'}):
  subject?detailPhotoMarkup({record:subject,artifact:subject.artifact,article:subject.article,language:subject.article?'en':'ko'}):'';
 showPanel('역사 질문','<div class="history-ask"><p class="ask-location">'+safe(label)+' · '+safe(context.region)+
  (subject?' · '+safe(subject.title):context.event?' · '+safe(context.event.title):'')+'</p>'+
  (photo?'<div class="ask-subject-photo">'+photo+'</div>':'')+
  '<div id="ask-conversation" aria-live="polite" aria-relevant="additions text"></div>'+
  '<div class="ask-start" id="ask-starters"><p>지금 보는 시대나 나라에 대해 물어보세요.</p>'+askSuggestionMarkup()+'</div>'+
  '<form class="ask-form" id="history-ask-form"><label class="sr" for="history-question">역사 질문</label>'+
  '<input id="history-question" required maxlength="280" autocomplete="off" enterkeyhint="send" placeholder="궁금한 점을 물어보세요">'+
  '<button type="submit">보내기</button></form>'+
  '<p class="ask-mode">'+(historyAskEndpoint?'AI 답변을 위해 질문과 관련 지도 기록이 서버로 전송됩니다. 개인정보는 입력하지 마세요.':'지도 자료 답변 · AI 연동 준비 중')+'</p></div>');
 renderAskConversation();
}
function askRecordButtons(records){
 if(!records.length)return '';
 return '<div class="ask-records" aria-label="지도에서 이어 보기">'+records.slice(0,4).map(event=>
  '<button type="button" data-ask-map="'+safe(event.id)+'"><time>'+safe(yearText(event.year))+'</time><strong>'+
   safe(event.title)+'</strong><span aria-hidden="true">↗</span></button>').join('')+'</div>';
}
function askReferences(records){
 return [...new Map(records.flatMap(event=>{
  const ref=sources[event.source]||(typeof event.source==='string'&&event.source.startsWith('https://')
   ?[event.title+' · 출처',event.source]:null);
  return ref?[[ref[1],ref]]:[];
 })).values()].slice(0,4);
}
function renderAskConversation({scroll=false}={}){
 const container=$('#ask-conversation');
 if(!container)return;
 container.innerHTML=historyAsk.turns.map(turn=>{
  const question='<p class="ask-question">'+safe(turn.question)+'</p>';
  if(turn.loading)return question+'<p class="ask-loading" role="status">지도 기록을 확인하고 있어요…</p>';
  const text=turn.paragraphs.map(p=>'<p>'+safe(p)+'</p>').join('');
  const refs=turn.sources.length?'<details class="ask-sources"><summary>출처 '+turn.sources.length+'개</summary><ul>'+
   turn.sources.map(ref=>'<li>'+sourceLink(ref)+'</li>').join('')+'</ul></details>':'';
  return question+'<article class="ask-answer"><small>'+safe(turn.label)+'</small>'+text+(turn.media?.length?renderContextMedia(turn.media,turn.mediaYear):'')+askRecordButtons(turn.records)+refs+
   (turn.screen?'<button type="button" data-ask-screen="'+historyAsk.turns.indexOf(turn)+'">'+
    safe(yearText(turn.screen.year))+' 작품 더 찾기</button>':'')+'</article>';
 }).join('');
 $('#ask-starters').hidden=historyAsk.turns.length>0;
 $('#history-ask-form button').disabled=Boolean(historyAsk.pending);
 if(scroll){
  const latest=container.querySelector('.ask-question:last-of-type');
  if(latest)container.scrollTop=latest.offsetTop-container.offsetTop;
 }
}
const historyAskLimitNotice='AI 사용 한도에 도달했어요. 잠깐 뒤에 다시 시도해 보세요. 계속 뜨면 하루 한도가 찼을 수 있어요.';
function askLocalResult(brief,records,error){
 if(brief)return {label:'지도 자료 답변',paragraphs:brief.answer,records,sources:brief.sources};
 const lead=error==='limit'?historyAskLimitNotice:
  error?'AI 답변에 연결하지 못했어요. 지도에서 확인할 수 있는 기록을 보여드릴게요.':
   '지도에서 이 질문과 가까운 기록을 찾았어요.';
 const notes=records.slice(0,2).map(event=>event.title+' · '+event.detail);
 return {
  label:'관련 지도 기록',
  paragraphs:notes.length?[lead,...notes]:[...(error?[lead]:[]),'지도 자료에서 이 질문에 답할 기록을 찾지 못했어요. 시대, 인물이나 사건 이름을 넣어 다시 물어보세요.'],
  records,sources:askReferences(records)
 };
}
async function askHistoryAI(question,context,records,signal,turns){
 const response=await fetch(historyAskEndpoint,{
  method:'POST',headers:{'Content-Type':historyAskUsesAppsScript?'text/plain;charset=UTF-8':'application/json'},
  credentials:'omit',signal,
  body:JSON.stringify({
   kind:'history',question,
   context:{year:context.year,region:context.region,scene:context.scene},
   records:records.map(event=>({id:event.id,year:event.year,title:event.title,detail:event.detail.slice(0,500)})),
   history:turns.filter(turn=>!turn.loading&&turn.paragraphs).slice(-3).map(turn=>({
    question:turn.question,answer:turn.paragraphs.join('\n').slice(0,1000)
   }))
  })
 });
 if(response.status===429)throw new Error('limit');
 if(!response.ok)throw new Error('unavailable');
 const result=await response.json();
 if(result.error==='limit')throw new Error('limit');
 if(typeof result.answer!=='string'||!result.answer.trim())throw new Error('History answer empty');
 const cited=Array.isArray(result.recordIds)?records.filter(event=>result.recordIds.includes(event.id)):[];
 const label=result.provider==='groq'?'Groq 답변':'Gemini 답변';
 return {label,paragraphs:result.answer.trim().split(/\n\s*\n/),records:cited,sources:askReferences(cited)};
}
async function submitHistoryAsk(raw,{movie=false,summary=false}={}){
 const question=raw.trim().slice(0,280);
 if(!question||historyAsk.pending||!$('#history-question'))return;
 const context=askContext();
 const movieRequest=movie||/(?:영화|드라마|시대극)/.test(question)&&
  /관련|추천|뭐가|있어|볼 만|볼만|배경|비슷/.test(question);
 const brief=movieRequest||summary?null:answerFromAtlas(question,historyAsk.turns.at(-1)?.brief);
 const records=askRecords(question,context,brief);
 const turn={question,brief};
 historyAsk.turns.push(turn);
 if(historyAsk.turns.length>12)historyAsk.turns.shift();
 $('#history-question').value='';
 if(movieRequest){
  const queryYear=question.match(/(?:기원전\s*|서기\s*)?\d{1,4}\s*년/)?.[0];
  const namedQuestion=!movie&&!/^(이|그)\s*(?:시대|시기|무렵|문화권)/.test(question);
  const matchedRecord=namedQuestion?(records.find(record=>question.includes(record.title))||
   records.find(record=>record.title.split(' ')[0].length>=2&&question.includes(record.title.split(' ')[0]))):null;
  const namedTopic=namedQuestion&&screenTopics.find(topic=>topic.test.test(question));
  const subject=matchedRecord||(namedTopic?{title:namedTopic.term}:context.subject||context.event);
  const year=queryYear?parseYear(queryYear):matchedRecord?.year??context.year;
  const media=rankContextMedia(year,subject).slice(0,3);
  Object.assign(turn,{label:'이 시대 영화·드라마',media,mediaYear:year,screen:{year,subject},records:[],sources:[],
   paragraphs:[yearText(year)+(subject?' · '+subject.title:'')+
    (media.length?'에 볼 만한 작품이에요. 더 찾으면 온라인 작품도 확인할 수 있어요.':'의 작품을 온라인에서 찾아볼 수 있어요.')]});
  renderAskConversation({scroll:true});
  return;
 }
 const summaryKey=summary&&context.subject?JSON.stringify([context.subject.id||context.subject.polity,context.year]):null;
 const saved=summaryKey&&historySummaries.get(summaryKey);
 if(saved){
  Object.assign(turn,saved);
  renderAskConversation({scroll:true});
  return;
 }
 if(brief||!historyAskEndpoint){
  Object.assign(turn,askLocalResult(brief,records,false));
  renderAskConversation({scroll:true});
  return;
 }
 turn.loading=true;
 const controller=new AbortController();
 historyAsk.pending=controller;
 renderAskConversation({scroll:true});
 const timer=setTimeout(()=>controller.abort(),20000);
 try{
  const answer=await askHistoryAI(question,context,records,controller.signal,historyAsk.turns);
  Object.assign(turn,answer);
  if(summaryKey)historySummaries.set(summaryKey,answer);
 }catch(error){
  Object.assign(turn,askLocalResult(null,records,error.message==='limit'?'limit':'unavailable'));
 }finally{
  clearTimeout(timer);
  turn.loading=false;
  if(historyAsk.pending===controller){
   historyAsk.pending=null;
   renderAskConversation({scroll:true});
  }
 }
}
function openAskMap(id){
 const event=byId.get(id);
 if(!event)return;
 if(dialog.open)dialog.close();
 state.tour=null;
 state.returnTo=null;
 state.northernTopic=null;
 state.icePlace=null;
 warFocus=null;
 mediaJourney=null;
 const region=areaTrack.get(event.region)?.id||'east';
 state.focus=region;
 state.region=region;
 setPlaying(false);
 timeMode=isIceYear(event.year)?'ice':'fine';
 fineRange=fineWindow(event.year);
 selectYear(event.year,{event,locate:event.id});
 setRecordPanel(true);
}
document.addEventListener('submit',event=>{
 if(event.target.id!=='history-ask-form')return;
 event.preventDefault();
 submitHistoryAsk($('#history-question').value);
});
document.addEventListener('click',event=>{
 const button=event.target.closest('button');
 if(button?.dataset.askPrompt){
  const entry=atlasAnswers.find(item=>item.id===button.dataset.askPrompt);
  if(entry)submitHistoryAsk(entry.question);
 }
 if(button?.hasAttribute('data-ask-movies'))submitHistoryAsk('이 시대 문화권 관련 영화 추천해 줘.',{movie:true});
 if(button?.hasAttribute('data-detail-ask'))showHistoryAsk(historyDetail);
 if(button?.hasAttribute('data-entity-branches')&&historyDetail)showEntityBranches(historyDetail);
 if(button?.hasAttribute('data-back-branches'))branchBack?.();
 if(button?.dataset.branchRecord)followBranchRecord(button.dataset.branchRecord,button.dataset.branchRegion);
 if(button?.hasAttribute('data-detail-summary')||button?.hasAttribute('data-branch-ai')){
  const subject=historyDetail;
  showHistoryAsk(subject,{fresh:true});
  const name=subject.title+(subject.article?' ('+subject.article+')':'');
  const prompt=button.hasAttribute('data-branch-ai')
   ?name+'의 계보를 앞선 정치체·문화 → 형성 → 분기나 합류 → 오늘날의 연결 순서로 짧게 보여줘. 여러 갈래가 있으면 줄을 나누고, 각 연결이 정복·이주·국가 계승·문화 교류 중 무엇이었는지 설명해 줘. 불확실한 연결은 구분하고 지도 연도를 건국·멸망 시기로 해석하지 마.'
   :subject.historyGuide
   ?name+'의 ① 대략적인 '+(subject.polity?'존속 시기':'활동 시기')+' ② 전신·형성 ③ 이후 변화 ④ 오늘날 위치 및 문화적 연결을 짧게 알려줘. 지도 연도를 시작·종말로 해석하지 말고, 불확실한 시기나 민족 계승은 단정하지 마.'
   :subject.title+'에 대해, 왜 중요했는지 알려줘.';
  submitHistoryAsk(prompt,{summary:true});
 }
 if(button?.hasAttribute('data-find-map-screen'))activeContextMedia=showContextMedia(null,true);
 if(button?.dataset.warScreen){
  const id=button.dataset.warScreen;
  showContextMedia(null,false,{war:id,year:Number(button.dataset.warPreview),title:warCampaigns[id].name});
 }
 if(button?.dataset.askScreen!==undefined){
  const screen=historyAsk.turns[Number(button.dataset.askScreen)]?.screen;
  if(screen)activeContextMedia=showContextMedia(screen.subject,false,{year:screen.year});
 }
 if(button?.hasAttribute('data-detail-media'))activeContextMedia=showContextMedia(historyDetail,true);
 if(button?.hasAttribute('data-media-change-year')&&activeContextMedia){
  activeContextMedia=showContextMedia(activeContextMedia.subject,!activeContextMedia.useMapYear);
 }
 if(button?.dataset.askEvent)showHistoryAsk(byId.get(button.dataset.askEvent));
 if(button?.dataset.askMap)openAskMap(button.dataset.askMap);
});
