const timelineRelatedRegions = {
 'tumu-1449':['east','central'],
 'gaya-wa':['korea','east'],
 'bal-jp':['korea','east'],
 ottoman:['west','europe'],
 'war-gallipoli':['west','oceania'],
 'vijayanagara-1443':['south','west']
};

const timelineNewRecords = [
 ['joseon-port-grain',1880,'kr','조선 개항장의 쌀과 콩 거래','trade',
  '개항 뒤 부산 등 항구에서 쌀과 콩을 사 모아 일본으로 나르는 거래가 커졌습니다. 곡물값이 오르면서 조선 안의 상인과 농민의 생활에도 변화가 생겼습니다.',
  '1880년 무렵',['국사편찬위원회 · 개항 후 무역의 추이','https://contents.history.go.kr/front/nh/view.do?levelId=nh_039_0040_0010_0020_0020'],[129.039,35.101]],
 ['namdaemun-market-1903',1903,'kr','대한제국기 남대문시장의 좌판','society',
  '선혜청 창고에 자리 잡은 창내장은 곡물 좌판이 늘어서던 시장으로, 오늘날 남대문시장의 전신입니다. 카를로 로세티가 당시 시장을 사진에 담았습니다.',
  '1900년대 초',['문화체육관광부 · 남대문시장의 120년','https://www.kocis.go.kr/koreanet/view.do?seq=7829'],[126.978,37.558]],
 ['seoul-arcade-1968',1968,'kr','1968년 서울 삼풍상가의 사람들','society',
  '1960년대 서울에는 시장과 상가가 빠르게 늘었습니다. 개장 무렵 삼풍상가를 담은 사진에서 매대와 상품, 상가를 둘러보는 사람들을 볼 수 있습니다.',
  '1968년 11월',['서울역사아카이브 · 삼풍상가','https://museum.seoul.go.kr/archive/archiveNew/NR_archiveView.do?ctgryId=CTGRY734&fileId=H-TRNS-72027-737&fileSn=300&type=B&upperNodeId=CTGRY737'],[126.996,37.566]],
 ['nile-bread',-1980,'af','나일강 계곡의 빵과 맥주','society',
  '테베의 메케트레 무덤에서 곡식을 빻고 반죽을 만들던 모습을 담은 작업장 모형이 나왔습니다. 빵과 맥주는 곡물을 쓰는 일상 먹거리였습니다.',
  '기원전 1980년 무렵',['메트로폴리탄 미술관 · 빵과 맥주 공방 모형','https://www.metmuseum.org/art/collection/search/544258'],[32.60,25.73]],
 ['yayoi-paddies',-200,'jp','북부 규슈 야요이 마을의 논농사','society',
  '북부 규슈에서는 논 유구와 토기, 농기구를 통해 벼 재배가 마을의 생활을 어떻게 바꿨는지 볼 수 있습니다. 물을 관리하고 농사일을 함께하는 일이 중요해졌습니다.',
  '기원전 2세기 무렵의 대표 시점',['규슈국립박물관 · 논농사와 야요이 문화','https://www.kyuhaku.jp/en/exhibition/exhibition_info01.html'],[130.451,33.554]],
 ['teotihuacan-homes',400,'mes','테오티우아칸 사람이 살던 공동 주거','society',
  '테오티우아칸 주민들은 벽과 길로 구획된 공동 주거지에 살았습니다. 벽화와 마당을 갖춘 집터는 피라미드 바깥의 도시 생활을 보여 줍니다.',
  '4~5세기 대표 시점',['멕시코 인류학역사연구소 · 라벤티야 주거지','https://lugares.inah.gob.mx/en/node/5854'],[-98.85,19.68]],
 ['ife-workshops',1370,'af','일레이페의 금속 공방','society',
  '오늘날 나이지리아 일레이페에서는 얼굴과 장신구를 세밀하게 표현한 황동 조각이 나왔습니다. 남은 작품은 당시 요루바 장인들의 금속 주조 기술을 보여 줍니다.',
  '14~15세기 초 무렵',['대영박물관 · 이페의 머리 조각','https://www.britishmuseum.org/collection/object/E_Af1939-34-1'],[4.56,7.48]],
 ['saint-louis-fishers',1850,'af','세네갈 생루이의 어업 마을','society',
  '세네갈강이 대서양에 닿는 생루이의 게트 은다르에서는 배를 타고 물고기를 잡고 말리는 일이 이어져 왔습니다. 지도 연도는 19세기 바닷가를 상상해 보는 대표 시점입니다.',
  '19세기 대표 시점',['유네스코 · 생루이 게트 은다르의 전통 어업','https://whc.unesco.org/document/127740#page=17'],[-16.51,16.026]],
 ['ostia-bread',160,'eu','오스티아의 밀가루와 빵','society',
  '로마의 항구 도시 오스티아에는 곡물 창고, 돌 맷돌과 화덕을 갖춘 빵집이 있었습니다. 도시 주민과 로마로 향하는 곡물은 항구의 노동으로 이어졌습니다.',
  '로마 제정기 · 2세기 대표 시점',['오스티아 고고학 공원 · 곡물과 빵','https://ostiaantica.cultura.gov.it/en/trails/grain-and-bread/'],[12.29,41.75]],
 ['song-kaifeng-life',1100,'ea','북송 카이펑의 장사와 거리','society',
  '북송의 장택단이 그린 청명상하도에는 강을 오가는 배, 다리 위 행인, 길가의 가게가 등장합니다. 당시 도시의 교역과 일상 활동을 살펴볼 수 있습니다.',
  '12세기 초 무렵',['국립고궁박물원 · 청명상하도','https://south.npm.gov.tw/english/ExhibitionsDetailE003110.aspx?Cond=e606f6ba-2021-4db4-9122-399cce1db6ed&State=0&appname=Exhibition3112EN'],[114.35,34.8]],
 ['bayon-market',1200,'se','앙코르 시장과 생선 굽는 사람들','society',
  '바욘 사원의 부조에는 작은 가판대와 노점, 생선을 꼬치에 꿰어 익히는 사람들의 모습이 남아 있습니다.',
  '1200년 무렵',['압사라국가관리청 · 바욘 사원','https://apsaraauthority.gov.kh/2021/08/05/bayon/'],[103.859,13.441]],
 ['maori-kumara',1550,'oc','마오리의 쿠마라 밭과 저장고','society',
  '아오테아로아에 자리 잡은 마오리는 기후에 맞춰 고구마의 일종인 쿠마라를 길렀습니다. 유적의 저장 구덩이와 물고기 뼈는 농경과 어로가 이어졌음을 보여 줍니다.',
  '유럽인 도착 이전 · 16세기 대표 시점',['뉴질랜드 테파파 박물관 · 모투타푸 발굴','https://collections.tepapa.govt.nz/document/5489'],[174.91,-36.76]],
 ['mughal-weaving',1630,'sa','무굴 시대 인도의 직물 공방','society',
  '인도 여러 지역의 작업장은 면직물과 견직물을 짜고 물들였습니다. 직물은 남아시아 안에서 쓰였고, 바다를 건너 여러 시장으로도 나갔습니다.',
  '17세기 무렵',['빅토리아 앤드 앨버트 박물관 · 인도 직물','https://www.vam.ac.uk/articles/indian-textiles'],[72.58,23.03]],
 ['edo-fish-market',1690,'jp','에도 니혼바시의 생선 시장','society',
  '에도만에서 잡은 물고기가 니혼바시 강가로 모였습니다. 상인과 행상이 생선을 나누어 팔며 도시 사람들의 식탁을 먹여 살렸습니다.',
  '에도 시대 · 17세기 후반 대표 시점',['도쿄도립도서관 · 니혼바시 어시장','https://www.library.metro.tokyo.lg.jp/portals/0/edo/tokyo_library/english/modal/index.html?d=5546'],[139.774,35.684]],
 ['amsterdam-canals',1695,'eu','암스테르담 운하의 장사와 운송','society',
  '17세기에 확장한 운하를 따라 주거와 상업 공간이 들어섰습니다. 물길은 선박의 화물을 창고와 도시 시장으로 나르는 길이기도 했습니다.',
  '17세기 말 대표 시점',['유네스코 · 암스테르담 운하 지구','https://whc.unesco.org/en/list/1349/'],[4.889,52.369]],
 ['saint-domingue-sugar',1785,'mes','생도맹그 설탕 농장의 강제 노동','society',
  '프랑스 식민지 생도맹그의 설탕과 커피 농장은 아프리카 출신 노예와 그 후손의 강제 노동에 의존했습니다. 1791년부터 이어진 봉기는 아이티 독립으로 이어졌습니다.',
  '18세기 후반 대표 시점',['미국 의회도서관 · 아이티 사료 안내','https://guides.loc.gov/francophone-caribbean-collections-library-of-congress/haiti'],[-72.25,19.72]],
 ['philippine-paddy-1900',1900,'se','필리핀에서 벼를 기르던 풍경','society',
  '1900년 간행된 기록에는 모를 막 옮겨 심은 논이 실려 있습니다. 당시 필리핀 농촌의 벼 재배와 주거 경관을 살펴볼 수 있는 사진입니다.',
  '1900년 간행 사진 · 지도는 루손 대표 지점',['코넬대학교 도서관 · 필리핀의 주민들','https://digital.library.cornell.edu/catalog/sea223'],[120.95,15.31]],
 ['nipomo-1936',1936,'nam','대공황기 캘리포니아의 이주 농업 노동자','society',
  '농장 일을 찾아 옮겨 다니던 가족들이 캘리포니아에 모였습니다. 도로시아 랭은 니포모의 완두콩 수확 노동자 야영지에서 플로렌스 오언스 톰프슨과 아이들을 촬영했습니다.',
  '1936년 3월',['미국 의회도서관 · 도로시아 랭의 기록','https://guides.loc.gov/migrant-mother'],[-120.48,35.05]],
 ['transcontinental-1869',1869,'nam','미국 최초의 대륙횡단철도 연결','trade',
  '유타주 프로먼토리 서밋에서 동쪽과 서쪽의 철도가 만났습니다. 중국계 이민자 등 수많은 노동자가 공사에 참여했고, 이후 사람과 물자의 이동이 크게 달라졌습니다.',
  null,['미국 국립공원청 · 대륙횡단철도와 중국인 노동자','https://home.nps.gov/gosp/learn/historyculture/chinese-labor-and-the-iron-road.htm'],[-112.55,41.62]],
 ['tumu-1449',1449,'ea','토목보의 변 · 명과 오이라트','war',
  '에센이 이끄는 오이라트군이 명군을 크게 이겼습니다. 명 영종은 토목보에서 포로가 됐습니다. 명의 북방 변경과 몽골 초원의 정세를 함께 살펴볼 수 있는 사건입니다.',
  null,['국사편찬위원회 · 에센의 유목왕국','https://contents.history.go.kr/mobile/nh/view.do?levelId=nh_022_0030_0010_0020_0030'],[115.54,40.40]],
 ['ulugh-beg-tables',1440,'ca','사마르칸트의 울루그 베그 천문표','science',
  '울루그 베그가 세운 사마르칸트 천문대에서 여러 천문학자가 별의 위치를 관측하고 천문표를 편찬했습니다.',
  '1440년 무렵',['스미스소니언 · 천문 관측과 사마르칸트','https://repository.si.edu/server/api/core/bitstreams/6147a263-47ab-4fe2-96fb-ef754e80fcc8/content#page=44'],[67.006,39.675]],
 ['vijayanagara-1443',1443,'sa','페르시아 사절이 본 비자야나가라','trade',
  '티무르 왕조의 사절 압드 알라자크가 남인도의 비자야나가라를 방문했습니다. 그가 남긴 기록은 당시 수도의 규모와 국제 교류를 보여 줍니다.',
  '1443년 무렵',['유네스코 · 함피의 세계유산 등재 자료','https://whc.unesco.org/document/135115#page=15'],[76.46,15.335]],
 ['melaka-midcentury',1450,'se','말라카 해협의 항구와 교역','trade',
  '말라카는 인도양과 남중국해를 오가는 상인들이 모이는 항구였습니다. 이 카드는 15세기 교역망을 둘러보기 위한 대표 시점입니다.',
  '15세기 무렵',['유네스코 · 말라카와 조지타운','https://whc.unesco.org/en/list/1223/'],[102.25,2.19]],
 ['onin-1467',1467,'jp','교토에서 오닌의 난이 시작되다','war',
  '무로마치 막부 아래의 세력 다툼이 교토의 전쟁으로 번졌습니다. 전쟁은 1477년까지 이어졌습니다.',
  '1467~1477년',['일본 국립국회도서관 · 오닌의 난','https://id.ndl.go.jp/auth/ndlsh/00568881'],[135.756,35.029]],
 ['saram-836',836,'wa','아바스 왕조의 사마라 천도','state',
  '칼리프 알무타심이 바그다드에서 티그리스강 상류의 사마라로 수도를 옮겼습니다. 궁전과 도시 유적에서 9세기 아바스 왕조의 생활과 예술을 살펴볼 수 있습니다.',
  null,['메트로폴리탄 미술관 · 사마라의 발굴','https://www.metmuseum.org/essays/ernst-emil-herzfeld-1879-1948-in-samarra'],[43.878,34.198]],
 ['uyghur-fall-840',840,'st','몽골 초원의 위구르 카간국 붕괴','state',
  '몽골 초원을 다스렸던 위구르 카간국이 무너졌습니다. 위치는 카간국 도성이었던 오르혼강 유역의 카라발가순입니다.',
  null,['케임브리지대 출판부 · 위구르의 역사','https://www.cambridge.org/core/books/abs/cambridge-history-of-early-inner-asia/uighurs/5EDCA8414EB81B737294DA7F21575D72'],[102.66,47.43]]
];

