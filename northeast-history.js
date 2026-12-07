Object.assign(sources,{
 goguSpheres:['동북아역사재단 · 고구려통사 10, 영역과 세력권','https://www.nahf.or.kr/web/portal/file/pdfView/nn/70027_202412131039075640#page=29'],
 goguDalingCampaign:['국사편찬위원회 · 광개토왕의 대릉하 방면 공세','https://contents.history.go.kr/front/nh/print.do?levelId=nh_005_0030_0020_0010'],
 goguDalingFrontier:['이성제 · 고구려의 요서 동부 확보와 그 시기','https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002095760'],
 goguDalingDebate:['고대 동아시아의 접경, 요서 · 고구려와 요서 경계 논쟁','https://journal.kci.go.kr/causaron/archive/articlePdf?artiId=ART002551991#page=21'],
 yoonGoguryeo:['윤명철 · 고구려의 요동 장산군도의 해양전략적 가치연구','https://kci.go.kr/kciportal/landing/article.kci?arti_id=ART000863187'],
 yoonBalhae:['윤명철 · 동해를 건넌 발해인','https://www.seoul.co.kr/news/1999/09/30/19990930013001'],
 goguEarly:['유네스코 · 고구려의 수도와 고분','https://whc.unesco.org/en/list/1135/'],
 goguPeak:['국사편찬위원회 · 광개토대왕과 장수왕','https://contents.history.go.kr/mobile/eh/view.do?levelId=eh_r0052_0010'],
 goguReach:['국사편찬위원회 · 고구려의 영역 확장','https://contents.history.go.kr/data/pdf/nh/nh_005_0030.pdf#page=33'],
 goguWars:['국사편찬위원회 · 삼국 항쟁과 고구려의 멸망','https://contents.history.go.kr/front/ta/view.do?levelId=ta_h41_0030_0020'],
 balStart:['국사편찬위원회 · 발해의 성립과 도성','https://contents.history.go.kr/mobile/km/view.do?levelId=km_039_0070_0020_0020_0020'],
 balPeak:['국사편찬위원회 · 사료로 본 발해의 전성','https://contents.history.go.kr/front/hm/view.do?levelId=hm_030_0060'],
 balExtent:['국사편찬위원회 · 발해의 영토와 지방 제도','https://contents.history.go.kr/front/nh/print.do?levelId=nh_010_0050_0020'],
 balDebate:['국사편찬위원회 · 발해의 강역에 관한 여러 견해','https://db.history.go.kr/diachronic/level.do?levelId=hn_034_0030_0020_0030'],
 balRoad:['국사편찬위원회 · 발해의 교통로와 신라도','https://contents.history.go.kr/front/hm/view.do?levelId=hm_035_0020']
});
Object.assign(northernSites,{
 dalingFrontier:{name:'대릉하 하류',geo:[121.57,40.89],detail:'6세기 고구려의 서쪽 강역을 이 강 하류와 의무려산 동쪽까지로 그리는 연구가 있습니다. 사서의 요하 경계 기록을 중시하는 견해도 있습니다.',source:'goguDalingFrontier',compare:'goguDalingDebate'},
 sukgun:{name:'숙군성 비정지',geo:[121.25,41.53],kind:'candidate',detail:'402년 광개토왕이 후연의 숙군성을 공격했습니다. 지금의 대릉하 유역 의현·광녕 근방이 후보입니다.',source:'goguDalingCampaign'},
 yiliu:{name:'서요하 방면',geo:[120.9,43.28],kind:'area',detail:'5세기 고구려의 군사·외교 활동이 닿은 북서쪽 일대입니다. 거란 등 여러 집단과의 관계는 시기와 집단에 따라 달랐습니다.',source:'goguSpheres'},
 easternMohe:{name:'말갈 방면',geo:[132.28,44.41],kind:'area',detail:'전성기 고구려는 동북쪽의 말갈 여러 집단 중 일부에 영향력을 행사했습니다. 지도에 찍은 점은 동북 접경을 보는 기준점입니다.',source:'goguSpheres'},
 hwanren:{name:'졸본 비정지',geo:[125.41,41.32],kind:'candidate',detail:'오늘날 환런의 오녀산성은 고구려 초기 수도 졸본의 유력한 후보입니다.',source:'goguEarly'},
 gungnae:{name:'국내성',geo:[126.18,41.13],detail:'오늘날 지안에 남은 고구려의 도성입니다. 가까이 있는 환도산성과 고분들은 압록강 유역이 왕국의 중심이었음을 보여 줍니다.',source:'goguEarly'},
 changshan:{name:'장산군도',geo:[122.61,39.22],detail:'요동반도 앞바다의 섬들입니다. 윤명철은 이곳을 요동만의 접근로를 살피는 고구려 해양 전략의 요충으로 해석했습니다.',source:'yoonGoguryeo'},
 chungju:{name:'충주 고구려비',geo:[127.81,37.04],detail:'충주 고구려비는 고구려가 남한강 유역에 진출했음을 보여 줍니다. 비석이 세워진 정확한 시점에는 견해 차이가 있습니다.',source:'goguPeak'},
 dongmosan:{name:'동모산 일대',geo:[128.24,43.35],kind:'candidate',detail:'대조영이 발해를 세운 곳으로, 오늘날 돈화 부근이 거론됩니다. 지도는 건국지를 둘러싼 개략 범위를 표시합니다.',source:'balStart'},
 sanggyeong:{name:'상경 용천부',geo:[129.18,44.12],detail:'무단강 유역 닝안에 남은 발해의 수도입니다. 궁성과 대로, 격자형 도성 구조가 확인됩니다.',source:'balExtent'},
 donggyeong:{name:'동경 용원부 비정지',geo:[130.30,42.85],kind:'candidate',detail:'오늘날 훈춘의 팔련성은 동경 용원부의 유력한 후보입니다. 일본으로 이어지는 교통로와 가까운 곳입니다.',source:'balExtent'},
 lowerAmur:{name:'흑룡강 하류 방면',geo:[137.06,50.15],kind:'area',detail:'선왕 때 발해가 흑룡강 하류까지 진출하고 흑수말갈을 압박했다는 해석이 있습니다. 표식은 하류 일대를 알아보기 위한 대표점입니다.',source:'balPeak',compare:'balExtent'},
 amur:{name:'흑룡강·우수리강 합류부',geo:[134.95,48.42],detail:'발해 북방 강역을 논의할 때 자주 언급되는 기준점입니다. 하류 여러 집단과 발해의 관계, 통치 범위에는 견해 차이가 있습니다.',source:'balDebate'},
 dengzhou:{name:'등주',geo:[120.75,37.81],detail:'산둥반도의 항구입니다. 발해의 조공로와 연결됐고, 732년에는 발해 수군이 등주를 공격했습니다.',source:'balRoad',compare:'yoonBalhae'},
 noto:{name:'노토반도 일대',geo:[136.97,37.29],detail:'발해 사절선이 도착했던 일본 동해 연안의 한 구간입니다. 점선은 사절과 교역이 오간 방향을 나타냅니다.',source:'yoonBalhae'}
});
Object.assign(northernSeries,{
 goguryeo:[
  [-37,'gogu-origins','압록강 유역에서 시작','졸본 후보지와 국내성 주변을 살펴봅니다.'],
  [414,'gwang','광개토왕이 넓힌 고구려','요동과 황해 북부가 어떻게 연결됐는지 봅니다.'],
  [475,'gogu-hanseong','장수왕 때의 전성기','요동에서 한강·남한강까지 한 화면에 펼칩니다.'],
  [528,'gogu-daling','대릉하까지 넓어진 서쪽 경계','요서 동부를 확보했다고 보는 견해와 한강 이남까지 내려간 당시 강역을 봅니다.'],
  [612,'salsu','수·당과 맞선 고구려','한강 상실 이후의 남쪽 경계와 요동의 방어를 봅니다.'],
  [668,'gogu-fall','고구려의 멸망','당·신라 연합군이 평양성을 함락한 해로 이동합니다.']
 ],
 balhae:[
  [698,'bal','동모산에서 건국','발해가 자리 잡은 무대를 봅니다.'],
  [755,'bal-capital','상경과 동해 교통로','무단강의 수도와 동해 항로를 살펴봅니다.'],
  [830,'bal-high','선왕 때 넓어진 발해','요동 방면부터 연해주·흑룡강 방면까지 펼칩니다.'],
  [926,'bal-fall','발해의 멸망','거란에 정복된 뒤 발해인의 역사가 이어진 곳을 읽습니다.']
 ]
});
const northernGuides={
 gojoseon:{name:'홍산에서 고조선까지',year:-2000,description:'요서의 신석기 사회부터 고조선까지, 요하·요동·한반도와 황해가 만나는 공간을 윤명철의 해륙 문명권 관점에서 살펴봅니다.',sources:['yoonCivilization','yoonEarlyState','earlyGojDates','dangunDates','hongshanContinuity','hongshanDebate','gojExtent','yanFrontier']},
 buyeo:{name:'부여',year:-150,description:'대안·농안과 송눈평원, 지린시, 고구려와 남부여로 이어지는 흐름을 봅니다.',sources:['yoonBuyeo','buyeoExtent','buyeoCenters','buyeoChange']},
 goguryeo:{name:'고구려',year:475,description:'광개토왕·장수왕의 만주·한반도 강역을 바탕으로 대릉하와 거란·말갈 방면, 윤명철이 주목한 장산군도까지 살펴봅니다.',sources:['goguEarly','goguPeak','goguSpheres','goguDalingFrontier','yoonGoguryeo']},
 balhae:{name:'발해',year:830,description:'선왕 때의 넓은 강역, 흑룡강·연해주의 접경과 일본으로 이어지는 윤명철의 해륙 교류를 함께 봅니다.',sources:['balPeak','balExtent','balDebate','balRoad','yoonBalhae']}
};
for(const [id,year,title,detail,date,source,coordinates] of [
 ['gogu-origins',-37,'고구려의 건국 전승과 초기 도성','《삼국사기》는 추모왕의 건국을 기원전 37년으로 기록합니다. 환런과 지안 일대에는 고구려 초·중기 도성 유적이 남아 있습니다.','기원전 37년 (전승)','goguEarly',[125.41,41.32]],
 ['gogu-hanseong',475,'장수왕의 남진과 한성 함락','평양으로 도읍을 옮긴 장수왕은 475년 백제의 한성을 함락했습니다. 고구려는 남한강·충주 방면까지 진출했고, 백제는 웅진으로 도읍을 옮겼습니다.','475년','goguPeak',[127.11,37.55]],
 ['gogu-daling',528,'고구려가 요서 동부로 진출하다','북위의 내란을 틈타 525~528년 무렵 고구려가 요서로 진출했습니다. 대릉하 하류와 의무려산 동쪽을 확보했다고 보는 연구가 있습니다. 지도의 윤곽은 이 견해를 반영합니다.','525~528년경','goguDalingFrontier',[121.57,40.89]],
 ['gogu-fall',668,'평양성이 함락되고 고구려가 멸망하다','당과 신라가 고구려를 공격해 평양성을 함락했습니다. 이후 부흥운동이 일어났고, 발해의 건국에도 고구려 유민이 참여했습니다.','668년','goguWars',[125.75,39.03]],
 ['bal-capital',755,'발해 문왕과 상경 용천부','문왕 때 상경으로 도읍을 옮겼습니다. 오늘날 닝안에 남은 궁성과 도로 유적으로 발해 도성의 규모를 살펴볼 수 있습니다.','750년대 무렵','balExtent',[129.18,44.12]],
 ['bal-high',830,'선왕의 발해와 해동성국','선왕 때 북쪽과 동쪽으로 세력이 확대됐습니다. 5경과 여러 교통로를 통해 발해의 통치와 교역이 연결됐으며 이후 대이진 때에도 전성기가 이어졌습니다.','830년 무렵','balPeak',[129.18,44.12]],
 ['bal-fall',926,'거란의 정복과 발해의 멸망','거란이 상경을 점령하며 발해가 멸망했습니다. 이후 일부 주민은 고려로 이주했고, 옛 발해 지역에서는 여러 유민 세력이 활동했습니다.','926년','balStart',[129.18,44.12]]
]){
 events.push({id,year,region:'kr',title,topic:'동북아시아',detail,date,source});
 places[id]=coordinates;
 northernIds.add(id);
}
events.sort((a,b)=>a.year-b.year);

