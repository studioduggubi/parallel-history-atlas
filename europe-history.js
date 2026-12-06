// Late-medieval and early-modern European events and their mapped locations.
const europeHistorySources = {
 euroAragon:['카탈루냐 국립미술관 · 아라곤의 알폰소 5세와 나폴리','https://www.museunacional.cat/zips/Butlleti%20I%201%201993l.pdf#page=221'],
 euroCrown:['카탈루냐 백과사전 · 아라곤 연합왕국','https://www.enciclopedia.cat/gran-enciclopedia-catalana/corona-catalanoaragonesa'],
 euroFlorence:['메트로폴리탄 미술관 · 피렌체와 중부 이탈리아 1400~1600년','https://www.metmuseum.org/es/toah/ht/08/eustc.html'],
 euroDuomo:['피렌체 두오모 운영재단 · 브루넬레스키의 돔 완공','https://duomo.firenze.it/it/opera-magazine/post/4649/il-30-agosto-1436-si-concludevano-i-lavori-della-cupola-di-brunelleschi'],
 euroLodi:['트레카니 · 로디 화약과 이탈리아의 세력 균형','https://www.treccani.it/machiavelli/saggi_e_approfondimenti/saggi/equilibri-politico-diplomatici-anni-Machiavelli.html'],
 euroCastillon:['프랑스 연대기 사료 · 카스티용 전투','https://www.history.org.uk/files/download/19506/1512745789/Hundred_Years_War_Sources_14151453.pdf#page=45'],
 euroHabsburg:['쇤브룬 궁전의 합스부르크 전시 · 프리드리히 3세','https://www.habsburger.net/en/persons/habsburg-emperor/frederick-iii'],
 euroRoses:['잉글리시 헤리티지 · 중세 잉글랜드와 장미전쟁','https://www.english-heritage.org.uk/learn/story-of-england/medieval/introduction/'],
 euroThorn:['폴란드 공교육 자료 · 튜턴 기사단과 13년 전쟁','https://zpe.gov.pl/a/wojna-trzynastoletnia-polski-z-zakonem-krzyzackim/DVhXDJsl3'],
 euroLublin:['폴란드 루블린 국립문서보관소 · 루블린 연합 사료','https://lublin.ap.gov.pl/wp-content/uploads/2022/02/KATALOG_UL_1569.pdf'],
 euroGutenberg:['미국 의회도서관 · 구텐베르크 성서','https://www.loc.gov/exhibits/bibles/the-gutenberg-bible.html'],
 euroVenice:['메트로폴리탄 미술관 · 베네치아와 북부 이탈리아 1400~1600년','https://www.metmuseum.org/toah/ht/08/eustn.html'],
 euroFall:['메트로폴리탄 미술관 · 발칸반도 1400~1600년','https://artistproject.metmuseum.org/toah/ht/08/eusb.html']
};
Object.assign(sources,europeHistorySources);
const europeHistoryRows=[
 ['florence-medici',1434,'피렌체의 코시모 데 메디치 복귀','state','추방에서 돌아온 코시모 데 메디치는 피렌체 공화국에서 막강한 영향력을 갖게 됐습니다. 은행업으로 성장한 메디치 가문은 건축과 학문, 예술을 후원했습니다.','euroFlorence',[11.255,43.770]],
 ['florence-duomo',1436,'브루넬레스키의 돔 완공','knowledge','브루넬레스키가 설계한 피렌체 대성당의 거대한 돔이 완성됐습니다. 도시의 부와 뛰어난 기술을 보여 주는 르네상스 건축입니다.','euroDuomo',[11.257,43.773]],
 ['aragon-naples',1442,'아라곤의 알폰소 5세가 나폴리를 차지하다','state','아라곤의 알폰소 5세는 앙주 가문과의 경쟁 끝에 나폴리를 장악했습니다. 이베리아 동부와 지중해의 여러 섬을 거느린 아라곤 왕실은 이탈리아 남부까지 세력을 뻗쳤습니다.','euroAragon',[14.254,40.850]],
 ['habsburg-1452',1452,'프리드리히 3세의 신성로마제국 황제 대관','state','오스트리아 합스부르크 가문의 프리드리히 3세가 로마에서 교황에게 황제관을 받았습니다. 제국 안에는 여러 제후령과 자치 도시가 함께 있었습니다.','euroHabsburg',[12.453,41.903]],
 ['castillon-1453',1453,'카스티용 전투와 백년전쟁의 종결','war','프랑스군이 보르도 동쪽 카스티용에서 잉글랜드군을 격파했습니다. 이 승리와 뒤이은 보르도 탈환으로 백년전쟁이 사실상 끝났고, 잉글랜드는 프랑스 본토의 지배지 대부분을 잃었습니다.','euroCastillon',[-0.03,44.86]],
 ['lodi-1454',1454,'로디 화약과 이탈리아 도시국가들','state','밀라노와 베네치아가 로디에서 화약을 맺었습니다. 이후 피렌체·나폴리·교황령 등이 참여한 동맹은 이탈리아의 세력 균형을 유지하는 틀이 됐습니다.','euroLodi',[9.50,45.309]],
 ['st-albans-1455',1455,'세인트올번스 전투와 장미전쟁','war','랭커스터 왕가와 요크 가문 사이의 왕위 분쟁이 무력 충돌로 이어졌습니다. 런던 북쪽의 제1차 세인트올번스 전투는 장미전쟁의 첫 전투로 꼽힙니다.','euroRoses',[-0.340,51.75]],
 ['torun-1466',1466,'제2차 토룬 강화와 발트해 질서','state','폴란드 왕국과 튜턴 기사단이 강화해 13년 전쟁을 마쳤습니다. 그단스크를 포함한 서프로이센의 주요 지역이 폴란드 왕권 아래 들어갔습니다.','euroThorn',[18.61,53.01]],
 ['iberian-marriage-1469',1469,'이사벨과 페르난도의 결혼','state','카스티야의 이사벨과 아라곤의 페르난도가 결혼했습니다. 두 사람이 각각 왕위를 얻은 뒤 두 왕권은 한 부부 아래 결합했지만, 각 왕국의 법과 제도는 계속 운영됐습니다.','euroCrown',[-4.724,41.65]],
 ['bosworth-1485',1485,'보즈워스 전투와 튜더 왕조','state','헨리 튜더가 리처드 3세를 이겨 헨리 7세로 즉위했습니다. 왕조가 교체됐지만 이후에도 왕위와 관련한 저항이 이어졌습니다.','euroRoses',[-1.41,52.60]],
 ['lublin-1569',1569,'루블린 연합과 폴란드·리투아니아 연방','state','폴란드 왕국과 리투아니아 대공국이 루블린에서 연합을 체결했습니다. 공동 군주와 의회를 두었고, 각자의 일부 행정과 법 제도는 유지했습니다.','euroLublin',[22.567,51.247]]
];
for(const [id,year,title,topic,detail,source,position] of europeHistoryRows){
 events.push({id,year,region:'eu',title,topic,detail,source});
 places[id]=position;
}
const gutenbergRecord=events.find(event=>event.id==='gut');
Object.assign(gutenbergRecord,{source:'euroGutenberg'});
places.gut=[8.27,49.99];
events.sort((a,b)=>a.year-b.year);