for(const [id,year,region,title,topic,detail,date,ref,position] of timelineNewRecords){
 sources[id]=ref;
 places[id]=position;
 events.push({id,year,region,title,topic,detail,date,source:id});
}
events.sort((a,b)=>a.year-b.year);

Object.assign(artifactPhotos,{
 'timeline-hunmin':['assets/timeline/photo-hunmin.webp','훈민정음 해례본 전시 모습','Kbarends','https://commons.wikimedia.org/wiki/File:Hunminjeongeumhaerye.jpg','퍼블릭 도메인','https://creativecommons.org/publicdomain/mark/1.0/'],
 'timeline-gutenberg':['assets/timeline/photo-gutenberg.webp','미국 의회도서관 소장 구텐베르크 성서','David Ball (Mactographer)','https://commons.wikimedia.org/wiki/File:Loc-gutenberg-bible.jpg','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'],
 'timeline-lapaha':['assets/timeline/photo-lapaha.webp','통가 라파하의 파에파에 오 텔레아 왕릉','Tauʻolunga','https://commons.wikimedia.org/wiki/File:Paepae_%CA%BBo_Tele%CA%BBa.jpg','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'],
 'timeline-sankore':['assets/timeline/photo-sankore.webp','오늘날 팀북투의 산코레 모스크','Senani P','https://commons.wikimedia.org/wiki/File:Timbuktu_Mosque_Sankore.jpg','CC BY 2.5','https://creativecommons.org/licenses/by/2.5/'],
 'timeline-ulugh-beg':['assets/timeline/photo-ulugh-beg.webp','사마르칸트 울루그 베그 천문대 유적','Michel Benoist','https://commons.wikimedia.org/wiki/File:Samarkand_observatoire_ulugh_beg.jpg','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'],
 'timeline-hampi':['assets/timeline/photo-hampi.webp','비자야나가라 옛 수도 함피의 비루팍샤 사원','Hemabalu5752','https://commons.wikimedia.org/wiki/File:Landscape_Virupaksha_Temple_Hampi.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/'],
 'timeline-melaka':['assets/timeline/photo-melaka.webp','오늘날 말라카에서 바라본 말라카 해협','Not home','https://commons.wikimedia.org/wiki/File:Melaka-strait.jpg','퍼블릭 도메인','https://creativecommons.org/publicdomain/mark/1.0/']
});
Object.assign(artifactByEvent,{
 hun:'timeline-hunmin',gut:'timeline-gutenberg','tonga-lapaha':'timeline-lapaha',
 'timbuktu-sankore':'timeline-sankore','ulugh-beg-tables':'timeline-ulugh-beg',
 'vijayanagara-1443':'timeline-hampi','melaka-midcentury':'timeline-melaka'
});