const northeastStages={
 goguryeo:[
  {from:-37,name:'고구려',period:'건국 전승~4세기 초',strength:'low',summary:'졸본 후보지에서 국내성에 이르는 압록강 중류 중심의 초기 범위입니다. 주변으로 영향력이 커졌지만 초기 경계는 불확실합니다.',sources:['goguEarly'],
   center:[126.0,41.0],labelPoint:[125.6,42.2],sites:['hwanren','gungnae'],links:[['hwanren','gungnae']],
   outline:[[124.0,41.75],[125.1,42.60],[126.5,42.59],[128.05,41.92],[128.1,40.63],[127.1,39.9],[125.3,40.4],[124.0,41.75]]},
  {from:313,name:'고구려',period:'4세기',strength:'low',summary:'낙랑·대방 방면으로 남하해 대동강과 한반도 서북부에 세력을 넓혔습니다. 전연과의 전쟁이 이어졌고, 요동반도 일대의 본격적 확대는 광개토왕 때 이루어졌습니다.',sources:['goguWars','goguReach'],
   center:[126.0,41.0],labelPoint:[126.15,42.5],sites:['gungnae','pyongyang'],links:[['gungnae','pyongyang']],
   outline:[[123.80,41.25],[125.45,42.55],[127.16,43.15],[129.30,43.51],[130.13,42.68],[128.92,40.19],[127.86,39.10],[125.66,38.52],[124.25,39.51],[123.80,41.25]]},
  {from:405,name:'고구려',period:'5세기 초~474년',summary:'광개토왕이 요동과 만주로 영역을 넓힌 뒤의 대표 윤곽입니다. 압록강과 요동만이 이어지는 모습은 윤명철이 주목한 장산군도에서도 살펴볼 수 있습니다.',sources:['goguEarly','goguReach','yoonGoguryeo'],
   center:[125.3,41.2],labelPoint:[125.6,42.2],sites:['gungnae','liaoyang','pyongyang','changshan'],links:[['gungnae','liaoyang','changshan'],['changshan','bay','pyongyang']],
   outline:[[121.08,39.02],[121.6,40.68],[122.65,42.35],[124.1,43.26],[126.0,43.0],[128.0,44.03],[129.6,44.52],[131.10,43.64],[130.3,42.3],[129.35,40.78],[128.14,39.25],[127.03,38.05],[125.65,38.03],[124.60,38.5],[124.33,39.81],[122.33,39.44],[121.08,39.02]]},
  {from:475,name:'고구려',period:'475~527년',summary:'장수왕 이후 전성기의 넓은 윤곽입니다. 요하 동쪽 요동, 압록강과 송화강 방면, 남한강과 충주까지 펼쳐 봅니다. 이 시기 북쪽과 남쪽 경계는 사료를 바탕으로 개략을 잡았습니다.',sources:['goguPeak','goguReach','yoonGoguryeo'],
   center:[125.8,40.9],labelPoint:[126.6,42.2],sites:['gungnae','liaoyang','pyongyang','chungju','changshan'],links:[['gungnae','liaoyang','changshan'],['changshan','bay','pyongyang'],['pyongyang','chungju']],
   outline:[[121.08,39.02],[121.47,40.76],[122.57,42.30],[124.05,43.53],[125.9,43.28],[127.7,44.31],[129.68,45.13],[131.5,44.40],[130.83,42.70],[129.44,41.13],[128.31,39.46],[128.63,37.5],[128.25,36.78],[127.7,36.8],[126.42,37.02],[125.29,38.07],[124.3,39.82],[122.3,39.4],[121.08,39.02]]},
  {from:551,name:'고구려',period:'6세기 중엽~668년',summary:'백제·신라의 진출 뒤 한강 유역을 잃은 후기의 범위입니다. 요동과 평양 방면은 수·당의 원정에 맞선 주요 방어 공간이었습니다.',sources:['goguWars','goguReach','yoonGoguryeo'],
   center:[125.9,41.5],labelPoint:[126.7,42.3],sites:['gungnae','liaoyang','pyongyang','changshan'],links:[['gungnae','liaoyang','changshan'],['changshan','bay','pyongyang']],
   outline:[[121.10,39.03],[121.5,40.7],[122.55,42.31],[124.05,43.45],[126.01,43.50],[127.68,44.15],[129.61,44.80],[131.31,44.10],[130.76,42.57],[129.36,41.09],[128.15,39.20],[127.17,38.49],[125.82,38.13],[124.53,38.59],[124.33,39.74],[122.31,39.44],[121.10,39.03]]}
 ],
 balhae:[
  {from:698,name:'발해',period:'698년~8세기 전반',strength:'low',summary:'동모산 비정지와 두만강 북쪽 중심의 건국기 윤곽입니다. 이때의 강역에는 자료가 적어 밝은 점선으로 표시합니다.',sources:['balStart','balExtent'],
   center:[129.0,43.2],labelPoint:[129.1,44.2],sites:['dongmosan'],links:[],
   outline:[[126.9,43.55],[128.00,44.70],[129.95,45.0],[131.7,44.25],[131.91,42.85],[130.5,42.05],[128.7,41.63],[127.40,42.35],[126.9,43.55]]},
  {from:740,name:'발해',period:'8세기 중엽~9세기 초',summary:'문왕 때 상경 등 여러 도성이 정비되던 구간입니다. 무단강과 두만강, 연해주 남부 방면을 중심으로 한 개략도입니다.',sources:['balStart','balExtent','balRoad','yoonBalhae'],
   center:[129.2,43.4],labelPoint:[130.7,44.3],sites:['dongmosan','sanggyeong','donggyeong','noto','dengzhou'],links:[['sanggyeong','donggyeong','noto'],['sanggyeong','yalu','dengzhou']],
   outline:[[124.15,41.21],[124.90,42.64],[126.36,44.67],[129.36,46.0],[132.45,46.19],[134.6,45.65],[134.6,44.1],[132.04,42.89],[130.17,41.89],[128.62,40.47],[127.6,39.45],[126.03,39.46],[124.15,41.21]]},
  {from:830,name:'발해',period:'선왕 때의 확장 이후~926년',summary:'요양·선양 일대에서 송화강과 흑룡강·우수리강 합류부, 연해주와 대동강·원산만에 이르는 넓은 전성기 견해를 그렸습니다. 동해 항로는 일본으로 건너간 사절의 발자취를 보여 줍니다.',sources:['balPeak','balExtent','balDebate','balRoad','yoonBalhae'],
   center:[129.2,44.3],labelPoint:[130.3,45.8],sites:['liaoyang','sanggyeong','donggyeong','amur','lowerAmur','noto','dengzhou'],links:[['sanggyeong','amur','lowerAmur'],['sanggyeong','donggyeong','noto'],['sanggyeong','yalu','dengzhou']],
   outline:[[123.0,40.56],[123.04,41.24],[123.36,42.02],[124.2,43.1],[125.98,44.70],[128.22,46.32],[130.07,47.34],[133.04,47.86],[134.93,48.50],[137.46,47.88],[138.36,46.61],[137.52,45.30],[135.36,44.42],[133.44,42.99],[130.73,42.30],[129.29,40.78],[127.48,39.18],[125.85,39.04],[124.33,40.06],[123.0,40.56]]}
 ]
};
const northeastEnd={goguryeo:668,balhae:926};
function northeastStageAt(topic,year){
 return year<northeastEnd[topic]?northeastStages[topic].findLast(stage=>stage.from<=year):null;
}

