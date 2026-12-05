// Screen works are grouped by story setting. Each map link opens a historical
// record, including for fictional stories with a representative date.
const mediaGroups={
 spring:['china','춘추시대 · 노나라와 공자'],
 qin:['china','전국시대 · 진의 성장과 통일'],
 kingdoms:['china','후한 말 · 위·촉·오의 성립'],
 goguryeo:['korea','부여·고구려 · 건국 전승'],
 korea:['korea','한반도 · 임진왜란'],
 japan:['japan','일본 열도 · 전국시대의 끝'],
 ottoman:['anatolia','아나톨리아·발칸 · 오스만'],
 europe:['europe','유럽 · 제2차 세계대전'],
 africa:['africa','서아프리카 · 다호메이'],
 south:['south','남아시아 · 인도 독립운동'],
 southeast:['southeast','인도차이나 · 캄보디아'],
 north:['north','북아메리카 · 노예제 시대'],
 andes:['andes','남아메리카 · 1950년대'],
 pacific:['pacific','오세아니아 · 호주 원주민사']
};
const mediaRegions={
 china:'중국',korea:'한반도',japan:'일본 열도',anatolia:'오스만',europe:'유럽',
 africa:'아프리카',south:'남아시아',southeast:'인도차이나',north:'북아메리카',
 andes:'남아메리카',pacific:'오세아니아'
};
const hanResearch='https://openresearch-repository.anu.edu.au/items/d3215751-4afb-433d-a4c3-f47885ec894c';
const hansanSource='https://contents.history.go.kr/front/kc/printViewPopup.do?levelId=kc_i306000';
const myeongSource='https://contents.history.go.kr/front/kc/printViewPopup.do?levelId=kc_i302300';
const tokugawaSource='https://82nd-and-fifth.metmuseum.org/toah/ht/08/eaj.html';
const dahomeySource='https://whc.unesco.org/archive/2007/mgmt323-2007.pdf#page=14';
const saltSource='https://www.gandhiheritageportal.org/eventcontentdetail/OA%3D%3D/NzQxOQ%3D%3D';
const motorcycleSource='https://www.focusfeatures.com/article/focusbookclub-the-motorcycle-diaries_walter-salles';
const periodMedia=[
 {id:'confucius',group:'spring',title:'공자: 춘추전국시대',original:'孔子',release:'2010',type:'영화',basis:'실존 인물 전기',
  from:-515,to:-479,event:'confucius-lu',setting:'기원전 6세기 말~5세기 초 · 춘추시대 말기',
  plot:'노나라에서 관직을 맡은 공자가 권력 다툼에 휘말린 뒤 제자들과 여러 나라를 떠돕니다.',
  history:'제목의 ‘춘추전국’은 넓은 시대 이름입니다. 공자가 활동한 시기는 앞쪽인 춘추시대 말기이며, 지도에는 노나라의 도읍 곡부 일대를 표시합니다.',
  url:'https://www.filmarchive.gov.hk/documents/6.-Research-and-Publication/06-02-Filmmakers-Search/English/CHOW-Yun-fat_e.pdf#page=1',
  trailer:'https://www.youtube.com/watch?v=woF4OwwHq5U'},
 {id:'qin-empire',group:'qin',title:'대진제국: 열변',original:'大秦帝國之裂變',release:'2009',type:'드라마',basis:'역사소설 각색',
  from:-361,to:-338,event:'shang-yang',setting:'기원전 4세기 중엽 · 진나라',
  plot:'진 효공과 상앙이 새 법을 밀어붙이며 강국들 사이에서 진나라의 입지를 바꿉니다.',
  history:'상앙의 개혁은 전국시대의 실제 사건입니다. 드라마가 재구성한 인물 관계와 대화는 각색으로 읽으면 좋아요.',
  url:'https://www.chinempire.com.cn/article.asp?id=1138'},
 {id:'hero',group:'qin',title:'영웅',original:'英雄',release:'2002',type:'영화',basis:'역사 배경의 창작',
  from:-230,to:-221,event:'jin',setting:'기원전 3세기 말 · 전국 통일 직전',
  plot:'검객 무명이 진왕을 만나고, 하나의 사건이 여러 인물의 이야기로 뒤집힙니다.',
  history:'진왕 정은 기원전 221년에 나머지 여섯 나라를 병합했습니다. 작품은 통일 직전의 창작 이야기이고 지도는 진이 통일한 해로 연결됩니다.',
  url:'https://www.miramax.com/movie/hero-ying-xiong/'},
 {id:'three-kingdoms',group:'kingdoms',title:'삼국지',original:'三國',release:'2010',type:'드라마',basis:'역사소설 각색',
  from:184,to:280,event:'han-falls',setting:'2세기 말~3세기 · 후한 말과 삼국시대',
  plot:'후한 말 군웅이 봉기하면서 조조·유비·손권의 세력이 갈라지는 과정을 길게 따라갑니다.',
  history:'지도는 후한이 끝나고 조비가 위를 세운 220년으로 연결됩니다. 극에는 정사와 다른 《삼국지연의》의 이야기와 창작이 섞여 있습니다.',
  url:'https://www.iqiyi.com/dianshiju/sg.html'},
 {id:'red-cliff',group:'kingdoms',title:'적벽대전',original:'赤壁',release:'2008·2009',type:'영화 1·2부',basis:'실제 전투와 소설 각색',
  from:208,to:209,event:'red-cliffs',setting:'208년 · 후한 말 장강 중류',
  plot:'조조의 남하에 손권과 유비가 연합해 맞섭니다. 오우삼 감독이 전투를 두 편으로 풀었어요.',
  history:'적벽대전은 조비가 위를 세우기 12년 전에 일어났습니다. 전투의 큰 줄기는 역사 기록에 있고, 영화의 세부 장면에는 《삼국지연의》와 창작이 들어갑니다.',
  url:'https://www.filmarchive.gov.hk/documents/5.-Exhibition-and-Screening/ProFolio/Profolio%20115-15_9_accessible_Eng_R2_final.pdf#page=7',
  trailer:'https://www.youtube.com/watch?v=pd0bqLQrtdE'},
 {id:'jumong',group:'goguryeo',title:'주몽',release:'2006–2007',type:'드라마',basis:'건국 전승 각색',
  from:-60,to:-19,event:'goguryeo-founding',setting:'기원전 1세기 · 부여와 고구려의 건국 전승',
  plot:'부여를 떠난 주몽이 졸본 일대에 자리 잡아 고구려를 세우는 이야기를 그립니다.',
  history:'기원전 37년은 《삼국사기》가 전하는 건국 연대입니다. 지도는 초기 중심지로 거론되는 환인 일대를 보여 줍니다. 드라마 속 인물 관계와 사건에는 각색이 들어갑니다.',
  url:'https://program.imbc.com/jumong'},
 {id:'hansan',group:'korea',title:'한산: 용의 출현',release:'2022',type:'영화',basis:'실제 전투 바탕',
  from:1592,to:1592,event:'hansan-battle',setting:'1592년 · 한산도 앞바다',
  plot:'이순신이 일본 수군을 좁은 물길에서 넓은 바다로 유인해 맞서는 과정을 그립니다.',
  history:'한산도 해전은 임진왜란 첫해에 일어났습니다. 해전의 경과는 기록으로 살펴볼 수 있고, 인물의 대화와 긴박한 준비 장면에는 각색이 들어갑니다.',
  url:'https://www.koreanfilm.or.kr/eng/films/index/filmsView.jsp?mode=INDEX_FILMS_LIST&movieCd=20209343'},
 {id:'roaring-currents',group:'korea',title:'명량',release:'2014',type:'영화',basis:'실제 전투 바탕',
  from:1597,to:1597,event:'myeongnyang-battle',setting:'1597년 · 명량 해협',
  plot:'칠천량의 패전 뒤 돌아온 이순신이 남은 수군과 함께 좁은 해협에서 일본 함대를 상대합니다.',
  history:'한산도 해전에서 5년이 지난 정유재란의 전투입니다. 두 작품의 연도를 오가며 전쟁 전반기와 후반기를 비교해 볼 수 있어요.',
  url:'https://www.koreanfilm.or.kr/eng/films/index/filmsView.jsp?mode=INDEX_FILMS_LIST&movieCd=20129370'},
 {id:'shogun',group:'japan',title:'쇼군',original:'Shōgun',release:'2024',type:'드라마',basis:'역사소설 각색',
  from:1600,to:1600,event:'sekigahara',setting:'1600년 · 내전 직전의 일본',
  plot:'낯선 영국인 항해자가 도착하고, 요시이 도라나가가 다이묘들의 권력 다툼을 헤쳐 나갑니다.',
  history:'도라나가는 도쿠가와 이에야스를 모델로 한 소설 속 인물입니다. 지도는 같은 해 일본의 판도를 바꾼 세키가하라 전투를 보여 줍니다.',
  url:'https://www.fxnetworks.com/shows/shogun'},
 {id:'ottoman-rise-show',group:'ottoman',title:'오스만 제국의 꿈',original:'Rise of Empires: Ottoman',release:'2020',type:'다큐드라마 시즌 1',basis:'해설과 극 재연',
  from:1453,to:1453,event:'ottoman',setting:'1453년 · 콘스탄티노폴리스',
  plot:'젊은 메흐메트 2세가 비잔티움의 수도를 포위합니다. 극으로 재연한 장면에 역사학자의 해설이 교차합니다.',
  history:'1453년, 오스만군이 콘스탄티노폴리스를 점령하면서 비잔티움 제국이 끝났습니다. 작품 카드에서 바로 그해의 보스포루스 해협으로 이동할 수 있어요.',
  url:'https://www.netflix.com/kr/title/80990771'},
 {id:'dunkirk',group:'europe',title:'덩케르크',original:'Dunkirk',release:'2017',type:'영화',basis:'실제 철수 작전 바탕',
  from:1940,to:1940,event:'dunkirk-evacuation',setting:'1940년 · 프랑스 북부',
  plot:'해변의 병사, 구조에 나선 민간 선박, 공중의 조종사가 서로 다른 속도의 이야기로 만납니다.',
  history:'덩케르크 철수는 제2차 세계대전 초 프랑스 북부에서 벌어진 실제 작전입니다. 영화 속 인물들은 이 경험을 재구성하는 역할을 합니다.',
  url:'https://www.warnerbros.com/movies/dunkirk'},
 {id:'woman-king',group:'africa',title:'우먼 킹',original:'The Woman King',release:'2022',type:'영화',basis:'실제 집단과 창작 인물',
  from:1820,to:1829,event:'dahomey-ghezo',setting:'1820년대 · 다호메이 왕국',
  plot:'여성 군사 집단 아고지에의 지휘관 나니스카가 신병들을 훈련시켜 왕국의 전쟁에 나섭니다.',
  history:'다호메이의 여성 군사 집단과 게조 왕은 실재했습니다. 나니스카를 중심으로 한 이야기는 극화됐고, 지도에는 왕실의 중심인 아보메를 표시합니다.',
  url:'https://www.sonypictures.com/movies/thewomanking'},
 {id:'gandhi',group:'south',title:'간디',original:'Gandhi',release:'1982',type:'영화',basis:'실존 인물 전기',
  from:1893,to:1948,event:'salt-march',setting:'19세기 말~1948년 · 남아프리카와 인도',
  plot:'남아프리카에서 차별에 맞서던 간디가 인도 독립운동의 중심 인물로 성장하는 과정을 그립니다.',
  history:'지도는 간디가 영국의 소금 독점에 항의하며 구자라트 해안까지 걸었던 1930년으로 연결됩니다. 영화는 긴 생애를 주요 장면으로 압축합니다.',
  url:'https://www.sonypictures.com/movies/gandhi'},
 {id:'first-they-killed',group:'southeast',title:'그들이 아버지를 죽였다',original:'First They Killed My Father',release:'2017',type:'영화',basis:'생존자 회고록 각색',
  from:1975,to:1978,event:'phnom-penh1975',setting:'1975~1978년 · 캄보디아',
  plot:'크메르루주가 집권한 뒤, 어린 룽 웅이 가족과 흩어질 위기에 놓입니다.',
  history:'룽 웅의 회고록을 영화로 옮겼습니다. 지도는 크메르루주가 프놈펜에 들어와 주민들의 강제 이주가 시작된 해를 보여 줍니다.',
  url:'https://www.netflix.com/kr/title/80067522'},
 {id:'twelve-years',group:'north',title:'노예 12년',original:'12 Years a Slave',release:'2013',type:'영화',basis:'당사자 기록 각색',
  from:1841,to:1853,event:'solomon-northup',setting:'1841~1853년 · 미국',
  plot:'자유인 솔로몬 노섭이 납치돼 루이지애나에서 노예 생활을 강요당합니다.',
  history:'노섭은 자유를 되찾은 뒤 자신의 경험을 책으로 남겼습니다. 지도는 납치가 일어난 1841년의 워싱턴을 보여 줍니다.',
  url:'https://www.20thcenturystudios.com/movies/12-years-a-slave'},
 {id:'motorcycle-diaries',group:'andes',title:'모터사이클 다이어리',original:'Diarios de motocicleta',release:'2004',type:'영화',basis:'여행 일기 각색',
  from:1952,to:1952,event:'guevara-journey',setting:'1952년 · 아르헨티나에서 시작하는 남미 여행',
  plot:'훗날 체 게바라로 알려지는 에르네스토와 친구 알베르토가 모터사이클을 타고 남미 여러 사회를 만납니다.',
  history:'두 사람이 남긴 기록을 바탕으로 한 작품입니다. 영화는 여러 나라를 가로지르고 지도는 여정의 출발지인 부에노스아이레스에 열립니다.',
  url:'https://www.focusfeatures.com/motorcycle_diaries'},
 {id:'rabbit-proof-fence',group:'pacific',title:'토끼 울타리',original:'Rabbit-Proof Fence',release:'2002',type:'영화',basis:'실제 가족 이야기 각색',
  from:1931,to:1931,event:'moore-river',setting:'1931년 · 웨스턴오스트레일리아',
  plot:'가족과 강제로 떨어진 원주민 소녀들이 집으로 돌아가기 위해 긴 울타리를 따라갑니다.',
  history:'몰리 크레이그의 딸이 쓴 책이 바탕입니다. 영화는 호주 원주민 아동 강제 분리의 경험을 한 가족의 이야기로 재구성합니다.',
  url:'https://www.miramax.com/movie/rabbit-proof-fence/'}
];

