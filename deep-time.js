Object.assign(sources, {
  sahel:['스미스소니언 · 사헬란트로푸스','https://humanorigins.si.edu/evidence/human-fossils/species/sahelanthropus-tchadensis'],
  ardi:['스미스소니언 · 아르디피테쿠스 라미두스','https://humanorigins.si.edu/evidence/human-fossils/species/ardipithecus-ramidus'],
  lucy:['스미스소니언 · 아파렌시스','https://humanorigins.si.edu/evidence/human-fossils/species/australopithecus-afarensis'],
  lomekwi:['Nature · 로메크위 석기 발굴 논문','https://www.nature.com/articles/nature14464'],
  oldowan:['스미스소니언 · 석기의 역사','https://humanorigins.si.edu/evidence/behavior/stone-tools'],
  dmanisi:['스미스소니언 · 초기 인류의 이동','https://humanorigins.si.edu/research/asian-research-projects/earliest-humans-china'],
  origins:['스미스소니언 · 제벨 이르후드','https://humanorigins.si.edu/research/whats-hot-human-origins/our-species-arose-least-300000-years-ago'],
  human:['스미스소니언 · 인류 진화 연표','https://humanorigins.si.edu/evidence/human-evolution-interactive-timeline'],
  neander:['스미스소니언 · 네안데르탈인','https://humanorigins.si.edu/evidence/human-fossils/species/homo-neanderthalensis'],
  white:['미국 지질조사국 · 화이트샌즈 발자국','https://pubs.usgs.gov/publication/fs20253046/full'],
  koreanpaleo:['국립대구박물관 · 한반도의 구석기 문화','https://daegu.museum.go.kr/kor/sub03_01_01_01.do'],
  koreanpot:['국립중앙박물관 · 초기 토기','https://www.museum.go.kr/MUSEUM/contents/M0501000000.do?relicRecommendId=16899&schM=view'],
  tepe:['유네스코 · 괴베클리 테페','https://whc.unesco.org/en/list/1572/'],
  jericho:['유네스코 · 고대 예리코','https://whc.unesco.org/en/list/1687/'],
  atal:['유네스코 · 차탈회위크','https://whc.unesco.org/en/list/1405/'],
  caral:['유네스코 · 카랄 유적','https://whc.unesco.org/en/list/1269/'],
  chauvet:['유네스코 · 쇼베 동굴','https://whc.unesco.org/en/list/1426/'],
  bangu:['유네스코 · 반구천 암각화','https://whc.unesco.org/en/decisions/8954/'],
  olympics:['국제올림픽위원회 · 2026 동계 올림픽','https://support.olympics.com/hc/en-gb/articles/43002165477267-Where-and-when-will-the-2026-Olympic-Winter-Games-take-place'],
  webb:['NASA · 제임스 웹 첫 이미지','https://science.nasa.gov/mission/webb/webbs-first-images/'],
  korea2024:['노벨위원회 · 한강의 노벨문학상','https://www.nobelprize.org/prizes/literature/2024/press-release/']
});
// A representative year locates approximate dates; the label always shows the uncertainty.
const deepEvents = [
 ['sahel',-7000000,'af','사헬란트로푸스의 흔적','science','오늘날 차드에서 발견된 두개골은 인류 계통의 아주 오랜 후보인 사헬란트로푸스의 흔적입니다. 두 발로 걸었는지, 인류 계통 어디에 놓이는지는 연구가 이어집니다.','약 700만~600만 년 전','sahel',[18,16]],
 ['ardi',-4400000,'af','아르디의 숲','science','에티오피아 아라미스에서 발견된 아르디피테쿠스 라미두스는 땅 위의 두 발 걷기와 나무에서의 움직임에 적합한 형질을 함께 지녔습니다.','약 440만 년 전','ardi',[40.6,10.5]],
 ['laetoli',-3660000,'af','라에톨리의 발자국','science','탄자니아 라에톨리에서 화산재에 남은 발자국이 발견됐습니다. 아주 오래전 두 발로 걸었던 인류 계통의 흔적입니다.','약 366만 년 전','human',[35.2,-3.2]],
 ['lome',-3300000,'af','로메크위의 석기','science','케냐의 로메크위 유적에서 약 330만 년 전으로 보고된 석기들이 나왔습니다. 누가 만들었는지는 밝혀지지 않았습니다.','약 330만 년 전','lomekwi',[35.8,3.9]],
 ['lucy',-3180000,'af','루시가 살던 시대','science','에티오피아 하다르에서 발견된 루시는 오스트랄로피테쿠스 아파렌시스입니다. 골반과 다리뼈는 두 발 걷기의 단서를 남겼습니다.','약 318만 년 전','lucy',[40.6,11.1]],
 ['oldowan',-2600000,'af','올도완 석기 전통','science','돌의 날을 떼어낸 격지와 몸돌은 자르거나 두드리는 데 쓰였습니다. 이런 도구는 식생활과 기술의 변화를 보여 줍니다.','적어도 약 260만 년 전','oldowan',[39.1,11.1]],
 ['dmanisi',-1820000,'wa','드마니시의 초기 인류','trade','오늘날 조지아에서 발견된 초기 호모 화석입니다. 아프리카 밖으로 퍼져 나간 초기 인류의 중요한 증거입니다.','약 185만~178만 년 전','dmanisi',[44.3,41.3]],
 ['yuanmou',-1700000,'ea','위안머우에서 발견된 치아','science','중국 윈난의 치아 화석과 석기는 초기 인류가 동아시아 여러 환경으로 이동했음을 보여 줍니다.','약 170만 년 전','dmanisi',[101.9,25.7]],
 ['krpaleo',-700000,'kr','한반도에 남은 구석기 흔적','society','한반도 중·북부의 유적에서 이른 시기의 뗀석기가 보고됐습니다. 유적마다 연대와 자료의 성격이 다릅니다.','약 70만 년 전 무렵 · 개괄','koreanpaleo'],
 ['neander',-400000,'eu','네안데르탈인의 오랜 흔적','science','유럽과 서아시아에 살았던 네안데르탈인은 현생 인류와 가까운 친척입니다. 두 집단은 뒤에 일부 지역에서 만나 유전자를 교환했습니다.','약 40만 년 전부터','neander',[10,47]],
 ['irhoud',-300000,'af','제벨 이르후드의 초기 호모 사피엔스','science','오늘날 모로코에서 발견된 화석입니다. 초기 호모 사피엔스는 아프리카 여러 곳에서 오랜 기간 서로 영향을 주며 진화한 것으로 연구됩니다.','약 30만 년 전','origins',[-8.9,31.9]],
 ['dispersal',-60000,'wa','호모 사피엔스의 넓은 확산','trade','아프리카 밖으로 나간 현생 인류는 여러 시기와 경로를 거쳐 아시아와 유럽 등지에 자리 잡았습니다. 더 이른 이동의 흔적도 있습니다.','약 6만 년 전 무렵','human'],
 ['chauvet',-34000,'eu','쇼베 동굴의 그림','society','사자와 말, 코뿔소 등의 그림이 프랑스 남부의 동굴에 남았습니다. 초기 예술의 재료와 표현을 살펴볼 수 있는 유적입니다.','약 3만 6천 년 전','chauvet',[4.4,44.4]],
 ['white',-21000,'nam','화이트샌즈에 남은 발자국','trade','뉴멕시코의 옛 호숫가에 찍힌 발자국입니다. 빙하기에 이미 북아메리카에 사람이 살았음을 보여 주는 증거입니다.','약 2만 3천~2만 1천 년 전','white',[-106.2,32.8]],
 ['tepe',-9600,'wa','괴베클리 테페의 거석','society','아나톨리아 남동부에서 수렵·채집 공동체가 거대한 기둥을 세웠습니다. 농경 이전과 초기 농경의 사회 조직을 다시 생각하게 한 유적입니다.','기원전 9600~8200년경','tepe',[38.9,37.2]],
 ['jericho',-9000,'wa','예리코의 초기 정착지','society','요르단 계곡의 샘 주변에 사람들이 정착했습니다. 텔 에스술탄은 오랜 정착 흔적과 신석기의 건축을 보존하고 있습니다.','기원전 9천년기 무렵','jericho',[35.4,31.9]],
 ['gosan',-8000,'kr','제주 고산리의 초기 토기','knowledge','풀 같은 유기물을 섞어 만든 토기와 석기가 발견됐습니다. 초기 신석기 한반도의 생활상을 보여 주는 자료입니다.','기원전 8000년경','koreanpot',[126.2,33.3]],
 ['catal',-7100,'wa','차탈회위크의 밀집 정착지','society','아나톨리아의 주민들이 흙벽돌 집을 촘촘히 지었습니다. 집 안의 벽화와 매장 흔적은 의례와 생활이 연결됐음을 보여 줍니다.','기원전 7100년경부터','atal',[32.8,37.7]],
 ['bangu',-5000,'kr','반구천 암각화에 새겨진 삶','society','오늘날 울산 반구천 바위에는 고래와 사냥 장면 등을 여러 세대가 새겼습니다. 유산의 편년은 선사부터 역사시대까지 이어집니다.','기원전 5000년경 이후 · 유산 편년','bangu',[129.17,35.61]],
 ['amsa',-4500,'kr','한반도 중서부의 빗살무늬토기','knowledge','서울 암사동 등에서 발견되는 토기는 음식 저장과 조리, 신석기 정착 생활의 흔적입니다.','기원전 4500년경 이후','koreanpot',[127.13,37.56]],
 ['uruk',-3300,'wa','우루크와 초기 문자','knowledge','메소포타미아의 점토판에는 재화와 노동을 기록하던 표기가 남아 있습니다. 도시의 행정과 문자의 발달을 함께 보여 줍니다.','기원전 4천년기 말','world',[45.64,31.32]],
 ['caral',-3000,'and','수페 계곡의 카랄','state','오늘날 페루 해안에서 대규모 단상과 광장을 갖춘 정착지가 성장했습니다. 초기 안데스 도시 사회의 중요한 사례입니다.','기원전 3000년경','caral',[-77.52,-10.89]],
 ['giza',-2550,'af','기자의 대피라미드','society','이집트 고왕국의 쿠푸 왕 때 조성된 것으로 알려진 피라미드입니다. 석재의 운반과 건축을 운영한 사회의 규모를 보여 줍니다.','기원전 26세기 무렵','https://whc.unesco.org/en/list/86/',[31.13,29.98]],
 ['webb',2022,'gl','제임스 웹 우주망원경 첫 이미지','science','제임스 웹 우주망원경의 첫 과학 이미지가 공개됐습니다. 적외선 관측으로 초기 은하와 별의 탄생을 연구할 수 있습니다.','2022년 7월','webb'],
 ['han-kang',2024,'kr','한강, 노벨문학상 수상','society','스웨덴 한림원이 작가 한강에게 노벨문학상을 수여했습니다. 한국어 문학 작품이 번역을 통해 세계의 독자를 만나는 계기가 됐습니다.','2024년','korea2024',[126.98,37.57]],
 ['bangu-unesco',2025,'kr','반구천 암각화 세계유산 등재','society','유네스코 세계유산위원회가 울산 반구천의 암각화를 세계유산에 올렸습니다. 선사 시대의 기록을 오늘의 보존으로 잇는 사건입니다.','2025년','bangu',[129.17,35.61]],
 ['winter26',2026,'eu','밀라노·코르티나 동계 올림픽','society','밀라노와 코르티나 담페초 등 이탈리아 여러 도시에서 동계 올림픽이 열렸습니다.','2026년 2월 6~22일','olympics',[12.13,46.54]]
];
for(const [id,year,region,title,topic,detail,date,source,coordinates] of deepEvents){
  events.push({id,year,region,title,topic,detail,date,source});
  if(coordinates)places[id]=coordinates;
}
for(const [id,coordinates] of Object.entries({eg:[31.13,29.98],indus:[68.14,27.33],jin:[108.7,34.3],shang:[114.3,36.1],gut:[8.27,50],six25:[127,38],lib:[126.98,37.56],mandela:[28.2,-25.75],april:[126.98,37.56],gwangju:[126.85,35.16],june:[126.98,37.56],imjin:[129,35.1],byeong:[127.19,37.48],trip:[128.1,35.8]})){
  places[id]=coordinates;
}
const priorPyramids=events.findIndex(event=>event.id==='eg');
if(priorPyramids>=0)events.splice(priorPyramids,1);
events.sort((a,b)=>a.year-b.year);
