// Online lookup uses the setting categories, not the work's release year.
const screenTopics=[
 {test:/고조선|단군|gojoseon|dangun/i,groups:['gojoseon-screen'],term:'Gojoseon',near:180},
 {test:/고구려|광개토|안시성|살수|goguryeo|gwanggaeto/i,groups:['goguryeo','goguryeo-screen'],term:'Goguryeo',
  categories:['Television series set in Goguryeo','Films set in Goguryeo'],near:105},
 {test:/Sui Dynasty|Sui and Tang|수나라|수당|수 양제|수의 중국 통일|살수대첩|^수$/i,
  groups:['sui-screen'],term:'the Sui dynasty',categories:['Television series set in the Sui dynasty'],
  queries:['"Sui dynasty" hastemplate:"Infobox television"','"Sui dynasty" hastemplate:"Infobox film"'],near:28},
 {test:/Cao Wei|Shu Han|Eastern Wu|Sun Wu|Three Kingdoms(?! of Korea)|조위|촉한|동오|오 \(삼국\)|중국 삼국|삼국지|위[·ㆍ ]?촉[·ㆍ ]?오|적벽|후한의 끝/i,
  groups:['kingdoms'],term:'the Three Kingdoms',categories:['Television series set in the Three Kingdoms','Films set in the Three Kingdoms'],
  queries:['incategory:"Works based on Romance of the Three Kingdoms"','"Romance of the Three Kingdoms" hastemplate:"Infobox television"'],near:85},
 {test:/joseon|choson|조선 왕조|조선 전기|계유정난|청령포|^조선$/i,groups:['joseon-screen'],term:'Joseon',near:55,requireDate:true},
 {test:/삼국시대|백제|신라|황산벌|baekje|silla/i,groups:['silla-screen','goguryeo-screen'],term:'Three Kingdoms of Korea',near:75},
 {test:/마우리아|아소카|칼링가|maurya|ashoka/i,groups:['maurya-screen'],term:'Maurya Empire',
  categories:['Television series set in the Maurya Empire'],near:80},
 {test:/인더스|모헨조|하라파|indus|mohenjo/i,groups:['indus-screen'],term:'Indus Valley Civilisation',near:250},
 {test:/잉카|페루|안데스|카하마르카|inca|peru|cajamarca/i,groups:['inca-screen'],term:'Inca Empire',
  categories:['Films set in the Inca Empire'],before:1650,near:95},
 {test:/아스테카|아즈텍|테노치티틀란|멕시코 정복|aztec|tenochtitlan/i,groups:['aztec-screen'],term:'Aztec Empire',
  categories:['Films set in the Aztec Empire'],near:90},
 {test:/마야|maya/i,groups:['maya-screen'],term:'Maya civilization',categories:['Films set in the Maya civilization'],near:110},
 {test:/인도|india/i,groups:['indus-screen'],term:'Indus Valley Civilisation',before:-1600,near:300},
 {test:/인도|india/i,groups:['maurya-screen'],term:'ancient India',before:500,near:100},
 {test:/멕시코|mexico/i,groups:['aztec-screen'],term:'Aztec Empire',before:1600,categories:['Films set in the Aztec Empire'],near:100},
 {test:/멕시코|mexico/i,groups:['mexico-modern'],term:'Mexico',near:45},
 {test:/로마 공화|카이사르|포에니|마살리아|카르타고|roman republic|caesar|carthage|massalia/i,
  groups:['punic-wars','ancient-rome'],term:'Roman Republic',categories:['Films set in ancient Rome'],near:140},
 {test:/로마 제국|로마|코모두스|roman empire|commodus|ancient rome/i,
  groups:['ancient-rome','alexandria'],term:'Roman Empire',categories:['Films set in the Roman Empire'],near:145},
 {test:/페르시아|스파르타|그리스|마케도니아|persian|sparta|greece|macedon/i,
  groups:['persian-wars','hellenistic','bronze-aegean'],term:'ancient Greece',categories:['Films set in ancient Greece'],before:500,near:120},
 {test:/진주만|pearl harbor/i,groups:['war-asia'],term:'Pearl Harbor',categories:['Films about the attack on Pearl Harbor'],warEvidence:/Pearl Harbor/i,near:1},
 {test:/노르망디|normandy/i,groups:['war-europe'],term:'Normandy landings',warEvidence:/Normandy|D-Day|Operation Overlord/i,near:1},
 {test:/홀로코스트|게토|holocaust|ghetto/i,groups:['war-europe','world-wars'],term:'Holocaust',warEvidence:/Holocaust|ghetto|Auschwitz/i,near:2}
];
const screenTheaters={
 europe:['유럽 전선','World War II in Europe','France','Germany','Poland','Italy','United Kingdom','Soviet Union','Netherlands','Belgium','Norway','Greece','Denmark','Finland','Yugoslavia','Czechoslovakia','Austria','Hungary','Romania'],
 pacific:['아시아·태평양','Pacific War','Hawaii','Japan','Philippines','China','Burma','Pacific Ocean','Okinawa','Singapore','Indonesia','Malaysia','Iwo Jima','Guadalcanal'],
 africa:['북아프리카','North African campaign','Egypt','Libya','Tunisia','Morocco','Algeria','North Africa']
};
const screenWorkName=text=>String(text||'').normalize('NFKC').toLowerCase().replace(/\s*\([^()]*\)\s*$/,'').replace(/[^\p{L}\p{N}]/gu,'');
const officialMediaReach=/\b(?:netflix\.com|hbo\.com|disney\.com|disneyplus\.com|apple\.com|primevideo\.com|warnerbros\.com|amblin\.com|sonypictures\.com|paramount(?:movies)?\.com)\b/;
const screenSearchCache=new Map();
const warPolityPlaces={
 'Kingdom of Great Britain':'United Kingdom','Nazi Germany':'Germany','Empire of Japan':'Japan',
 'French Third Republic':'France','Second Polish Republic':'Poland','United States of America':'United States',
 'Union of Soviet Socialist Republics':'Soviet Union','British Raj':'India','Kingdom of Italy':'Italy',
 'German Empire':'Germany','Russian Empire':'Russia','French Fourth Republic':'France'
};
const worldWarAt=year=>year>=1939&&year<=1945?'2':year>=1914&&year<=1919?'1':null;