const mediaHistory=[
 ['confucius-lu',-500,'ea','공자와 춘추 말기 노나라','knowledge','공자는 춘추 말기에 노나라와 여러 제후국에서 활동했습니다. 지도 표식은 노나라 도읍이 있던 곡부 일대의 대표 위치입니다.','기원전 6세기 말~5세기 초','https://plato.stanford.edu/entries/confucius/',[116.99,35.60]],
 ['goguryeo-founding',-37,'kr','주몽과 고구려 건국 전승','state','《삼국사기》는 부여에서 온 주몽이 졸본에 이르러 기원전 37년에 고구려를 세웠다고 전합니다. 표식은 졸본의 위치로 거론되는 오늘날 환인 일대입니다.','기원전 37년 · 문헌 전승','https://contents.history.go.kr/mobile/kc/view.do?code=kc_age_10&levelId=kc_i100100',[125.39,41.29]],
 ['shang-yang',-350,'ea','상앙의 변법과 진의 성장','state','진 효공 시기 상앙이 호적과 법, 공로에 따른 보상 등을 개편했습니다. 개혁은 수년에 걸쳐 진행됐습니다. 표식은 진의 도읍이 된 함양 일대입니다.','기원전 4세기 중엽','https://academic.oup.com/edited-volume/34296/chapter-abstract/290749611',[108.74,34.34]],
 ['red-cliffs',208,'ea','적벽대전','war','조조가 장강 일대로 남하하자 손권과 유비의 연합군이 맞섰습니다. 조조가 물러나면서 남쪽의 세력들이 유지됐습니다. 표식은 전투의 정확한 지점이 아닌 장강 중류의 대표 위치입니다.','208년 · 장강 중류',hanResearch,[113.65,29.87]],
 ['han-falls',220,'ea','후한의 끝과 위의 성립','state','조비가 후한 헌제에게 제위를 넘겨받아 위를 세웠습니다. 유비는 221년에 촉한의 황제가 됐고, 손권은 229년에 오의 황제에 올랐습니다.','220년 · 위 성립',hanResearch,[112.62,34.72]],
 ['hansan-battle',1592,'kr','한산도 해전','war','임진왜란 첫해 이순신이 이끈 조선 수군은 한산도 앞바다에서 일본 함대와 싸워 승리했습니다. 조선 수군이 남해의 제해권을 지키는 데 중요한 전투였습니다.',null,hansanSource,[128.46,34.77]],
 ['myeongnyang-battle',1597,'kr','명량 해전','war','정유재란 중 칠천량에서 큰 손실을 입은 조선 수군은 다시 이순신의 지휘 아래 모였습니다. 이순신은 명량 해협에서 일본 수군을 격퇴했습니다.',null,myeongSource,[126.31,34.57]],
 ['sekigahara',1600,'jp','세키가하라 전투','war','도쿠가와 이에야스 측이 세키가하라에서 이시다 미쓰나리 등이 이끈 연합군을 이겼습니다. 도쿠가와가 권력을 장악한 뒤 1603년 에도 막부가 들어섰습니다.',null,tokugawaSource,[136.48,35.37]],
 ['dahomey-ghezo',1823,'af','게조 치하의 다호메이 왕국','state','오늘날 베냉의 다호메이는 아보메에 왕실의 중심을 두었습니다. 1818년 즉위한 게조는 군대를 이끌고 왕권을 강화했습니다. 왕국은 대서양 노예무역에도 관여했습니다.','1820년대 · 왕국의 중심',dahomeySource,[1.99,7.18]],
 ['solomon-northup',1841,'nam','솔로몬 노섭의 납치','society','뉴욕주에 살던 자유인 솔로몬 노섭은 1841년 워싱턴에서 납치됐습니다. 그는 1853년 루이지애나에서 자유를 되찾고 12년간의 일을 기록으로 남겼습니다.',null,'https://www.loc.gov/item/13004011/',[-77.04,38.89]],
 ['salt-march',1930,'sa','소금 행진','rights','간디는 영국 식민 당국의 소금 독점에 항의해 구자라트의 사바르마티에서 단디까지 행진했습니다. 단디 해안에서 소금을 얻는 행위로 식민법에 저항했습니다.',null,saltSource,[72.8,20.89]],
 ['moore-river',1931,'oc','무어강 정착소와 강제 분리','society','1931년 서호주 당국은 몰리 크레이그와 두 소녀를 가족에게서 떼어 무어강 원주민 정착소로 보냈습니다. 이들은 정착소에서 벗어나 집을 향해 걸었습니다.',null,'https://www.nfsa.gov.au/collection/item/rabbit-proof-fence-mr-neville-says-no',[116.03,-31.3]],
 ['dunkirk-evacuation',1940,'eu','덩케르크 철수','war','독일군의 진격으로 프랑스 북부 해안에 몰린 연합군 병력이 덩케르크에서 영국으로 철수했습니다. 군함과 민간 선박이 철수 작전에 동원됐습니다.',null,'https://memorials.iwm.org.uk/memorial/100768',[2.39,51.04]],
 ['guevara-journey',1952,'and','게바라와 그라나도의 남미 여행','trade','아르헨티나에서 출발한 에르네스토 게바라와 알베르토 그라나도는 남아메리카 여러 지역을 여행하며 경험을 기록했습니다. 표식은 여정의 출발지입니다.',null,motorcycleSource,[-58.42,-34.61]],
 ['phnom-penh1975',1975,'se','크메르루주 집권과 강제 이주','rights','크메르루주가 1975년 4월 17일 프놈펜을 점령하고 주민들을 도시 밖으로 강제 이주시켰습니다. 비슷한 강제 이주가 다른 도시에서도 이어졌습니다.',null,'https://timeline.eccc.gov.kh/en/section/the-democratic-kampuchea-regime',[104.92,11.57]]
];
for(const [id,year,region,title,topic,detail,date,source,geo] of mediaHistory){
 events.push({id,year,region,title,topic,detail,date,source});
 places[id]=geo;
}
events.find(event=>event.id==='jin').source='https://www.metmuseum.org/de/essays/qin-dynasty-221-206-b-c';
events.sort((a,b)=>a.year-b.year);
