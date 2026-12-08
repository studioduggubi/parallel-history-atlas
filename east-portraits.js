// East Asian historical people and places. Ages here describe the picture, not a polity's lifespan.
// The record, when present, points to an existing illustrated entry rather than duplicating it.
const eastPortraitGroups=[
 ['peninsula','한반도'],
 ['china','중국'],
 ['japan','일본 열도'],
 ['northeast','만주·동북아'],
 ['steppe','몽골·초원']
];
const eastPortraits=Object.fromEntries([
 {id:'amsa',group:'peninsula',title:'암사동 신석기 마을',record:'amsa-neolithic',role:'한강변의 토기 제작자',look:'땅을 파고 지은 집과 빗살무늬 토기',life:'집터와 어망추, 갈돌은 물고기를 잡고 식물을 손질하던 강가 생활의 단서입니다.'},
 {id:'gojoseon',group:'peninsula',title:'고조선',record:'goj-early',role:'요동·한반도 서북부의 청동기 작업',look:'청동기를 만들고 손질하던 도구',life:'동검을 포함한 청동기 유물이 남았습니다. 장인의 복장과 작업장 모습은 정확히 알려져 있지 않습니다.'},
 {id:'goguryeo',group:'peninsula',title:'고구려',year:475,from:400,to:500,region:'kr',position:[125.55,38.96],date:'5세기 무렵',role:'남포 일대의 귀족 여성과 시종',look:'깃과 가장자리를 두른 저고리, 여러 색의 주름치마',life:'수산리 무덤 벽화에는 귀족 여성과 그를 따르는 시종의 복식이 함께 그려져 있습니다. 계층에 따라 옷차림과 역할이 어떻게 달랐는지 볼 수 있습니다.',refs:[['동북아역사재단 · 수산리 고분벽화','https://contents.nahf.or.kr/item/level.do?levelId=iskk.d_0004_0030']]},
 {id:'baekje',group:'peninsula',title:'백제',year:530,from:500,to:580,region:'kr',position:[127.124,36.463],date:'6세기 전반',role:'웅진에서 양나라로 건너간 사절',look:'턱 아래 끈을 맨 관모와 가죽신',life:'중국 남조의 외국 사절 그림을 후대에 옮겨 그린 현전본을 참고했습니다. 백제가 바닷길로 양나라와 교류하던 때의 외교 복식 한 사례입니다.',refs:[['한성백제박물관 · 양직공도','https://baekjemuseum.seoul.go.kr/eng/contents.jsp?mpid=SEM0301140000'],['한국민족문화대백과 · 복식','https://encykorea.aks.ac.kr/Article/E0023690']]},
 {id:'silla',group:'peninsula',title:'신라',year:500,from:450,to:575,region:'kr',position:[129.21,35.835],date:'5~6세기 무렵',role:'경주 왕경의 기마 인물',look:'장식 달린 모자와 말에 단 마구',life:'금령총에서 나온 말 탄 사람 모양 토기에는 차림새와 말 장구가 함께 표현돼 있습니다. 토기에 남지 않은 색과 재료는 추정했습니다.',refs:[['국립중앙박물관 · 기마 인물형 토기','https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=3802&schM=view&searchId=search']]},
 {id:'gaya',group:'peninsula',title:'가야',record:'gaya-wa',role:'낙동강 물길에서 짐을 싣는 사람들',look:'철, 토기, 목선',life:'가야의 여러 정치체는 각자 중심지를 두고 철과 기술을 주고받았습니다.'},
 {id:'unified-silla',group:'peninsula',title:'통일신라',record:'unified-silla-gyeongju',role:'경주 왕경의 토기 장인',look:'작업장과 토기',life:'왕경에는 그릇을 굽는 장인과 이를 사용하는 도시 주민이 살았습니다.'},
 {id:'goryeo',group:'peninsula',title:'고려',record:'trip',role:'팔만대장경 목판을 새기는 장인',look:'목판과 판각 도구',life:'나무에 글자를 뒤집어 새긴 판은 같은 글을 여러 장 인쇄하는 데 쓰였습니다.'},
 {id:'joseon',group:'peninsula',title:'조선 후기',year:1785,from:1770,to:1810,region:'kr',position:[127.025,37.271],date:'18세기 후반',role:'타작하는 농민',look:'움직이기 편한 저고리와 너른 바지, 머릿수건',life:'김홍도의 풍속화에는 벼를 타작해 낟알을 떨어뜨리는 모습이 담겼습니다. 지도 핀은 특정 그림의 제작지가 아니라 한반도 중부의 대표 위치입니다.',refs:[['국립중앙박물관 · 김홍도 〈벼타작〉','https://www.museum.go.kr/MUSEUM/contents/M0504000000.do?relicId=543&schM=view']]},

 {id:'yangshao',group:'china',title:'양사오 문화',record:'banpo-yangshao',role:'황허 중류 반포의 기장 농부',look:'집터와 기장, 채색 토기',life:'시안의 반포 유적에는 취락과 저장 구덩이, 토기 가마가 남았습니다.'},
 {id:'shang',group:'china',title:'상 후기',year:-1200,from:-1300,to:-1046,region:'ea',position:[114.31,36.13],date:'기원전 1200년 무렵',role:'은허의 청동기 장인',look:'흙으로 만든 거푸집과 입구가 넓은 청동 술잔',life:'안양 은허의 부호 무덤에서 여러 형태의 청동기가 나왔습니다. 장인의 옷과 작업장 풍경은 유물을 바탕으로 상상했습니다.',refs:[['중국국가박물관 · 상의 청동기와 부호 무덤','https://en.chnmuseum.cn/Portals/0/web/exhibition/exhibitions/161120Chines-Epic/en.html']]},
 {id:'qin',group:'china',title:'진(秦)',year:-220,from:-230,to:-206,region:'ea',position:[109.275,34.385],date:'기원전 3세기 말',role:'진시황릉 병마용에서 본 보병',look:'몸통을 덮은 작은 갑옷 조각과 머리매듭',life:'병마용은 갑옷을 입은 병사와 다른 차림의 인물을 함께 담고 있습니다. 무덤을 위해 만든 상에서 옷차림의 한 사례를 읽을 수 있습니다.',refs:[['시안시 · 진시황릉과 병마용 박물관','https://en.xa.gov.cn/CultureTravel/Attractions/1691691506530373634.html']]},
 {id:'han',group:'china',title:'후한',year:120,from:25,to:220,region:'ea',position:[112.65,34.72],date:'1~2세기 무렵',role:'곡식 창고로 곡물을 옮기는 농부',look:'곡식 창고, 바구니, 소박한 작업복',life:'후한 묘에서 출토된 모형에는 창고, 맷간, 우물처럼 농촌과 장원에서 쓰이던 시설이 남았습니다. 농부의 옷 색과 구체적 차림새는 해석입니다.',refs:[['메트로폴리탄 미술관 · 후한의 곡창 모형','https://www.metmuseum.org/art/collection/search/52010'],['메트로폴리탄 미술관 · 맷간과 농촌 시설','https://www.metmuseum.org/art/collection/search/44320']]},
 {id:'sui',group:'china',title:'수',year:600,from:581,to:618,region:'ea',position:[108.94,34.26],date:'6세기 말~7세기 초',role:'유약을 입힌 항아리를 만드는 도공',look:'손잡이가 달린 항아리와 가마',life:'수 전후 토기에는 유약을 입힌 항아리가 남았습니다. 유물의 형태를 참고했고, 가마 주변과 작업복은 추정했습니다.',refs:[['메트로폴리탄 미술관 · 북제~수 항아리','https://www.metmuseum.org/art/collection/search/46033'],['메트로폴리탄 미술관 · 수 고분 출토 청자 연구','https://resources.metmuseum.org/resources/metpublications/pdf/Cultural_Convergence_in_the_Northern_Qi_Period_A_Flamboyant_Chinese_Ceramic_Container_a_research.pdf#page=97']]},
 {id:'tang',group:'china',title:'당',year:755,from:700,to:850,region:'ea',position:[108.94,34.26],date:'8세기 중엽',role:'장안 귀족 집안의 여성',look:'높게 올린 머리와 길게 늘어진 옷자락',life:'당의 무덤에 넣은 채색 인물상은 귀족 여성의 머리 모양과 옷감을 짐작하게 합니다. 장안의 집 안뜰과 인물의 모습은 상상해 복원했습니다.',refs:[['기메 박물관 · 당의 궁정 여성 인물상','https://www.guimet.fr/en/our-collections/china/court-lady'],['메트로폴리탄 미술관 · 앉아 있는 궁정 여성','https://www.metmuseum.org/art/collection/search/75765']]},
 {id:'song',group:'china',title:'북송',year:1100,from:1060,to:1126,region:'ea',position:[114.346,34.798],date:'12세기 초 무렵',role:'카이펑 강변의 노점 상인',look:'천으로 감싼 머리, 허리띠, 나무배와 물가 상점',life:'장택단의 〈청명상하도〉에는 강변을 오가는 짐꾼, 배, 다리와 빽빽한 가게가 보입니다. 도시의 생활상을 읽을 수 있는 자료입니다.',refs:[['고궁박물원 · 장택단 〈청명상하도〉','https://www.dpm.org.cn/collection/paint/228226.html']]},
 {id:'ming',group:'china',title:'명 후기',year:1600,from:1550,to:1644,region:'ea',position:[116.397,39.917],date:'16세기 말~17세기 초',role:'베이징의 명 황실 인물',look:'둥근 용무늬와 넓은 소매',life:'명 황실 복식에는 용무늬를 둥근 틀 안에 넣은 비단 장식이 쓰였습니다. 남아 있는 장식 직물을 바탕으로 옷의 전체 모양을 상상했습니다.',refs:[['메트로폴리탄 미술관 · 명 황실의 용무늬 직물','https://www.metmuseum.org/art/collection/search/65645']]},
 {id:'qing',group:'china',title:'청',year:1820,from:1790,to:1850,region:'ea',position:[116.397,39.917],date:'19세기 전반의 대표 장면',role:'베이징의 의례복 차림 관원',look:'좁은 소매 끝의 말굽 모양 소맷부리와 용무늬',life:'청의 의례복에는 말을 타고 사냥하던 복장의 흔적이 남아 있습니다. 예복의 색과 무늬는 신분과 관직에 따라 달랐습니다.',refs:[['메트로폴리탄 미술관 · 청의 조복','https://www.metmuseum.org/art/collection/search/68295']]},

 {id:'jomon',group:'japan',title:'조몬 문화',year:-2500,from:-3900,to:-2200,region:'jp',position:[140.697,40.810],date:'기원전 2500년 무렵',role:'산나이마루야마의 움집 마을 사람들',look:'움집과 새끼줄 무늬 토기, 견과류를 담은 바구니',life:'일본 열도 북부의 조몬 공동체는 수렵·채집과 어로를 하면서 정착 마을을 이루었습니다. 옷차림은 남아 있는 자료가 제한적이라 상상했습니다.',refs:[['유네스코 · 일본 북부 조몬 시대 유적','https://whc.unesco.org/en/list/1632/']]},
 {id:'yayoi',group:'japan',title:'야요이',record:'yayoi-paddies',role:'북부 규슈의 논농사 공동체',look:'얕은 논과 손으로 심는 모',life:'논 유구와 토기, 농기구는 벼 재배가 보급되고 물 관리가 중요해진 과정을 보여 줍니다.'},
 {id:'asuka',group:'japan',title:'아스카 일본',year:700,from:675,to:715,region:'jp',position:[135.807,34.466],date:'7세기 말~8세기 초',role:'아스카의 고분 벽화 속 여성들',look:'묶어 올린 머리와 줄무늬가 있는 긴 치마',life:'다카마쓰즈카 고분의 여성 군상에서 복식 단서를 얻었습니다. 동아시아 궁정의 옷차림과 견줘 볼 수 있지만 벽화만으로 옷의 전래 경로를 확정할 수 없습니다.',refs:[['일본 문화청 · 다카마쓰즈카와 기토라 고분','https://www.bunka.go.jp/english/policy/cultural_properties/takamatsu_kitora/index.html'],['아스카 일본유산 · 다카마쓰즈카','https://asuka-japan-heritage.jp/global/en/nukata/detail/takamatuduka_nu.html']]},
 {id:'heian',group:'japan',title:'헤이안 일본',year:1110,from:1050,to:1185,region:'jp',position:[135.75,35.026],date:'12세기 초 무렵',role:'교토 귀족 저택에서 두루마리를 보는 여성',look:'겹쳐 입은 긴 옷과 나무 마루·발이 있는 실내',life:'〈겐지모노가타리 그림 두루마리〉를 참고했습니다. 소설을 그린 작품으로, 귀족 생활을 엿볼 수 있지만 일본 전체의 생활을 보여 주지는 않습니다.',refs:[['교토국립박물관 · 겐지모노가타리 그림 두루마리','https://www.kyohaku.go.jp/eng/exhibitions/special/2026_genji/']]},
 {id:'edo',group:'japan',title:'에도 일본',year:1830,from:1790,to:1850,region:'jp',position:[139.774,35.684],date:'19세기 전반',role:'에도의 길거리 음식 상인',look:'작업용 옷과 좁은 띠, 이동식 좌판',life:'히로시게 등의 판화에는 길가에서 초밥, 튀김과 간식 등을 팔던 좌판이 등장합니다. 도시에서 음식을 사 먹던 풍경입니다.',refs:[['에도도쿄박물관 · 에도의 가게와 노점','https://edo-tokyo-museum.or.jp/en/p-exhibition/']]},

 {id:'hongshan',group:'northeast',title:'홍산문화',record:'hongshan-jade',role:'랴오허 서쪽의 옥기 제작자',look:'마연한 옥기와 제작 도구',life:'요서의 여러 유적에서 옥기가 나왔습니다. 이름과 언어, 옷차림은 직접 확인할 수 없어 장면은 고고학 자료를 토대로 상상했습니다.'},
 {id:'buyeo',group:'northeast',title:'부여',year:250,from:100,to:350,region:'ea',position:[126.56,43.84],date:'3세기 무렵',role:'쑹화강 유역의 부여 사절',look:'수를 놓은 옷, 털모자와 금속 장식',life:'《삼국지》는 부여의 유력자가 외국에 나갈 때 입던 차림을 적었습니다. 지린의 마오얼산 일대에서 나온 토기와 장식품도 참고했습니다.',refs:[['국사편찬위원회 · 부여의 의생활','https://contents.history.go.kr/front/nh/view.do?levelId=nh_004_0040_0030_0020_0030'],['국사편찬위원회 · 길림 일대의 부여 유물','https://contents.history.go.kr/front/nh/view.do?levelId=nh_004_0040_0030_0020']]},
 {id:'malgal',group:'northeast',title:'말갈',year:630,from:550,to:740,region:'ea',position:[126.56,43.84],date:'7세기 무렵',role:'쑹화강 유역의 말갈 마을 사람',look:'가죽 겉옷과 베옷, 땅을 판 집',life:'《수서》는 말갈 여러 집단의 가죽옷과 베 짜기, 땅을 파고 지은 집을 기록했습니다. 쑹화강·아무르강 일대의 집단마다 사는 방식은 달랐습니다.',refs:[['《수서》 권81 · 말갈 열전','https://www.chinese-classics.org/read/history/sui-shu/sui-shu-081'],['한국민족문화대백과 · 말갈','https://encykorea.aks.ac.kr/Article/E0017802']]},
 {id:'balhae',group:'northeast',title:'발해',year:792,from:760,to:840,region:'kr',position:[129.02,42.55],date:'8세기 말 무렵',role:'정효공주 묘 벽화에서 본 시종',look:'둥근 깃의 포와 복두, 가죽 허리띠',life:'정효공주 묘에는 시종과 악사, 호위 인물이 각자의 옷차림과 물건을 갖추고 있습니다. 가까운 시기의 당 복식과 닮은 점도 보입니다.',refs:[['속초시립박물관 · 정효공주 묘 벽화','https://sokcho.go.kr/ct/museum/exhibition/balhae/b9'],['국사편찬위원회 · 발해의 복식과 주거','https://contents.history.go.kr/front/nh/view.do?levelId=nh_010_0050_0030_0010_0030']]},
 {id:'khitan',group:'northeast',title:'거란 · 요',year:959,from:900,to:1050,region:'ea',position:[119.38,43.98],date:'10세기 중엽',role:'요 상경 인근의 말을 이끄는 인물',look:'긴 겉옷과 장화, 옆머리를 남긴 머리 모양',life:'959년 베이싼자 무덤의 벽화에는 말을 이끄는 인물이 이런 차림으로 그려졌습니다. 서요하 일대에서 성장한 거란은 요를 세웠고, 발해를 병합했습니다.',refs:[['워싱턴대학교 실크로드 · 959년 베이싼자 벽화','https://depts.washington.edu/silkroad/exhibit/khitans/fig_58.html'],['프린스턴대학교 미술관 · 요대 관판 속 인물들','https://static.artmuseum.princeton.edu/asian-art/china/viewers/coffin-panel-viewer/']]},
 {id:'jurchen',group:'northeast',title:'여진 · 금',year:1180,from:1120,to:1234,region:'ea',position:[126.96,45.53],date:'12세기 후반의 대표 장면',role:'금의 사냥에 참여하는 여진 상층 인물',look:'비단 포에 놓인 흰 새와 맹금 문양',life:'금의 비단 조각에서 매가 백조를 덮치는 문양을 볼 수 있습니다. 궁정 사냥복과 관련된 것으로 해석되지만 옷 전체가 남은 것은 아닙니다.',refs:[['메트로폴리탄 미술관 · 금의 매와 백조 문양 직물','https://www.metmuseum.org/art/collection/search/39741'],['메트로폴리탄 미술관 · 요·금의 궁정 사냥복 연구','https://resources.metmuseum.org/resources/metpublications/pdf/The_Giraffe_as_the_Mythical_Qilin_in_Chinese_Art_The_Metropolitan_Museum_Journal_v_43_2008.pdf#page=3']]},

 {id:'xiongnu',group:'steppe',title:'흉노',record:'xiongnu-modu',role:'초원 목축 공동체',look:'말을 돌보고 가죽을 손질하는 모습',life:'가축과 말은 초원의 이동과 살림을 뒷받침했습니다. 장면은 특정 인물이나 모든 집단의 복색을 재현하지 않습니다.'},
 {id:'gokturk',group:'steppe',title:'돌궐',year:732,from:680,to:744,region:'st',position:[102.84,47.56],date:'8세기 전반',role:'오르혼강 유역 석상에 새겨진 인물',look:'허리띠, 장화, 손에 든 잔',life:'오르혼 유역의 돌궐 기념 유적에는 비문과 인물 석상이 남아 있습니다. 돌에 표현된 실루엣을 참고하고 옷 색과 재료는 추정했습니다.',refs:[['유네스코 · 오르혼 계곡과 돌궐 기념 유적','https://whc.unesco.org/en/list/1081/'],['하야시 도시오 · 돌궐 인물 석상 연구','https://tdk.gov.tr/wp-content/uploads/2016/12/02Toshio%20HAYASHI.pdf']]},
 {id:'uyghur',group:'steppe',title:'위구르 카간국',year:815,from:780,to:839,region:'st',position:[102.66,47.43],date:'9세기 초 무렵',role:'카라발가순의 우물에서 물을 긷는 사람들',look:'포장된 안뜰 한가운데 우물과 지붕 기와',life:'위구르 카간국의 도성 발굴에서 큰 안뜰과 깊은 우물, 기와가 확인됐습니다. 초원 사람들의 도시 생활을 볼 수 있는 단서입니다.',refs:[['독일고고학연구소 · 카라발가순 도성 발굴','https://publications.dainst.org/journals/efb/2158'],['유네스코 · 오르혼 계곡','https://whc.unesco.org/en/list/1081/']]},
 {id:'mongol',group:'steppe',title:'몽골 제국',year:1240,from:1206,to:1270,region:'st',position:[102.84,47.19],date:'13세기 중엽 무렵',role:'카라코룸 바깥의 말 목축인',look:'허리를 묶은 긴 겉옷, 장화와 펠트 천막',life:'오르혼 유역에는 계절에 따라 가축을 기르며 이동한 목축 전통과, 그 곁에서 자라난 제국 수도 카라코룸의 흔적이 나란히 남아 있습니다.',refs:[['유네스코 · 오르혼 목축 문화와 카라코룸','https://whc.unesco.org/en/list/1081/'],['로스앤젤레스 카운티 미술관 · 13세기 기마 인물 도상','https://collections.lacma.org/object/31999']]}
].map(p=>[p.id,p]));