regionalExplore.europe={year:1453,description:'백년전쟁과 르네상스, 대양 항해부터 유럽 통합까지'};
const lateMedieval=trackContext.europe.findIndex(([start])=>start===476);
trackContext.europe.splice(lateMedieval,1,
 [476,1299,'중세 왕국과 지중해 교류','서로마 멸망 뒤 여러 왕국이 등장했고, 도시와 교역로는 라틴 기독교권·비잔티움·이슬람 지중해를 이어 줬습니다.'],
 [1300,1491,'백년전쟁과 르네상스','서유럽에서 왕위와 영토를 둘러싼 전쟁이 벌어졌습니다. 이탈리아 도시들은 교역과 예술을 발전시켰고, 인쇄술은 책이 만들어지고 퍼지는 방식을 바꿨습니다.']
);
const europeanPolities=[
 {names:['Crown of Aragon','Kingdom of Aragon'],from:1416,to:1516,
  detail:'이베리아 동부와 지중해 섬들의 여러 왕국과 영지가 같은 군주 아래 있었습니다. 알폰소 5세가 1442년 나폴리를 차지하면서 이탈리아 남부까지 세력이 이어졌습니다.',
  refs:['euroCrown','euroAragon'],records:['aragon-naples','lodi-1454','iberian-marriage-1469']},
 {names:['House of Habsburg','Holy Roman Empire'],from:1440,to:1507,
  detail:'1452년 합스부르크 가문의 프리드리히 3세가 신성로마제국 황제가 됐습니다. 제국은 여러 제후령과 도시가 권한을 나눠 갖는 정치 질서였습니다.',
  refs:['euroHabsburg'],records:['habsburg-1452','gut']},
 {names:['House of Jagiellon','Kingdom of Poland'],from:1447,to:1572,
  detail:'야기에우워 가문은 폴란드와 리투아니아를 이어 주었습니다. 발트해 교역로와 튜턴 기사단을 둘러싼 경쟁이 이어졌고 1569년에는 두 정치체가 연방을 성립시켰습니다.',
  refs:['euroThorn','euroLublin'],records:['torun-1466','lublin-1569']},
 {names:['Kingdom of France'],from:1429,to:1491,
  detail:'15세기 프랑스 왕실은 노르망디와 보르도를 되찾았습니다. 1453년 카스티용 전투는 잉글랜드와의 백년전쟁을 사실상 끝낸 전환점입니다.',
  refs:['euroCastillon'],records:['castillon-1453']},
 {names:['Kingdom of England'],from:1415,to:1509,
  detail:'잉글랜드는 프랑스 본토 영토 대부분을 잃은 뒤 랭커스터와 요크 가문의 왕위 경쟁을 겪었습니다. 1485년 보즈워스 전투 뒤 튜더 왕조가 들어섰습니다.',
  refs:['euroCastillon','euroRoses'],records:['castillon-1453','st-albans-1455','bosworth-1485']},
 {names:['Republic of Florence'],from:1434,to:1531,
  detail:'금융업과 상업으로 성장한 피렌체에서 메디치 가문이 막강한 영향력을 얻었습니다. 대성당과 미술·건축 후원은 르네상스를 대표합니다.',
  refs:['euroFlorence'],records:['florence-medici','florence-duomo','lodi-1454']},
 {names:['Republic of Venice'],from:1400,to:1510,
  detail:'베네치아는 아드리아해에서 동지중해까지 교역망을 두었습니다. 이탈리아 본토에서도 주변 도시국가들과 경쟁하고 협상했습니다.',
  refs:['euroVenice'],records:['lodi-1454','ottoman']},
 {names:['Byzantine Empire'],from:1400,to:1460,
  detail:'15세기에는 제국의 영토가 크게 줄어 있었습니다. 콘스탄티노폴리스는 1453년 오스만에 함락됐고, 모레아에 남은 비잔티움의 지배도 1460년에 끝났습니다.',
  refs:['euroFall'],records:['ottoman']}
];
function europeanPolity(entry,year){
 return europeanPolities.find(item=>item.names.includes(entry.name)&&item.from<=year&&year<=item.to);
}