function screenSearchContext(year,subject,options={}){
 const title=subject?.title||options.title||focusRegion().label;
 const searchable=[subject?.polity,subject?.article,title].filter(Boolean).join(' ');
 const topic=screenTopics.find(item=>item.test.test(searchable)&&(item.before===undefined||year<item.before));
 const war=options.war||worldWarAt(year);
 const theater=options.theater||(!options.wholeWar&&activeWar()?warFocus.theater:null);
 const usesWar=war&&(options.war||theater||!subject||topic?.groups.some(group=>group.startsWith('war-'))||
  /(?:Great Britain|Nazi Germany|German-held|Japan|Italy|Poland|France|British Raj|United States|Soviet|독일|폴란드|일본|영국|프랑스|세계대전|미드웨이|이오지마)/i.test(searchable));
 const exactPlace=usesWar?warPolityPlaces[subject?.polity]:undefined;
 const term=topic?.term||exactPlace||subject?.article||subject?.polity||
  (usesWar?'':{east:'East Asia',med:'Mediterranean',west:'Middle East',europe:'Europe',africa:'Africa',north:'North America',
   andes:'South America',southeast:'Southeast Asia',south:'India'}[state.focus]||'');
 return {year,title,subject,topic,term,exactPlace,war:usesWar?war:null,theater,wholeWar:Boolean(options.wholeWar)};
}
const screenPhrase=text=>'"'+text.replace(/["\\\r\n]/g,' ').slice(0,115)+'"';
const screenCategory=name=>'incategory:'+screenPhrase(name);

function screenSearchQueries(context){
 const {topic,year,term,war,theater,wholeWar,subject}=context;
 const queries=[];
 if(!subject&&!term&&!war&&year>=1500){
  queries.push(screenCategory('Films set in '+year),screenCategory('Television series set in '+year));
 }
 if(topic?.categories)queries.push(...topic.categories.map(screenCategory));
 if(topic?.queries)queries.push(...topic.queries);
 if(war){
  const warName=war==='2'?'World War II':'World War I';
  const warTerm=topic?.warEvidence?topic.term:context.exactPlace||(theater&&war==='2'?screenTheaters[theater][1]:warName);
  if(!wholeWar){
   queries.push(screenCategory('Films set in '+year)+' '+screenPhrase(warTerm));
   if(theater||context.exactPlace)queries.push(screenCategory('Films set in '+year)+' '+screenPhrase(warName));
  }
  if(topic?.warEvidence)queries.push(screenPhrase(topic.term)+' hastemplate:"Infobox film"');
  if(wholeWar||!topic){
   queries.push(screenCategory(warName+' films based on actual events'));
   if(wholeWar&&war==='2')queries.push(screenCategory('Documentary films about World War II'),
    screenPhrase('World War II')+' hastemplate:"Infobox film"');
  }
  if(theater||topic||wholeWar)queries.push(screenPhrase(term||warTerm)+' hastemplate:"Infobox television"');
 }
 if(!war&&term){
  queries.push(screenCategory('Films set in '+term),screenCategory('Television series set in '+term));
  if(!topic?.categories||topic.categories.length<2)queries.push(screenPhrase(term)+' hastemplate:"Infobox film"',screenPhrase(term)+' hastemplate:"Infobox television"');
 }
 return {host:'en.wikipedia.org',queries:[...new Set(queries)].slice(0,4)};
}
const screenWikiProps={
 prop:'description|categories|pageviews|langlinks|extracts|pageprops|pageimages',
 clshow:'!hidden',cllimit:'max',pvipdays:'30',lllang:'ko',exintro:'1',explaintext:'1',exlimit:'max',exchars:'600',ppprop:'disambiguation|wikibase_item',piprop:'name',pilicense:'free'
};
const stripWikiCategory=name=>name.replace(/^(?:Category|분류):/,'');
const screenExactSetting=/^(?:(?:Films|Television series|Television shows|Works|Animated films) set in) (.+)$/i;

function screenDates(categories){
 return categories.flatMap(category=>{
  const setting=category.match(screenExactSetting)?.[1]||'';
  const century=setting.match(/^(?:the )?(\d+)(?:st|nd|rd|th)[ -]century(?: (BC))?(?:$|[ -])/i);
  if(century){
   const n=Number(century[1]);
   const from=(n-1)*100+1,to=n*100;
   return [century[2]?[-to,-from,true]:[from,to,true]];
  }
  const exact=setting.match(/^([1-9]\d{0,3})(s)?(?: (BC))?$/);
  if(!exact)return [];
  const year=Number(exact[1])*(exact[3]?-1:1);
  return [[year,year+(exact[2]?9:0),Boolean(exact[2])]];
 });
}

function screenWikiWork(page,context,host){
 const {year,title,topic,term,war,theater,wholeWar,exactPlace}=context;
 if(page.pageprops?.disambiguation!==undefined||!page.extract||!page.title||/^(List of|Category:|Draft:)/i.test(page.title))return null;
 const about=[page.description,page.extract].filter(Boolean).join(' ');
 const release=about.match(/(?:^|[^0-9])((?:18[89]\d|19\d{2}|20[012]\d))(?:[–-]((?:19|20)\d{2}))?\s*(?:(?:년|released|directed)\b|[^.!?]{0,95}\b(?:film|series|miniseries|documentary|television show)\b)/i)||
  page.extract.match(/\bis an? ((?:18[89]\d|19\d{2}|20[012]\d))\b/i);
 const show=/(?:television|\bTV\b).{0,38}(?:series|show|program)|miniseries|드라마|텔레비전 프로그램/i.test(about);
 const doc=/documentary|다큐멘터리/i.test(page.description||'');
 const animation=/animat(?:ed|ion)|애니메이션/i.test(page.description||'');
 if(!release||(!show&&!doc&&!animation&&!/\bfilm\b|영화/i.test(about)))return null;
 if(/\b(?:canceled|cancelled|unproduced|upcoming|anthology series|reality television)\b/i.test(page.description||''))return null;
 const categories=(page.categories||[]).map(category=>stripWikiCategory(category.title));
 const setting=categories.flatMap(category=>category.match(screenExactSetting)?.[1]||[]);
 if(war&&!categories.some(category=>new RegExp(war==='2'?'World War II\\b|Pacific War|Pearl Harbor|Holocaust':'World War I\\b','i').test(category)))return null;
 if(war&&topic?.warEvidence){
  const related=topic.categories?.some(category=>categories.includes(category))||topic.warEvidence.test(about);
  if(!related)return null;
 }
 if(exactPlace&&war){
  const place=screenWorkName(exactPlace);
  if(!setting.some(location=>screenWorkName(location)===place))return null;
 }
 if(theater&&war==='2'&&!topic&&!exactPlace){
  const locations=screenTheaters[theater].slice(2).map(screenWorkName);
  const normalized=setting.map(screenWorkName);
  const theaterMatch=normalized.some(place=>locations.some(target=>place===target||place.startsWith(target+'during')));
  if(!theaterMatch&&!categories.some(category=>theater==='pacific'&&/Pacific War|Pearl Harbor/.test(category)))return null;
 }
 if(term&&!war){
  const needle=screenWorkName(term);
  const hasSetting=setting.some(place=>screenWorkName(place)===needle||
   (needle.length>=5&&screenWorkName(place).includes(needle)));
  const hasTopic=topic?.categories?.some(category=>categories.includes(category));
  const inSummary=about.toLowerCase().includes(term.toLowerCase())&&/\b(?:set|takes place|depicts|follows|based)\b/i.test(about);
  if(!hasSetting&&!hasTopic&&!inSummary)return null;
  // Multiple locations often mean the selected culture appears in a brief scene.
  if(setting.length>12&&!inSummary)return null;
 }
 const item=page.pageprops?.wikibase_item;
 const edition=screenEditionDetails[item];
 const dated=edition?.dates?[edition.dates]:screenDates(categories);
 const reference=wholeWar?(war==='2'?[1939,1945]:[1914,1918]):[year,year];
 const distance=([from,to])=>Math.max(0,from-reference[1],reference[0]-to);
 const date=dated.sort((a,b)=>distance(a)-distance(b)||Number(a[2])-Number(b[2]))[0];
 if(!date&&(!topic||topic.requireDate||war&&!topic.warEvidence))return null;
 if(date&&distance(date)>(war&&!topic?.warEvidence?0:topic?.near??(year>=1900?18:45)))return null;
 const relation=date?(distance(date)>0?'가까운 시기':wholeWar?'전쟁과 관련':date[2]?'같은 시대':'같은 연도'):
  war?'같은 사건 · 배경 연도 미상':'같은 문화권 · 배경 연도 미상';
 const dateLabel=date&&(date[0]===date[1]?yearText(date[0]):yearText(date[0])+'~'+yearText(date[1]));
 const original=page.title.replace(/\s+\([^()]*(?:film|series|miniseries)[^()]*\)$/i,'');
 const korean=edition?.title||page.langlinks?.[0]?.title?.replace(/\s+\([^()]*(?:영화|드라마|년|애니메이션)[^()]*\)$/,'');
 const views=Object.values(page.pageviews||{}).reduce((total,count)=>total+(count||0),0);
 const alternate=categories.some(category=>/alternate histor|fantasy|판타지/i.test(category))||
  /science fiction|science-fiction|time travel|fantasy/i.test(page.description||'');
 const documentary=doc||categories.some(category=>/documentary (film|series)/i.test(category));
 const official=categories.some(category=>/Netflix original|HBO original|Disney\+ original|Apple TV.{0,3} original|Amazon Prime Video original|Warner Bros\. films|Paramount Pictures films|Universal Pictures films|20th Century Fox films|Walt Disney Pictures films|Columbia Pictures films/i.test(category));
 const releaseYear=Number(release[1]);
 if(releaseYear>new Date().getFullYear())return null;
 const placeLabel=exactPlace?title:topic?title:war?theater?screenTheaters[theater][0]:war==='2'?'제2차 세계대전':'제1차 세계대전':title;
 const score=(date?distance(date)>0?100-Math.min(distance(date),95):date[2]?155:190:0)-
  (alternate?20:0)+(official?8:0)+Math.min(32,Math.log2(1+views)*2.2);
 return {item,freeImage:page.pageimage,title:korean||original,original,release:release[2]?release[1]+'–'+release[2]:release[1],type:documentary?'다큐멘터리':animation?'애니메이션':show?'드라마':'영화',
  relation,setting:edition?.setting||((dateLabel?dateLabel+' · ':'')+placeLabel),
  note:edition?.note||(alternate?'판타지·대체역사 요소가 있는 작품':''),score,views,date,
  url:edition?.source||'https://'+host+'/wiki/'+encodeURIComponent(page.title.replaceAll(' ','_'))};
}

async function discoverScreenWorks(context,offset=0){
 const {host,queries}=screenSearchQueries(context);
 if(!queries.length)return {works:[],more:false};
 const key=JSON.stringify([host,queries,context.year,context.title,context.theater,context.wholeWar,offset]);
 if(!screenSearchCache.has(key)){
  const task=Promise.allSettled(queries.map(query=>queryWikimedia(host,{
   generator:'search',gsrnamespace:'0',gsrlimit:'18',gsroffset:String(offset),gsrsearch:query,...screenWikiProps,exlimit:'18'
  }))).then(batches=>{
   const responses=batches.filter(batch=>batch.status==='fulfilled').map(batch=>batch.value);
   if(!responses.length)throw new Error('lookup');
   const pages=new Map(responses.flat().map(page=>[page.pageid,page]));
   const works=[...pages.values()].map(page=>screenWikiWork(page,context,host)).filter(Boolean)
    .sort((a,b)=>b.score-a.score||b.views-a.views);
   return {works,more:responses.some(pages=>pages.length===18)};
  }).catch(error=>{screenSearchCache.delete(key);throw error;});
  if(screenSearchCache.size>=50)screenSearchCache.delete(screenSearchCache.keys().next().value);
  screenSearchCache.set(key,task);
 }
 return screenSearchCache.get(key);
}

const aiScreenCache=new Map();
let aiScreenPending=false;
let aiScreenRetryAfter=0;
async function suggestScreenWorks(context){
 const key=JSON.stringify([context.year,context.title,context.term,context.war,context.theater,context.wholeWar]);
 if(!aiScreenCache.has(key)){
  if(aiScreenPending)throw new Error('busy');
  if(Date.now()<aiScreenRetryAfter)throw new Error('limit');
  aiScreenPending=true;
  const task=lookupAIScreenWorks(context).catch(error=>{
   aiScreenCache.delete(key);
   if(error.message==='limit')aiScreenRetryAfter=Date.now()+60000;
   throw error;
  }).finally(()=>{aiScreenPending=false;});
  if(aiScreenCache.size>=30)aiScreenCache.delete(aiScreenCache.keys().next().value);
  aiScreenCache.set(key,task);
 }
 return aiScreenCache.get(key);
}
async function lookupAIScreenWorks(context){
 const {year,title,term,war,theater,wholeWar}=context;
 const when=wholeWar?(war==='2'?'1939~1945년':'1914~1918년'):yearText(year);
 const topic=[title,term,theater&&screenTheaters[theater][0]].filter(Boolean).join(' / ').slice(0,105);
 const prompt='역사 작품 추천. '+when+' '+topic+
  '가 주요 배경인 실제 공개 영화·드라마·다큐 8편을 추천해 주세요. 시대와 장소가 맞는 작품 중 세계적으로 널리 배급된 작품 우선. 각 줄에 [[영문 위키백과 작품 문서 제목|공개연도]]만. 확실한 작품만 쓰고 제작국이나 개봉년도를 역사 배경과 혼동하지 마세요.';
 const response=await fetch(historyAskEndpoint,{
  method:'POST',headers:{'Content-Type':historyAskUsesAppsScript?'text/plain;charset=UTF-8':'application/json'},
  credentials:'omit',signal:AbortSignal.timeout(18000),
  body:JSON.stringify({question:prompt.slice(0,280),context:{year,region:title.slice(0,80),scene:topic.slice(0,100)},records:[],history:[]})
 });
 if(response.status===429)throw new Error('limit');
 if(!response.ok)throw new Error('unavailable');
 const result=await response.json();
 if(typeof result.answer!=='string')throw new Error(result.error==='limit'?'limit':'unavailable');
 const titles=[...result.answer.matchAll(/\[\[\s*([^\[\]|<>{}\n]{1,115})\s*\|\s*((?:18[89]|19\d|20[012])\d)\s*\]\]/g)].slice(0,8);
 if(!titles.length)return [];
 const years=new Map(titles.map(([,name,release])=>[screenWorkName(name),release]));
 const pages=await queryWikimedia('en.wikipedia.org',{
  titles:[...new Set(titles.map(([,name])=>name.trim()))].join('|'),redirects:'1',...screenWikiProps,exlimit:'8'
 });
 return pages.map(page=>{
  const work=screenWikiWork(page,context,'en.wikipedia.org');
  return work&&years.get(screenWorkName(page.title))===work.release.slice(0,4)?{...work,ai:true}:null;
 }).filter(Boolean);
}

function screenOnlineCards(works){
 return '<div class="context-works screen-card-list">'+works.map(work=>
  '<article class="media-card context-work screen-card">'+screenArtworkBox()+'<div class="screen-card-copy">'+
  '<div class="media-card-meta">'+safe(work.relation+' · '+work.type)+(work.ai?'<span>Gemini 제안</span>':'')+'</div>'+
  '<h4>'+safe(work.title)+' <small>'+safe(work.release)+'</small></h4>'+
  '<p class="media-setting">'+safe(work.setting)+'</p>'+
  (work.note?'<p>'+safe(work.note)+'</p>':'')+
  '<div class="media-links">'+sourceLink(['작품 및 배경 출처',work.url])+'</div></div></article>'
 ).join('')+'</div>';
}
function screenOnlineSlot(){
 return '<section class="screen-online" data-screen-online><p class="media-empty" role="status">시대와 지역으로 작품을 찾는 중…</p></section>';
}
function beginScreenDiscovery(slot,context,localWorks){
 if(!slot)return;
 slot.tabIndex=-1;
 $('#dialog-body [data-jump-online]')?.addEventListener('click',()=>{
  slot.scrollIntoView({block:'start'});
  slot.focus({preventScroll:true});
 });
 const used=new Set(localWorks.flatMap(work=>[screenWorkName(work.title),screenWorkName(work.original)]).filter(Boolean));
 const online=new Map();
 let offset=0,more=false,visible=8,busy=true,onlineError=false;
 const aiAvailable=Boolean(historyAskEndpoint&&(context.term||context.war||context.subject));
 let aiStatus='idle';
 const active=()=>slot.isConnected&&dialog.open;
 const merge=works=>{
  let added=0;
  for(const work of works){
   if(used.has(screenWorkName(work.title))||used.has(screenWorkName(work.original)))continue;
   if(!online.has(work.url))added++;
   online.set(work.url,{...work,ai:work.ai||online.get(work.url)?.ai});
  }
  return added;
 };
 const render=()=>{
  if(!active())return;
  const works=[...online.values()].sort((a,b)=>b.score-a.score||b.views-a.views);
  const lookupNote=busy?'작품 자료를 찾는 중…':onlineError?'온라인 작품 검색에 연결하지 못했어요.':
   works.length?'':'이 시대와 장소가 맞는 추가 작품을 찾지 못했어요.';
  const aiNote={
   loading:'Gemini가 추가 작품을 찾는 중…',
   limit:historyAskLimitNotice,
   busy:'Gemini가 앞에서 요청한 작품을 찾고 있어요. 잠시 뒤 다시 눌러 주세요.',
   unavailable:'Gemini 작품 검색에 연결하지 못했어요.',
   empty:'Gemini가 배경을 확인할 수 있는 새 작품을 찾지 못했어요.'
  }[aiStatus];
  const moreButton=(onlineError||more||works.length>visible)&&!busy?
   '<button type="button" data-screen-more>'+(onlineError?'다시 검색':'작품 더 찾기')+'</button>':'';
  const aiButton=aiAvailable&&!busy&&aiStatus!=='ready'&&aiStatus!=='empty'?
   '<div class="modal-actions"><button type="button" data-screen-ai'+(aiStatus==='loading'?' disabled':'')+'>Gemini로 더 찾기</button></div>':'';
  const shown=works.slice(0,visible);
  observeScreenArtwork(slot);
  slot.innerHTML=(works.length?'<h3>온라인에서 찾은 작품</h3>':'')+aiButton+
   (aiNote?'<p class="media-empty" role="status">'+aiNote+'</p>':'')+
   (lookupNote?'<p class="media-empty" role="status">'+lookupNote+'</p>':'')+
   (works.length?screenOnlineCards(shown):'')+moreButton;
  observeScreenArtwork(slot,shown);
 };
 const find=async()=>{
  busy=true;
  onlineError=false;
  render();
  try{
   const found=await discoverScreenWorks(context,offset);
   merge(found.works);
   offset+=18;
   more=found.more;
  }catch(_){onlineError=true;more=false;}
  finally{busy=false;render();}
 };
 const findWithGemini=async()=>{
  aiStatus='loading';
  render();
  try{
   const added=merge(await suggestScreenWorks(context));
   aiStatus=added?'ready':'empty';
   visible+=added;
  }catch(error){
   aiStatus=error.message==='limit'||error.message==='busy'?error.message:'unavailable';
  }finally{render();}
 };
 slot.addEventListener('click',event=>{
  if(event.target.closest('[data-screen-ai]')){
   if(aiStatus!=='loading')findWithGemini();
   return;
  }
  if(!event.target.closest('[data-screen-more]')||busy)return;
  if(online.size>visible){visible+=8;render();return;}
  visible+=8;
  find();
 });
 find();
}