// Extend the western side of the pre-Yan scenario. The outer line covers the
// wider cultural zone and shares the style used for other uncertain margins.
Object.assign(northernExtents.earlyGoj,{
 summary:'요서 동쪽에서 요동과 압록강, 한반도 서북부까지 본 초기 고조선 문명권입니다. 청동기 문화권과 초기 정치체의 영역을 가르는 자료가 적어, 넓은 추정 범위로 옅게 그렸습니다.',
 outline:[[118.9,40.95],[119.73,42.05],[121.2,42.63],[123.45,43.05],[125.4,42.72],[127.3,41.9],[128.02,40.50],[127.01,38.74],[125.84,38.26],[124.31,39.40],[122.10,39.59],[120.12,40.40],[118.9,40.95]]
});
Object.assign(northernExtents.beforeYan,{
 strength:'low',
 summary:'연의 동쪽 진출 이전의 넓은 강역 추정입니다. 대릉하 유역을 포함하는 넓은 견해를 따라 요서 동부에서 요동·압록강·대동강까지 표시했습니다. 대릉하 유역의 편입 범위에는 여러 해석이 있습니다.',
 outline:[[117.7,40.62],[118.75,41.79],[120.11,42.59],[122.73,43.17],[124.77,43.04],[126.64,42.58],[127.85,41.64],[128.17,40.32],[127.11,38.99],[125.9,38.17],[124.34,39.42],[122.02,39.6],[120.88,40.29],[119.02,39.81],[117.7,40.62]]
});