const timelineScenes = {
 hun:['joseon-print','15세기 조선의 인쇄 작업을 상상한 장면'],
 gut:['gutenberg-print','15세기 마인츠에서 인쇄기를 다루는 장인들'],
 ottoman:['constantinople','함락 무렵 콘스탄티노폴리스 항구에서 짐을 나르는 사람들'],
 'ulugh-beg-tables':['samarkand','사마르칸트 천문대의 관측 작업을 상상한 장면'],
 'melaka-midcentury':['melaka','15세기 말라카 항구에서 교역하는 상인들'],
 'vijayanagara-1443':['hampi','비자야나가라 수도의 시장을 상상한 장면'],
 'yellow-shelf':['yellow-shelf','빙하기 서해 대륙붕의 환경과 생활을 그린 가상 장면'],
 'hongshan-jade':['hongshan','홍산문화 시기의 옥기 제작을 그린 장면'],
 naqada:['naqada','나카다 문화 시기의 나일강변 토기 작업을 그린 장면'],
 'goj-early':['gojoseon','고조선 시기의 요동·한반도 서북부 청동기 작업을 그린 장면'],
 'gogu-daling':['goguryeo','고구려의 생활상을 그린 고분벽화를 참고한 가상의 추수 장면'],
 'gaya-wa':['gaya','가야의 철과 토기를 강에서 배에 싣는 모습을 그린 장면'],
 tawan:['inca','안데스 도로를 따라 옮겨가는 사람들과 라마 행렬'],
 aztec:['mexica','멕시코 분지의 수상 교통과 시장을 상상한 장면'],
 borobudur:['borobudur','보로부두르 석조 부조를 다듬는 모습을 그린 장면'],
 'bal-high':['balhae','발해 도성에서 교역하는 사람들을 상상한 장면'],
 'tonga-lapaha':['lapaha','통가 라파하에서 농작물을 나르는 사람들을 그린 장면'],
 'timbuktu-sankore':['timbuktu','15세기 팀북투의 상인과 필사본을 읽는 사람들']
};
const timelineArchivePhotos = {
 lib:'timeline-liberation',
 'transcontinental-1869':'timeline-transcontinental',
 'war-normandy':'timeline-normandy',
 un:'timeline-un-conference'
};
Object.assign(artifactPhotos,{
 'timeline-transcontinental':['assets/timeline/photo-transcontinental.webp','1869년 5월 유타에서 두 철도가 연결되던 날','앤드루 J. 러셀 · 미국 국립문서기록관리청','https://catalog.archives.gov/id/594940','퍼블릭 도메인','https://commons.wikimedia.org/wiki/File:1869-Golden_Spike.jpg#Licensing'],
 'timeline-liberation':['assets/timeline/photo-liberation.webp','1945년 8월 서울 시장 거리의 군중','호주 전쟁기념관 소장 · 작자 미상','https://www.awm.gov.au/collection/C324666','퍼블릭 도메인','https://commons.wikimedia.org/wiki/File:Seoul_on_Independence_Day_in_1945.jpg#Licensing'],
 'timeline-normandy':['assets/timeline/photo-normandy.webp','1944년 6월 6일 노르망디 오마하 해변 상륙 모습','로버트 F. 사전트 · 미국 해안경비대','https://commons.wikimedia.org/wiki/File:1944_NormandyLST.jpg','퍼블릭 도메인','https://commons.wikimedia.org/wiki/File:1944_NormandyLST.jpg#Licensing'],
 'timeline-un-conference':['assets/timeline/photo-un-conference.webp','1945년 6월 26일 샌프란시스코 유엔 헌장 회의 폐막식','트루먼 도서관 소장 · 작자 미상','https://www.trumanlibrary.gov/photograph-records/58-26','퍼블릭 도메인','https://commons.wikimedia.org/wiki/File:UnitedNationsconference.jpg#Licensing']
});
places.un=[-122.42,37.78]; // 1945 Charter conference venue in San Francisco.
places.tawan=[-71.98,-13.52]; // Cusco represents a road network that spans the Andes.

