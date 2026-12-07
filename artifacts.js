// A photo can illustrate more than one record. Captions give the actual date or
// place of the object and distinguish present-day landscapes from period objects.
const artifactPhotos={
 'xiongnu-horses':['assets/artifacts/xiongnu-horses.jpg','말이 맞서는 청동 허리띠 장식 · 중국 북서부, 기원전 2~1세기 흉노 문화','메트로폴리탄 미술관','https://www.metmuseum.org/art/collection/search/49443','CC0 1.0','https://creativecommons.org/publicdomain/zero/1.0/'],
 lapita:['assets/artifacts/lapita.jpg','라피타 무늬 토기 · 바누아투 문화센터','Torbenbrinker','https://commons.wikimedia.org/wiki/File:PortVilaLapita.jpg','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'],
 'mesa-verde':['assets/artifacts/mesa-verde.jpg','메사베르데의 절벽 주거 유적 클리프 팰리스','Ben FrantzDale','https://commons.wikimedia.org/wiki/File:Cliff_Palace_at_Mesa_Verde.jpg','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'],
 'rapa-nui':['assets/artifacts/rapa-nui.jpg','라파누이 아후 통가리키의 모아이','Enrique alfonso silva','https://commons.wikimedia.org/wiki/File:Rapa_nui,_ahu_tongariki.JPG','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'],
 'casa-grande':['assets/artifacts/casa-grande.jpg','길라강 유역의 카사 그란데 유적','미국 국립공원관리청','https://commons.wikimedia.org/wiki/File:Casa_Grande_Ruins_National_Monument_(138f6f6b-5040-431d-9d9f-cc311b557d81).jpg','퍼블릭 도메인','https://creativecommons.org/publicdomain/mark/1.0/'],
 'hongshan-jade':['assets/artifacts/hongshan-jade.jpg','홍산문화 옥저룡 · 랴오닝성박물관 전시','Gary Todd','https://commons.wikimedia.org/wiki/File:Hongshan_Culture_Jade_Pig_Dragon_02.jpg','CC0 1.0','https://creativecommons.org/publicdomain/zero/1.0/'],
 'pereiaslav-site':['assets/artifacts/pereiaslav-site.jpg','우크라이나 페레야슬라우의 성 미하일 교회 · 중세 대성당 터에 이어진 후대 건축','Posterrr','https://commons.wikimedia.org/wiki/File:Михайлівська_церква_P1880171_Переяслав.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/'],
 'old-ryazan-site':['assets/artifacts/old-ryazan-site.jpg','스타라야랴잔 유적 · 랴잔 공국 옛 수도의 현재 모습','Kotjara kamenskaja','https://commons.wikimedia.org/wiki/File:Городище_«Старая_Рязань»_17.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/'],
 naqada:['assets/artifacts/naqada.jpg','배와 동물을 그린 나카다 II기 항아리 · 기원전 3500~3300년경','메트로폴리탄 미술관','https://www.metmuseum.org/art/collection/search/545755','CC0 1.0','https://creativecommons.org/publicdomain/zero/1.0/'],
 badarian:['assets/artifacts/badarian.jpg','바다리 시대 토기 · 기원전 4400~3800년경, 소장품 편년','메트로폴리탄 미술관','https://www.metmuseum.org/art/collection/search/551017','CC0 1.0','https://creativecommons.org/publicdomain/zero/1.0/'],
 ubaid:['assets/artifacts/ubaid.jpg','에리두 무덤에서 출토된 우바이드 토기','메트로폴리탄 미술관','https://www.metmuseum.org/art/collection/search/324087','CC0 1.0','https://creativecommons.org/publicdomain/zero/1.0/'],
 valdivia:['assets/artifacts/valdivia.jpg','발디비아의 토제 인물상 · 기원전 2200~2000년경','메트로폴리탄 미술관','https://www.metmuseum.org/art/collection/search/314201','CC0 1.0','https://creativecommons.org/publicdomain/zero/1.0/'],
 majiayao:['assets/artifacts/majiayao.jpg','마자야오 계통 마창 단계의 채색 항아리 · 기원전 2350~2050년경','메트로폴리탄 미술관','https://www.metmuseum.org/art/collection/search/44422','CC0 1.0','https://creativecommons.org/publicdomain/zero/1.0/'],
 dagger:['assets/artifacts/dagger.jpg','비파형 동검 · 요령식 동검의 한 예, 충남 송국리 출토','국립중앙박물관','https://www.museum.go.kr/MUSEUM/contents/M0505000000.do?relicId=2040&schM=view','공공누리 제1유형','https://www.kogl.or.kr/info/license.do'],
 songhua:['assets/artifacts/songhua.jpg','오늘날 지린시를 흐르는 송화강 · 부여의 자연환경','H2v5o68z','https://commons.wikimedia.org/wiki/File:Songhua_River_in_Jilin_City_3.jpg','CC0 1.0','https://creativecommons.org/publicdomain/zero/1.0/'],
 giza:['assets/artifacts/giza.jpg','이집트 기자의 피라미드군','Morhaf Kamal Aljanee','https://commons.wikimedia.org/wiki/File:The_Giza_Pyramids.jpg','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'],
 angkor:['assets/artifacts/angkor.jpg','캄보디아 앙코르와트 정면','Bjørn Christian Tørrissen','https://commons.wikimedia.org/wiki/File:Angkor_Wat.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/'],
 inca:['assets/artifacts/inca.jpg','페루 마추픽추의 잉카 유적','Pedro Szekely','https://commons.wikimedia.org/wiki/File:Machu_Picchu,_Peru.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/'],
 rome:['assets/artifacts/rome.jpg','로마 콜로세움 · 로마 제정기 건축','DAVID ILIFF','https://commons.wikimedia.org/wiki/File:Colosseum_in_Rome,_Italy_-_April_2007.jpg','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'],
 jin:['assets/artifacts/jin.jpg','진시황릉 병마용 1호갱','Jean-Marie Hullot','https://commons.wikimedia.org/wiki/File:Terracotta_Army,_View_of_Pit_1.jpg','CC BY 3.0','https://creativecommons.org/licenses/by/3.0/'],
 teo:['assets/artifacts/teo.jpg','멕시코 테오티우아칸 유적','Tjeerd Wiersma','https://commons.wikimedia.org/wiki/File:Teotihuacan.jpg','CC BY 2.0','https://creativecommons.org/licenses/by/2.0/'],
 borobudur:['assets/artifacts/borobudur.jpg','인도네시아 자바섬의 보로부두르','Gunawan Kartapranata','https://commons.wikimedia.org/wiki/File:Borobudur-Nothwest-view.jpg','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'],
 uruk:['assets/artifacts/uruk.jpg','이라크 국립박물관의 우루크 와르카 제의용 용기 · 상단 부조','Osama Shukir Muhammed Amin','https://commons.wikimedia.org/wiki/File:Top_register,_Warka_Vase,_from_Uruk,_c._3000_BCE._Iraq_Museum,_Baghdad.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/'],
 indus:['assets/artifacts/indus.jpg','모헨조다로 출토 인물상 · 1931년 발굴 보고서 도판','John Marshall 편, 인도 고고조사국','https://commons.wikimedia.org/wiki/File:Plate_XCVII_Marshall,_Volume_III,_Archaeological_Survey_of_India,_New_Delhi.jpg','퍼블릭 도메인','https://creativecommons.org/publicdomain/mark/1.0/'],
 cahokia:['assets/artifacts/cahokia.jpg','북아메리카 카호키아의 몽크스 마운드','Skubasteve834','https://commons.wikimedia.org/wiki/File:Monks_Mound_in_July.JPG','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'],
 aksum:['assets/artifacts/aksum.jpg','에티오피아 악숨의 석주 유적','Martijn Munneke','https://www.flickr.com/photos/martijnmunneke/6821531317/','CC BY 2.0','https://creativecommons.org/licenses/by/2.0/'],
 nan:['assets/artifacts/nan.jpg','미크로네시아 폰페이의 난마돌 석조 유적','CT Snow','https://commons.wikimedia.org/wiki/File:Nan_Madol_1.jpg','CC BY 2.0','https://creativecommons.org/licenses/by/2.0/'],
 hagia:['assets/hagia-sophia-loc.jpg','이스탄불 아야소피아 · 1890~1900년경 사진','미국 의회도서관','https://www.loc.gov/item/2003653107/','소장 기록','https://www.loc.gov/item/2003653107/']
};
const artifactByEvent={
 'hongshan-jade':'hongshan-jade',goj:'dagger','goj-network':'dagger','goj-early':'dagger','goj-yan-frontier':'dagger',
 wiman:'dagger','goj-war':'dagger',fallgo:'dagger',
 'buyeo-rise':'songhua','buyeo-century':'songhua','buyeo-285':'songhua','buyeo-346':'songhua','buyeo-494':'songhua',
 giza:'giza',angkor:'angkor',inca:'inca',tawan:'inca',rome:'rome',rome476:'rome',
 jin:'jin',teo:'teo',borobudur:'borobudur',uruk:'uruk',indus:'indus',cahokia:'cahokia',aksum:'aksum',nan:'nan',byz:'hagia',ottoman:'hagia','istanbul-wh':'hagia'
};
const artifactByPolity={
 'Gojoseon':'dagger', 'Old Kingdom of Egypt':'giza',
 'Qin Dynasty':'jin','Roman Empire':'rome','Byzantine Empire':'hagia','Ottoman Empire':'hagia',
 'Khmer Empire':'angkor','Inca Empire':'inca','Teotihuacan':'teo',
 'Indus Valley Civilization':'indus','Kingdom of Aksum':'aksum','Sumerian City-States':'uruk','Aksumite Empire':'aksum'
};

function renderArtifact(id){
 const photo=artifactPhotos[id];
 if(!photo)return '';
 const [path,caption,author,source,license,licenseUrl]=photo;
 return '<figure class="artifact-photo'+(id==='dagger'?' artifact-object':'')+'"><img src="'+safe(path)+
  '" alt="'+safe(caption)+'" loading="lazy" decoding="async"><figcaption><strong>'+safe(caption)+'</strong>'+
  '<span>'+sourceLink([author+' · 원본',source])+' · '+sourceLink([license,licenseUrl])+
  (id==='hagia'?'':' · 웹 표시용 크기 조정')+'</span></figcaption></figure>';
}
