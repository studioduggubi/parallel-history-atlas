const timelineRelatedRegions = {
 'tumu-1449':['east','central'],
 'gaya-wa':['korea','east'],
 'bal-jp':['korea','east'],
 ottoman:['west','europe'],
 'war-gallipoli':['west','oceania'],
 'vijayanagara-1443':['south','west']
};

const timelineNewRecords = [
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
Object.assign(artifactByEvent,timelineArchivePhotos);
places.un=[-122.42,37.78]; // 1945 Charter conference venue in San Francisco.
places.tawan=[-71.98,-13.52]; // Cusco represents a road network that spans the Andes.

function timelineSceneMarkup(id){
 const scene=timelineScenes[id];
 if(!scene)return '';
 const [name,caption]=scene;
 return '<figure class="timeline-scene"><img src="assets/timeline/scene-'+name+'.webp" alt="'+safe(caption)+'" decoding="async">'+
  '<figcaption><strong>AI 복원 삽화</strong><span>'+safe(caption)+'</span></figcaption></figure>';
}