function timelineSceneMarkup(id){
 const scene=timelineScenes[id];
 if(!scene)return '';
 const [name,caption]=scene;
 return '<figure class="timeline-scene"><img src="assets/timeline/scene-'+name+'.webp" alt="'+safe(caption)+'" decoding="async">'+
  '<figcaption><strong>AI 복원 삽화</strong><span>'+safe(caption)+'</span></figcaption></figure>';
}

Object.assign(timelineScenes,{
 'amsa-neolithic':['amsa','한강변 움집 옆에서 빗살무늬 토기를 만드는 장면'],
 'banpo-yangshao':['banpo','황허 중류 반포 마을에서 기장을 손질하고 토기를 쓰는 모습'],
 indus:['indus','모헨조다로의 벽돌길과 우물가 생활'],
 catal:['catal','차탈회위크의 붙어 지은 집과 지붕을 오가는 사람들'],
 kuk:['kuk','뉴기니 쿠크 습지 가장자리에 토란과 바나나를 기르는 모습'],
 white:['white-sands','빙하기의 오테로 호숫가에 발자국을 남긴 사람들을 상상한 장면'],
 mali:['mali','말리 제국 시기 니제르강 일대의 밭일과 곡물 손질을 그린 장면'],
 cahokia:['cahokia','카호키아 흙무덤 주변 취락의 옥수수 농사'],
 tiwanaku:['tiwanaku','티티카카 호수 분지에서 물길 사이로 밭을 일구는 장면'],
 kyiv:['kyiv','키이우 루스 시기 강가에 물건을 내리는 상인과 선원'],
 mongol:['mongol','몽골 초원에서 게르를 세우고 말을 돌보는 목축 가족'],
 'kilwa-port':['kilwa','스와힐리 해안의 어업과 바닷가 장터를 그린 장면'],
 'unified-silla-gyeongju':['silla','통일신라 왕경의 토기 작업장'],
 trip:['tripitaka','고려 팔만대장경을 새기는 목판 장인들'],
 'edo-fish-market':['edo','에도 니혼바시 강가에서 생선을 파는 모습'],
 hoi:['hoi-an','호이안 부둣가의 직물 거래'],
 suleiman:['ottoman-bakery','16세기 이스탄불에서 빵을 굽는 모습을 상상한 장면'],
 'ostia-bread':['ostia','오스티아의 돌 맷돌과 화덕 옆에서 빵을 만드는 장인들'],
 'joseon-port-grain':['ganghwa','개항기 조선의 항구에서 곡식을 달아 파는 모습을 그린 장면'],
 'saint-domingue-sugar':['haiti','사탕수수 농장에서 일하도록 강제된 생도맹그 사람들'],
 'lapita-fiji':['lapita','피지 라피타 정착지에서 조개를 손질하고 토기에 무늬를 넣는 모습'],
 'mughal-weaving':['mughal','무굴 시대 인도의 면·견직물 작업을 그린 장면'],
 'amsterdam-canals':['amsterdam','암스테르담 운하 옆에서 짐을 내리고 빵을 파는 모습'],
 'marshall-charts':['marshall','바다를 보며 너울 읽는 법을 배우는 마셜제도 항해자들'],
 'bayon-market':['bayon','바욘 사원 부조를 참고해 그린 앙코르의 물가 장터'],
 'xiongnu-modu':['xiongnu','흉노 시기 초원의 목축과 가죽 손질을 상상한 장면'],
 'yayoi-paddies':['yayoi','북부 규슈에서 모를 심는 야요이 마을 사람들'],
 'saint-louis-fishers':['saint-louis','생루이 어민들이 바닷가에서 배와 그물을 손보는 모습'],
 'nile-bread':['nile-bread','나일강변에서 곡식을 갈고 빵을 굽는 장면'],
 'teotihuacan-homes':['teotihuacan','테오티우아칸 공동 주거의 마당에서 옥수수를 가는 모습'],
 'song-kaifeng-life':['kaifeng','북송 카이펑의 운하 옆 음식 가게를 그린 장면'],
 'mesa-verde':['mesa-verde','절벽 마을에서 옥수수를 가는 조상 푸에블로 사람들'],
 'ife-workshops':['ife','일레이페의 금속 조각과 구슬을 다듬는 장인들'],
 'khok-phanom-di':['khok','태국 선사 해안 마을에서 조개와 생선을 손질하는 모습'],
 'maori-kumara':['maori','아오테아로아의 밭에서 쿠마라를 캐는 마오리 사람들'],
 bag:['baghdad','아바스 왕조 바그다드의 강가에서 짐을 내리는 모습을 상상한 장면']
});

