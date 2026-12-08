const $=selector=>document.querySelector(selector);
const byId=new Map(events.map(event=>[event.id,event]));
const laneById=new Map(cultureLanes.map(lane=>[lane[0],lane]));
const regionById=new Map(regionalTracks.map(track=>[track.id,track]));
const worldEvents=new Map(regionalTracks.map(track=>[track.id,events.filter(event=>
 track.areas.includes(event.region)||linkedTracks[event.id]?.includes(track.id))]));
const koreanEvents=events.filter(event=>event.region==='kr');
const chapters=[
 {from:-50000,year:-50000,name:'호모 사피엔스의 이동',korea:'kr-stone',world:['sapiens-dispersal','sahul-settlement','niah']},
 {from:-46000,year:-45000,name:'유라시아로 퍼지다',korea:'kr-stone',world:['bacho-k','sahul-settlement','niah']},
 {from:-41500,year:-40000,name:'동아시아와 사훌',korea:'kr-stone',world:['tianyuan-cave','sahul-settlement','bacho-k']},
 {from:-26000,year:-23000,name:'빙하기 절정',korea:'yellow-shelf',world:['white','willandra-prints','trangan']},
 {from:-17000,year:-15000,name:'빙하가 녹고 해안이 움직이다',korea:'kr-blade',world:['ice-melt','white','trangan']},
 {from:-13000,year:-12000,name:'아메리카의 초기 거주지',korea:'kr-blade',world:['lapa-do-santo','ice-melt','tepe']},
 {from:-12000,year:-8000,name:'정착과 초기 농경',korea:'gosan',world:['tepe','jericho','catal']},
 {from:-5250,year:-5000,name:'요서와 황허의 신석기 정착',korea:'zhaobaogou-5000',world:['yangshao-early','chinchorro','kuk']},
 {from:-4500,year:-3500,name:'홍산과 나일강의 동시대',korea:'amsa-neolithic',world:['hongshan-jade','naqada','trypillia-settlements']},
 {from:-2999,year:-2333,name:'소하연과 고조선의 건국 전승',korea:'goj',world:['liangzhu','longshan','eg']},
 {from:-2000,year:-2000,name:'요서와 초기 고조선 형성론',korea:'lower-xiajiadian',world:['longshan','indus','eg']},
 {from:-1599,year:-1500,name:'여러 청동기 문명의 성장',korea:'goj-early-state-view',world:['poverty','shang','hittite']},
 {from:-900,year:-800,name:'고조선 문명권의 여러 중심',korea:'goj-network',world:['polis','kush','chavin']},
 {from:-500,year:-400,name:'고조선과 초기 국가',korea:'goj-early',world:['acha','dongson','maurya']},
 {from:-200,year:-194,name:'위만조선과 부여',korea:'wiman',world:['han-throne','jin','dongson']},
 {from:-108,year:250,name:'부여와 고구려의 성장',korea:'buyeo-century',world:['teo','moche','han']},
 {from:285,year:346,name:'전연의 침공과 후기 부여',korea:'buyeo-346',world:['byz','gupta','aksum']},
 {from:475,year:475,name:'장수왕의 고구려',korea:'gogu-hanseong',world:['rome476','maya-site','aksum']},
 {from:494,year:494,name:'부여의 귀부와 삼국',korea:'buyeo-494',world:['rome476','buddha-wa','byz']},
 {from:538,year:552,name:'삼국과 해협 교류',korea:'gaya-wa',world:['buddha-wa','turk','tiwanaku']},
 {from:676,year:762,name:'남북국과 교역로',korea:'bal-jp',world:['bag','uyghur','charl']},
 {from:818,year:830,name:'해동성국 발해와 세계',korea:'bal-high',world:['maya','casarabe','ghana']},
 {from:936,year:1231,name:'고려와 몽골 제국',korea:'mongkol',world:['mongol','bagfall','aot']},
 {from:1392,year:1453,name:'15세기 중엽',korea:'hun',world:['ottoman','castillon-1453','tawan']},
 {from:1470,year:1492,name:'대양 항해의 시대',korea:'code',world:['col','songhai','gama']},
 {from:1592,year:1603,name:'전쟁과 동아시아 재편',korea:'imjin',world:['edo','hoi','roimata']},
 {from:1700,year:1776,name:'18세기의 혁명과 교역',korea:'kyuj',world:['us','fr','cook']},
 {from:1876,year:1876,name:'개항과 제국주의',korea:'ganghwa',world:['ottoman-constitution','berlinconf','viet']},
 {from:1910,year:1914,name:'제1차 세계대전',korea:'annex',world:['war-marne','war-kut','war-tsingtao']},
 {from:1919,year:1919,name:'전후 조약과 독립운동',korea:'march',world:['war-versailles','amritsar','may4']},
 {from:1939,year:1942,name:'제2차 세계대전',korea:'annex',world:['war-north-africa','war-singapore','war-midway']},
 {from:1945,year:1945,name:'해방과 탈식민화',korea:'lib',world:['un','indo','partition']},
 {from:1961,year:1987,name:'민주화와 냉전의 끝',korea:'june',world:['wall','istanbul-wh','mandela']},
 {from:2001,year:2026,name:'21세기의 세계',korea:'han-kang',world:['winter26','ipcc','viet20']}
];
const ottomanStops=[
 {id:'byz',place:'콘스탄티노폴리스',name:'해협의 수도',story:'콘스탄티노폴리스는 흑해와 지중해를 잇는 해협의 요충지였습니다. 이 수도를 중심으로 동로마의 정치와 교역이 이어졌습니다.',zoom:2.2},
 {id:'gallipoli1354',place:'갈리폴리',name:'발칸으로 건너가다',story:'북서 아나톨리아에서 자란 오스만 세력이 갈리폴리를 확보했습니다. 해협을 건너 병력과 물자를 옮기기 쉬워지면서 발칸 진출이 확대됐습니다.',zoom:2.7},
 {id:'ottoman',place:'콘스탄티노폴리스',name:'콘스탄티노폴리스 함락',story:'메흐메트 2세가 비잔티움의 수도를 점령했습니다. 보스포루스의 이 도시는 이후 오스만 제국의 정치와 건축, 교역의 중심지가 됐습니다.',zoom:2.65},
 {id:'selim',place:'카이로',name:'카이로까지 넓어진 제국',story:'셀림 1세는 맘루크 술탄국을 무너뜨렸습니다. 카이로와 동지중해의 도시들이 오스만 통치에 들어가면서 제국의 무게중심이 남쪽으로도 넓어졌습니다.',zoom:2.3},
 {id:'karlowitz',place:'카를로비츠',name:'중부 유럽의 경계가 바뀌다',story:'오스만과 합스부르크 등은 카를로비츠에서 강화 조약을 맺었습니다. 오스만이 중부 유럽의 여러 영토를 넘기면서 오래 이어진 접경 질서가 달라졌습니다.',zoom:2.6},
 {id:'tanz',place:'이스탄불',name:'제국의 제도를 고치다',story:'귈하네 칙령 이후 세금, 군역, 법과 행정 제도를 손보는 개혁이 이어졌습니다. 1876년의 헌법 공포와 이후의 헌정 실험은 이 시기를 더 깊이 읽는 단서입니다.',zoom:2.35},
 {id:'turkey',place:'앙카라',name:'제국에서 공화국으로',story:'발칸 전쟁과 제1차 세계대전 뒤 오스만의 영토는 크게 줄었습니다. 1922년 술탄제가 폐지되고, 이듬해 앙카라를 수도로 하는 튀르키예 공화국이 출범했습니다.',zoom:2.25}
];
const areaTrack=new Map(regionalTracks.flatMap(track=>track.areas.map(area=>[area,track])));
const dialog=$('#dialog');
const state={year:1453,region:'all',focus:'all',id:null,detail:null,playing:false,tour:null,returnTo:null,icePlace:null,northernTopic:null,northernView:'overview',koreaTheme:null,gojoseonWide:false};
const iceLayers={coast:true,routes:true};
const focusRegions={
 all:{label:'세계',center:[52,28],scale:1},
 east:{label:'동아시아',center:[117,36],scale:2.15,tracks:['east','southeast']},
 west:{label:'중동',center:[44,32],scale:2.5,tracks:['west','anatolia']},
 med:{label:'지중해',center:[16,39],scale:2.45,tracks:['europe','anatolia','africa','west']}
};
function focusRegion(id=state.focus){
 if(id==='europe'&&isGojoseonComparisonYear(state.year))return {label:'유럽',center:[15,44],scale:3.25,tracks:['europe']};
 const region=regionById.get(id);
 const camera=cultureCameras[id];
 if(camera)return {label:focusRegions[id]?.label||region.label,center:camera.slice(0,2),scale:camera[2],tracks:focusRegions[id]?.tracks||[id]};
 return focusRegions[id]||{label:region.label,center:hubs[region.areas[0]],scale:2.1,tracks:[id]};
}
function setRecordPanel(open,restoreFocus=false){
 $('#compare').hidden=!open;
 $('#toggle-records').setAttribute('aria-expanded',open);
 $('#toggle-records').textContent=open?'기록 접기':'기록 보기';
 if(restoreFocus)$(open?'#close-records':'#toggle-records').focus({preventScroll:true});
}
function chooseRegion(id){
 if(!focusRegions[id]&&!regionById.has(id))return;
 warFocus=null;
 if(dialog.open)dialog.close();
 if(state.tour){
  state.tour=null;
  state.returnTo=null;
  setRecordPanel(false);
 }
 state.icePlace=null;
 state.northernTopic=null;
 state.northernView='overview';
 state.koreaTheme=null;
 state.focus=id;
 state.region=id==='med'?'europe':id;
 state.id=null;
 state.detail=null;
 setPlaying(false);
 render({center:true});
}
function iceLimit(){return state.icePlace==='northeast'?northeastIceEndYear:iceEndYear;}
function iceActive(){return !state.tour&&isIceYear(state.year,iceLimit());}
let showBaikalHypothesis=false;
function iceGuide(){
 const stops=icePeriods.map(({year,label,summary})=>
  '<button type="button" class="ice-stop" data-ice-year="'+year+'"><small>'+safe(yearText(year))+'</small><strong>'+
  safe(label)+'</strong><span>'+safe(summary)+'</span></button>').join('');
 showPanel('인류의 이동과 빙하기','<div class="modal-actions"><button type="button" data-northeast-ice-guide>동북아 선사 탐방</button></div>'+
  '<div class="trail-link">'+stops+'</div>'+iceMethod());
}
function northeastIceGuide(){
 const stops=northeastIceStops.map(({year,id,label,summary})=>
  '<button type="button" class="ice-stop" data-northeast-ice-year="'+year+'"><small>'+safe(dateText(byId.get(id)))+
  '</small><strong>'+safe(label)+'</strong><span>'+safe(summary)+'</span></button>').join('');
 showPanel('동북아의 선사 인구 이동','<p>바이칼·아무르·연해주·한반도의 석기와 고대 DNA를 시간순으로 비교하세요.</p>'+
  '<div class="trail-link">'+stops+'</div>'+
  '<details><summary>지도에 표시한 연구와 윤명철의 견해</summary>'+
  '<p>짧은 청록 점선은 고대 DNA 연구에서 비교한 지역을 잇습니다. 이동 방향과 경유지는 여전히 연구 중입니다. 보라색 점선은 바이칼과 한반도를 연관 지어 보는 윤명철의 관점에서 비교할 지역을 그린 개략도입니다.</p>'+
  '<div class="modal-actions">'+['koreaPalaeolithic','baikalDna','amurDna','primoryeDna','koreaNeolithicDna','yoonBaikal'].map(key=>sourceLink(sources[key])).join('')+'</div></details>');
}
function iceMethod(){
 return '<details><summary>해안선과 점선의 근거</summary><p>금색은 현재 바다인 곳 중 당시 해수면에서 드러났을 것으로 추정한 땅입니다. 전 지구 평균 해수면과 오늘날의 지형·수심을 대조한 지도라 지역별 해수면, 빙상 두께, 옛 강줄기는 반영하지 못합니다. 점선은 여러 연구에서 논의되는 확산 방향을 그린 개략도입니다. 지도에서 유적을 누르면 실제 증거와 연대를 읽을 수 있습니다.</p><p>'+
  ['etopo','seaStack','glacialSea','yellowsea','bering','beringearly','doggerland','dispersal50','levantsapiens','laos','sahuldate'].map(key=>sourceLink(sources[key])).join(' · ')+'</p></details>';
}
function showIcePlaces(){
 const placesAtYear=Object.entries(icePlaces).map(([id,place])=>
  '<button type="button" data-ice-place="'+id+'" aria-pressed="'+(state.icePlace===id)+'">'+safe(place.label)+'</button>').join('');
 showPanel('같은 해, 다른 곳','<p class="card-label">'+safe(yearText(state.year))+' · 연도를 고정하고 지도만 이동합니다.</p>'+
  '<div class="trail-link">'+placesAtYear+'</div>'+iceMethod());
}
function visitIcePeriod(year){
 const stop=icePeriods.find(item=>item.year===year);
 if(!stop)return;
 openIceMap(stop,stop.place);
}
function openIceMap(stop,place){
 if(dialog.open)dialog.close();
 warFocus=null;
 state.tour=null;
 state.returnTo=null;
 state.region='all';
 state.focus='all';
 state.northernTopic=null;
 state.northernView='atlas';
 state.koreaTheme=null;
 state.icePlace=place;
 timeMode='ice';
 setPlaying(false);
 setRecordPanel(false);
 selectYear(stop.year,{event:byId.get(stop.id)});
}
function visitIcePlace(id){
 if(!iceActive()||!icePlaces[id])return;
 if(dialog.open)dialog.close();
 state.region='all';
 state.focus='all';
 state.icePlace=id;
 setRecordPanel(false);
 render({center:true});
}
function showNorthernOverview(){
 return state.northernView==='overview'&&!state.tour&&!state.icePlace;
}

