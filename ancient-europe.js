Object.assign(sources,{
 ancientStonehenge:['잉글리시 헤리티지 · 스톤헨지 연대기','https://www.english-heritage.org.uk/visit/places/stonehenge/history-and-stories/timeline'],
 ancientCyclades:['키클라데스 미술관 · 청동기 시대의 키클라데스','https://cycladic.gr/en/essay/i-arxaiologia-ton-kykladon-tin-proimi-epoxi-tou-xalkoy/'],
 ancientCrete:['메트로폴리탄 미술관 · 미노스 문명의 크레타','https://www.metmuseum.org/it/essays/minoan-crete'],
 ancientMycenae:['유네스코 · 미케네와 티린스 유적','https://whc.unesco.org/en/list/941/'],
 ancientNebra:['작센안할트 주립 선사박물관 · 네브라 하늘 원반','https://www.landesmuseum-vorgeschichte.de/en/nebra-sky-disc'],
 ancientGreek:['메트로폴리탄 미술관 · 고대 그리스 연대기','https://www.metmuseum.org/pt/toah/ht/04/eusb'],
 ancientEtruria:['메트로폴리탄 미술관 · 에트루리아 미술과 사회','https://www.metmuseum.org/it/essays/etruscan-art'],
 ancientItaly:['메트로폴리탄 미술관 · 고대 이탈리아와 로마','https://artistproject.metmuseum.org/toah/ht/04/eust.html'],
 ancientHallstatt:['빈 자연사박물관 · 할슈타트 문화와 소금 광산','https://www.nhm.at/hallstatt/en/site/hallstatt_period'],
 ancientLaTene:['빈 자연사박물관 · 라텐 문화와 후기 철기 시대','https://www.nhm.at/en/research/prehistory/collections/late_iron_age'],
 ancientScythia:['메트로폴리탄 미술관 · 스키타이와 흑해 교류','https://www.metmuseum.org/de/essays/scythian-art'],
 ancientMassalia:['마르세유 역사박물관 · 고대 항구 마살리아','https://musees.marseille.fr/le-port-antique'],
 ancientIberia:['카탈루냐 고고학 박물관 · 이베리아 문화와 울라스트레트','https://www.mac.cat/ca/Exposicions/historic-exposicions/enigma-iber'],
 ancientHellenistic:['메트로폴리탄 미술관 · 헬레니즘 왕국과 미술','https://www.metmuseum.org/pt/essays/art-of-the-hellenistic-age-and-the-hellenistic-tradition'],
 ancientPunic:['메트로폴리탄 미술관 · 카르타고와 포에니 전쟁','https://www.metmuseum.org/toah/ht/04/afw'],
 ancientBibracte:['비브락테 박물관 · 갈리아의 성곽 도시','https://www.bibracte.fr/bibracte-travers-les-ages'],
 ancientCorinth:['미국 고전학 아테네 연구소 · 코린토스 발굴 연대기','https://www.ascsa.edu.gr/excavations/ancient-corinth/about-the-excavations-1/history-timeline']
});
const ancientEuropeRows=[
 ['stonehenge-circle',-2500,'스톤헨지의 돌기둥','society','지금의 잉글랜드 남부에서 거대한 돌기둥을 세웠습니다. 신석기 말부터 여러 세대가 이 장소를 만들고 고쳐 썼습니다.','ancientStonehenge',[-1.826,51.179],'기원전 2500년경'],
 ['early-cyclades',-2333,'키클라데스의 섬과 대리석 인물상','society','에게해의 섬 공동체들은 항해와 교역으로 이어졌습니다. 대리석으로 만든 인물상과 그릇이 초기 청동기 시대를 보여 줍니다.','ancientCyclades',[25.65,36.89],'기원전 3200~2000년경'],
 ['minoan-palaces',-1900,'크레타의 미노스 궁전','state','크노소스와 파이스토스 등에서 정치·경제의 중심인 궁전이 성장했습니다. 크레타의 항구들은 동지중해 교역망에 연결돼 있었습니다.','ancientCrete',[25.163,35.298],'기원전 1900년경'],
 ['nebra-disc',-1600,'네브라의 하늘 원반','knowledge','지금의 독일 중부 네브라 근처에서 해 또는 보름달, 초승달, 별을 새긴 청동 원반이 발견됐습니다. 원반과 함께 묻힌 물건은 중부 유럽 청동기 사회의 교류를 보여 줍니다.','ancientNebra',[11.52,51.28],'기원전 1600년경 매납'],
 ['mycenaean-centres',-1400,'미케네와 티린스의 성채','state','그리스 본토에서 미케네와 티린스 같은 궁전 중심지가 번성했습니다. 에게해에서 교역했고, 궁전들은 선형문자 B로 물자와 인력을 기록했습니다.','ancientMycenae',[22.757,37.73],'기원전 1600~1100년경'],
 ['early-aegean-iron',-950,'궁전 이후의 에게해 공동체','society','청동기 궁전 사회가 해체된 뒤 에게해의 지역 공동체는 새로운 방식으로 재편됐습니다. 기하학 문양을 쓴 토기와 다시 발달한 교역을 통해 변화를 볼 수 있습니다.','ancientGreek',[23.72,37.973],'기원전 1100~800년 무렵'],
 ['hallstatt-salt',-800,'할슈타트의 소금과 철기 문화','trade','알프스 북쪽 일대의 공동체에는 철기와 청동기, 소금 교역의 흔적이 남았습니다. 지금의 오스트리아 할슈타트에서는 광산과 무덤이 발굴됐습니다.','ancientHallstatt',[13.64,47.56],'기원전 800~400년경'],
 ['sicily-syracuse',-733,'시칠리아의 시라쿠사','state','코린토스에서 온 사람들이 시칠리아 동남쪽에 시라쿠사를 세웠습니다. 주변의 기존 공동체와 함께 그리스계 도시가 자리 잡았고, 시라쿠사는 서지중해의 주요 도시로 성장했습니다.','ancientGreek',[15.293,37.06],'기원전 8세기 후반'],
 ['etruscan-cities',-700,'에트루리아 도시들과 지중해 교역','trade','아르노강과 테베레강 사이를 중심으로 타르퀴니아 등 에트루리아 도시들이 성장했습니다. 금속 자원을 바탕으로 그리스와 페니키아 상인들과 교류했습니다.','ancientEtruria',[11.76,42.25],'기원전 7세기 무렵'],
 ['pontic-scythians',-600,'흑해 북안의 스키타이 문화','society','흑해 북쪽 초원에서 기마 집단들이 활동했습니다. 고분의 금속 공예품에 그리스 도시와 초원 사회가 교류한 흔적이 남아 있습니다.','ancientScythia',[34.38,47.55],'기원전 7~4세기 무렵'],
 ['massalia-port',-600,'마살리아가 서지중해를 잇다','trade','소아시아 포카이아에서 온 그리스인들이 지금의 프랑스 마르세유에 항구 도시를 세웠습니다. 갈리아 내륙과 지중해 항로를 연결한 교역 거점이 됐습니다.','ancientMassalia',[5.363,43.296],'기원전 600년경'],
 ['iberian-ullastret',-525,'이베리아의 성곽 도시 울라스트레트','state','이베리아반도 북동쪽의 울라스트레트에서는 성벽, 주거지와 저장 시설이 발굴됐습니다. 인디게테스 집단의 주요 거점으로 인근 그리스계 항구와 교류했습니다.','ancientIberia',[3.079,42.005],'기원전 6~2세기'],
 ['rome-republic',-509,'로마 공화정의 시작','state','로마 전승에서는 마지막 왕이 축출되고 공화정이 시작된 해로 기원전 509년을 듭니다. 이때의 로마는 이탈리아 중부에서 주변 도시들과 경쟁하고 있었습니다.','ancientItaly',[12.487,41.891],'기원전 509년 (전통 연대)'],
 ['athenian-reforms',-508,'아테네의 시민 정치 개혁','state','클레이스테네스 개혁은 아테네 시민의 정치 참여를 새롭게 조직했습니다. 스파르타를 비롯한 다른 그리스 도시들은 각자의 제도로 운영됐습니다.','ancientGreek',[23.726,37.971],'기원전 508~507년'],
 ['la-tene-sites',-450,'라텐 문화와 켈트계 철기 공동체','society','지금의 스위스 라텐 유적에서 이름을 딴 후기 철기 문화의 유물이 중부와 서부 유럽 여러 곳에서 발견됩니다. 철제 무기, 장신구, 지역별 정착지에 교류의 흔적이 남아 있습니다.','ancientLaTene',[7.02,47.005],'기원전 5세기 중엽 이후'],
 ['macedon-philip',-338,'마케도니아가 그리스에서 우위를 굳히다','war','필리포스 2세가 카이로네이아에서 아테네와 테바이 등이 이끄는 연합군을 물리쳤습니다. 이듬해 코린토스 동맹이 마케도니아 주도로 조직됐습니다.','ancientGreek',[22.844,38.494]],
 ['hellenistic-kingdoms',-323,'알렉산드로스 사후의 헬레니즘 세계','state','알렉산드로스가 바빌론에서 사망한 뒤 장군들이 권력을 다퉜습니다. 이후 마케도니아, 이집트, 서아시아에 여러 왕조가 자리 잡으면서 그리스계 문화와 지역 전통이 교류했습니다.','ancientHellenistic',[22.524,40.76],'기원전 323년 이후 · 마케도니아 펠라'],
 ['sicily-punic-war',-264,'시칠리아에서 시작된 제1차 포에니 전쟁','war','로마와 카르타고의 충돌은 시칠리아를 둘러싼 전쟁으로 번졌습니다. 기원전 241년 강화 이후 로마는 시칠리아의 상당 부분을 지배했습니다.','ancientPunic',[15.555,38.197]],
 ['rome-after-zama',-202,'로마가 카르타고와의 두 번째 전쟁에서 승리','war','북아프리카 자마에서 스키피오가 한니발의 군대를 격파했습니다. 이듬해 강화로 카르타고가 이베리아 등 해외 영토를 잃으면서 서지중해에서 로마의 우위가 커졌습니다.','ancientPunic',[12.486,41.892],'기원전 202~201년 · 로마 공화정'],
 ['macedon-pydna',-168,'피드나 전투와 마케도니아 왕국의 붕괴','war','로마 군대가 피드나에서 안티고노스 왕조의 마지막 왕 페르세우스를 격파했습니다. 그 뒤 마케도니아는 로마에 의해 여러 구역으로 나뉘었습니다.','ancientGreek',[22.59,40.38]],
 ['bibracte-oppidum',-110,'갈리아의 성곽 도시 비브락테','state','지금의 프랑스 부르고뉴에서 아이두이 집단의 주요 도시가 성장했습니다. 성벽으로 둘러싸인 정착지는 장인과 교역의 중심지였습니다.','ancientBibracte',[4.037,46.923],'기원전 2세기 말 무렵'],
 ['corinth-rome',-146,'로마의 코린토스 함락','war','로마는 아카이아 동맹을 무너뜨리고 코린토스를 함락했습니다. 같은 해 북아프리카에서는 카르타고도 로마에 함락됐습니다.','ancientCorinth',[22.879,37.906]]
];
for(const [id,year,title,topic,detail,source,position,date] of ancientEuropeRows){
 events.push({id,year,region:'eu',title,topic,detail,date,source});
 places[id]=position;
}
Object.assign(events.find(event=>event.id==='polis'),{source:'ancientGreek'});
places.polis=[22.65,38.12];
events.sort((a,b)=>a.year-b.year);

