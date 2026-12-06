Object.assign(sources,{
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
 hwanren:{name:'졸본 비정지',geo:[125.41,41.32],kind:'candidate',detail:'오늘날 환런의 오녀산성은 고구려 초기 수도 졸본의 유력한 후보입니다.',source:'goguEarly'},
 gungnae:{name:'국내성',geo:[126.18,41.13],detail:'오늘날 지안에 남은 고구려의 도성입니다. 가까이 있는 환도산성과 고분들은 압록강 유역이 왕국의 중심이었음을 보여 줍니다.',source:'goguEarly'},
 changshan:{name:'장산군도',geo:[122.61,39.22],detail:'요동반도 앞바다의 섬들입니다. 윤명철은 이곳을 요동만의 접근로를 살피는 고구려 해양 전략의 요충으로 해석했습니다.',source:'yoonGoguryeo'},
 chungju:{name:'충주 고구려비',geo:[127.81,37.04],detail:'충주 고구려비는 고구려가 남한강 유역에 진출했음을 보여 줍니다. 비석이 세워진 정확한 시점에는 견해 차이가 있습니다.',source:'goguPeak'},
 dongmosan:{name:'동모산 일대',geo:[128.24,43.35],kind:'candidate',detail:'대조영이 발해를 세운 곳으로, 오늘날 돈화 부근이 거론됩니다. 지도는 건국지를 둘러싼 개략 범위를 표시합니다.',source:'balStart'},
 sanggyeong:{name:'상경 용천부',geo:[129.18,44.12],detail:'무단강 유역 닝안에 남은 발해의 수도입니다. 궁성과 대로, 격자형 도성 구조가 확인됩니다.',source:'balExtent'},
 donggyeong:{name:'동경 용원부 비정지',geo:[130.30,42.85],kind:'candidate',detail:'오늘날 훈춘의 팔련성은 동경 용원부의 유력한 후보입니다. 일본으로 이어지는 교통로와 가까운 곳입니다.',source:'balExtent'},
 amur:{name:'흑룡강·우수리강 합류부',geo:[134.95,48.42],detail:'발해 북방 강역을 논의할 때 자주 언급되는 기준점입니다. 하류 여러 집단과 발해의 관계, 통치 범위에는 견해 차이가 있습니다.',source:'balDebate'},
 dengzhou:{name:'등주',geo:[120.75,37.81],detail:'산둥반도의 항구입니다. 발해의 조공로와 연결됐고, 732년에는 발해 수군이 등주를 공격했습니다.',source:'balRoad',compare:'yoonBalhae'},
 noto:{name:'노토반도 일대',geo:[136.97,37.29],detail:'발해 사절선이 도착했던 일본 동해 연안의 한 구간입니다. 점선은 사절과 교역이 오간 방향을 나타냅니다.',source:'yoonBalhae'}
});
Object.assign(northernSeries,{
 goguryeo:[
  [-37,'gogu-origins','압록강 유역에서 시작','졸본 후보지와 국내성 주변을 살펴봅니다.'],
  [414,'gwang','광개토왕이 넓힌 고구려','요동과 황해 북부가 어떻게 연결됐는지 봅니다.'],
  [475,'gogu-hanseong','장수왕 때의 전성기','요동에서 한강·남한강까지 한 화면에 펼칩니다.'],
  [612,'salsu','한강을 잃은 뒤의 고구려','6세기 이후 남쪽 경계가 어떻게 달라졌는지 봅니다.'],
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
 gojoseon:{name:'고조선',year:-400,description:'요서·요동에서 한반도 서북부와 황해로 이어지는 고조선 문명권을 봅니다.',sources:['yoonCivilization','gojExtent','yanFrontier','yoonWiman']},
 buyeo:{name:'부여',year:-150,description:'대안·농안과 송눈평원, 지린시, 고구려와 남부여로 이어지는 흐름을 봅니다.',sources:['yoonBuyeo','buyeoExtent','buyeoCenters','buyeoChange']},
 goguryeo:{name:'고구려',year:475,description:'광개토왕과 장수왕이 넓힌 만주·한반도 강역에 윤명철이 주목한 요동만과 장산군도 전략을 더했습니다.',sources:['goguEarly','goguReach','goguPeak','yoonGoguryeo']},
 balhae:{name:'발해',year:830,description:'선왕 때의 넓은 강역, 흑룡강·연해주의 접경과 일본으로 이어지는 윤명철의 해륙 교류를 함께 봅니다.',sources:['balPeak','balExtent','balDebate','balRoad','yoonBalhae']}
};
for(const [id,year,title,detail,date,source,coordinates] of [
 ['gogu-origins',-37,'고구려의 건국 전승과 초기 도성','《삼국사기》는 추모왕의 건국을 기원전 37년으로 기록합니다. 환런과 지안 일대에는 고구려 초·중기 도성 유적이 남아 있습니다.','기원전 37년 (전승)','goguEarly',[125.41,41.32]],
 ['gogu-hanseong',475,'장수왕의 남진과 한성 함락','평양으로 도읍을 옮긴 장수왕은 475년 백제의 한성을 함락했습니다. 고구려는 남한강·충주 방면까지 진출했고, 백제는 웅진으로 도읍을 옮겼습니다.','475년','goguPeak',[127.11,37.55]],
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
  {from:405,name:'고구려',period:'5세기 초~475년 무렵',summary:'광개토왕이 요동과 만주로 영역을 넓힌 뒤의 대표 윤곽입니다. 압록강과 요동만이 이어지는 모습은 윤명철이 주목한 장산군도에서도 살펴볼 수 있습니다.',sources:['goguEarly','goguReach','yoonGoguryeo'],
   center:[125.3,41.2],labelPoint:[125.6,42.2],sites:['gungnae','liaoyang','pyongyang','changshan'],links:[['gungnae','liaoyang','changshan'],['changshan','bay','pyongyang']],
   outline:[[121.08,39.02],[121.6,40.68],[122.65,42.35],[124.1,43.26],[126.0,43.0],[128.0,44.03],[129.6,44.52],[131.10,43.64],[130.3,42.3],[129.35,40.78],[128.14,39.25],[127.03,38.05],[125.65,38.03],[124.60,38.5],[124.33,39.81],[122.33,39.44],[121.08,39.02]]},
  {from:475,name:'고구려',period:'475년~6세기 중엽',summary:'장수왕 이후 전성기의 넓은 윤곽입니다. 요하 동쪽 요동, 압록강과 송화강 방면, 남한강과 충주까지 펼쳐 봅니다. 남북 가장자리의 점선은 사료로 짐작한 개략 범위입니다.',sources:['goguPeak','goguReach','yoonGoguryeo'],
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
  {from:830,name:'발해',period:'선왕 때의 확장 이후~926년',summary:'송화강 동부에서 흑룡강·우수리강 방면과 연해주, 한반도 북부를 잇는 전성기 추정 범위입니다. 서쪽 요동 내륙과 흑룡강 하류의 실제 지배 깊이에는 견해 차이가 있어 경계를 개략적으로 그렸습니다.',sources:['balPeak','balExtent','balDebate','balRoad','yoonBalhae'],
   center:[129.2,44.3],labelPoint:[130.3,45.8],sites:['sanggyeong','donggyeong','amur','noto','dengzhou'],links:[['sanggyeong','amur'],['sanggyeong','donggyeong','noto'],['sanggyeong','yalu','dengzhou']],
   outline:[[123.55,41.6],[124.2,43.1],[125.98,44.70],[128.22,46.32],[130.07,47.34],[133.04,47.86],[134.93,48.50],[137.46,47.88],[138.36,46.61],[137.52,45.30],[135.36,44.42],[133.44,42.99],[130.73,42.30],[129.29,40.78],[127.48,39.18],[125.85,39.04],[124.33,40.06],[123.55,41.6]]}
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
 summary:'요서 일부부터 요동, 압록강과 한반도 서북부까지 펼친 연의 진출 전 넓은 강역 추정입니다. 윤명철의 해륙 관점에서 문명권을 함께 보되, 요서 쪽 정치적 경계는 특히 불확실합니다.',
 outline:[[117.7,40.62],[118.75,41.79],[120.11,42.59],[122.73,43.17],[124.77,43.04],[126.64,42.58],[127.85,41.64],[128.17,40.32],[127.11,38.99],[125.9,38.17],[124.34,39.42],[122.02,39.6],[120.88,40.29],[119.02,39.81],[117.7,40.62]]
});