function overviewNorthernTopic(year){
 if(year>=-2333&&year<-108)return 'gojoseon';
 return Object.keys(northeastStages).find(topic=>northeastStageAt(topic,year));
}

function northernActive(){
 const year=state.year;
 return !state.tour&&(state.focus==='east'||state.northernTopic)&&
  (Boolean(northernCultureAt(year))||state.northernTopic==='gojoseon'&&year>=-2333&&year<=-108||
   year>=-900&&(year<668||(year>=698&&year<926)));
}
function isGojoseonComparisonYear(year){
 return year>=-2333&&year<=-108;
}
function sameYearEuropeButton(year){
 return '<button type="button" data-ancient-europe-year="'+year+'">'+safe(yearText(year))+' 유럽 보기</button>';
}
function northernReferences(ids){
 return '<p class="northern-references">'+ids.map(key=>sourceLink(sources[key])).join(' · ')+'</p>';
}
function northernSeriesGuide(topic){
 const guide=northernGuides[topic];
 const steps=northernSeries[topic].map(([year,id,title,description])=>
  '<button type="button" class="ice-stop" data-north-topic="'+topic+'" data-north-year="'+year+'"><small>'+
  safe(dateText(byId.get(id)))+'</small><strong>'+safe(title)+'</strong><span>'+safe(description)+'</span></button>').join('');
 const comparison=topic==='gojoseon'?'<div class="modal-actions"><button type="button" data-goj-compare>황허·장강과 같은 시기 비교</button></div>':'';
 showPanel(guide.name,'<p>'+safe(guide.description)+'</p>'+comparison+'<div class="trail-link">'+steps+'</div>'+
  northernReferences(guide.sources)+northernGuideLinks()+
  '<div class="modal-actions">'+(topic==='gojoseon'?sameYearEuropeButton(isGojoseonComparisonYear(state.year)?state.year:guide.year):'')+
  '<button type="button" data-korean-history>한국사 연표</button></div>');
}
function showGojoseonComparison(){
 const matching=gojoseonPeers(state.year);
 const year=matching?state.year:-2000;
 const rows=matching||gojoseonPeers(-2000);
 const cards=rows.map(([label,id])=>{
  const event=byId.get(id);
  const ref=sources[event.source]||(event.source?.startsWith('https:')?['자료 원문',event.source]:null);
  return '<article class="goj-peer"><h3>'+safe(label)+'</h3>'+record(event)+'<p>'+safe(event.detail)+'</p>'+sourceLink(ref)+'</article>';
 }).join('');
 const years=[[-5000,'요서의 신석기'],[-3200,'홍산·황허·장강'],[-2333,'단군 건국 전승'],[-2000,'초기 청동기'],[-1700,'하가점하층과 얼리터우']];
 showPanel('동아시아의 여러 중심','<p class="card-label">'+safe(yearText(year))+' 무렵</p>'+
  '<div class="modal-actions"><button type="button" data-goj-wide="'+year+'">같은 시기 지도에 펼치기</button></div>'+
  '<div class="goj-peers">'+cards+'</div><div class="modal-actions">'+years.map(([at,text])=>
   '<button type="button" data-north-topic="gojoseon" data-north-year="'+at+'" data-goj-compare>'+safe(text)+'</button>').join('')+'</div>'+
  '<div class="modal-actions"><button type="button" data-north-guide="gojoseon">홍산에서 고조선까지</button></div>');
}
function northernGuideLinks(topics=Object.keys(northernGuides)){
 return '<div class="modal-actions">'+topics.map(topic=>'<button type="button" data-north-guide="'+topic+'">'+northernGuides[topic].name+'</button>').join('')+'</div>';
}
function visitNorthern(topic,year,{wide=false}={}){
 const steps=northernSeries[topic];
 const available=topic==='gojoseon'&&year>=-5250&&year<=-108||Boolean(northernExtentFor(topic,year));
 const step=steps.find(item=>item[0]===year)||
  (available?(steps.findLast(([at])=>at<=year)||steps[0]):null);
 if(!step)return;
 if(dialog.open)dialog.close();
 state.tour=null;
 state.returnTo=null;
 state.region='east';
 state.focus='east';
 state.icePlace=null;
 state.northernTopic=topic;
 state.koreaTheme=null;
 state.northernView='yoon';
 state.gojoseonWide=wide;
 const territoryToggle=$('#toggle-territories');
 if(topic==='gojoseon'&&territoryToggle.getAttribute('aria-pressed')==='false')territoryToggle.click();
 warFocus=null;
 mediaJourney=null;
 setPlaying(false);
 timeMode='fine';
 fineRange=fineWindow(year);
 selectYear(year,{event:byId.get(step[1])});
 setRecordPanel(!northernExtentFor(topic,year)&&!northernCultureAt(year)&&topic!=='gojoseon');
}
function showNorthernViews(){
 const details={
  overview:'세계 지도에서 고조선·고구려·발해의 시기별 추정 강역을 함께 표시합니다.',
  yoon:'윤명철이 제시한 해륙 문명권 관점으로 살펴봅니다. 보라색은 선사 유적 분포, 점선은 영향권이나 형성 배경의 개략 범위입니다.',
  routes:'황해와 동해의 항로, 요동과 송화강의 육로를 강조합니다.',
  comparison:'도성과 중심지 후보를 표시합니다.',
  atlas:'Cliopatria의 원본 경계 자료를 표시합니다.'
 };
 const options=Object.entries(northernViews).map(([id,label])=>
  '<button type="button" class="ice-stop" data-northern-view="'+id+'" aria-pressed="'+(state.northernView===id)+'"><strong>'+
  safe(label)+'</strong><span>'+safe(details[id])+'</span></button>').join('');
 const layers=northernLayers();
 const visibleIds=[...new Set(layers.flatMap(layer=>state.northernView==='comparison'?layer.comparison:layer.sites))];
 const locations=visibleIds.map(id=>'<button type="button" data-northern-site="'+id+'">'+safe(northernSites[id].name)+'</button>').join('');
 const places=locations?'<details><summary>지도 속 장소</summary><div class="modal-actions">'+locations+'</div></details>':'';
 showPanel('고대 동북아 지도 보기','<div class="trail-link">'+options+'</div>'+
  '<p>각 영역을 누르면 지도에 반영한 연구와 해석을 볼 수 있습니다.</p>'+
  places+northernGuideLinks());
}
function showNorthernCulture(culture){
 const event=byId.get(culture.event);
 const history=cultureHistories[culture.event];
 historyDetail={...event,title:culture.name,artifact:culture.artifact,history,period:culture.period};
 showPanel(culture.name,'<p class="card-label">유적 분포 · '+safe(culture.period)+'</p>'+
  entityHistoryMarkup(cultureHistories[culture.event],culture.period,'자료로 보는 시기')+
  timelineSceneMarkup(culture.event)+renderArtifact(culture.artifact)+'<p>'+safe(culture.summary)+'</p>'+
  '<div class="modal-actions"><button type="button" data-entity-branches>계보 보기</button>'+
  '<button type="button" data-north-guide="gojoseon">홍산문화에서 고조선까지</button>'+
  (culture.event==='hongshan-jade'?eastPortraitEntry('hongshan','northern-culture','생활 그림 비교'):'')+
  '<button type="button" data-culture-index>같은 시대 세계 문화</button></div>'+
  northernReferences(culture.sources));
}
function showNorthernReach(topic,reach){
 const history=northernPolityHistories[topic];
 const early=reach===earlyGojPerspective;
 const links=early?
  '<button type="button" data-event="goj-early-state-view">윤명철의 초기 국가 형성론</button>'+
  (gojoseonPeers(state.year)?'<button type="button" data-goj-compare>같은 시기 동아시아</button>':''):
  '<button type="button" data-northern-extent="'+topic+'">추정 강역 보기</button>';
 historyDetail={title:reach.name,topic,year:state.year,detail:reach.summary,history,period:reach.period};
 showPanel(reach.name,'<p class="card-label">'+safe(reach.period)+'</p>'+
  renderArtifact(topic==='gojoseon'&&!early?'dagger':null)+'<p>'+safe(reach.summary)+'</p>'+
  '<div class="modal-actions"><button type="button" data-entity-branches>계보 보기</button>'+links+
  (eastPortraitId(topic)?eastPortraitEntry(topic,'influence:'+topic,'생활 그림 비교'):'')+
  '<button type="button" data-detail-ask>이 기록 질문</button>'+
  '<button type="button" data-north-guide="'+topic+'">시대별 기록</button></div>'+northernReferences(reach.sources));
}
function showNorthernExtent(topic){
 const extent=northernExtentFor(topic,state.year);
 if(!extent){northernSeriesGuide(topic);return;}
 const reach=northernInfluenceAt(topic,state.year);
 const history=northernPolityHistories[topic];
 historyDetail={title:extent.name,topic,year:state.year,detail:extent.summary,history,period:extent.period};
 showPanel(extent.name,'<p class="card-label">추정 강역 · '+safe(extent.period)+'</p>'+
  entityHistoryMarkup(history,'','존속 시기')+
  renderArtifact(topic==='gojoseon'?'dagger':topic==='buyeo'?'songhua':null)+'<p>'+safe(extent.summary)+'</p>'+
  '<div class="modal-actions"><button type="button" data-entity-branches>계보 보기</button>'+
  (eastPortraitId(topic)?eastPortraitEntry(topic,'extent:'+topic,'생활 그림 비교'):'')+
  '<button type="button" data-detail-ask>이 기록 질문</button>'+
  '<button type="button" data-north-guide="'+topic+'">시대별 기록</button>'+
  (showNorthernOverview()&&topic!=='buyeo'?'<button type="button" data-north-topic="'+topic+'" data-north-year="'+state.year+'">문명권 자세히 보기</button>':'')+
  (reach?'<button type="button" data-northern-reach="'+topic+'">'+safe(reach.label)+' 보기</button>':'')+
  (topic==='gojoseon'?sameYearEuropeButton(state.year):'')+'</div>'+northernReferences(extent.sources)+
  (history?'<div class="modal-actions polity-references">'+history.sources
   .filter(ref=>ref&&!extent.sources.some(id=>sources[id]?.[1]===ref[1])).map(sourceLink).join('')+'</div>':''));
}
function showNorthernSite(id){
 const place=northernSites[id];
 const cultureRecord=northernCultureAt(state.year);
 const topic=state.northernTopic&&northernGuides[state.northernTopic]?state.northernTopic:null;
 const portrait=id==='easternMohe'||id==='lowerAmur'?'malgal':null;
 historyDetail={title:place.name,id:cultureRecord?.event,topic,year:state.year,detail:place.detail};
 showPanel(place.name,renderArtifact(place.artifact||(id==='jilin'?'songhua':null))+'<p>'+safe(place.detail)+'</p><p>'+sourceLink(sources[place.source])+
  (place.compare?' · '+sourceLink(sources[place.compare]):'')+'</p>'+
  '<div class="modal-actions"><button type="button" data-entity-branches>계보 보기</button>'+ (portrait?eastPortraitEntry(portrait,'north:'+id,'말갈 생활 그림'):'')+'</div>');
}
function showRegions(){
 const focused=Object.entries(regionalExplore).map(([id,info])=>
  '<button type="button" class="ice-stop" data-region-timeline="'+id+'"><strong>'+safe(regionById.get(id).label)+'</strong><span>'+
  safe(info.description)+' · '+worldEvents.get(id).length+'개 기록</span></button>').join('');
 const others=regionalTracks.filter(track=>!Object.hasOwn(focusRegions,track.id)&&!Object.hasOwn(regionalExplore,track.id));
 showPanel('대륙별 기록','<div class="trail-link">'+focused+'</div><h3>지도에서 다른 지역 보기</h3><div class="trail-link">'+others.map(track=>
  '<button type="button" data-focus-region="'+track.id+'">'+safe(track.label)+'</button>').join('')+'</div>');
}
function showRegionalTimeline(key){
 const items=worldEvents.get(key);
 const chapters=trackContext[key].map(([from,to,title,description])=>{
  const records=items.filter(event=>from<=event.year&&event.year<=to);
  return '<details'+(from<=state.year&&state.year<=to?' open':'')+'><summary>'+safe(title)+(records.length?' · '+records.length+'개':'')+'</summary>'+
   '<p class="card-label">'+safe(formatRange(from,to))+'</p><p>'+safe(description)+'</p>'+
   '<div class="record-list">'+records.map(event=>record(event,key)).join('')+'</div></details>';
 }).join('');
 showPanel(regionById.get(key).label,'<p class="card-label">'+safe(yearText(state.year))+' · 전체 연표 '+items.length+'개 기록</p>'+
  '<div class="modal-actions"><button type="button" data-focus-region="'+key+'">이 연도의 지역 지도 보기</button>'+
  '<button type="button" data-region-chooser>대륙 다시 고르기</button>'+
  (culturalRegions[key]?'<button type="button" data-culture-region="'+key+'">문화와 유적</button>':'')+
  (key==='east'?eastPortraitEntry('','east'):'')+'</div>'+chapters);
}
const chapterAt=year=>chapters.findLast(chapter=>chapter.from<=year);
const currentChapter=()=>chapterAt(state.year);
const safe=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const count=new Intl.NumberFormat('ko-KR');
let saved;
try{
 const stored=JSON.parse(localStorage.getItem('gyeop-history-bookmarks')||'[]');
 saved=new Set(stored.filter(id=>byId.has(id)));
}catch{saved=new Set();}
function yearText(year){
 if(year<=-10000){
  const age=-year,rest=age%10000;
  return '약 '+Math.floor(age/10000)+'만 '+(rest?count.format(rest)+'':'')+'년 전';
 }
 return (year<0?'기원전 ':'')+Math.abs(year)+'년';
}
const dateText=event=>event.date||yearText(event.year);
function contextAt(key,year=state.year){
 return (key==='kr'?koreanContext:trackContext[key]).find(([from,to])=>year>=from&&year<=to);
}
function formatRange(from,to){
 if(from===-50000&&to===endYear)return '약 5만 년 전부터 현재까지';
 if(from<=-10000&&to<=-10000)return '약 '+count.format(-from)+'~'+count.format(-to)+'년 전';
 if(from<0&&to<0)return count.format(-from)+'~'+count.format(-to)+'년경 (기원전)';
 return yearText(from)+'~'+yearText(to);
}
function record(event,track=null){
 return '<button type="button" class="record" data-event="'+event.id+'"'+(track?' data-record-track="'+track+'"':'')+' aria-current="'+(event.id===state.id)+'"><time>'+safe(dateText(event))+'</time><strong>'+safe(event.title)+'</strong></button>';
}
function relatedTo(items,year){
 const span=year<-12000?6000:year<-3500?1500:year<1?400:year<1400?85:year<1800?45:year<1900?24:12;
 return items.filter(event=>Math.abs(event.year-year)<=span).sort((a,b)=>Math.abs(a.year-year)-Math.abs(b.year-year)||a.year-b.year);
}
function sideEvents(key){return key==='kr'?koreanEvents:worldEvents.get(key);}
function recordSet({worldwide=false}={}){
 if(activeWar())return warRows();
 const chapter=currentChapter();
 const current=byId.get(state.id);
 const isChapterYear=state.year===chapter.year;
 const northeast=iceActive()&&state.icePlace==='northeast';
 const korean=current?.region==='kr'?current:
  (northeast?(state.year>=-4100?byId.get('korea-neolithic-dna'):
   state.year>=-8000?byId.get('gosan'):
   state.year>=-26000&&state.year<-17000?byId.get('yellow-shelf'):
   state.year>=-43000?byId.get('korea-upper-palaeolithic'):byId.get('kr-stone')):
   state.year>=-26000&&state.year<-17000?byId.get('yellow-shelf'):
   state.year>=-900&&state.year<-500?byId.get('goj-network'):
   state.year>=-300&&state.year<-194?byId.get('goj-yan-frontier'):
   state.year>=-500&&state.year<-300?byId.get('goj-early'):
   state.year>=-200&&state.year<=-109?byId.get(state.year<-130?'wiman':'goj-war'):
   isChapterYear?byId.get(chapter.korea):relatedTo(koreanEvents,state.year)[0]);
 const korea={event:korean,key:'kr',badge:'한'};
 const all=worldwide||state.focus==='all'||state.region==='all';
 const favorite=focusRegion();
 const items=all?events.filter(event=>event.region!=='kr'):
  [...new Set(favorite.tracks.flatMap(key=>worldEvents.get(key)))].filter(event=>{
   if(state.focus!=='med')return true;
   const [lon,lat]=places[event.id]||hubs[event.region];
   return lon>=-12&&lon<=42&&lat>=23&&lat<=53;
  });
 const featured=isChapterYear?chapter.world.map(id=>byId.get(id)).filter(event=>items.includes(event)):[];
 const neighbors=relatedTo(items,state.year);
 const context=Object.hasOwn(regionalExplore,state.region)?contextAt(state.region):null;
 const samePeriod=context&&neighbors.length<3
  ?items.filter(event=>context[0]<=event.year&&event.year<=context[1]).sort((a,b)=>Math.abs(a.year-state.year)-Math.abs(b.year-state.year))
  :[];
 const european=(all||state.region==='europe')&&isGojoseonComparisonYear(state.year)
  ?byId.get(ancientEuropeTimeline.find(([from,to])=>from<=state.year&&state.year<=to)?.[2]):null;
 const relevant=[...new Set([current,european,...featured,...neighbors,...samePeriod])].filter(event=>event&&items.includes(event));
 const chosen=[];
 const seen=new Set();
 for(const event of relevant){
  const key=areaTrack.get(event.region).id;
  if(all&&seen.has(key))continue;
  chosen.push(event);
  seen.add(key);
  if(chosen.length===3)break;
 }
 const world=chosen.map((event,index)=>({event,key:all?areaTrack.get(event.region).id:state.region,badge:String(index+1)}));
 if(world.length<3&&all){
  const fallback=chapter.world.map(id=>areaTrack.get(byId.get(id).region).id);
  const keys=[...new Set([...fallback,...regionById.keys()])].filter(key=>!seen.has(key));
  for(const key of keys.slice(0,3-world.length))world.push({key,badge:String(world.length+1)});
 }
 if(world.length===0)world.push({key:state.region,badge:'1'});
 const alongside=!worldwide&&state.year>=-194&&state.year<=-109
  ?byId.get(korean?.id==='buyeo-rise'?(state.year<-130?'wiman':'goj-war'):'buyeo-rise'):null;
 return alongside?[korea,{event:alongside,key:'kr',badge:alongside.id==='buyeo-rise'?'부':'고'},...world.slice(0,2)]:[korea,...world];
}
function rowTitle(entry){
 return entry.event?.title||contextAt(entry.key)[2];
}
function rowLabel(entry){
 const region=entry.key==='kr'?(northernIds.has(entry.event?.id)?'고대 동북아':'한반도'):regionById.get(entry.key).label;
 if(!entry.event)return region+' · 시기 개괄';
 const geographicNote=places[entry.event.id]?'':' · 지역 대표점';
 return region+' · '+dateText(entry.event)+geographicNote;
}
const rowId=entry=>entry.event?.id||entry.key;
// Each chapter opens a representative record or a more detailed ancient map.
const koreanHistoryStops=[
 ['kr-stone','선사 시대','한반도와 동북아의 구석기·신석기',-50000,-5251],
 ['gojoseon','고조선','홍산에서 고조선까지 · 윤명철 문명권',-5250,-109],
 ['goguryeo','삼국과 가야','고구려·백제·신라와 가야가 공존한 시대',-108,675],
 ['balhae','남북국','신라와 발해, 두 질서의 공존',676,899],
 ['three','후삼국과 고려','후삼국 통일과 고려의 성장',900,1391],
 ['joseon','조선','한양에서 시작된 새 왕조',1392,1875],
 ['ganghwa','개항과 대한제국','개항에서 대한제국까지',1876,1909],
 ['march','일제강점기','식민 지배와 독립운동',1910,1944],
 ['lib','광복과 분단','광복, 분단과 6·25 전쟁',1945,1960],
 ['june','현대 한국','산업화와 민주화 이후',1961,endYear]
];
function showKoreanHistory(){
 const stops=koreanHistoryStops.map(([id,label,summary,from,to])=>{
  const year=northernGuides[id]?.year??byId.get(id).year;
  const current=state.year>=from&&state.year<=to;
  return '<button type="button" class="ice-stop" data-korean-stop="'+id+'" aria-current="'+current+'"><small>'+
   safe(id==='gojoseon'?'기원전 5000년 무렵부터':yearText(year))+'</small><strong>'+safe(label)+'</strong><span>'+safe(summary)+'</span></button>';
 }).join('');
 const themes=Object.entries(koreaThemes).map(([id,{title}])=>'<button type="button" data-korea-theme="'+id+'">'+safe(title)+'</button>').join('');
 showPanel('한국사','<div class="modal-actions"><button type="button" data-reign-open data-reign-origin="korea">역대 왕계</button><button type="button" data-korean-stop="gojoseon">고조선 · 윤명철 문명권</button><button type="button" data-north-guide="gojoseon">기원전 5000년부터 둘러보기</button>'+eastPortraitEntry('','korea')+'</div>'+
  '<h3>주제별 지도</h3><div class="modal-actions korea-themes">'+themes+'</div>'+
  '<details><summary>고대 동북아의 강역과 교류</summary>'+northernGuideLinks()+'</details>'+
  '<h3>시대별 지도</h3>'+
  '<div class="trail-link korean-chapters">'+stops+'</div><div class="modal-actions">'+
  '<button type="button" data-region-story="kr">이 무렵 한반도 기록</button></div>');
}
function visitKoreanHistory(id){
 if(!koreanHistoryStops.some(([key])=>key===id))return;
 if(id==='gojoseon'){
  const year=state.year>=-5250&&state.year<=-108?state.year:northernGuides.gojoseon.year;
  visitNorthern('gojoseon',year);
  return;
 }
 const entry={goguryeo:'buyeo-sabi',balhae:'bal-high'}[id]||id;
 const event=byId.get(entry);
 if(id==='kr-stone'){northeastIceGuide();return;}
 const theme={goguryeo:'kingdoms',balhae:'north',three:'later',joseon:'joseon',ganghwa:'modern',march:'modern',lib:'modern',june:'modern'}[id]||'overview';
 const year=id==='three'?918:event.year;
 visitKoreaMap(theme,year);
}
function showKoreaTheme(id){
 const theme=koreaThemes[id];
 if(!theme)return;
 const note=id==='north'?'<p>일본에 남은 발해 사절의 기록과 연해주의 발굴 유적을 따라갑니다. 알래스카 청동은 다른 시기의 베링해협 교류 자료입니다. 발해 제작품인지는 확인되지 않았어요.</p>':
  id==='alliance'?'<p>433년 화친부터 553년 결렬까지, 두 왕국의 도읍을 이은 점선을 따라가 보세요.</p>':
  id==='gando'?'<p>변경의 경계 협상과 한인 이주·독립운동을 시간순으로 봅니다. 점은 기록에 나온 장소나 일대를 나타냅니다.</p>':'';
 const records=theme.ids.map(id=>byId.get(id)).filter(Boolean).sort((a,b)=>a.year-b.year);
 showPanel(theme.title,note+'<div class="modal-actions"><button type="button" data-korea-map="'+id+'">지도에서 보기</button>'+
  '<button type="button" data-korean-history>한국사 전체</button>'+eastPortraitEntry(id==='north'?'balhae':id==='kingdoms'?'baekje':'','theme:'+id)+'</div><div class="record-list">'+
  records.map(event=>'<button type="button" class="record" data-korea-map="'+id+'" data-korea-record="'+event.id+'">'+
   '<time>'+safe(dateText(event))+'</time><strong>'+safe(event.title)+'</strong></button>').join('')+'</div>');
}
function visitKoreaMap(id,year,event=null){
 const theme=koreaThemes[id];
 if(!theme&&id!=='overview')return;
 if(dialog.open)dialog.close();
 setPlaying(false);
 warFocus=null;
 mediaJourney=null;
 Object.assign(state,{tour:null,returnTo:null,focus:'east',region:'all',icePlace:null,northernTopic:null,northernView:'overview',koreaTheme:id});
 timeMode='fine';
 fineRange=fineWindow(year);
 setRecordPanel(false);
 selectYear(year,{event});
 if(event)showEvent(event.id);
}
function visitKoreaRecord(theme,id){
 const event=byId.get(id);
 if(!event)return;
 visitKoreaMap(theme,event.year,event);
}
function renderSameEra(){
 const war=Boolean(activeWar());
 $('#era-strip').classList.toggle('war-era',war);
 $('#open-chapters').hidden=!war;
 $('#choose-era').hidden=war;
 const strip=$('#same-era');
 strip.hidden=war;
 if(war)return;
 const records=recordSet({worldwide:true});
 const summary=records.map(entry=>{
  const {event,key}=entry;
  const region=key==='kr'?(northernIds.has(event?.id)?'고대 동북아':'한반도'):regionById.get(key).label;
  const date=event&&(northernIds.has(event.id)||ancientEuropeRows.some(([id])=>id===event.id)||['polis','thermopylae480'].includes(event.id))
   ?dateText(event):event?yearText(event.year):'이 무렵';
  const title=rowTitle(entry);
  const action=event?'data-event="'+event.id+'"':'data-region-story="'+key+'"';
  const accessible=region+' · '+(event?dateText(event):date)+' · '+title;
  return '<button type="button" class="same-era-record'+(key==='kr'?' same-era-korea':'')+'" '+action+' aria-label="'+safe(accessible)+'" title="'+safe(accessible)+'">'+
   '<small>'+safe(region)+' · '+safe(date)+'</small><strong>'+safe(title)+'</strong></button>';
 }).join('');
 if(strip.dataset.summary===summary)return;
 strip.dataset.summary=summary;
 strip.innerHTML=summary;
}
function compareRow(entry){
 return '<button type="button" class="compare-row'+(entry.key==='kr'?' korea':'')+'" data-inline="'+rowId(entry)+'" aria-controls="inline-detail" aria-expanded="'+(state.detail===rowId(entry))+'">'+
  '<span class="marker" aria-hidden="true">'+safe(entry.badge)+'</span><span class="row-text"><span class="row-meta">'+safe(rowLabel(entry))+'</span><strong>'+safe(rowTitle(entry))+'</strong></span><span class="expand" aria-hidden="true">'+(state.detail===rowId(entry)?'−':'+')+'</span></button>';
}
function stopAt(){
 return state.tour&&state.tour.stops[state.tour.step];
}
function setEraButton(selector,chapter,label){
 const button=$(selector);
 button.disabled=!chapter;
 button.innerHTML=chapter?'<small>'+safe(label)+'</small><strong>'+safe(chapter.name)+'</strong>':'<small>'+safe(label)+'</small><strong>'+(selector==='#prev'?'탐색 시작':'마지막 시대')+'</strong>';
}
function render({center=false,announce=true,locate=null}={}){
 const chapter=currentChapter();
 const index=chapters.indexOf(chapter);
 const stop=stopAt();
 const tour=state.tour;
 $('#scene-title').textContent=tour?tour.title:'두꺼비 역사탐방';
 $('.scene-head').toggleAttribute('data-tour',Boolean(tour));
 document.body.classList.toggle('touring',Boolean(tour));
 const date=state.year===1453&&!tour?'1453년 무렵':yearText(state.year);
 $('#scene-date').textContent=tour?date+' · '+(tour.step+1)+' / '+tour.stops.length:date;
 $('#timeline-dock').hidden=Boolean(tour);
 if(!tour)syncYearSlider(date);
 const ice=iceActive();
 $('.ice-tools').hidden=Boolean(tour);
 $('#open-east-portraits').hidden=activeWar()||!['east','all'].includes(state.focus);
 const reignButton=$('#open-year-reigns');
 const reignLabel=koreanReignShortcut(state.year);
 reignButton.hidden=!(reignLabel&&!tour&&!activeWar());
 reignButton.textContent=reignLabel;
 reignButton.setAttribute('aria-label',yearText(state.year)+' 한국 왕계 · '+reignLabel);
 $('#ice-controls').hidden=!ice;
 $('#baikal-hypothesis').hidden=state.icePlace!=='northeast'||state.year<-14000;
 renderCultureControls();
 $('#toggle-rivers').hidden=ice;
 const isGojoseonTour=state.northernTopic==='gojoseon';
 const overviewTopic=!tour&&['all','east'].includes(state.focus)&&overviewNorthernTopic(state.year);
 const nearbyTopic=overviewTopic||(!tour&&state.focus==='east'&&state.year>=-5250&&state.year<=-108?'gojoseon':null);
 const hasNorthernLayers=northernActive();
 const seriesButton=$('#open-northern-series');
 $('#northern-controls').hidden=!(hasNorthernLayers||nearbyTopic);
 seriesButton.hidden=!(isGojoseonTour||nearbyTopic);
 seriesButton.dataset.northernTopic=nearbyTopic||'';
 seriesButton.textContent=isGojoseonTour?'고조선 시대 선택':nearbyTopic==='gojoseon'?'고조선 문명권':nearbyTopic?northernGuides[nearbyTopic].name+' 지도':'';
 $('#open-gojoseon-comparison').hidden=!isGojoseonTour||!gojoseonPeers(state.year);
 $('#northern-view').hidden=!(hasNorthernLayers||overviewTopic);
 const koreaTopic=$('#korea-map-topic');
 const showKoreaTopic=state.koreaTheme&&(!ice&&!tour&&!activeWar());
 koreaTopic.hidden=!showKoreaTopic;
 if(showKoreaTopic)koreaTopic.textContent=koreaThemes[state.koreaTheme]?.title||'한국사 주제';
 const culture=northernCultureAt(state.year);
 $('#northern-view').textContent=state.northernView==='yoon'&&state.northernTopic!=='gojoseon'
  ?'추정 강역·영향권':northernViews[state.northernView];
 const reach=northernInfluenceAt(state.northernTopic||overviewTopic,state.year);
 const switchContinent=$('#same-year-continent');
 switchContinent.hidden=Boolean(tour)||!isGojoseonComparisonYear(state.year)||!['all','east','europe','med'].includes(state.focus);
 switchContinent.textContent=['europe','med'].includes(state.focus)?'같은 해 동아시아':'같은 해 유럽';
 $('#northern-key').textContent={
  yoon:state.northernTopic==='gojoseon'&&state.year>=-2333&&state.year<-900?'점선 · 초기 문명권 견해':
   culture?'보라 · 유적 분포':reach?'채색 · 추정 강역 / 점선 · 영향권':'추정 경계 · 교류로',
  routes:culture?'보라 · 유적 분포':'점선 · 해륙 교류',
  comparison:culture?'보라 · 유적 분포':'점 · 도성과 중심지 후보',
  overview:state.year<-900?'점선 · 초기 문명권 견해':
   reach?'채색 · 추정 강역 / 점선 · 영향권':'채색 · 추정 강역',
  atlas:''
 }[state.northernView];
 $('#northern-key').hidden=state.northernView==='atlas'||(showNorthernOverview()&&!overviewTopic);
 $('.map-info').hidden=ice;
 $('#open-ice').classList.toggle('ice-active',ice);
 renderWarControls();
 $('#return-world').hidden=!tour;
 $('#trail-strip').hidden=!tour;
 document.querySelectorAll('[data-focus-region]').forEach(button=>
  button.setAttribute('aria-pressed',button.dataset.focusRegion===state.focus));
 $('#open-regions').setAttribute('aria-pressed',!focusRegions[state.focus]);
 $('#open-regions').textContent=focusRegions[state.focus]?'대륙별 기록':focusRegion().label;
 $('#compare-title').textContent=tour?'이야기':'이 무렵의 기록';
 $('#inline-detail').hidden=true;
 if(tour){
  renderTour(stop);
 }else{
  const records=recordSet();
  setEraButton('#prev',chapters[index-1],'이전 시대');
  setEraButton('#next',chapters[index+1],'다음 시대');
  $('#compare-cards').innerHTML='<div class="compare-cards">'+records.map(compareRow).join('')+'</div>';
  const ottomanHere=records.find(({event})=>ottomanStops.some(stop=>stop.id===event?.id));
  const ottomanButton=ottomanHere
   ?'<button type="button" data-trail="0" data-trail-from="'+ottomanHere.event.id+'">오스만 이어 보기</button>'
   :'<button type="button" data-trail="0">오스만 탐방</button>';
  $('#compare-more').innerHTML=(Object.hasOwn(regionalExplore,state.region)
   ?'<button type="button" data-region-timeline="'+state.region+'">지역 전체 연표</button>':'')+
   (state.region==='all'||state.region==='anatolia'?ottomanButton:'')+
   (periodMedia.some(onScreenYear)?'<button type="button" data-period-media="now">이 시대의 영화·드라마</button>':'')+
   (state.playing?'<button type="button" data-stop-play>자동 넘기기 멈춤</button>':'');
  $('#map-label').textContent='한반도 · '+focusRegion().label;
  renderSameEra();
  if(activeWar())renderWarRecordLinks();
  if(state.detail)renderInline(state.detail);
 }
 if(announce)$('#announcement').textContent=date+' '+(stop?.name||chapter.name);
 renderMediaJourney();
 window.dispatchEvent(new CustomEvent('atlas:update',{detail:{center,locate}}));
}
function selectYear(year,{event=null,center=true,announce=true,locate=null}={}){
 state.year=year;
 if(warFocus&&!activeWar())warFocus=null;
 state.id=event?.id||null;
 state.detail=event?.id||null;
 if(event&&event.region!=='kr'&&state.region!=='all'&&!worldEvents.get(state.region).includes(event)){
  state.region=areaTrack.get(event.region).id;
  state.focus=state.region;
 }
 render({center,announce,locate});
}
function stepChapter(direction){
 if(activeWar()){stepYear(direction);return;}
 const index=chapters.indexOf(currentChapter())+direction;
 if(index<0||index>=chapters.length)return false;
 selectYear(chapters[index].year,{center:false});
 return true;
}
let playTimer;
function setPlaying(enabled){
 clearTimeout(playTimer);
 state.playing=enabled;
 const control=$('[data-stop-play]');
 if(control)control.hidden=!enabled;
 if(enabled)playTimer=setTimeout(()=>{
  if(stepChapter(1))setPlaying(true);
  else setPlaying(false);
 },3650);
}
function showPanel(title,body,{autofocus=false}={}){
 setPlaying(false);
 $('#dialog-title').textContent=title;
 $('#dialog-body').innerHTML=body;
 if(!dialog.open)dialog.showModal();
 loadDetailPhotos($('#dialog-body'));
 dialog.scrollTop=0;
 if(autofocus){$('#panel-input').focus();$('#panel-input').select();}
 else $('#close').focus();
}
function chapterButtons(){
 return '<div class="chapter-list">'+chapters.map(chapter=>
  '<button type="button" class="chapter-card" data-year="'+chapter.year+'" aria-current="'+(currentChapter()===chapter)+'"><time>'+safe(yearText(chapter.year))+'</time><strong>'+safe(chapter.name)+'</strong></button>').join('')+'</div>';
}
function showChapters(){
 if(activeWar()){showWars(warFocus.id);return;}
 showPanel('시대 고르기','<div class="modal-actions chapter-actions"><button type="button" data-year="-50000">약 5만 년 전부터</button><button type="button" data-autoplay>자동 넘기기</button><button type="button" data-exact>전체 연표</button></div>'+chapterButtons());
}
function sourceLink(ref){
 return ref?'<a href="'+safe(ref[1])+'" target="_blank" rel="noopener">'+safe(ref[0])+'</a>':'';
}
function branchEntry(){
 return '<div class="modal-actions branch-entry"><button type="button" data-entity-branches>계보 보기</button></div>';
}
function contextualActions(summaryLabel=''){
 return '<div class="modal-actions detail-actions">'+
  '<button type="button" data-detail-summary>'+safe(summaryLabel||'AI 해설')+'</button>'+
  '<button type="button" data-detail-media>이 시대 영화·드라마</button><button type="button" data-detail-ask>이 기록 질문</button></div>';
}
let historyDetail=null;
function showEvent(id,track){
 const event=byId.get(id);
 const label=northernIds.has(id)?'고대 동북아':laneById.get(event.region)[1];
 const ref=sources[event.source]||(event.source?['참고 자료',event.source]:null);
 historyDetail=event;
 const theme=Object.hasOwn(koreaThemes,state.koreaTheme)&&koreaThemes[state.koreaTheme].ids.includes(id)?state.koreaTheme:
  Object.entries(koreaThemes).find(([,item])=>item.ids.includes(id))?.[0];
 const themeLink=theme?'<button type="button" data-korea-theme="'+theme+'">'+safe(koreaThemes[theme].title)+'</button>':'';
 const portrait=eastPortraitForRecord(id);
 const scene=timelineSceneMarkup(event.id);
 const photo=detailPhotoMarkup({record:event,query:event.title});
 const description='<p>'+safe(event.detail)+'</p>';
 showPanel(event.title,'<p class="card-label">'+safe(label)+' · '+safe(dateText(event))+'</p>'+branchEntry()+
  timelineRulerDetails(event.id)+(scene?scene+description+photo:photo+description)+
  (portrait?'<div class="modal-actions">'+eastPortraitEntry(portrait,id,'생활 그림 비교')+'</div>':'')+
  contextualActions()+'<div class="modal-actions">'+
  '<button type="button" data-go-event="'+event.id+'"'+(track?' data-record-track="'+track+'"':'')+'>이 연도로 이동</button>'+
  (track?'<button type="button" data-region-timeline="'+track+'">지역 연표로 돌아가기</button>':'')+
  themeLink+timelineLifeLink(event.year)+'<button type="button" data-save="'+event.id+'">'+(saved.has(event.id)?'저장 취소':'기록 저장')+'</button>'+sourceLink(ref)+'</div>');
}
function showRegionStory(key){
 const track=regionById.get(key);
 const [from,to,title,description,ref]=contextAt(key);
 const items=sideEvents(key);
 const samePeriod=items.filter(event=>event.year>=from&&event.year<=to);
 const earlier=items.findLast(event=>event.year<from);
 const later=items.find(event=>event.year>to);
 const older=earlier?'<h3>앞선 기록</h3>'+record(earlier):'';
 const newer=later?'<h3>이후 기록</h3>'+record(later):'';
 showPanel(track?.label||'한국사','<p class="card-label">'+safe(formatRange(from,to))+'</p><h3>'+safe(title)+'</h3><p>'+safe(description)+'</p>'+
  (ref?'<p>'+sourceLink(sources[ref])+'</p>':'')+
  (samePeriod.length?'<h3>이 시기의 기록</h3><div class="record-list">'+samePeriod.map(record).join('')+'</div>':'')+older+newer);
}
function trailGraph(entry){
 const width=entry.columns.length*135+8;
 const height=Math.max(...entry.columns.map(column=>column.length))*64+8;
 const x=column=>8+column*135;
 const y=row=>7+row*64;
 const lines=entry.links.map(([a,b,c,d,kind])=>{
  const start=x(a)+110,end=x(c)+(a===c?110:0),sy=y(b)+23,ey=y(d)+23;
  const bend=a===c?start+14:(start+end)/2;
  const colors={split:'#a16a38',continuity:'#44745f',exchange:'#4f6187',conflict:'#a85446'};
  return '<path d="M '+start+' '+sy+' C '+bend+' '+sy+' '+bend+' '+ey+' '+end+' '+ey+'" fill="none" stroke="'+colors[kind]+'" stroke-width="2" '+(kind==='exchange'?'stroke-dasharray="4 3"':'')+'/>';
 }).join('');
 const nodes=entry.columns.flatMap((column,c)=>column.map((id,r)=>{
  const event=byId.get(id);
  return '<button type="button" data-event="'+id+'" title="'+safe(dateText(event))+'" style="left:'+x(c)+'px;top:'+y(r)+'px">'+safe(event.title)+'</button>';
 })).join('');
 return '<div class="trail-graph" tabindex="0" aria-label="문화권의 분기와 교류"><div style="width:'+width+'px;height:'+height+'px"><svg viewBox="0 0 '+width+' '+height+'" aria-hidden="true">'+lines+'</svg>'+nodes+'</div></div>';
}
function showTrails(){
 showPanel('문화권 탐방','<div class="trail-link"><button type="button" data-culture-index>세계의 문화와 유적</button><button type="button" data-ice-guide>인류의 이동과 빙하기</button>'+lineage.map((entry,i)=>
  '<button type="button" data-trail="'+i+'">'+safe(i===0?'오스만 제국 따라가기':entry.title)+'</button>').join('')+'</div>');
}
function startTour(index,fromId){
 const entry=lineage[index];
 const ottoman=index===0;
 const stops=ottoman?ottomanStops:
  entry.columns.flat().map(id=>byId.get(id)).sort((a,b)=>a.year-b.year)
   .map(event=>({id:event.id,name:event.title,story:event.detail,zoom:1.9}));
 if(!state.tour)state.returnTo={year:state.year,region:state.region,focus:state.focus,id:state.id,detail:state.detail};
 state.tour={title:ottoman?'오스만 제국':entry.title,stops,step:0,index};
 if(dialog.open)dialog.close();
 setPlaying(false);
 state.detail=null;
 const start=stops.findIndex(stop=>stop.id===fromId);
 moveTour(Math.max(0,start));
 setRecordPanel(true);
 window.scrollTo({top:0,behavior:'instant'});
 $('#scene-title').focus({preventScroll:true});
}
function moveTour(step){
 const tour=state.tour;
 if(step<0||step>=tour.stops.length)return;
 tour.step=step;
 state.year=byId.get(stopAt().id).year;
 render({center:true});
}
function returnWorld({compare=false}={}){
 const stop=stopAt();
 const current=byId.get(stop.id);
 const previous=state.returnTo;
 state.tour=null;
 state.returnTo=null;
 if(dialog.open)dialog.close();
 if(compare){
  state.region='all';
  state.focus='all';
  selectYear(current.year,{event:current});
 }else{
  Object.assign(state,previous);
  render({center:true});
 }
 window.scrollTo({top:0,behavior:'instant'});
 $('#scene-title').focus({preventScroll:true});
}
function renderTour(stop){
 const event=byId.get(stop.id);
 const tour=state.tour;
 const [before,after]=[tour.stops[tour.step-1],tour.stops[tour.step+1]];
 const stepButton=(item,step,label)=>'<button type="button" '+(item?'data-tour-step="'+step+'"':'disabled')+'><small>'+label+'</small><strong>'+safe(item?.name||(step<0?'탐방 시작':'탐방 끝'))+'</strong></button>';
 $('#trail-strip').innerHTML=stepButton(before,tour.step-1,'이전 단계')+
  '<button type="button" data-tour-index aria-current="true"><small>현재 단계 · 목차</small><strong>'+safe(stop.name)+'</strong></button>'+
  stepButton(after,tour.step+1,'다음 단계');
 const label=laneById.get(event.region)[1];
 const ref=sources[event.source]||['참고 자료',event.source];
 const detail='<div class="tour-story" tabindex="-1"><p class="card-label">'+safe(dateText(event))+' · '+safe(label)+'</p><h3>'+safe(stop.name)+'</h3>'+renderArtifact(artifactByEvent[stop.id])+'<p>'+safe(stop.story)+'</p><div class="modal-actions"><button type="button" data-tour-compare>같은 시대의 세계 보기</button>'+sourceLink(ref)+'</div></div>';
 const korea=recordSet()[0];
 $('#compare-cards').innerHTML=detail+'<div class="tour-low"><h3 class="card-label">이 무렵 한반도</h3>'+compareRow(korea)+'</div>';
 $('#compare-more').innerHTML='<button type="button" data-tour-index>탐방 목차</button>';
 $('#map-label').textContent=label;
 if(state.detail===rowId(korea))renderInline(state.detail);
}
function showTourIndex(){
 const tour=state.tour;
 const entry=lineage[tour.index];
 const additional=tour.index===0?worldEvents.get('anatolia').filter(event=>event.year>=330&&event.year<=1923):[];
 showPanel('탐방 목차','<p>'+safe(entry.lead)+'</p><div class="chapter-list">'+tour.stops.map((stop,i)=>
  '<button type="button" class="chapter-card" data-tour-step="'+i+'" aria-current="'+(i===tour.step)+'"><time>'+safe(dateText(byId.get(stop.id)))+'</time><strong>'+safe(stop.name)+'</strong></button>').join('')+'</div>'+
  '<details><summary>문화권 관계도로 보기</summary>'+trailGraph(entry)+'</details>'+
  (additional.length?'<details><summary>오스만 관련 기록 더 보기</summary><div class="record-list">'+additional.map(record).join('')+'</div></details>':''));
}
function renderInline(id){
 const panel=$('#inline-detail');
 const entry=recordSet().find(row=>rowId(row)===id);
 if(!entry){
  panel.hidden=true;
  return;
 }
 const event=entry.event;
 const [,,title,description,contextSource]=contextAt(entry.key);
 const ref=event?(sources[event.source]||['참고 자료',event.source]):sources[contextSource];
 const tourStop=ottomanStops.find(stop=>stop.id===event?.id);
 panel.innerHTML='<div class="detail-top"><div><p class="card-label">'+safe(rowLabel(entry))+'</p><h3>'+safe(rowTitle(entry)||title)+'</h3></div><button type="button" class="detail-close" data-close-inline aria-label="기록 접기">×</button></div><p>'+
  safe(event?.detail||description)+'</p>'+(event?detailPhotoMarkup({record:event,query:event.title}):'')+'<div class="modal-actions">'+
  (event?'<button type="button" data-save="'+event.id+'">'+(saved.has(event.id)?'저장 취소':'기록 저장')+'</button>':'')+
  (tourStop&&!state.tour?'<button type="button" data-trail="0" data-trail-from="'+event.id+'">이 장면부터 오스만 따라가기</button>':'')+
  (event?'<button type="button" data-event="'+event.id+'">사진·해설·영화</button>':'')+
  mediaEventButton(event?.id)+'<button type="button" data-region-story="'+entry.key+'">이 지역의 기록</button>'+sourceLink(ref)+'</div>';
 panel.hidden=false;
 loadDetailPhotos(panel);
}
function selectInline(id,{fromMap=false}={}){
 setRecordPanel(true);
 const closing=state.detail===id&&!fromMap;
 state.detail=closing?null:id;
 document.querySelectorAll('[data-inline]').forEach(button=>{
  const current=button.dataset.inline===state.detail;
  button.setAttribute('aria-expanded',current);
  button.querySelector('.expand').textContent=current?'−':'+';
 });
 if(closing)$('#inline-detail').hidden=true;
 else{
  renderInline(id);
  if(!$('#inline-detail').hidden){
   $('#inline-detail').focus({preventScroll:true});
   $('#inline-detail').scrollIntoView({block:'nearest'});
  }
 }
 window.dispatchEvent(new CustomEvent('atlas:update',{detail:{focus:closing?null:id,center:!fromMap&&!closing&&!state.tour}}));
}
function visibleMapContent(){
 const records=recordSet();
 const stop=stopAt();
 const rows=stop?[records[0],{event:byId.get(stop.id),badge:'',key:'tour',label:stop.place}]:records;
 const ids=new Set(rows.map(row=>row.event?.id).filter(Boolean));
 const currentRoutes=routes.map((route,index)=>({route,index})).filter(({route:[,a,b]})=>ids.has(a)&&ids.has(b));
 return {rows,currentRoutes};
}
function clickMapRecord(id){
 const rows=recordSet();
 if(state.tour&&rowId(rows[0])!==id){
  setRecordPanel(true);
  $('.tour-story').focus({preventScroll:true});
  $('.tour-story').scrollIntoView({block:'nearest'});
 }else if(rows.some(entry=>rowId(entry)===id)){
  selectInline(id,{fromMap:true});
 }
}
function showRoute(index){
 const [,a,b,kind,label]=routes[index];
 showPanel(label,'<p>'+safe(relations[kind][0])+'</p><div class="record-list">'+record(byId.get(a))+record(byId.get(b))+'</div>');
}
function refreshSaved(){
 $('#saved-count').textContent=String(saved.size);
 $('#saved-count').hidden=!saved.size;
}
function showSaved(){
 const records=events.filter(event=>saved.has(event.id));
 showPanel('저장한 기록',records.length?'<div class="record-list">'+records.map(record).join('')+'</div>':'<p>기록을 열고 저장을 누르면 여기에 모입니다.</p>');
}
function showSources(){
 const refs=['paleokr','neolkr','bronzekr','kr','world','ottoman','istanbul','ottmap','willandra','niah','white'];
 showPanel('출처와 지도 안내','<p>각 기록 옆에 실제 연대나 시기 범위를 표시합니다. 한 화면에서 비교하는 사건들은 같은 해의 사건과 그 무렵의 기록을 포함합니다. 위치가 넓거나 세부 좌표가 없는 기록의 표식은 지역 대표점입니다. 영토 레이어는 선택 연도와 같거나 앞선 자료의 추정 경계를 표시하며, 원본 자료의 연도를 지도에 따로 적습니다. 당시 정치체의 범위를 재구성한 자료이며, 보라색 마름모는 문화와 유적의 대표 장소입니다. 하천과 지형은 현재 지리 자료를 기준으로 표시합니다. 3D 지구본은 고도를 과장해 보여 주며 모래색은 사막·건조 지대, 황록색은 초원·사바나를 나타냅니다. 빙하기에는 해수면에 따라 당시 노출됐을 대륙붕을 표시합니다.</p>'+iceMethod()+'<ul>'+
  refs.map(id=>'<li>'+sourceLink(sources[id])+'</li>').join('')+
  '<li>'+sourceLink(['Aligned Cliopatria v1.2 · UC Merced Library','https://github.com/ucmerced-giscenter/cliopatria/releases/tag/v1.2-dev'])+' · '+sourceLink(['CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'])+' (정치체와 이름이 있는 집단만 추출, 세계 지도용으로 형상 단순화)</li><li>'+sourceLink(['NOAA · ETOPO 2022 지형·수심 자료','https://www.ncei.noaa.gov/products/etopo-global-relief-model'])+'</li><li>'+sourceLink(['Dinerstein 외 · RESOLVE 세계 생태권 2017','https://ecoregions.world/'])+' · '+sourceLink(['CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'])+' (생태권을 표시용 색상 자료로 변환)</li><li>'+sourceLink(['미국 의회도서관 · 아야소피아 사진 자료, 1890~1900년경','https://www.loc.gov/item/2003653107/'])+'</li><li>'+sourceLink(['Natural Earth · 해안선과 하천','https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-rivers-lake-centerlines/'])+'</li></ul>');
}
function parseYear(input){
 const value=input.trim().replaceAll(',','');
 if(/^(오늘|현재)$/.test(value))return endYear;
 const age=value.match(/^(?:약\s*)?(\d+)\s*만\s*(\d+)?\s*년\s*전$/);
 if(age)return -(Number(age[1])*10000+Number(age[2]||0));
 const match=value.match(/^(기원전|서기|BCE?\s*)?\s*(-?\d+)\s*년?\s*(전|BCE?)?$/i);
 if(!match)return NaN;
 const year=Number(match[2]);
 return match[1]?.trim()==='기원전'||/BC/i.test(match[1]||'')||match[3]?-Math.abs(year):year;
}
const scaleStops=[[-50000,0],[-25000,175],[-12000,270],[-3500,390],[1,520],[1000,630],[1500,740],[1800,840],[1900,900],[2000,970],[2026,1000]];
function interpolate(value,from,to){
 const index=scaleStops.findIndex(stop=>stop[from]>=value);
 if(index<=0)return scaleStops[index===0?0:scaleStops.length-1][to];
 const a=scaleStops[index-1],b=scaleStops[index];
 return a[to]+(b[to]-a[to])*(value-a[from])/(b[from]-a[from]);
}
const yearSlider=$('#year-slider');
const timelineDock=$('#timeline-dock');
const mapFooter=$('.map-bottom');
const updateDockFootprint=()=>{
 const height=timelineDock.getBoundingClientRect().height;
 const footerHeight=mapFooter.getBoundingClientRect().height;
 document.documentElement.style.setProperty('--timeline-height',height+'px');
 document.documentElement.style.setProperty('--map-footer-height',footerHeight+'px');
};
const dockObserver=new ResizeObserver(updateDockFootprint);
dockObserver.observe(timelineDock);
dockObserver.observe(mapFooter);
const time=[...document.querySelectorAll('[data-time-mode]')];
let timeMode='fine';
let fineRange=null;
let sliderFrame=0;
function fineWindow(year){
 const start=Math.max(startYear,Math.min(endYear-100,year-50));
 return [start,start+100];
}
function syncYearSlider(date){
 if(!fineRange||state.year<fineRange[0]||state.year>fineRange[1])fineRange=fineWindow(state.year);
 const [start,end]=fineRange;
 const ice=iceActive();
 if(timeMode==='ice'&&!ice||timeMode==='war'&&!activeWar())timeMode='fine';
 const war=timeMode==='war'?activeWar():null;
 const fine=timeMode==='fine';
 const glacial=timeMode==='ice';
 yearSlider.min=String(war?war.start:glacial?startYear:fine?start:0);
 yearSlider.max=String(war?war.end:glacial?iceLimit():fine?end:5000);
 yearSlider.step=glacial?'100':'1';
 if(!sliderFrame)yearSlider.value=String(fine||glacial||war?state.year:Math.round(interpolate(state.year,0,1)*5));
 yearSlider.setAttribute('aria-valuetext',date);
 const yearButton=$('#open-year-field');
 const fullYear=yearText(state.year);
 yearButton.textContent=state.year<=-10000?'약 '+count.format(-state.year)+'년 전':fullYear;
 yearButton.title=fullYear;
 yearButton.setAttribute('aria-label',fullYear+' · 연도 직접 입력');
 $('#range-start').textContent=yearText(war?war.start:fine?start:startYear);
 const midpoint=Math.round((start+end)/2);
 $('#range-mid').textContent=fine?(midpoint===0?'기원전·서기':yearText(midpoint)):'전체 시간';
 $('#range-end').textContent=yearText(war?war.end:glacial?iceLimit():fine?end:endYear);
 if(war)$('#range-mid').textContent=war.name;
 if(glacial)$('#range-mid').textContent=state.icePlace==='northeast'?'동북아 선사 탐방':'빙하기 해수면 변화';
 time.forEach(button=>{
  if(button.dataset.timeMode==='ice')button.hidden=!ice;
  button.setAttribute('aria-pressed',button.dataset.timeMode===timeMode);
 });
 document.querySelectorAll('[data-year-step]').forEach(button=>{
  const base=Number(button.dataset.yearStep);
  const step=war?base/10:base;
  button.textContent=(step<0?'−':'+')+Math.abs(step)+'년';
  button.setAttribute('aria-label',Math.abs(step)+'년 '+(step<0?'전':'뒤'));
  button.hidden=Boolean(war&&Math.abs(base)===100);
  button.disabled=state.year===(war?.start??startYear)&&step<0||
   state.year===(war?.end??endYear)&&step>0;
 });
}
function yearFromSlider(){
 const value=Number(yearSlider.value);
 const raw=timeMode==='wide'?Math.round(interpolate(value/5,1,0)):value;
 return raw===0?1:raw;
}
function stepYear(direction){
 setPlaying(false);
 const war=timeMode==='war'?activeWar():null;
 const candidate=state.year+direction;
 const adjusted=state.year<0&&candidate>=0?candidate+1:state.year>0&&candidate<=0?candidate-1:candidate;
 selectYear(Math.max(war?.start??startYear,Math.min(war?.end??endYear,adjusted)),{center:false});
}
time.forEach(button=>button.onclick=()=>{
 const wasWar=Boolean(activeWar());
 warFocus=null;
 timeMode=button.dataset.timeMode;
 if(timeMode==='fine')fineRange=fineWindow(state.year);
 if(wasWar)render({announce:false});
 else syncYearSlider(yearText(state.year));
});
yearSlider.addEventListener('input',()=>{
 setPlaying(false);
 if(!sliderFrame)sliderFrame=requestAnimationFrame(()=>{
  selectYear(yearFromSlider(),{center:false,announce:false});
  sliderFrame=0;
 });
});
yearSlider.addEventListener('change',()=>{
 const year=yearFromSlider();
 cancelAnimationFrame(sliderFrame);
 sliderFrame=0;
 selectYear(year,{center:false});
});
yearSlider.addEventListener('keydown',event=>{
 const direction={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[event.key];
 if(!direction)return;
 event.preventDefault();
 const unit=timeMode==='ice'?100:1;
 stepYear(direction*unit*(event.shiftKey?10:1));
});
function yearForm(search=false,prefill=false){
 return '<form class="dialog-form" id="panel-form" data-form="'+(search?'search':'year')+'"><label class="sr" for="panel-input">'+(search?'사건 또는 연도':'이동할 연도')+'</label><input type="'+(search?'search':'text')+'" id="panel-input" required '+(prefill?'value="'+safe(state.year<0?'기원전 '+Math.abs(state.year):state.year)+'" ':'')+'placeholder="'+(search?'예: 훈민정음, 오스만, 1453':'예: 1453, 기원전 8000')+'"><button type="submit">'+(search?'검색':'이동')+'</button></form>';
}
function recordsNear(year){
 return [...events].sort((a,b)=>Math.abs(a.year-year)-Math.abs(b.year-year)||a.year-b.year).slice(0,12)
  .sort((a,b)=>a.year-b.year).map(record).join('');
}
function showTime(){
 showPanel('연도 직접 이동 · 전체 연표',yearForm()+
  '<label class="sr" for="time-dial">전체 시간축</label><input type="range" class="timeline-dial" id="time-dial" min="0" max="1000" value="'+Math.round(interpolate(state.year,0,1))+'" aria-valuetext="'+yearText(state.year)+'">'+
  '<div class="dial-caption"><span>약 5만 년 전</span><output id="dial-date" for="time-dial">'+yearText(state.year)+'</output><span>'+endYear+'년</span></div>'+
  '<div class="modal-actions"><button type="button" id="jump-dial" data-year="'+state.year+'">이 시점 비교하기</button></div><h3>가까운 연도의 기록</h3><div class="record-list" id="dial-records">'+recordsNear(state.year)+'</div>'+
  '<details><summary>전체 기록 '+events.length+'개</summary><div class="record-list">'+events.map(record).join('')+'</div></details>');
}
function showSearch(){
 showPanel('기록 찾기',yearForm(true)+'<div class="record-list" id="search-results"></div>',{autofocus:true});
}
function visitYear(year){
 if(dialog.open)dialog.close();
 const wasTour=Boolean(state.tour);
 state.tour=null;
 state.returnTo=null;
 setPlaying(false);
 if(isIceYear(year)&&!isIceYear(state.year))timeMode='ice';
 if(year<-5250||year>=926)state.northernTopic=null;
 fineRange=timeMode==='fine'?fineWindow(year):fineRange;
 selectYear(year,{center:wasTour});
}
$('#open-regions').onclick=showRegions;
$('#open-cultures').onclick=()=>Object.hasOwn(culturalRegions,state.focus)?showCultureRegion(state.focus):showCultureIndex();
$('#open-korean-history').onclick=showKoreanHistory;
$('#korea-map-topic').onclick=()=>koreaThemes[state.koreaTheme]?showKoreaTheme(state.koreaTheme):showKoreanHistory();
$('#choose-era').onclick=showChapters;
$('#open-wars').onclick=()=>showWars(activeWar()?warFocus.id:null);
$('#war-exit').onclick=()=>{warFocus=null;timeMode='fine';chooseRegion('all');};
$('#northern-view').onclick=showNorthernViews;
$('#open-northern-series').onclick=({currentTarget})=>{
 const topic=currentTarget.dataset.northernTopic;
 if(state.northernTopic==='gojoseon')northernSeriesGuide('gojoseon');
 else if(topic)visitNorthern(topic,state.year);
};
$('#open-gojoseon-comparison').onclick=showGojoseonComparison;
$('#open-ice').onclick=iceGuide;
$('#northeast-ice').onclick=northeastIceGuide;
$('#baikal-hypothesis').onclick=()=>{
 showBaikalHypothesis=!showBaikalHypothesis;
 $('#baikal-hypothesis').setAttribute('aria-pressed',showBaikalHypothesis);
 scheduleMap();
};
$('#open-period-media').onclick=()=>showPeriodMedia();
$('#ice-places').onclick=showIcePlaces;
for(const [key,button] of Object.entries({coast:$('#ice-coast'),routes:$('#ice-routes')})){
 button.onclick=()=>{
  iceLayers[key]=!iceLayers[key];
  button.setAttribute('aria-pressed',iceLayers[key]);
  scheduleMap();
 };
}
$('#toggle-records').onclick=()=>setRecordPanel($('#compare').hidden,true);
$('#close-records').onclick=()=>setRecordPanel(false,true);
setRecordPanel(false);
$('#prev').onclick=()=>{setPlaying(false);stepChapter(-1);};
$('#next').onclick=()=>{setPlaying(false);stepChapter(1);};
$('#open-chapters').onclick=showChapters;
$('#open-trails').onclick=showTrails;
$('#open-year-field').onclick=()=>showPanel('연도 직접 이동',yearForm(false,true),{autofocus:true});
$('#open-search').onclick=showSearch;
$('#open-history-ask').onclick=()=>showHistoryAsk();
$('#same-year-continent').onclick=()=>{
 const region=['europe','med'].includes(state.focus)?'east':'europe';
 setRecordPanel(false);
 chooseRegion(region);
};
$('#open-saved').onclick=showSaved;
$('#open-sources').onclick=showSources;
$('#return-world').onclick=()=>returnWorld();
$('#close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
document.addEventListener('input',e=>{
 if(e.target.id==='panel-input')e.target.setCustomValidity('');
 if(e.target.id==='time-dial'){
  const rawYear=Math.round(interpolate(Number(e.target.value),1,0));
  const year=rawYear===0?1:rawYear;
  const label=yearText(year);
  e.target.setAttribute('aria-valuetext',label);
  $('#dial-date').textContent=label;
  $('#jump-dial').dataset.year=String(year);
  $('#dial-records').innerHTML=recordsNear(year);
 }
});
document.addEventListener('submit',e=>{
 if(e.target.id!=='panel-form')return;
 e.preventDefault();
 const input=$('#panel-input');
 const year=parseYear(input.value);
 if(Number.isFinite(year)&&year!==0&&year>=startYear&&year<=endYear){visitYear(year);return;}
 if(e.target.dataset.form==='year'){
  input.setCustomValidity('약 5만 년 전부터 '+endYear+'년 사이의 연도를 입력해 주세요.');
  input.reportValidity();
  return;
 }
 const parts=input.value.toLowerCase().trim().split(/\s+/);
 const matches=events.filter(event=>{
  const fields=[event.title,event.detail,dateText(event),laneById.get(event.region)[1],cultureById.get(event.id)?.name,event.id==='wiman'?'위만조선':''].join(' ').toLowerCase();
  return parts.every(part=>fields.includes(part));
 });
 const link=/고조선|위만조선|단군|홍산|조보구|하가점|소하연/.test(input.value)?'<button type="button" data-gojoseon>홍산에서 고조선까지</button>':'';
 const northeastIceLink=/바이칼|아무르|연해주|살히트|톈위안|텐위안|수양개/.test(input.value)
  ?'<button type="button" data-northeast-ice-guide>동북아 선사 탐방</button>':'';
 const iceLink=/빙하기|인류|사피엔스|서해|도거랜드|베링|사훌|순다/.test(input.value)
  ?'<button type="button" data-ice-guide>인류의 이동과 빙하기 지도</button>':'';
 const buyeoLink=/부여|송화강|송눈|눈강|대안|다안|농안|지린/.test(input.value)
  ?'<button type="button" data-buyeo>부여 시대와 지도</button>':'';
 const koreaTopics=[[/독도|울릉|우산국|동해/,'dokdo'],[/만주|간도|정계비/,'gando'],
  [/발해|크라스키노|데와|알래스카|베링해협/,'north'],[/나제|백제.*신라|신라.*백제/,'alliance']];
 const thematicLinks=koreaTopics.filter(([pattern])=>pattern.test(input.value)).map(([,id])=>
  '<button type="button" data-korea-theme="'+id+'">'+safe(koreaThemes[id].title)+'</button>').join('');
 const mediaLinks=mediaSearchLinks(parts);
 $('#search-results').innerHTML=link+buyeoLink+iceLink+northeastIceLink+thematicLinks+mediaLinks+
  (matches.length?matches.map(record).join(''):mediaLinks||thematicLinks?'':'<p>검색 결과가 없어요. 다른 단어로 찾아보세요.</p>');
});
document.addEventListener('click',e=>{
 const button=e.target.closest('button');
 if(!button)return;
 const d=button.dataset;
 if(d.periodMedia)showPeriodMedia(d.periodMedia,button.closest('.media-nav')?'quick':null);
 if(d.periodWork)showPeriodWork(d.periodWork);
 if(d.periodEvent)showPeriodMedia('all',null,{event:d.periodEvent});
 if(d.mediaSearchQuery)showPeriodMedia('all','search',{query:d.mediaSearchQuery});
 if(d.mediaJourney)goMediaJourney(d.mediaJourney);
 if('mediaStep' in d&&mediaJourney)goMediaJourney(mediaJourney.id,Number(d.mediaStep));
 if('mediaExit' in d)exitMediaJourney();
 if(d.mediaSection){
  const heading=$('[data-media-group="'+d.mediaSection+'"] h3');
  if(!heading)return;
  heading.focus({preventScroll:true});
  heading.scrollIntoView({block:'start'});
 }
 if(d.watchMap)visitPeriodWork(d.watchMap);
 if('year' in d)visitYear(Number(d.year));
 if(d.yearStep)stepYear(Number(d.yearStep)/(activeWar()&&timeMode==='war'?10:1));
 if(d.warOpen)showWars(d.warOpen,Number(d.warPreview)||undefined);
 if('warChooser' in d)showWars();
 if(d.warYear)visitWar(d.warId,Number(d.warYear));
 if(d.warTheater&&activeWar())visitWar(warFocus.id,state.year,d.warTheater);
 if(d.warFilms)showWarFilms(d.warFilms);
 if('gojoseon' in d)northernSeriesGuide('gojoseon');
 if('koreanHistory' in d)showKoreanHistory();
 if('reignOpen' in d){
  const panel=button.closest('.reign-panel');
  const year=panel?Number(panel.dataset.reignYear):d.reignOrigin==='timeline'?timeline.year:state.year;
  showKoreanReigns(year,{groupId:d.reignOpen,back:panel?.dataset.reignBackTo||d.reignOrigin});
 }
 if('reignBack' in d){
  if(button.closest('.reign-panel').dataset.reignBackTo==='timeline')showParallelTimeline({...timeline});
  else showKoreanHistory();
 }
 if('reignMap' in d)visitKoreanReign(d.reignGroup,Number(d.reignMap));
 if(d.koreanStop)visitKoreanHistory(d.koreanStop);
 if(d.koreaTheme)showKoreaTheme(d.koreaTheme);
 if(d.koreaMap){
  if(d.koreaRecord)visitKoreaRecord(d.koreaMap,d.koreaRecord);
  else if(Object.hasOwn(koreaThemes,d.koreaMap))visitKoreaMap(d.koreaMap,koreaThemes[d.koreaMap].year);
 }
 if(d.northGuide)northernSeriesGuide(d.northGuide);
 if(d.northYear)visitNorthern(d.northTopic,Number(d.northYear));
 if(d.gojWide)visitNorthern('gojoseon',Number(d.gojWide),{wide:true});
 if('gojCompare' in d)showGojoseonComparison();
 if(d.ancientEuropeYear){
  state.year=Number(d.ancientEuropeYear);
  fineRange=fineWindow(state.year);
  setRecordPanel(false);
  chooseRegion('europe');
 }
 if(d.northernSite)showNorthernSite(d.northernSite);
 if(d.northernExtent)showNorthernExtent(d.northernExtent);
 if(d.northernReach){
  const reach=northernInfluenceAt(d.northernReach,state.year);
  if(reach)showNorthernReach(d.northernReach,reach);
 }
 if(d.northernView){
  const topic=overviewNorthernTopic(state.year);
  if(['yoon','routes','comparison'].includes(d.northernView)&&!northernActive()&&topic){
   visitNorthern(topic,state.year);
  }
  state.northernView=d.northernView;
  dialog.close();
  render();
  if(northernCultureAt(state.year)&&territorySnapshot(state.year)===null&&territoryState.on){
   indicateTerritories(missingTerritoryStatus());
  }
  $('#northern-view').focus({preventScroll:true});
 }
 if('iceGuide' in d)iceGuide();
 if(d.iceYear)visitIcePeriod(Number(d.iceYear));
 if('northeastIceGuide' in d)northeastIceGuide();
 if(d.northeastIceYear){
  const stop=northeastIceStops.find(item=>item.year===Number(d.northeastIceYear));
  if(stop)openIceMap(stop,'northeast');
 }
 if(d.icePlace)visitIcePlace(d.icePlace);
 if(d.focusRegion)chooseRegion(d.focusRegion);
 if(d.regionTimeline)showRegionalTimeline(d.regionTimeline);
 if('cultureIndex' in d)showCultureIndex();
 if(d.cultureRegion)showCultureRegion(d.cultureRegion);
 if(d.cultureMap)chooseRegion(d.cultureMap);
 if(d.cultureOpen)showCultureDetail(d.cultureOpen);
 if(d.cultureVisit)visitCulture(d.cultureVisit,'cultureCurrent' in d);
 if('regionChooser' in d)showRegions();
 if(d.event){
  if(cultureById.has(d.event))showCultureDetail(d.event);
  else showEvent(d.event,d.recordTrack);
 }
 if(d.goEvent){
  const event=byId.get(d.goEvent);
  if(state.koreaTheme){
   visitKoreaMap(state.koreaTheme,event.year);
   return;
  }
  dialog.close();
  state.tour=null;
  state.returnTo=null;
  if(d.recordTrack){
   state.region=state.focus=d.recordTrack;
   state.northernTopic=null;
   state.icePlace=null;
  }
  selectYear(event.year,{event,locate:d.recordTrack?event.id:null});
  setRecordPanel(true);
 }
 if('exact' in d)showTime();
 if(d.regionStory)showRegionStory(d.regionStory);
 if('trail' in d)startTour(Number(d.trail),d.trailFrom);
 if('tourStep' in d){
  if(dialog.open)dialog.close();
  state.detail=null;
  moveTour(Number(d.tourStep));
  $('#trail-strip [aria-current]').focus({preventScroll:true});
 }
 if('tourIndex' in d)showTourIndex();
 if('tourCompare' in d)returnWorld({compare:true});
 if(d.inline)selectInline(d.inline);
 if('closeInline' in d){
  const current=$('[data-inline="'+state.detail+'"]');
  selectInline(state.detail);
  current?.focus({preventScroll:true});
 }
 if('autoplay' in d){
  if(dialog.open)dialog.close();
  state.region='all';
  state.focus='all';
  setPlaying(true);
  selectYear(startYear);
 }
 if('stopPlay' in d)setPlaying(false);
 if(d.save){
  if(saved.has(d.save))saved.delete(d.save);else saved.add(d.save);
  try{localStorage.setItem('gyeop-history-bookmarks',JSON.stringify([...saved]));}catch{}
  button.textContent=saved.has(d.save)?'저장 취소':'기록 저장';
  refreshSaved();
 }
});
dialog.addEventListener('change',event=>{
 if(event.target.id==='media-region')showPeriodMedia(event.target.value||'all','select',{query:mediaView.query});
 if(event.target.id==='media-era'){
  mediaView.era=event.target.value;
  renderMediaResults();
 }
});
dialog.addEventListener('input',event=>{
 if(event.target.id!=='media-search')return;
 mediaView.query=event.target.value;
 renderMediaResults();
});
refreshSaved();
const atlasParams=new URLSearchParams(location.search);
const linkedNorthernTopic=atlasParams.get('north');
const linkedRegion=atlasParams.get('region');
const linkedWar=atlasParams.get('war');
const linkedKorea=atlasParams.get('korea');
if(atlasParams.has('prehistory')){
 const year=parseYear(atlasParams.get('year')||'');
 const stop=northeastIceStops.find(item=>item.year===year)||northeastIceStops[3];
 openIceMap(stop,'northeast');
 if(atlasParams.get('prehistory')==='guide')window.addEventListener('DOMContentLoaded',northeastIceGuide,{once:true});
}else if(Object.hasOwn(warCampaigns,linkedWar)){
 const campaign=warCampaigns[linkedWar];
 const year=Number(atlasParams.get('year'));
 visitWar(linkedWar,year>=campaign.start&&year<=campaign.end&&Number.isInteger(year)?year:campaign.defaultYear,atlasParams.get('theater')||'europe');
}else if(Object.hasOwn(northernGuides,linkedNorthernTopic)){
 const linkedYear=parseYear(atlasParams.get('year')||'');
 const valid=northernSeries[linkedNorthernTopic].some(([year])=>year===linkedYear)||
  Number.isInteger(linkedYear)&&(linkedNorthernTopic==='gojoseon'&&linkedYear>=-5250&&linkedYear<=-108||Boolean(northernExtentFor(linkedNorthernTopic,linkedYear)));
 visitNorthern(linkedNorthernTopic,valid?linkedYear:northernGuides[linkedNorthernTopic].year);
}
else if(linkedKorea==='timeline'){
 render({announce:false});
 showKoreanHistory();
}
else if(linkedKorea==='map'){
 const key=atlasParams.get('theme');
 const theme=Object.hasOwn(koreaThemes,key)?koreaThemes[key]:null;
 const requested=parseYear(atlasParams.get('year')||'');
 const year=Number.isInteger(requested)&&requested>=startYear&&requested<=endYear&&requested!==0?requested:theme?.year??state.year;
 visitKoreaMap(theme?key:'overview',year);
}
else if(koreanHistoryStops.some(([id])=>id===linkedKorea))visitKoreanHistory(linkedKorea);
else if(Object.hasOwn(regionalExplore,linkedRegion)||Object.hasOwn(culturalRegions,linkedRegion)){
 const linkedYear=parseYear(atlasParams.get('year')||'');
 state.year=Number.isInteger(linkedYear)&&linkedYear>=startYear&&linkedYear<=endYear&&linkedYear!==0
  ?linkedYear:regionalExplore[linkedRegion]?.year??state.year;
 chooseRegion(linkedRegion);
 if(atlasParams.get('view')==='cultures'&&Object.hasOwn(culturalRegions,linkedRegion))window.addEventListener('DOMContentLoaded',()=>showCultureRegion(linkedRegion),{once:true});
 if(atlasParams.get('view')==='timeline'&&worldEvents.has(linkedRegion)&&!atlasParams.has('event'))window.addEventListener('DOMContentLoaded',()=>showRegionalTimeline(linkedRegion),{once:true});
}else{
 if(atlasParams.has('year')){
  const linkedYear=parseYear(atlasParams.get('year')||'');
  if(Number.isInteger(linkedYear)&&linkedYear>=startYear&&linkedYear<=endYear&&linkedYear!==0)state.year=linkedYear;
 }
 render({announce:false});
 if(atlasParams.get('view')==='cultures')window.addEventListener('DOMContentLoaded',showCultureIndex,{once:true});
}
dialog.addEventListener('change',event=>{
 if(event.target.id!=='reign-group')return;
 const panel=event.target.closest('.reign-panel');
 showKoreanReigns(Number(panel.dataset.reignYear),{groupId:event.target.value,back:panel.dataset.reignBackTo});
 $('#reign-group').focus({preventScroll:true});
});

if(atlasParams.has('reigns'))window.addEventListener('DOMContentLoaded',()=>
 showKoreanReigns(state.year,{groupId:atlasParams.get('reigns')}),{once:true});

const linkedMediaRegion=atlasParams.get('watch');
const linkedJourney=atlasParams.get('journey');
if(linkedJourney&&Object.hasOwn(mediaJourneys,linkedJourney)){
 // The map script finishes initializing after this deferred application script.
 window.addEventListener('DOMContentLoaded',()=>goMediaJourney(linkedJourney),{once:true});
}else if(linkedMediaRegion)showPeriodMedia(linkedMediaRegion);

const linkedEvent=byId.get(atlasParams.get('event'));
if(atlasParams.get('films')==='1'){
 window.addEventListener('DOMContentLoaded',()=>{
  if(linkedEvent) showContextMedia(linkedEvent,false);
  else if(Object.hasOwn(warCampaigns,linkedWar))showWarFilms(linkedWar);
 },{once:true});
}else if(atlasParams.get('ask')==='1')window.addEventListener('DOMContentLoaded',()=>showHistoryAsk(linkedEvent),{once:true});
else if(linkedEvent)window.addEventListener('DOMContentLoaded',()=>{
 if(cultureById.has(linkedEvent.id))showCultureDetail(linkedEvent.id);
 else showEvent(linkedEvent.id,areaTrack.get(linkedEvent.region)?.id);
 if(atlasParams.get('branches')==='1')showEntityBranches(historyDetail);
},{once:true});
