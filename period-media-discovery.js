// The small editorial catalogue provides immediate results and map anchors.
// Online discovery looks up works separately when a historical context is opened.
Object.assign(mediaGroups,{
 'gojoseon-screen':['korea','고조선과 건국 전승'],
 'goguryeo-screen':['korea','고구려와 삼국'],
 'aztec-screen':['north','아스테카와 멕시코 정복기'],
 'mexico-modern':['north','멕시코 혁명'],
 'maya-screen':['north','마야 문명'],
 'inca-screen':['andes','잉카와 안데스'],
 'indus-screen':['south','인더스 문명'],
 'maurya-screen':['south','마우리아 왕조']
});

const extraScreenEvents=[
 ['tenochtitlan1521',1521,'am','테노치티틀란 함락','1521년 스페인군과 동맹을 맺은 원주민 세력이 테노치티틀란을 포위하고 점령했습니다.','https://www.metmuseum.org/essays/tenochtitlan',[ -99.13,19.43]],
 ['cajamarca1532',1532,'and','카하마르카의 아타우알파','피사로 일행이 카하마르카에서 잉카의 군주 아타우알파를 붙잡았습니다.','https://americanindian.si.edu/inkaroad/invasion/colonial-road.html',[-78.51,-7.16]],
 ['goguryeo-ansi',645,'kr','당의 고구려 원정과 안시성','당 태종의 원정군이 안시성을 포위했으나 점령하지 못하고 물러났습니다. 지도는 안시성의 위치로 거론되는 랴오닝성 하이청 일대를 보여 줍니다.','https://encykorea.aks.ac.kr/Article/E0034848',[122.75,40.85]],
 ['saint-malo1944',1944,'eu','프랑스 생말로 전투','1944년 8월 연합군이 독일군이 지키던 생말로를 포위하고 점령했습니다.','https://www.netflix.com/tudum/articles/all-the-light-we-cannot-see-saint-malo',[ -2.03,48.65]],
 ['hwangsan660',660,'kr','황산벌 전투','계백이 이끄는 백제군이 황산벌에서 김유신이 이끄는 신라군과 맞붙었습니다.','https://koreanfilm.or.kr/eng/news/ko_pick.jsp?blbdComCd=601029&mode=VIEW&seq=34',[127.2,36.21]]
];
for(const [id,year,region,title,detail,source,geo] of extraScreenEvents){
 events.push({id,year,region,title,topic:'war',detail,date:null,source});
 places[id]=geo;
}
events.sort((a,b)=>a.year-b.year);