Object.assign(timelineArchivePhotos,{
 'philippine-paddy-1900':'timeline-philippine-paddy',
 'nipomo-1936':'timeline-nipomo',
 'namdaemun-market-1903':'timeline-namdaemun',
 'seoul-arcade-1968':'timeline-seoul-arcade',
 hokulea:'timeline-hokulea'
});
Object.assign(artifactPhotos,{
 'timeline-philippine-paddy':['assets/timeline/photo-philippine-paddy.webp','필리핀의 모를 심은 논 · 1900년 간행','프레더릭 H. 소여의 책에 수록','https://commons.wikimedia.org/wiki/File:Paddy_field,_recently_planted_(c._1900,_Philippines).jpg','퍼블릭 도메인','https://creativecommons.org/publicdomain/mark/1.0/'],
 'timeline-namdaemun':['assets/timeline/photo-namdaemun.webp','1900년대 초 남대문시장의 전신 창내장','카를로 로세티 · 서울역사박물관 전시 자료','https://www.kocis.go.kr/koreanet/view.do?seq=7829','퍼블릭 도메인','https://commons.wikimedia.org/wiki/File:Old_korea_market.jpg#Licensing'],
 'timeline-seoul-arcade':['assets/timeline/photo-seoul-arcade.webp','1968년 11월 서울 삼풍상가','서울역사박물관','https://museum.seoul.go.kr/archive/archiveNew/NR_archiveView.do?ctgryId=CTGRY734&fileId=H-TRNS-72027-737&fileSn=300&type=B&upperNodeId=CTGRY737','공공누리 제1유형','https://www.kogl.or.kr/info/licenseType1.do'],
 'timeline-hokulea':['assets/timeline/photo-hokulea.webp','1976년 타히티에서 돌아온 호쿨레아와 선원들','Phil Uhl','https://commons.wikimedia.org/wiki/File:Hokule%27a.jpg','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'],
 'timeline-nipomo':['assets/timeline/photo-nipomo.webp','1936년 니포모의 이주 노동자 플로렌스 오언스 톰프슨과 아이들','도로시아 랭 · 미국 의회도서관','https://www.loc.gov/resource/ppmsca.23845/','퍼블릭 도메인','https://www.loc.gov/rr/print/res/071_fsab.html']
});
Object.assign(artifactByEvent,timelineArchivePhotos);