// Hand-drawn envelopes of the surveyed districts and historical spheres.
// The boundaries are deliberately generalized across the selected periods.
const liaoxiCultureOutline=[
 [117.78,41.03],[118.17,42.31],[119.05,43.33],[120.66,43.52],[121.47,42.87],
 [122.09,42.06],[121.45,41.18],[120.74,40.65],[119.41,40.66],[117.78,41.03]
];
const earlyLiaoxiCultures=[
 {from:-5250,to:-4500,name:'조보구문화',period:'기원전 5250~4500년경',event:'zhaobaogou-5000',
  labelPoint:[119.65,42.79],sites:[],summary:'홍산 이전에도 서요하 상류에는 농경 취락이 자리했습니다. 츠펑 조사 편년의 조보구문화에 해당하는 시기입니다. 채색은 요서의 조사 지역을 개략으로 가리킵니다.',
  sources:['earlyLiaoAtlas','chifengSurvey'],outline:liaoxiCultureOutline},
 {from:-4500,to:-3000,name:'홍산문화',period:'기원전 4500~3000년경',event:'hongshan-jade',
  labelPoint:[120.2,42.26],sites:['niuheliang','hongshanhou','weijiawopu'],artifact:'hongshan-jade',
  summary:'대릉하와 서요하 일대의 주요 유적 분포를 개략으로 그렸습니다. 박선희와 송옥진은 제의·복식·토기 등에서 고조선 형성으로 이어지는 요소를 찾았습니다. 시대 사이의 간격과 직접 계승 여부에는 이견이 있습니다.',
  sources:['hongshanSurvey','hongshanSites','hongshanRites','hongshanContinuity','hongshanDebate'],
  outline:liaoxiCultureOutline},
 {from:-3000,to:-2000,name:'소하연문화',period:'기원전 3천년기',event:'xiaoheyan-culture',
  labelPoint:[119.49,42.03],sites:['xiaoheyan'],
  summary:'츠펑과 대릉하 일대의 소하연문화로 이어지는 시기입니다. 츠펑 공동조사에서 확인된 이 시기 유물은 홍산문화보다 드뭅니다. 지도 면은 관련 유적이 알려진 요서의 개략 범위입니다.',
  sources:['chifengSurvey','hongshanContinuity'],
  outline:[[118.04,41.37],[118.19,42.52],[119.13,43.15],[120.63,43.07],[121.55,42.46],[121.3,41.57],[120.18,41.04],[118.81,41.04],[118.04,41.37]]},
 {from:-2000,to:-1200,name:'하가점하층문화',period:'기원전 2000~1200년경',event:'lower-xiajiadian',
  labelPoint:[119.63,41.95],sites:['lowerxia'],
  summary:'츠펑과 대릉하 유역에는 초기 청동기 시대의 취락과 묘지가 남아 있습니다. 일부 연구는 이 문화를 초기 고조선과 연결합니다. 지도는 츠펑 조사 편년에 따라 유적이 분포한 주요 지역을 개략적으로 보여 줍니다.',
  sources:['chifengSurvey','xiajiadianBurial','hongshanContinuity','earlyGojDates','earlyKoreaBronze'],
  outline:[[117.69,40.86],[117.94,42.44],[118.92,43.42],[120.5,43.38],[121.83,42.75],[122.04,41.74],[121.24,40.96],[119.81,40.60],[118.57,40.61],[117.69,40.86]]}
];
const gojoseonCulturalReach={
 name:'고조선 관련 청동기 문화권',label:'청동기 교류권',labelPoint:[120.1,42.44],period:'기원전 1천년기 전반~4세기 무렵',
 summary:'윤명철이 주목한 해륙 문명권과 비파형동검의 분포를 함께 볼 수 있게 했습니다. 요서의 대릉하와 요동, 송화강, 한반도 서북부를 연결하고 남쪽 송국리에는 별도 출토 지점을 표시했습니다. 연과 맞서기 전 대릉하 유역까지 고조선의 통치가 미쳤는지는 견해가 갈립니다.',
 sources:['yoonCivilization','gojExtent','bronzeNetwork','hongshanContinuity'],
 outline:[[117.6,40.77],[118.4,42.30],[119.64,43.34],[121.24,43.72],[123.61,44.18],[126.66,44.45],[128.55,43.63],[129.02,41.84],[128.25,40.04],[127.82,38.67],[126.46,37.86],[125.15,37.92],[124.26,39.26],[121.81,39.65],[120.8,40.08],[118.71,39.72],[117.6,40.77]]
};
const goguryeoReach={
 name:'고구려의 군사·외교 영향권',label:'고구려 영향권',labelPoint:[126.25,45.35],period:'5~6세기의 대표 범위',
 summary:'광개토왕 이후 고구려의 군사 활동이 대릉하 방면에 닿았고, 거란과 말갈 일부에도 세력이 미쳤습니다. 바깥 점선은 이 북방 접경의 개략 범위입니다. 요동만·장산군도와 황해 쪽은 윤명철이 연구한 해양 전략을 점선 항로로 표시합니다.',
 sources:['goguSpheres','goguDalingCampaign','goguDalingFrontier','yoonGoguryeo'],
 outline:[[119.59,41.41],[120.05,43.16],[121.44,44.77],[123.34,45.79],[126.59,46.19],[128.91,46.61],[131.98,46.13],[133.64,44.86],[133.34,43.34],[131.03,41.75],[128.31,40.61],[125.3,40.42],[123.1,40.78],[121.4,40.87],[119.59,41.41]]
};
const balhaeReach={
 name:'발해의 흑룡강 하류 진출',label:'흑룡강 하류 진출',labelPoint:[136.8,49.85],period:'선왕 때 확대된 북방 활동권',
 summary:'선왕 때 흑룡강 하류까지 개척하고 흑수말갈을 압박한 기록을 바탕으로 북방 진출 방향을 그렸습니다. 발해의 지방 행정 중심과 북방 활동 범위를 나누어 살펴볼 수 있습니다.',
 sources:['balPeak','balExtent','balDebate'],
 outline:[[133.41,47.85],[134.62,49.3],[136.64,50.65],[138.3,50.30],[138.58,49.17],[137.37,47.68],[135.01,47.43],[133.41,47.85]]
};
function northernCultureAt(year){
 return earlyLiaoxiCultures.find(culture=>culture.from<=year&&year<culture.to);
}
function northernInfluenceAt(topic,year){
 if(topic==='gojoseon'&&year>=-900&&year<-300)return gojoseonCulturalReach;
 if(topic==='goguryeo'&&year>=405&&year<600)return goguryeoReach;
 if(topic==='balhae'&&year>=830&&year<926)return balhaeReach;
 return null;
}