const discoveryWorks=[
 ['kbs-gojoseon','gojoseon-screen','한국사기: 국가의 탄생 – 고조선','','2017','다큐멘터리','고조선과 단군 전승을 다룬 해설',null,null,'goj','고조선 · 단군 전승과 초기 국가',
  '단군 건국 전승과 고조선의 성립을 함께 살펴보는 KBS 역사 다큐멘터리입니다.',
  'https://vod.kbs.co.kr/index.html?broadcast_complete_yn=Y&contents_id=K01_PS-2016148157-01-000_SC00&program_code=T2016-0109&program_id=PS-2016148157-01-000&section_code=05&sname=vod&source=smr&stype=vod',3],
 ['goguryeo-legend','goguryeo-screen','태왕사신기','The Legend','2007','드라마','신화와 실존 인물을 엮은 판타지',391,413,'gwang','4세기 말~5세기 초 · 고구려 광개토왕',
  '환웅 신화로 시작해 담덕의 성장과 왕위 계승으로 이어집니다. 사신과 인물 관계는 판타지로 각색했습니다.',
  'https://program.imbc.com/Info/legend?seq=1508',4],
 ['goguryeo-ansi-film','goguryeo-screen','안시성','The Great Battle','2018','영화','안시성 전투를 바탕으로 한 극화',645,645,'goguryeo-ansi','645년 · 안시성',
  '안시성을 포위한 당군과 성을 지키는 고구려군의 대치를 그립니다.',
  'https://koreanfilm.or.kr/eng/films/index/filmsView.jsp?movieCd=20176122',4],
 ['hwangsan-film','goguryeo-screen','황산벌','Once Upon a Time in a Battlefield','2003','영화','삼국시대 전투를 각색한 코미디',660,660,'hwangsan660','660년 · 백제와 신라',
  '백제 계백과 신라 김유신의 황산벌 전투에 풍자와 창작을 더한 작품입니다.',
  'https://koreanfilm.or.kr/eng/films/index/filmsView.jsp?movieCd=20030154',3],
 ['hernan-series','aztec-screen','에르난','Hernán','2019','드라마','역사적 인물과 사건을 극화',1519,1521,'tenochtitlan1521','1519~1521년 · 멕시코와 테노치티틀란',
  '코르테스, 말린체, 목테수마 등 여러 인물의 시점에서 스페인의 멕시코 정복을 그립니다.',
  'https://www.primevideo.com/-/ko/detail/0O738B0LJ4BGEI3LQD3EGSS262',4],
 ['other-conquest','aztec-screen','또 다른 정복','The Other Conquest','1998','영화','정복 이후를 배경으로 한 창작',1521,1529,'tenochtitlan1521','1520년대 · 정복 직후의 멕시코',
  '아스테카 서기관 토필친을 중심으로 정복 이후의 종교와 정체성을 그립니다.',
  'https://fest.afi.com/1998/official-competition-1998/the-other-conquest-2/',2],
 ['viva-zapata','mexico-modern','혁명아 사파타','Viva Zapata!','1952','영화','실존 인물의 일대기를 극화',1910,1919,'mexico','1910년대 · 멕시코 혁명',
  '말런 브랜도가 에밀리아노 사파타를 연기한 할리우드 영화입니다. 사파타가 혁명에 뛰어들기까지의 삶을 보여 줍니다.',
  'https://tv.apple.com/us/movie/viva-zapata/umc.cmc.6wqtsl2wd3ml4p7umv79fuo53',4],
 ['apocalypto-film','maya-screen','아포칼립토','Apocalypto','2006','영화','마야에서 영감을 얻은 역사적 창작',null,null,'maya','마야 문화를 바탕으로 여러 시기를 섞은 배경',
  '마야어 대사를 사용한 영화입니다. 작품 속 도시와 풍습에는 각색이 많고, 마지막 장면은 고전기 마야의 쇠퇴보다 훨씬 뒤의 시기를 암시합니다.',
  'https://www.bfi.org.uk/film/ad7b0aef-86b2-5a0f-82ea-96f49806ee99/apocalypto',4],
 ['royal-hunt','inca-screen','태양의 왕실 사냥','The Royal Hunt of the Sun','1969','영화','실제 사건을 각색한 연극의 영화화',1530,1533,'cajamarca1532','1530년대 초 · 피사로와 아타우알파',
  '피사로의 원정과 아타우알파가 포로가 된 과정을 그립니다. 두 인물의 대화는 연극적 각색입니다.',
  'https://catalog.afi.com/Film/23490-THE-ROYAL-HUNT-OF-THE-SUN',3],
 ['pachamama','inca-screen','파차마마','Pachamama','2018','애니메이션','안데스의 역사와 신앙에서 영감을 받은 창작',1501,1600,'inca','16세기 안데스 · 가상의 마을',
  '안데스의 소년이 마을에서 빼앗긴 신성한 조각상을 되찾으려 합니다.',
  'https://www.netflix.com/kr/title/81029736',4],
 ['aguirre','inca-screen','아귀레, 신의 분노','Aguirre, the Wrath of God','1972','영화','정복 이후 여러 원정을 합친 극화',1560,1561,'cajamarca1532','1560년경 · 페루에서 출발한 원정',
  '잉카 정복 이후 엘도라도를 찾아 나선 스페인 원정을 그립니다. 영화는 서로 다른 실제 원정의 인물과 사건을 섞었습니다.',
  'https://www.bfi.org.uk/features/aguirre-wrath-god-real-history-werner-herzog-allegory-empire',3],
 ['emperors-new-groove','inca-screen','쿠스코? 쿠스코!','The Emperor\'s New Groove','2000','애니메이션','잉카풍의 판타지',null,null,'inca','잉카에서 영감을 받은 가상의 왕국',
  '라마가 된 황제 쿠스코의 모험입니다. 황제가 실존 인물이라는 설정은 없습니다.',
  'https://movies.disney.com/the-emperors-new-groove',4],
 ['mohenjo-daro-film','indus-screen','모헨조 다로','Mohenjo Daro','2016','영화','인더스 도시를 배경으로 한 창작',-2016,-2016,'indus','기원전 2016년 · 모헨조다로',
  '인더스 문명의 도시를 무대로 한 인도 영화입니다. 사르만과 왕실 이야기는 극의 설정입니다.',
  'https://tv.apple.com/us/movie/mohenjo-daro/umc.cmc.23hjub2bxj17eqb04l9xnkl4z',3],
 ['asoka-film','maurya-screen','아소카','Asoka','2001','영화','실존 인물을 바탕으로 한 극화',-273,-261,'maurya','기원전 3세기 · 마우리아 왕조와 칼링가',
  '아소카가 전쟁을 거쳐 불교의 가르침을 받아들이는 과정에 가상의 사랑 이야기를 더했습니다.',
  'https://www.netflix.com/in/title/60021758',4],
 ['roman-empire-netflix','ancient-rome','로마 제국: 피의 지배','Roman Empire: Reign of Blood','2016','다큐드라마','역사가의 해설과 극 재연',177,192,'commodus180','2세기 말 · 마르쿠스 아우렐리우스와 코모두스',
  '넷플릭스 다큐드라마 첫 시즌은 코모두스의 즉위와 치세를 다룹니다. 카이사르와 칼리굴라 이야기는 별도 시즌입니다.',
  'https://www.netflix.com/kr/title/80096545',4],
 ['pearl-harbor-film','war-asia','진주만','Pearl Harbor','2001','영화','역사적 사건을 배경으로 한 멜로',1941,1942,'pearl','1941~1942년 · 진주만 공격과 둘리틀 공습',
  '진주만 공격을 겪는 세 인물의 이야기를 중심에 둔 마이클 베이의 영화입니다.',
  'https://www.disneyplus.com/en-cx/browse/entity-2d2d93bd-0358-409e-b0d9-82b3678d9903',4],
 ['tora-tora-tora','war-asia','도라 도라 도라','Tora! Tora! Tora!','1970','영화','실제 사건의 극화',1941,1941,'pearl','1941년 · 미국과 일본의 진주만 공격 준비',
  '진주만 공격을 준비하는 일본과 이를 탐지하려는 미국을 번갈아 보여 줍니다.',
  'https://www.disneyplus.com/en-nf/browse/entity-18045ed4-7a2a-40c5-8df4-3be2d935a147',4],
 ['the-pacific','war-asia','더 퍼시픽','The Pacific','2010','드라마','해병대원들의 회고와 기록을 각색',1942,1945,'war-guadalcanal','1942~1945년 · 과달카날, 펠렐리우, 오키나와',
  '미 해병대원들의 경험을 통해 태평양 전쟁을 그린 HBO 미니시리즈입니다.',
  'https://www.hbo.com/the-pacific',4],
 ['all-the-light','war-europe','우리가 볼 수 없는 모든 빛','All the Light We Cannot See','2023','드라마','실제 전투를 배경으로 한 소설 각색',1944,1944,'saint-malo1944','1944년 · 프랑스 생말로',
  '독일 점령기의 생말로에서 라디오를 통해 프랑스 소녀와 독일 병사의 이야기가 만납니다.',
  'https://www.netflix.com/kr/title/81083008',4]
];
for(const [id,group,title,original,release,type,basis,from,to,event,setting,story,url,reach] of discoveryWorks){
 periodMedia.push({id,group,title,original,release,type,basis,from:from??byMediaEventYear(event),to:to??byMediaEventYear(event),
  undated:from===null,event,setting,plot:story,history:story,url,reach});
}
function byMediaEventYear(id){return events.find(event=>event.id===id)?.year;}

for(const id of ['pearl-harbor-film','tora-tora-tora','the-pacific','all-the-light'])warFilmIds.add(id);