trackContext.europe.splice(0,2,
 [-50000,-3201,'빙하기의 예술과 농경 공동체','빙하기 동굴 벽화가 남았고, 이후 지역마다 다른 시기에 농경과 정착이 퍼졌습니다.'],
 [-3200,-1001,'대서양의 거석과 에게해의 청동기','브리튼에는 거석 유적, 에게해에는 키클라데스의 섬 공동체와 크레타·미케네의 궁전들이, 중부 유럽에는 금속 교역의 흔적이 남았습니다.'],
 [-1000,-501,'철기 문화와 그리스 폴리스의 형성','알프스 너머에는 할슈타트 문화가, 이탈리아에는 에트루리아 도시들이 발달했습니다. 그리스계 도시들이 지중해와 흑해 연안에 들어섰습니다.'],
 [-500,-324,'아테네·스파르타와 마케도니아의 부상','그리스 도시들의 경쟁과 페르시아 전쟁 뒤 마케도니아가 성장했습니다. 서부와 중부 유럽에서는 라텐 문화의 유물이 나타납니다.'],
 [-323,-28,'헬레니즘 왕국과 로마 공화정의 팽창','알렉산드로스의 후계 왕조들이 동지중해를 다스렸고, 로마는 카르타고와 마케도니아를 꺾으며 지중해에서 세력을 넓혔습니다.'],
 [-27,475,'로마 제국과 후기 고대','로마가 제정으로 바뀌었고 지중해를 두른 제국은 지역에 따라 서로 다른 문화를 받아들였습니다.']
);