for(const p of Object.values(eastPortraits)){
 if(p.record){
  const event=events.find(item=>item.id===p.record);
  p.year=event.year;
  p.date=event.date;
  p.event=p.record;
  p.refs=[sources[event.source]||['기록 출처',event.source]].filter(ref=>ref[1]);
 }else{
  p.event='portrait-'+p.id;
  sources[p.event]=p.refs[0];
  places[p.event]=p.position;
  timelineScenes[p.event]=[p.id+'-portrait',p.role];
  events.push({id:p.event,year:p.year,region:p.region,title:p.title+' · '+p.role,topic:'society',detail:p.life,date:p.date,source:p.event});
 }
}
linkedTracks['portrait-balhae']=['east'];
timelineRelatedRegions['portrait-balhae']=['east'];
events.sort((a,b)=>a.year-b.year);

const eastPortraitPolities=[
 ['gojoseon',-500,-108,/^(Gojoseon|Old Choson)$/i,/^고조선$/],
 ['goguryeo',-37,668,/^(Goguryeo|Koguryo|Koguryŏ|Koguryeo)$/i,/^고구려$/],
 ['baekje',-18,660,/^(Baekje|Paekche)$/i,/^백제$/],
 ['silla',-57,675,/^Silla$/i,/^신라$/],
 ['unified-silla',676,935,/Silla/i,/^(통일신라|신라)$/],
 ['gaya',0,562,/Gaya|Kaya/i,/가야/],
 ['balhae',698,926,/Balhae|Bohai/i,/^발해$/],
 ['goryeo',918,1392,/^Goryeo$/i,/^고려$/],
 ['joseon',1392,1897,/Joseon|Korean Kingdom/i,/^조선$/],
 ['shang',-1600,-1046,/^Shang( Dynasty)?$/i,/^상(나라)?$/],
 ['qin',-230,-206,/^Qin( Dynasty)?$/i,/^진나라$|^진\(秦\)$/],
 ['han',25,220,/^(Eastern Han|Han)( Dynasty)?$/i,/^(후한|동한|한나라|한)$/],
 ['sui',581,618,/^Sui( Dynasty)?$/i,/^(수나라|수)$/],
 ['tang',618,907,/^Tang( Dynasty)?$/i,/^(당나라|당)$/],
 ['song',960,1127,/^(Northern )?Song( Dynasty)?$/i,/^(북송|송나라|송)$/],
 ['ming',1368,1644,/^Ming( Dynasty)?$/i,/^(명나라|명)$/],
 ['qing',1636,1912,/\bQing\b/i,/^(청나라|청)$/],
 ['asuka',592,710,/^(Japan|Yamato|Asuka)( Japan| Court)?$/i,/^(왜|야마토|일본|아스카)$/],
 ['heian',794,1185,/^(Japan|Heian)( Japan| Court)?$/i,/^(일본|헤이안[ 시대]*)$/],
 ['edo',1603,1867,/^(Japan|Edo Japan|Tokugawa.*)$/i,/^(일본|에도 막부|도쿠가와 막부)$/],
 ['buyeo',-300,494,/^(Buyeo|Puyŏ|Puyo)$/i,/^부여$/],
 ['malgal',500,850,/Mohe|Malgal/i,/말갈/],
 ['khitan',900,1125,/\bKhitan\b|^Liao( Dynasty)?$/i,/^(거란|요나라|요|거란 제국)$/],
 ['jurchen',1115,1234,/Jurchen|^Jin( Dynasty)?$/i,/^(여진|금나라|금|여진족)$/],
 ['xiongnu',-209,155,/Xiongnu/i,/흉노/],
 ['gokturk',552,744,/Turkic Khaganate|Gokturk|Göktürk|Tujue/i,/돌궐/],
 ['uyghur',744,840,/Uyghur Khaganate|Uighur Khaganate/i,/위구르 카간국/],
 ['mongol',1206,1368,/Mongol Empire|Yuan Dynasty|Great Yuan/i,/^(몽골 제국|원나라|원)$/]
];
const eastPortraitEventAliases=new Map([
 ['goj','gojoseon'],['goj-network','gojoseon'],['gogu-hanseong','goguryeo'],['gogu-daling','goguryeo'],['baekje-hanseong','baekje'],
 ['baekje-ungjin','baekje'],['buyeo-sabi','baekje'],['buddha-wa','asuka'],['silla-gyeongju','silla'],['tangwar','tang'],
 ['bal','balhae'],['bal-high','balhae'],['balhae-nara','balhae'],['bal-fall','khitan'],['three','goryeo'],['hun','joseon'],
 ['han','han'],['sui','sui'],['ming','ming'],['buyeo-century','buyeo'],['buyeo-346','buyeo'],['sannai-maruyama','jomon'],['nara','asuka'],['edo','edo'],['edo-fish-market','edo'],['qing','qing'],['turk','gokturk'],['orkhon','gokturk'],
 ['xiongnu-modu','xiongnu'],['mongol','mongol'],['mongkol','mongol'],['song-kaifeng-life','song'],
 ['shang','shang'],['qin','qin'],['uyghur','uyghur'],['uyghur-fall-840','uyghur'],
 ...Object.values(eastPortraits).map(p=>[p.event,p.id])
]);
const eastPortraitPairs={
 'malgal|khitan':'말갈은 여러 집단을 가리킨 이름이고, 거란은 훗날 요를 세웠습니다. 여기서는 말갈 마을에 관한 기록과 요의 무덤 벽화를 비교합니다. 약 330년의 차이와, 마을 사람과 말을 다루는 인물이라는 차이도 함께 봐야 합니다.',
 'khitan|jurchen':'여진의 금이 거란의 요를 무너뜨렸지만, 요의 궁정 사냥과 직물에 쓰인 문양 일부는 금에도 이어졌습니다. 두 그림 중 거란은 무덤 벽화 속 인물, 여진은 궁정 사냥복의 한 사례입니다.',
 'malgal|jurchen':'말갈의 일부 집단은 후대 여진의 형성과 관련된 것으로 봅니다. 이 그림 사이에는 약 550년이 있고, 하나는 강가 마을의 생활, 다른 하나는 금의 궁정 사냥복입니다.',
 'goguryeo|asuka':'두 고분 벽화 모두 주름지고 길게 내려오는 치마를 보여 줍니다. 고분의 시기와 장소가 다르므로 이 닮은 점만으로 전래 경로를 확정할 수 없습니다.',
 'balhae|tang':'발해 벽화에는 둥근 깃의 포와 복두 등 당 복식과 비교할 요소가 있습니다. 장안의 귀족 여성과 발해의 시종을 그린 두 장면은 같은 옷의 비교가 아니라 교류의 배경을 보는 짝입니다.',
 'gokturk|mongol':'두 장면은 모두 오르혼강 유역이지만, 돌궐 기념 유적과 몽골 제국 수도 사이에는 약 500년이 있습니다. 같은 목초지에 서로 다른 정치체와 생활이 자리 잡았습니다.'
};
const eastPortraitNearPairs=[['jomon','hongshan'],['gojoseon','xiongnu'],['han','buyeo'],['goguryeo','silla'],['baekje','silla'],['malgal','khitan'],['balhae','tang'],['song','heian'],['jurchen','mongol'],['joseon','edo'],['qing','edo']];
function eastPortraitId(value){return Object.hasOwn(eastPortraits,value)?value:null;}
function eastPortraitEntry(left='',origin='',label='동아시아 생활 그림'){
 return '<button type="button" class="portrait-entry" data-portraits="'+safe(left)+'" data-portrait-origin="'+safe(origin)+'">'+safe(label)+'</button>';
}
function eastPortraitForPolity(name,title,year){
 const match=eastPortraitPolities.find(([,from,to,en,ko])=>from<=year&&year<=to&&(en.test(name)||ko.test(title)));
 return match?.[0]||null;
}
function eastPortraitForRecord(id){return eastPortraitEventAliases.get(id)||null;}
function eastPortraitPolityPreview(id,year){
 const p=eastPortraits[id];
 if(!p)return '';
 const near=Number.isFinite(p.from)&&p.from<=year&&year<=p.to;
 if(!near)return '<div class="modal-actions">'+eastPortraitEntry(p.id,'polity','생활 그림 비교')+'</div>';
 const [asset,caption]=timelineScenes[p.event];
 return '<figure class="east-portrait-preview">'+
  '<button type="button" data-portraits="'+safe(p.id)+'" data-portrait-origin="polity" aria-label="'+safe(p.title)+' 생활 그림 비교">'+
  '<img src="assets/timeline/scene-'+safe(asset)+'.webp" alt="'+safe(caption)+'" decoding="async" width="1120" height="747">'+
  '<span>생활 그림 비교 ↗</span></button>'+
  '<figcaption><strong>AI 복원 삽화</strong> '+safe(p.date||yearText(p.year))+' · '+safe(p.role)+'</figcaption></figure>';
}
function eastPortraitPairText(left,right){
 if(left===right)return '다른 문화나 시대를 고르면 두 장면을 나란히 볼 수 있어요.';
 return eastPortraitPairs[left+'|'+right]||eastPortraitPairs[right+'|'+left]||'옷의 재료와 형태, 장면 속 일과 도구를 비교해 보세요. 시대와 생활 환경, 인물의 역할에 따라 옷차림이 달랐습니다.';
}
function eastPortraitCard(id){
 const p=eastPortraits[id];
 const [asset,caption]=timelineScenes[p.event];
 return '<article class="east-portrait-card" data-portrait-card="'+p.id+'">'+
  '<figure><img src="assets/timeline/scene-'+safe(asset)+'.webp" alt="'+safe(caption)+'" width="1120" height="747" decoding="async">'+
  '<figcaption>AI 복원 삽화</figcaption></figure>'+
  '<div class="east-portrait-text"><p class="east-portrait-era">'+safe(p.date||yearText(p.year))+'</p>'+
  '<h3>'+safe(p.title)+'</h3><p class="east-portrait-role">'+safe(p.role)+'</p>'+
  '<dl><div><dt>그림에서 볼 것</dt><dd>'+safe(p.look)+'</dd></div><div><dt>남아 있는 단서</dt><dd>'+safe(p.life)+'</dd></div></dl>'+
  '<details><summary>참고 자료</summary>'+p.refs.map(sourceLink).join('')+'</details>'+
  '<button type="button" class="east-portrait-map" data-portrait-map="'+p.id+'">지도에서 보기 ↗</button></div></article>';
}
function eastPortraitSelect(side,id){
 return '<label for="portrait-'+side+'">'+(side==='left'?'왼쪽':'오른쪽')+'<select id="portrait-'+side+'" data-portrait-select="'+side+'">'+
  eastPortraitGroups.map(([group,label])=>'<optgroup label="'+label+'">'+Object.values(eastPortraits).filter(p=>p.group===group)
   .map(p=>'<option value="'+p.id+'"'+(p.id===id?' selected':'')+'>'+safe(p.title)+'</option>').join('')+'</optgroup>').join('')+'</select></label>';
}
function eastPortraitDefaults(){
 const [left,right]=eastPortraitNearPairs.reduce((best,pair)=>
  Math.abs(eastPortraits[pair[0]].year-state.year)<Math.abs(eastPortraits[best[0]].year-state.year)?pair:best,['malgal','khitan']);
 return {left,right};
}
function eastPortraitGallery(group){
 const cards=Object.values(eastPortraits).filter(p=>p.group===group).sort((a,b)=>a.year-b.year);
 return cards.map(p=>{
  const [asset,caption]=timelineScenes[p.event];
  return '<button type="button" data-portrait-gallery-card="'+p.id+'"><img src="assets/timeline/scene-'+safe(asset)+'.webp" alt="'+
   safe(caption)+'" width="1120" height="747" loading="lazy" decoding="async"><strong>'+safe(p.title)+'</strong>'+
   '<small>'+safe(p.date||yearText(p.year))+'</small></button>';
 }).join('');
}
function showEastPortraitGallery({left='malgal',right='khitan',origin='',group=eastPortraits[left].group}={}){
 const tabs=eastPortraitGroups.map(([id,label])=>'<button type="button" data-portrait-gallery-region="'+id+'" aria-pressed="'+
  (group===id)+'">'+safe(label)+'</button>').join('');
 showPanel('동아시아 생활 그림','<section class="east-portraits" data-portrait-origin="'+safe(origin)+'" data-gallery-left="'+safe(left)+
  '" data-gallery-right="'+safe(right)+'"><p class="east-portraits-intro">지역을 골라 시대순으로 그림을 둘러보세요.</p>'+
  '<div class="east-portrait-tools"><button type="button" data-portrait-gallery-return>나란히 비교</button>'+tabs+'</div>'+
  '<div class="east-portrait-gallery">'+eastPortraitGallery(group)+'</div>'+
  '<p class="east-portrait-note">모든 장면은 사료를 참고한 AI 복원 삽화입니다. 그림을 고르면 다른 문화의 장면과 나란히 비교할 수 있어요.</p></section>');
}
function showEastPortraits(options={}){
 const {left:defaultLeft,right:defaultRight}=options.nearby?eastPortraitDefaults():{left:'malgal',right:'khitan'};
 const left=eastPortraitId(options.left)||defaultLeft;
 const related=Object.keys(eastPortraitPairs).map(key=>key.split('|')).find(pair=>pair.includes(left))?.find(id=>id!==left);
 const nearby=Object.values(eastPortraits).filter(p=>p.id!==left&&p.group!==eastPortraits[left].group)
  .sort((a,b)=>Math.abs(a.year-eastPortraits[left].year)-Math.abs(b.year-eastPortraits[left].year))[0];
 const right=eastPortraitId(options.right)||(options.left?(related||nearby.id):defaultRight);
 const origin=options.origin||'';
 showPanel('동아시아 생활 그림','<section class="east-portraits" data-portrait-origin="'+safe(origin)+'">'+
  '<p class="east-portraits-intro">한반도 · 중국 · 일본 열도 · 만주 · 몽골 초원 <strong>장면 '+Object.keys(eastPortraits).length+'개</strong></p>'+
  '<div class="east-portrait-tools" aria-label="비교 장면 선택">'+
  '<button type="button" data-portrait-pair="malgal|khitan">말갈 · 거란</button><button type="button" data-portrait-pair="balhae|tang">발해 · 당</button>'+
  '<button type="button" data-portrait-pair="near">지도 연도와 가까운 장면</button><button type="button" data-portrait-gallery>그림 모아보기</button>'+
  (origin?'<button type="button" data-portrait-return>이전 기록</button>':'')+'</div>'+
  '<div class="east-portrait-selects">'+eastPortraitSelect('left',left)+eastPortraitSelect('right',right)+'</div>'+
  '<aside class="east-portrait-comparison" aria-live="polite">'+safe(eastPortraitPairText(left,right))+'</aside>'+
  '<div class="east-portrait-figures">'+eastPortraitCard(left)+eastPortraitCard(right)+'</div>'+
  '<p class="east-portrait-note">시대·장소·역할을 정해 그린 사례입니다. 얼굴과 기록이 없는 복식 세부는 상상이며, 한 집단 전체의 외모를 뜻하지 않습니다.</p></section>');
}
function bindEastPortraits(){
 $('#open-east-portraits').onclick=()=>showEastPortraits({nearby:false});
 dialog.addEventListener('change',event=>{
  if(!event.target.matches('[data-portrait-select]'))return;
  const left=$('#portrait-left').value,right=$('#portrait-right').value;
  $('.east-portrait-figures').innerHTML=eastPortraitCard(left)+eastPortraitCard(right);
  $('.east-portrait-comparison').textContent=eastPortraitPairText(left,right);
 });
 dialog.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(!button)return;
  const data=button.dataset;
  if('portraits' in data){
   const origin=data.portraitOrigin;
   if(origin==='polity'&&historyDetail)portraitPolityReturn=historyDetail.territoryEntry;
   showEastPortraits({left:data.portraits,origin,nearby:origin==='timeline'||origin==='east'});
  }else if('portraitGallery' in data){
   const origin=button.closest('.east-portraits').dataset.portraitOrigin;
   showEastPortraitGallery({left:$('#portrait-left').value,right:$('#portrait-right').value,origin});
  }else if(data.portraitGalleryRegion){
   $('.east-portrait-gallery').innerHTML=eastPortraitGallery(data.portraitGalleryRegion);
   dialog.querySelectorAll('[data-portrait-gallery-region]').forEach(tab=>tab.setAttribute('aria-pressed',String(tab===button)));
  }else if(data.portraitGalleryCard||'portraitGalleryReturn' in data){
   const {portraitOrigin:origin,galleryLeft:left,galleryRight:right}=button.closest('.east-portraits').dataset;
   showEastPortraits(data.portraitGalleryCard?{left:data.portraitGalleryCard,origin}:{left,right,origin});
  }else if(data.portraitMap){
   const p=eastPortraits[data.portraitMap];
   visitTimelineRecord(byId.get(p.event),p.year);
  }else if(data.portraitPair){
   const origin=button.closest('.east-portraits').dataset.portraitOrigin;
   const [left,right]=data.portraitPair.split('|');
   showEastPortraits({left,right,nearby:data.portraitPair==='near',origin});
  }else if('portraitReturn' in data){
   const origin=button.closest('.east-portraits').dataset.portraitOrigin;
   if(origin==='korea')showKoreanHistory();
   else if(origin==='east')showRegionalTimeline('east');
   else if(origin==='timeline')showParallelTimeline({scroll:true});
   else if(origin==='cultures')showCultureIndex();
   else if(origin==='culture-east')showCultureRegion('east');
   else if(origin.startsWith('north:'))showNorthernSite(origin.slice(6));
   else if(origin.startsWith('extent:'))showNorthernExtent(origin.slice(7));
   else if(origin.startsWith('influence:')){
    const topic=origin.slice(10),reach=northernInfluenceAt(topic,state.year);
    if(reach)showNorthernReach(topic,reach);
    else showNorthernExtent(topic);
   }
   else if(origin==='northern-culture'){
    const culture=northernCultureAt(state.year);
    if(culture)showNorthernCulture(culture);
    else dialog.close();
   }
   else if(origin.startsWith('theme:'))showKoreaTheme(origin.slice(6));
   else if(origin.startsWith('culture:'))showCultureDetail(origin.slice(8));
   else if(origin==='polity'){
    const entry=portraitPolityReturn;
    if(entry)showTerritoryDetail(entry);
    else dialog.close();
   }else if(byId.has(origin))showEvent(origin,areaTrack.get(byId.get(origin).region)?.id);
   else dialog.close();
  }
 });
 if(atlasParams.has('portraits'))showEastPortraits({left:atlasParams.get('left'),right:atlasParams.get('right')});
}
let portraitPolityReturn=null;
window.addEventListener('DOMContentLoaded',bindEastPortraits,{once:true});