// The 6th-century western frontier is a wider reconstruction. The northern
// and southern outlines follow the corresponding before/after Han River stages.
const goguryeoWesternFrontier=[[121.5,39.42],[121.64,39.80],[122.07,40.37],[122.23,40.68],[122.03,40.87],[121.55,40.85],[121.47,41.24],[121.57,41.62],[121.97,42.42],[123.16,43.14]];
const goguryeoStages=northeastStages.goguryeo;
const goguryeoPeakStage=goguryeoStages.find(stage=>stage.from===475);
const goguryeoLaterStage=goguryeoStages.find(stage=>stage.from===551);
function withDalingFrontier(stage,from,period,summary){
 const [coastalAnchor]=stage.outline;
 return {...stage,from,period,summary,center:[125.2,41.8],
  sources:[...stage.sources,'goguSpheres','goguDalingFrontier','goguDalingDebate'],
  sites:[...stage.sites,'dalingFrontier'],
  outline:[coastalAnchor,...goguryeoWesternFrontier,...stage.outline.slice(3)]};
}
goguryeoStages.splice(-1,1,
 withDalingFrontier(goguryeoPeakStage,528,'6세기 전반 · 528~550년',
  '요서 동부의 대릉하 하류와 의무려산 동쪽부터 남한강·충주까지 이어지는 넓은 해석입니다. 서쪽의 정확한 경계에는 이견이 있습니다.'),
 withDalingFrontier(goguryeoLaterStage,551,'6세기 중·후반 · 551~599년',
  '한강 유역을 잃은 뒤의 남쪽 경계를 반영했습니다. 서쪽은 요서 동부를 확보했다고 보는 견해를 적용했습니다.'),
 {...goguryeoLaterStage,from:600,period:'7세기~668년',summary:'수·당과 맞선 시기의 요동과 평양 방면을 보여 줍니다. 7세기 전반 요서 일대의 세력 변화 시점은 자료가 거칠어 600년을 지도 전환의 기준으로 삼았습니다.',sources:[...goguryeoLaterStage.sources,'goguSpheres']});
