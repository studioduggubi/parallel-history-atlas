const polityProfiles = [
 {
  name:'Duchy of Bavaria', from:1778, to:1799,
  detail:'비텔스바흐 가문의 팔츠 계통을 이끈 카를 테오도어가 1777년 말 바이에른을 계승했습니다. 합스부르크와의 바이에른 계승전쟁은 1779년 테셴 조약으로 끝났고, 인피어텔은 오스트리아에 넘어갔습니다.',
  photo:['Carl Theodor by Brandt 1781.jpg','바이에른 선제후 카를 테오도어의 초상 · 1781년'],
  references:[
   ['뮌헨대 · 바이에른 계승전쟁과 테셴 조약','https://www.bg.geschichte.uni-muenchen.de/forschung/forschungsprojekte_laufend/erb/goldhagen/index.html'],
   ['라이프니츠 유럽사연구소 · 바이에른의 역사','https://www.hgisg-ekompendium.ieg-mainz.de/Dokumentation_Datensaetze/Multimedia/Staaten/Bayern.php']
  ]
 },
 {
  name:'Kingdom of Prussia', from:1740, to:1786,
  detail:'프리드리히 2세가 다스리던 프로이센은 18세기 중반 실레시아를 확보하며 유럽 강국으로 성장했습니다. 포츠담의 상수시 궁전은 그의 통치기에 세워졌습니다.',
  photo:['Friedrich Zweite Alt AM.jpg','안톤 그라프가 그린 프로이센 왕 프리드리히 2세'],
  references:[['프로이센 궁전·정원 재단 · 프리드리히 2세와 상수시 궁전','https://www.spsg.de/en/palaces-gardens/object/sanssouci-palace/']]
 },
 {
  name:'Electorate of Saxony', from:1740, to:1805,
  detail:'드레스덴을 중심으로 한 작센은 신성 로마 제국의 선제후국이었습니다. 1783년에는 프리드리히 아우구스트 3세가 통치했고, 그는 1806년 작센이 왕국이 되면서 프리드리히 아우구스트 1세가 되었습니다.',
  photo:['Bernardo Bellotto, il Canaletto - Dresden from the Right Bank of the Elbe, above the Augustusbrücke - WGA01830.jpg','베르나르도 벨로토가 그린 드레스덴과 엘베강 · 1747년'],
  references:[['독일 인명사전 · 작센의 프리드리히 아우구스트','https://www.deutsche-biographie.de/119165198.html']]
 },
 {
  name:'Holy Roman Empire Minor States', from:1648, to:1805,
  detail:'제국 안에는 세속 제후령, 교회 영지, 자유제국도시처럼 지위와 권한이 다른 영토가 있었습니다. 이 지도에서 같은 색으로 묶인 소영방들은 여러 통치 주체의 영역을 나타냅니다.',
  photo:['Regensburg, Altes Rathaus01.jpg','레겐스부르크 구시청 · 1663년부터 제국의회가 열린 곳'],
  references:[
   ['레겐스부르크 · 구시청과 제국의회','https://tourismus.regensburg.de/en/experience-discover/sightseeing-unesco-world-heritage/old-town-hall'],
   ['독일역사박물관 · 신성 로마 제국의 정치 구조','https://www.dhm.de/publikation/heiliges-roemisches-reich-deutscher-nation-962-1806/']
  ]
 },
 {
  name:'Swiss Confederation', from:1712, to:1797,
  detail:'18세기 스위스 구연방은 13개 칸톤을 중심으로 동맹 지역과 여러 칸톤의 공동 통치지를 포함했습니다. 칸톤 대표들이 연방 의회에 모였고, 각 칸톤은 자체 제도를 운영했습니다.',
  photo:['CH-NB - Bern, Gesamtansicht von Süden - Collection Gugelmann - GS-GUGE-ABERLI-B-2.tif','요한 루트비히 아베를리가 그린 베른 전경 · 1758년 판화'],
  references:[['스위스 국가지도집 · 18세기 구연방의 구조','https://atlasderschweiz.ch/en/theme/structure-of-the-swiss-confederacy-in-the-18th-century/']]
 },
 {
  name:'Kingdom of Sardinia', from:1773, to:1795,
  detail:'사보이아 왕가의 사르데냐 왕국은 사르데냐섬, 피에몬테, 사보이 등으로 이루어졌고 중심 도시는 토리노였습니다. 1783년에는 비토리오 아메데오 3세가 다스렸습니다.',
  photo:['Victor Amadeus III of Sardinia in blue - Versailles.jpg','사르데냐 왕 비토리오 아메데오 3세의 초상 · 1773년'],
  references:[['트레카니 · 사르데냐 왕국과 사보이아 왕가','https://www.treccani.it/enciclopedia/regno-di-sardegna_%28Enciclopedia-dei-ragazzi%29/']]
 },
 {
  name:'Sultanate of Johor', from:1528, to:1824,
  detail:'믈라카 왕가의 후손이 세운 조호르 술탄국은 말레이반도 남단과 리아우 제도의 해상 교역으로 성장했습니다. 코타팅기에 묻힌 마흐무드 샤 2세는 1699년에 사망했습니다.',
  photo:['Sultan Mahmud Mangkat Di Julang Mausoleum.JPG','조호르 술탄 마흐무드 샤 2세의 묘소 · 말레이시아 코타팅기의 현재 모습'],
  references:[
   ['말레이시아 박물관국 · 코타 조호르 라마의 역사','https://www.jmm.gov.my/en/kota-johor-lama-historical-complex'],
   ['싱가포르 국립박물관 · 조호르 술탄국의 금화와 해상 교역','https://www.nhb.gov.sg/nationalmuseum/-/media/nms2017/documents/aonw-resources/nms-aonw-booklet-low-res.pdf#page=11'],
   ['코타팅기 지방의회 · 마흐무드 샤의 묘소','https://mdkt.gov.my/en/visitors/historical-place']
  ]
 },
 {
  name:'Sultanate of Perak', from:1528, to:1874,
  detail:'믈라카의 마지막 술탄 마흐무드 샤의 아들 무자파르 샤가 페라크의 첫 술탄이 됐습니다. 쿠알라캉사르 인근 사용은 박 모양의 물병을 만드는 도예로 알려져 있습니다.',
  photo:['Labu Sayong Kuala Kangsar, Perak, Malaysia.jpg','라부 사용 · 페라크 쿠알라캉사르의 전통 도기 물병'],
  references:[
   ['페라크 왕실 · 역대 술탄과 건국','https://sultan.perak.gov.my/index.php/informasi-kesultanan/senarai-sultan-perak'],
   ['말레이시아 국가유산청 · 라부 사용 도예','https://www.heritage.gov.my/en/kraf?format=html']
  ]
 },
 {
  name:'Sultanate of Palembang', from:1659, to:1823,
  detail:'수마트라의 무시강 하류에 자리한 팔렘방 술탄국에서는 가운데 구멍이 뚫린 것과 뚫리지 않은 것이 모두 있는 피티스 주화를 썼습니다.',
  photo:['MUS A.9.5. Koin Kesultanan Palembang Darussalam 1659-1825.jpg','팔렘방 술탄국의 피티스 주화 · 수마트라 화폐박물관 소장']
 },
 {
  name:'Sultanate of Malacca', from:1400, to:1511,
  detail:'믈라카 해협의 항구 도시 믈라카에는 여러 지역에서 온 상인들이 교역했습니다. 1511년 포르투갈이 도시를 점령했습니다.',
  photo:['Malacca sultanate tin money 15th century.jpg','믈라카 술탄국의 주석 화폐 · 15세기'],
  references:[['유네스코 · 믈라카와 해협의 항구 도시','https://whc.unesco.org/en/list/1223']]
 },
 {
  name:'Sultanate of Malacca', from:1512, to:1824,
  detail:'지도 원본은 이 영역을 믈라카 술탄국으로 표시합니다. 항구 도시 믈라카는 1511년부터 포르투갈, 1641년부터 네덜란드가 통치했습니다.',
  photo:['Engraving of Malacca, 1726.JPG','프랑수아 발렌테인이 남긴 믈라카 항구 풍경 · 1726년 판화'],
  references:[['유네스코 · 믈라카 항구의 역사','https://whc.unesco.org/en/list/1223']]
 },
 {
  name:'Cambodia', from:1432, to:1863,
  photo:['Angkor Wat.jpg','앙코르와트 · 크메르 제국이 앞선 시대에 남긴 사원'],
  references:[['유네스코 · 앙코르와 크메르 건축','https://whc.unesco.org/en/list/668']]
 },
 {
  name:'Rattanakosin Kingdom', from:1782, to:1932,
  detail:'라마 1세는 1782년 차오프라야강 동쪽으로 수도를 옮기고 왕궁과 왕실 사원을 세웠습니다. 왓 프라깨오에는 에메랄드 불상이 모셔져 있습니다.',
  photo:['Temple of the Emerald of buddha or Wat Phra Kaew.jpg','방콕 왕궁과 왓 프라깨오 · 라마 1세가 세운 왕실 사원의 현재 모습'],
  references:[['태국 왕궁 · 라따나꼬신의 새 수도와 왕실 사원','https://www.royalgrandpalace.th/en/discover/history']]
 },
 {
  name:'Aztec Triple Alliance', from:1428, to:1521,
  photo:['Piedra del Sol. Museo Nacional de Antropología, México. MPLC 03.jpg','멕시카의 태양석 · 멕시코 국립인류학박물관']
 },
 {
  name:'Vijayanagara Empire', from:1336, to:1646,
  photo:['Virupaksha Temple Hampi Vijayanagar Karnataka.jpg','함피의 비루팍샤 사원 · 비자야나가라 왕조 때 확장된 사원'],
  references:[['유네스코 · 비자야나가라 수도 함피의 유적','https://whc.unesco.org/en/list/241']]
 },
 {
  name:'Safavid Dynasty', from:1501, to:1736,
  photo:['Shah Mosque, Naqsh-e Jahan Square, Isfahan (53792958345).jpg','이스파한의 왕립 모스크 · 사파비 시대 왕실 건축의 현재 모습'],
  references:[['유네스코 · 사파비 왕조의 이스파한 광장','https://whc.unesco.org/en/list/115']]
 }
];