// These date ranges select a contemporary timeline entry at the current year.
const ancientEuropeTimeline=[
 [-2600,-2400,'stonehenge-circle'],[-2399,-2000,'early-cyclades'],[-1999,-1601,'minoan-palaces'],
 [-1600,-1500,'nebra-disc'],[-1499,-1100,'mycenaean-centres'],[-1099,-801,'early-aegean-iron'],
 [-800,-751,'hallstatt-salt'],[-750,-701,'polis'],[-700,-601,'etruscan-cities'],
 [-600,-509,'massalia-port'],[-508,-481,'athenian-reforms'],[-480,-451,'thermopylae480'],
 [-450,-339,'la-tene-sites'],[-338,-324,'macedon-philip'],[-323,-265,'hellenistic-kingdoms'],
 [-264,-203,'sicily-punic-war'],[-202,-169,'rome-after-zama'],[-168,-147,'macedon-pydna'],
 [-146,-108,'corinth-rome']
];

// Representative places keep archaeological cultures visible without drawing
// a political border around communities known chiefly from material finds.
const ancientEuropeSites=[
 [-2600,-2000,'stonehenge-circle','스톤헨지'],[-2600,-2000,'early-cyclades','키클라데스 문화'],
 [-2000,-1450,'minoan-palaces','미노스 문명'],[-1650,-1450,'nebra-disc','네브라 원반'],
 [-1600,-1100,'mycenaean-centres','미케네 문명'],[-1099,-751,'early-aegean-iron','에게해 공동체'],
 [-800,-450,'hallstatt-salt','할슈타트 문화'],[-735,-212,'sicily-syracuse','시라쿠사'],
 [-750,-280,'etruscan-cities','에트루리아'],[-700,-300,'pontic-scythians','스키타이 문화'],
 [-600,-49,'massalia-port','마살리아'],[-550,-190,'iberian-ullastret','이베리아 문화'],
 [-509,-27,'rome-republic','로마 공화정'],[-508,-323,'athenian-reforms','아테네'],
 [-450,-1,'la-tene-sites','라텐 문화'],[-323,-168,'hellenistic-kingdoms','마케도니아'],
 [-120,-5,'bibracte-oppidum','비브락테']
];

