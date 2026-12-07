// An empty endpoint enables the built-in record guide. Any configured
// endpoint is public. Only the server reads the model credential.
const historyAskEndpoint=document.querySelector('meta[name="history-ask-endpoint"]')?.content.trim()||'';
const historyAskUsesAppsScript=historyAskEndpoint.startsWith('https://script.google.com/');
const historyAsk = {turns:[],pending:null,context:null};
const historySummaries=new Map();
let activeContextMedia=null;

function askContext(subject=null){
 const year=subject?.year??state.year;
 const war=activeWar();
 const ice=iceActive();
 const icePlace=ice&&icePlaces[state.icePlace];
 const theme=koreaThemes[state.koreaTheme];
 const stop=stopAt();
 const selectedPolity=!subject&&!war&&territoryState.selected;
 if(selectedPolity)subject={polity:selectedPolity.name,title:territoryName(selectedPolity.name),year};
 const event=subject?.polity||subject?.topic?null:subject||byId.get(expandedRecord||state.detail||state.id||stop?.id)||null;
 const mapRegion=focusRegion();
 const chapter=currentChapter();
 const inRegion=record=>!mapRegion.tracks||mapRegion.tracks.includes(areaTrack.get(record.region)?.id);
 const mapRecords=recordSet().map(row=>row.event).filter(Boolean);
 const visible=[...mapPoints,...culturePoints,...koreaMapHits,...(ice?icePickPoints.map(([[x,y],id])=>({x,y,id})):[])]
  .filter(point=>point.x>=0&&point.x<=mapWidth&&point.y>=0&&point.y<=mapHeight)
  .sort((a,b)=>Math.hypot(a.x-mapWidth/2,a.y-mapHeight/2)-Math.hypot(b.x-mapWidth/2,b.y-mapHeight/2))
  .map(point=>byId.get(point.id)).filter(Boolean);
 const northernTopic=subject?.topic||state.northernTopic||
  (!war&&!theme&&showNorthernOverview()&&northernHits.find(hit=>hit.extent||hit.reach)?.topic);
 const northernId=northernTopic==='gojoseon'&&year<-2333?northernCultureAt(year)?.event:
  northernTopic==='gojoseon'&&year>=-500&&year<-300?'goj-early':
  northernSeries[northernTopic]?.findLast(([from])=>from<=year)?.[1];
 const wideWorld=state.focus==='all'&&mapState.scale<=1.05;
 const visibleRegion=mapState.scale>=3&&areaTrack.get(visible[0]?.region)?.label;
 const region=war&&!subject?warTheaters[warFocus.theater].label:
  icePlace&&!subject?icePlace.label:
  laneById.get(event?.region??subject?.region)?.[1]||(northernTopic?'동아시아':theme?'한반도':visibleRegion||mapRegion.label);
 const scene=subject?.title||stop?.name||(war?war.name+' · '+warYears[year][0]:theme?.title||chapter.name);
 const nearby=war?mapRecords.filter(record=>warTheaterFor(record)===warFocus.theater):
  theme?relatedTo(theme.ids.map(id=>byId.get(id)).filter(Boolean),year):
  [byId.get(northernId),...(wideWorld&&year===chapter.year?
   chapter.world.map(id=>visible.find(record=>record.id===id)):[]),
   ...visible,...mapRecords.filter(inRegion)];
 const records=[...new Set([event,...(subject?.records||[]),...nearby].filter(Boolean))].slice(0,4);
 const key=JSON.stringify([year,region,scene,event?.id,subject?.title,subject?.polity,subject?.topic,records.map(record=>record.id)]);
 return {year,region,scene,event,subject,records,war,ice,icePlace,theme,key};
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
 const exactYear=query.match(/(?:기원전\s*|서기\s*)?\b\d{1,4}\s*년(?!\s*전(?: |$))/u)?.[0];
 const year=exactYear?parseYear(exactYear):context.year;
 const scored=events.map(event=>{
  const title=askNormalize(event.title);
  const body=askNormalize(event.detail);
  let score=title.length>3&&query.includes(title)?14:0;
  for(const word of keywords)score+=title.includes(word)?5:body.includes(word)?1:0;
  if(exactYear&&year===event.year)score+=6;
  return {event,score};
 }).filter(item=>item.score>=4).sort((a,b)=>b.score-a.score||Math.abs(year-a.event.year)-Math.abs(year-b.event.year));
 const namedRecords=context.records.filter(record=>query.includes(askNormalize(record.title)));
 const contextRecords=[context.event,...namedRecords,...context.records.slice(0,2)].filter(Boolean);
 const matching=scored.slice(0,8).map(item=>item.event);
 const nearby=/이\s*(?:때|시기|시대|무렵)|같은\s*시대|당시|동시대/.test(query)
  ?recordSet({worldwide:true}).map(row=>row.event).filter(Boolean)
  :[];
 const pinned=(brief?.records||[]).map(id=>byId.get(id)).filter(Boolean);
 return [...new Set([...pinned,...contextRecords,...matching,...nearby])].slice(0,8);
}
const historyQuestionHooks={
 ottoman:'오스만은 어떻게 콘스탄티노폴리스의 성벽을 돌파했어?',
 turkey:'1923년에 오스만 제국에서 튀르키예 공화국으로 넘어가면서 무엇이 달라졌어?',
 'lausanne-1923':'로잔 조약은 오늘날 튀르키예의 국경을 어떻게 정했어?',
 hun:'세종은 왜 훈민정음을 만들었고, 처음에는 누가 썼어?',
 'castillon-1453':'카스티용 전투가 왜 백년전쟁의 끝으로 여겨져?',
 'goj-early':'고조선이 요서까지 세력을 뻗었다는 견해는 어떤 기록과 유적을 근거로 해?',
 'gogu-daling':'고구려의 서쪽 경계를 대릉하 부근으로 보는 근거는 뭐야?',
 'gogu-hanseong':'장수왕은 왜 평양으로 도읍을 옮기고 백제의 한성을 공격했어?',
 'bal-high':'선왕 때 발해는 북쪽과 동쪽으로 어떻게 세력을 넓혔어?',
 'hongshan-jade':'홍산문화의 옥기와 제사 유적을 보면 당시 사회를 어디까지 알 수 있어?',
 'buyeo-sabi':'백제는 왜 웅진에서 사비로 도읍을 옮겼어?',
 'naje-551':'백제와 신라는 함께 한강에 진출하고도 왜 서로 돌아섰어?',
 pearl:'일본은 왜 진주만의 미 해군 기지를 공격했어?',
 'war-midway':'미드웨이 해전에서 암호 해독은 어떤 역할을 했어?',
 'war-normandy':'연합군은 왜 노르망디를 상륙 지점으로 골랐어?',
 'gando-1920':'1920년 전후 간도의 한인 사회는 독립운동의 기반을 어떻게 만들었어?'
};
const historyFocusQuestions={
 'goj-early':[
  '연나라가 동쪽으로 진출하면서 고조선의 서쪽 경계는 어떻게 달라졌어?',
  '요동과 한반도에서 나온 비파형 동검은 당시 사람들의 교류를 어떻게 보여 줘?'
 ],
 'gogu-daling':[
  '당시 고구려가 요서와 한강 유역을 모두 중요하게 본 이유는 뭐야?',
  '지도에 표시한 추정 강역은 실제로 통치한 곳과 어떻게 구분해?'
 ],
 'bal-high':[
  '발해의 상경과 연해주 유적을 보면 당시 어떤 교역이 오갔는지 알 수 있어?',
  '830년 무렵 발해와 신라는 서로 교류했어?'
 ],
 'hongshan-jade':[
  '우하량의 대형 제단과 무덤을 만들려면 당시 사람들이 어떻게 협력했을까?',
  '홍산문화를 고조선의 선행 문화로 보는 견해에는 어떤 근거와 한계가 있어?'
 ],
 'naje-551':[
  '551년에 함께 차지한 한강 상류와 하류는 각각 왜 중요했어?',
  '지도에서 551년과 553년을 비교하면 백제와 신라의 영역이 어떻게 달라져?'
 ],
 ottoman:[
  '콘스탄티노폴리스는 바다와 육지에서 각각 어떻게 방어했어?',
  '1453년 이후 이 도시는 오스만의 수도로 어떻게 바뀌었어?'
 ]
};
function historyQuestionExamples({year,region,scene,event,subject,records,war,ice,icePlace,theme}){
 const date=yearText(year);
 const [first,second]=records;
 const hook=record=>historyQuestionHooks[record?.id];
 const title=subject?.title||event?.title;
 const local=region==='세계'?date+' 무렵':date+' '+region;
 const focusId=event?.id||first?.id;
 const followups=historyFocusQuestions[focusId];
 if(subject?.polity)return [
  date+' 무렵 '+title+'의 지도 속 국경은 어떻게 형성됐어?',
  title+'의 이웃 가운데 당시 교역이나 외교에서 가장 중요했던 곳은 어디야?',
  title+'의 중심 도시는 오늘날 어디이고, 지금도 볼 수 있는 유적이 있어?'
 ];
 if(war&&!subject)return [
  hook(first)||(first?'「'+first.title+'」 이후 '+region+'의 전쟁은 어떻게 달라졌어?':local+'에서는 어떤 전투나 작전이 있었어?'),
  hook(second)||(second?'「'+second.title+'」에서 지형과 보급은 어떤 역할을 했어?':local+'에서 지도에 보이는 주요 거점은 왜 중요했어?'),
  local+' 전선에서 당시 민간인들의 삶은 어떻게 바뀌었어?'
 ];
 if(ice&&!subject){
  const place=icePlace?.label||(region==='세계'?'지도에 보이는 지역':region);
  return [
   date+' '+place+'의 해안선은 지금과 어디가 달랐어?',
   '이 무렵 '+place+'에는 어떤 이동 경로가 있었고 사람들이 어떻게 이동했어?',
   event?'「'+event.title+'」로 이 일대의 인구 이동에 대해 어디까지 알 수 있어?':
    '이동 경로를 뒷받침하는 유적이나 유물은 뭐가 있어?'
  ];
 }
 if(year===1453&&region==='세계'&&!title&&records.some(record=>record.id==='ottoman'))return [
  historyQuestionHooks.ottoman,historyQuestionHooks.hun,historyQuestionHooks['castillon-1453']
 ];
 if(followups)return [hook(event||first),...followups];
 if(subject?.topic)return [
  date+' 무렵 '+title+'의 주요 거점은 어디였어?',
  title+'의 강역을 그릴 때 어떤 기록과 유적을 참고했어?',
  title+' 주변의 강과 바다는 교역에 어떤 역할을 했어?'
 ];
 if(title)return [
  hook(event)||'「'+title+'」에 이르기까지 어떤 일이 있었어?',
  '「'+title+'」에 나오는 장소는 오늘날 어디이고, 당시 어떤 의미가 있었어?',
  '「'+title+'」에서 확실히 아는 내용과 해석이 갈리는 부분은 뭐야?'
 ];
 return [
  hook(first)||(first?date+' 무렵을 이해하는 데 「'+first.title+'」 기록이 왜 중요해?':
   local+'의 「'+scene+'」를 이해하려면 어떤 사건부터 보면 돼?'),
  hook(second)||(second?'같은 무렵의 「'+second.title+'」 기록에서 당시 생활이나 사회를 어떻게 알 수 있어?':
   local+' 사람들이 살던 곳과 이동한 길은 지형과 어떤 관계가 있었어?'),
  theme?date+' 지도에서 「'+theme.title+'」 주제를 살펴보려면 어떤 장소부터 보면 돼?':
   first?'「'+first.title+'」에서 눈여겨볼 장소는 어디이고 지금은 어떤 모습이야?':
   local+'의 모습을 확인할 수 있는 유물이나 기록은 뭐가 있어?'
 ];
}
function askSuggestionMarkup(context){
 return '<div class="ask-suggestions" aria-label="예시 질문">'+historyQuestionExamples(context).map(question=>
  '<button type="button" data-ask-prompt="'+safe(question)+'">'+safe(question)+'</button>').join('')+'</div>';
}
function showHistoryAsk(subject=null,{fresh=false}={}){
 const context=askContext(subject);
 if(fresh||context.key!==historyAsk.context?.key){
  historyAsk.pending?.abort();
  historyAsk.pending=null;
  historyAsk.turns=[];
 }
 historyAsk.context=context;
 subject=context.subject;
 const label=subject?(subject.polity||subject.topic?yearText(context.year):dateText(subject)):'지금 보는 지도 · '+yearText(state.year);
 const photo=subject?.polity?detailPhotoMarkup({polity:subject.polity,artifact:subject.artifact,photo:subject.photo,article:subject.article,query:(subject.article||subject.polity)+' history'}):
  subject?detailPhotoMarkup({record:subject,artifact:subject.artifact,article:subject.article,language:subject.article?'en':'ko'}):'';
 showPanel('역사 질문','<div class="history-ask"><p class="ask-location">'+safe(label)+' · '+safe(context.region)+
  (subject?' · '+safe(subject.title):context.event?' · '+safe(context.event.title):'')+'</p>'+
  (photo?'<div class="ask-subject-photo">'+photo+'</div>':'')+
  '<div id="ask-conversation" aria-live="polite" aria-relevant="additions text"></div>'+
  '<div class="ask-start" id="ask-starters"><p>지금 보는 장면에서 물어보기</p>'+askSuggestionMarkup(context)+'</div>'+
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
async function submitHistoryAsk(raw,{summary=false,suggested=false}={}){
 const question=raw.trim().slice(0,280);
 if(!question||historyAsk.pending||!$('#history-question'))return;
 const context=historyAsk.context;
 const movieRequest=/(?:영화|드라마|시대극)/.test(question)&&
  /관련|추천|뭐가|있어|볼 만|볼만|배경|비슷/.test(question);
 const brief=movieRequest||summary?null:answerFromAtlas(question,historyAsk.turns.at(-1)?.brief);
 const records=askRecords(question,context,brief);
 const turn={question,brief};
 historyAsk.turns.push(turn);
 if(historyAsk.turns.length>12)historyAsk.turns.shift();
 $('#history-question').value='';
 if(movieRequest){
  const queryYear=question.match(/(?:기원전\s*|서기\s*)?\d{1,4}\s*년/)?.[0];
  const namedQuestion=!/^(이|그)\s*(?:시대|시기|무렵|문화권)/.test(question);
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
 if((brief&&!suggested)||!historyAskEndpoint){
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
  Object.assign(turn,askLocalResult(brief,records,error.message==='limit'?'limit':'unavailable'));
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
 if(button?.dataset.askPrompt)submitHistoryAsk(button.dataset.askPrompt,{suggested:true});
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