const timelinePolityScenes = [
 [['Gojoseon','Old Choson'], -500,-300,'goj-early'],
 [['Goguryeo'], 400,580,'gogu-daling'],
 [['Gaya Confederacy','Gaya'], 300,550,'gaya-wa'],
 [['Silla','Unified Silla'],676,935,'unified-silla-gyeongju'],
 [['Balhae'], 750,900,'bal-high'],
 [['Goryeo'], 1230,1270,'trip'],
 [['Joseon','Korean Kingdom'], 1430,1465,'hun'],
 [['Joseon','Korean Kingdom'], 1876,1896,'joseon-port-grain'],
 [['Byzantine Empire','Eastern Roman Empire','Ottoman Empire'], 1420,1490,'ottoman'],
 [['Ottoman Empire'], 1520,1600,'suleiman'],
 [['Roman Empire'], 100,240,'ostia-bread'],
 [['Abbasid Caliphate','Abbasid Caliphate (Baghdad)'], 762,850,'bag'],
 [['Mongol Empire'], 1206,1260,'mongol'],
 [['Xiongnu'], -230,-110,'xiongnu-modu'],
 [['Kingdom of Mali','Mali Empire'], 1260,1380,'mali'],
 [['Mughal Empire'], 1570,1707,'mughal-weaving'],
 [['Khmer Empire','Angkor Empire'], 1175,1275,'bayon-market'],
 [['Northern Song Dynasty','Northern Song','Song Dynasty','Song'], 1020,1126,'song-kaifeng-life'],
 [['Tokugawa Shogunate','Tokugawa Japan','Japan','Edo Japan'], 1640,1750,'edo-fish-market'],
 [['Inca Empire'], 1430,1525,'tawan'],
 [['Aztec Empire','Aztec Triple Alliance'], 1428,1519,'aztec'],
 [['Vijayanagara Empire'], 1400,1500,'vijayanagara-1443'],
 [['Malacca Sultanate','Sultanate of Malacca'],1420,1500,'melaka-midcentury']
];
function timelineLifeLink(year){
 return '<button type="button" class="timeline-life-open" data-timeline-life-year="'+year+'">같은 시대의 생활 장면</button>';
}
function timelinePolityMarkup(name,year){
 const match=timelinePolityScenes.find(([names,from,to])=>names.includes(name)&&year>=from&&year<=to);
 if(!match)return timelineLifeLink(year);
 const event=byId.get(match[3]);
 return '<div class="timeline-life-section"><h3>이 시대의 생활</h3>'+timelineSceneMarkup(event.id)+
  '<p>'+safe(dateText(event))+' · '+safe(event.title)+'</p>'+
  '<div class="modal-actions"><button type="button" data-event="'+safe(event.id)+'">생활 기록 열기</button>'+timelineLifeLink(year)+'</div></div>';
}