const ancientEuropeanPolities=[
 {names:['Minoan civilization'],from:-2000,to:-1450,
  detail:'크레타는 여러 궁전 중심지와 항구가 교역으로 연결된 에게해 청동기 문명의 거점이었습니다.',
  refs:['ancientCrete'],records:['minoan-palaces']},
 {names:['Mycenaean Greece'],from:-1600,to:-1100,
  detail:'미케네와 티린스 등 각 궁전이 주변 농경지와 정착지를 관리했고, 본토와 에게해의 교역망에 참여했습니다.',
  refs:['ancientMycenae'],records:['mycenaean-centres']},
 {names:['Greek City-States','Greek Colonies'],from:-800,to:-108,
  detail:'아테네와 스파르타 같은 도시국가는 각자의 정치 제도로 운영됐습니다. 그리스계 도시와 항구는 지중해와 흑해 연안에도 퍼졌습니다.',
  refs:['ancientGreek','ancientMassalia'],records:['polis','sicily-syracuse','massalia-port','athenian-reforms']},
 {names:['Etruscans'],from:-750,to:-200,
  detail:'지금의 이탈리아 중부에서 타르퀴니아 등 여러 도시가 성장했습니다. 이들은 금속과 공예품을 생산하고 지중해를 통해 교류했습니다.',
  refs:['ancientEtruria'],records:['etruscan-cities','rome-republic']},
 {names:['Macedonian Empire','Antigonid Macedonia'],from:-360,to:-168,
  detail:'필리포스 2세와 알렉산드로스 때 마케도니아의 영향력이 커졌습니다. 알렉산드로스 사후에는 여러 왕조가 권력을 나눴고, 마케도니아에서는 안티고노스 왕조가 로마와 충돌했습니다.',
  refs:['ancientGreek','ancientHellenistic'],records:['macedon-philip','hellenistic-kingdoms','macedon-pydna']},
 {names:['Roman Republic'],from:-509,to:-27,
  detail:'이탈리아 중부의 도시 로마는 전쟁과 동맹으로 세력을 넓혔습니다. 카르타고와의 전쟁 뒤 서지중해에서 우위를 얻었고, 마케도니아와 그리스에도 영향력을 넓혔습니다.',
  refs:['ancientItaly','ancientPunic'],records:['rome-republic','sicily-punic-war','rome-after-zama','corinth-rome']},
 {names:['Carthage'],from:-800,to:-146,
  detail:'북아프리카에 중심을 둔 카르타고는 이베리아와 지중해의 섬들을 잇는 해상 교역 세력이었습니다. 로마와 시칠리아를 둘러싸고 싸웠으며, 기원전 146년에 함락됐습니다.',
  refs:['ancientPunic'],records:['carthage-found','sicily-punic-war','rome-after-zama']}
];
