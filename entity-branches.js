// Branches link atlas records. The connecting phrases describe the actual
// relationship, including cases where the link is only a historical comparison.
const branchTrails=[
 {
  title:'동북아의 선사 인구를 보여 주는 자료들',
  summary:'석기는 사람들이 활동한 시기와 기술을, 인골은 개별 표본의 조상 구성을 보여 줍니다. 몇만 년에 걸친 다른 장소의 흔적을 시간순으로 비교해 보세요.',
  groups:[
   ['후기 구석기 · 한반도, 화북, 몽골',[
    ['korea-upper-palaeolithic','한반도의 후기 구석기 석기','약 4만 3천~4만 년 전','용수재울·송암리·수양개 일대의 활동 흔적'],
    ['tianyuan-cave','톈위안 동굴 인골','약 4만 년 전','화북에서 발견된 호모 사피엔스 표본'],
    ['salkhit-skull','몽골의 살히트 인골','약 3만 4천 년 전','몽골 고원 동쪽의 후기 구석기 표본']
   ]],
   ['바이칼 주변과 아무르 유역',[
    ['malta-baikal','바이칼 서쪽 말타','약 2만 4천 년 전','앙가라강 유역의 후기 구석기 인골'],
    ['ust-kyakhta','바이칼 남쪽 우스트캬흐타','약 1만 4천 년 전','셀렝가강 유역에서 나온 치아의 고대 DNA'],
    ['amur-ancient-dna','아무르 유역 고대 DNA','약 1만 4천 년 전부터 비교','여러 시기의 표본으로 지역 인구사를 살핌']
   ]],
   ['신석기 · 연해주와 한반도',[
    ['devils-gate-dna','연해주 악마의 문 동굴','약 7,700년 전','아무르 하류와 연관되는 조상 성분을 보여 주는 동굴 인골'],
    ['korea-neolithic-dna','한반도 남해안의 신석기 인골','약 6,000년 전 무렵','아무르 유역과 관련된 조상 성분이 보고됐으며 표본마다 구성이 다름']
   ]]
  ],
  polities:{},
  sources:[sources.koreaPalaeolithic,sources.tianyuan,sources.salkhit,sources.malta,sources.baikalDna,sources.amurDna,sources.primoryeDna,sources.koreaNeolithicDna]
 },
 {
  title:'흉노의 남북 분립과 초원의 재편',
  summary:'묵특의 연맹은 48년 남북으로 갈렸습니다. 남쪽에서는 한·전조로 이어지는 세력이 나왔고, 북쪽 초원에서는 선비가 성장했습니다.',
  groups:[
   ['연맹의 형성과 분기',[
    ['xiongnu-modu','흉노 제국','기원전 209년경~1세기 말','묵특 선우가 여러 초원 집단을 연맹으로 결집'],
    ['xiongnu-split','남북 분립','48년','선우 계승 갈등으로 남·북 흉노가 서로 다른 길을 걸음']
   ]],
   ['남쪽 · 후한의 변경에서 한·전조로',[
    [null,'남흉노','48년~3세기 초','후한과 관계를 맺고 황허 굴곡과 오늘날 산시성 일대에 정착','Southern Xiongnu',60],
    ['former-zhao-304','한·전조','304~329년','남흉노 계통의 유연이 서진 말에 세운 정치체']
   ]],
   ['북쪽 · 선비가 성장한 초원',[
    ['northern-xiongnu-91','북흉노','48년~1세기 말 · 초원 지배의 종점','89~91년 전쟁 뒤 세력이 약화되고 일부 집단은 서쪽에서도 기록됨'],
    [null,'선비','1세기 말 이후 초원에서 성장','북흉노가 약해진 뒤 세력을 키우고 남은 집단 일부를 받아들임','Xianbei',147]
   ]],
   ['서쪽 · 유럽 훈족과의 연결 연구',[
    ['european-huns','유럽 훈족','370년대 이후','2025년 고대 DNA 연구에서 일부 인골의 유전적 연결 확인 · 이동 경로와 국가 계승은 미확정']
   ]]
  ],
  polities:{Xiongnu:'흉노 제국','Northern Xiongnu':'북흉노','Southern Xiongnu':'남흉노','Former Zhao':'한·전조',Xianbei:'선비',Huns:['유럽 훈족',370,469]},
  sources:[sources.xiongnu,sources.xiongnuHistory,sources.formerZhao,sources.xiongnuHuns]
 },
 {
  title:'로마 공화정에서 동·서 로마까지',
  summary:'공화정에서 황제 중심의 제국으로 바뀐 뒤, 395년을 기점으로 동·서 궁정의 역사가 서로 다른 방향으로 이어집니다.',
  groups:[
   ['지중해에 걸친 통치',[
    [null,'로마 공화정','기원전 509년(전통 연대)~기원전 27년','이탈리아에서 지중해로 세력을 넓혔고 내전 뒤 아우구스투스 시대가 열림','Roman Republic',-100],
    ['rome','로마 제국','기원전 27년부터','황제 중심의 통치로 전환'],
    ['rome-395','동·서의 황제권','395년','테오도시우스 1세 사후 두 아들이 동·서를 각각 맡음']
   ]],
   ['서쪽 · 이탈리아와 서유럽',[
    ['rome476','서로마 제국','395~476년 · 통상적 연대','오도아케르가 서방 황제를 폐위하고 이탈리아의 통치권을 장악']
   ]],
   ['동쪽 · 콘스탄티노폴리스',[
    ['byz','동로마 제국','330년 새 수도 봉헌 · 1453년까지','동방의 로마 황제권이 지속됨'],
    ['ottoman','콘스탄티노폴리스 함락','1453년','오스만이 도시를 정복하고 수도로 삼음']
   ]]
  ],
  polities:{'Roman Republic':'로마 공화정','Roman Empire':'로마 제국','Eastern Roman Empire':'동로마 제국','Western Roman Empire':'서로마 제국','Byzantine Empire':'동로마 제국'},
  sources:[sources.imperialRome,sources.byz]
 },
 {
  title:'사헬의 가나·말리·송가이',
  summary:'사하라를 가로지르는 교역로와 니제르강 도시를 둘러싸고 여러 제국이 성장했습니다. 각 정치체의 존속 기간과 세력권은 서로 겹칩니다.',
  groups:[
   ['앞선 교역망',[
    ['ghana','가나 제국','중세 초기~13세기 무렵','사헬 서부에서 금과 사하라 교역망에 연결됨']
   ]],
   ['만데와 니제르강의 제국들',[
    ['mali','말리 제국','13세기~17세기 초','만사 무사 시대에 넓은 교역망을 통치 · 말기에는 동쪽 거점을 잃음'],
    ['songhai','송가이 제국','15세기 중엽~1591년','가오를 중심으로 팀북투 등 주요 도시를 장악'],
    ['timbuktu-sankore','팀북투의 학문과 교역','15세기 이후','말리와 송가이의 통치를 거치며 여러 세대의 학자와 상인이 모임']
   ]],
   ['1591년 뒤 여러 갈래',[
    ['songhai-1591','송가이의 패배','1591년','모로코 사드 왕조의 침공 이후 주요 도시와 지역의 통치가 재편됨']
   ]]
  ],
  polities:{'Ghana Empire':'가나 제국','Mali Empire':'말리 제국','Songhai Empire':'송가이 제국'},
  sources:[sources.sahelEmpires,['유네스코 · 팀북투','https://whc.unesco.org/en/list/119/']]
 },
 {
  title:'안데스의 여러 중심과 잉카 이후',
  summary:'티와나쿠 등 안데스의 앞선 사회에는 다양한 권력 중심이 있었습니다. 쿠스코에서 성장한 잉카와 그 이후의 정치·문화는 각각 다른 시간에 이어졌습니다.',
  groups:[
   ['잉카 이전의 안데스',[
    ['tiwanaku','티와나쿠','서기 500~1000년경 · 번성기','티티카카호 부근의 별개 중심지로, 안데스 고원 교류에 참여']
   ]],
   ['쿠스코에서 안데스로',[
    ['inca','잉카 제국','1438년경 이후','쿠스코에서 성장해 여러 민족과 지역을 통합'],
    ['tawan','안데스 도로망','15세기 이후 크게 확장','앞선 사회가 사용한 길을 확장해 행정과 교역에 활용']
   ]],
   ['정복과 이후의 갈래',[
    ['cuscofall','쿠스코 점령','1533년','스페인 세력이 제국의 수도를 점령'],
    ['vilcabamba-1572','빌카밤바의 잉카 정권','1572년까지','수도 점령 뒤에도 잉카계 통치자들이 저항을 지속'],
    ['hidden','안데스 공동체의 지속','식민 시대 이후','케추아어·아이마라어와 여러 공동체가 새로운 환경에서도 이어짐']
   ]]
  ],
  polities:{'Inca Empire':'잉카 제국','Neo-Inca State':'빌카밤바의 잉카 정권','Tiwanaku Empire':'티와나쿠'},
  sources:[['유네스코 · 티와나쿠','https://whc.unesco.org/en/list/567/'],['유네스코 · 안데스 도로망','https://whc.unesco.org/en/list/1459/'],sources.vilcabamba]
 },
 {
  title:'마야 도시들이 서로 다른 길을 가다',
  summary:'마야의 여러 도시는 각자 왕조를 두고 경쟁하고 교류했습니다. 남부 도시의 전환 뒤에도 유카탄 북부와 과테말라에서 다른 중심지들이 이어졌습니다.',
  groups:[
   ['고전기 · 남부 저지대',[
    ['maya-site','고전기 마야 도시국가','250~900년경 · 고전기 편년','티칼·칼라크물·팔렝케·코판 등 여러 도시가 경쟁'],
    ['maya','남부 저지대 여러 도시의 전환','8세기 말~10세기 무렵','지역마다 다른 시기에 왕실 비문과 대형 건축이 감소']
   ]],
   ['후고전기와 그 뒤',[
    ['chichen-itza','유카탄 북부의 마야 도시','10세기 무렵의 치첸이트사','북부 여러 도시가 멕시코 중앙고원 등과 교류'],
    ['itza-1697','페텐호의 이차 마야','1697년까지','오늘날 과테말라 플로레스에 있던 수도가 스페인에 점령됨']
   ]]
  ],
  polities:{'Mayan City-States':'고전기 마야 도시국가','Later Mayan City-States':'유카탄 북부의 마야 도시','Itza Mayans':'페텐호의 이차 마야'},
  sources:[sources.classicMaya,['유네스코 · 치첸이트사','https://whc.unesco.org/en/list/483/'],sources.petenItza]
 },
 {
  title:'멕시코 분지와 아스테카 삼국동맹',
  summary:'멕시코 분지의 여러 도시 가운데 테노치티틀란·텍스코코·틀라코판의 동맹이 성장했습니다. 이웃 도시와 동맹의 지배를 받던 집단은 1521년의 전쟁에서 서로 다른 편에 섰습니다.',
  groups:[
   ['여러 시대의 멕시코 고원',[
    ['teo','테오티우아칸','서기 1천년기 전반의 주요 도시','삼국동맹보다 수백 년 앞선 고원 도시 · 뒤의 메히카가 이 유적에 의미를 부여']
   ]],
   ['삼국동맹과 새 정치 질서',[
    ['aztec','아스테카 삼국동맹','1428~1521년','테노치티틀란·텍스코코·틀라코판이 여러 도시를 공납망으로 연결'],
    ['azfall','테노치티틀란 함락','1521년','스페인군과 원주민 동맹군의 점령 · 도시 자리에 식민지 수도가 들어섬']
   ]]
  ],
  polities:{'Aztec Triple Alliance':'아스테카 삼국동맹'},
  sources:[sources.tenochtitlan,['유네스코 · 테오티우아칸','https://whc.unesco.org/en/list/414/']]
 },
 {
  title:'한반도와 주변의 여러 갈래',
  summary:'고조선 이후 여러 지역에서 정치체가 성장했습니다. 삼국·가야와 발해를 지나 한반도의 왕조가 재편되고, 20세기에는 남북에 별도 정부가 들어섭니다.',
  groups:[
   ['고대 동북아',[
    ['zhaobaogou-5000','요서의 초기 정착 사회','기원전 5250~4500년경','서요하 상류 조보구문화의 농경 취락'],
    ['hongshan-jade','홍산문화','기원전 4500~3000년경','옥기와 제의 유적 · 고조선의 형성 배경으로 함께 읽는 견해'],
    ['xiaoheyan-culture','소하연문화','기원전 3천년기','홍산 이후 요서 신석기 사회의 변화'],
    ['goj','단군 건국 전승','기원전 2333년','전통 연대를 전하는 사료와 연대 해석을 비교'],
    ['lower-xiajiadian','하가점하층문화','기원전 2000~1200년경','요서의 석성·토기 · 일부 연구가 초기 고조선과 연결'],
    ['goj-early-state-view','윤명철의 초기 고조선 해석','기원전 15세기 전후의 추정','요서·요동의 유적과 황해의 해륙 교류를 함께 봄'],
    ['wiman','고조선','기원전 108년까지','후기 위만조선은 한과 교역하고 경쟁 · 한의 정복 뒤 주변 질서 재편'],
    ['buyeo-century','부여','기원전 2세기경 문헌 등장~494년','고구려·백제 왕실의 건국·계승 전승에 등장']
   ]],
   ['초기 철기 시대와 여러 소국',[
    ['mahan-life','마한','원삼국시대','목지국·백제국 등 여러 소국 · 백제의 성장 뒤 지역마다 편입'],
    ['jinhan-saro','진한','원삼국시대','사로국이 있던 경주에서 신라가 성장'],
    ['byeonhan-iron','변한','원삼국시대','김해의 구야국 등 철기 교역 · 뒤에 여러 가야 정치체가 성장'],
    ['okjeo-coast','옥저','삼국시대 초기','동해안 여러 집단 · 남옥저는 고구려에 편입'],
    ['dongye-coast','동예','삼국시대 초기','동해안 중부 여러 읍락 · 고구려와 신라가 지역을 재편']
   ]],
   ['삼국과 가야',[
    ['dongs','백제','기원전 18년(전승)~660년','부여 계승 의식 · 660년 나당 연합군에 멸망'],
    ['gogu-hanseong','고구려','기원전 37년(전승)~668년','부여와 건국 전승으로 연결 · 유민 일부는 발해 건국에 참여'],
    ['silla-gyeongju','신라','기원전 57년(전승)~935년','가야를 병합하고 나당전쟁 뒤 한반도 중남부를 통합'],
    ['gaya-wa','가야','여러 소국의 형성~562년','낙동강 유역의 여러 정치체 · 대가야는 562년 신라에 병합'],
    ['naje-551','백제와 신라의 협력','433~553년','나제동맹과 왕실 혼인 · 한강 유역을 둘러싸고 결렬'],
    ['tamna-1105','탐라','삼국시대 무렵~1105년 고려 편입','제주도의 독자적인 지방 질서와 바다 교류']
   ]],
   ['남북국과 후삼국',[
    ['tangwar','통일신라','676~935년','옛 백제·고구려의 일부 지역과 주민을 편입'],
    ['bal-high','발해','698~926년','고구려 유민과 말갈 집단이 참여 · 거란 정복 뒤 일부는 고려로 이동'],
    ['hubaekje-900','후백제','900~936년','견훤이 완산주를 중심으로 성장 · 고려에 통합'],
    ['taebong-905','후고구려·태봉','901~918년','궁예가 세운 뒤 마진·태봉으로 이름을 바꿈 · 왕건의 고려로 정권이 교체'],
    ['three','후삼국과 고려의 통합','9세기 말~936년','935년 신라가 귀부하고 936년 고려가 후백제를 통합']
   ]],
   ['왕조에서 근현대로',[
    ['goryeo','고려','918~1392년','고려 말 정권 교체로 조선 건국'],
    ['joseon','조선','1392~1897년','고종이 대한제국을 선포'],
    ['empire','대한제국','1897~1910년','일본이 병합하고 식민 통치를 실시'],
    ['lib','해방 이후','1945년','해방 뒤 미·소가 남북을 나누어 점령'],
    ['two','대한민국 · 조선민주주의인민공화국','1948년 이후','남북에 각각 정부가 들어서며 분단이 제도화']
   ]],
   ['바다 건너 이어진 가지',[
    ['buddha-wa','백제와 왜','6세기','불교·공예 기술의 전파와 사절 교류'],
    ['baekgang','일본 열도의 백제 유민','7세기 후반','백제 멸망과 부흥운동 뒤 일부 사람들이 바다를 건넘']
   ]]
  ],
  polities:{Gojoseon:'고조선',Buyeo:'부여',Mahan:'마한',Jinhan:'진한',Byeonhan:'변한','Dong-okjeo':'옥저',Dongye:'동예',
   Goguryeo:'고구려',Baekje:'백제',Silla:'신라','Gaya Confederacy':'가야',Tamna:'탐라','Unified Silla':'통일신라',Balhae:'발해',
   Hubaekje:'후백제',Taebong:'후고구려·태봉',Goryeo:'고려',Joseon:'조선','Korean Empire':'대한제국','Japanese Korea':'해방 이후',
   'Republic of Korea':'대한민국 · 조선민주주의인민공화국',"Democratic People's Republic of Korea":'대한민국 · 조선민주주의인민공화국'},
  topics:{gojoseon:'고조선',buyeo:'부여',goguryeo:'고구려',balhae:'발해'},
  sources:[sources.yoonCivilization,sources.yoonEarlyState,sources.dangunDates,sources.earlyGojDates,sources.samhanAtlas,sources.gayaAtlas,sources.najeAtlas,sources.laterThreeAtlas,sources.korea1948Atlas,sources.buddhism]
 },
 {
  title:'돌궐과 튀르크어권의 여러 갈래',
  summary:'돌궐은 훗날 여러 튀르크어권이 전개된 초원의 초기 정치체입니다. 오늘날 튀르키예와 이어지는 서쪽 경로는 오구즈·셀주크·오스만을 거칩니다. 초원과 중앙아시아에는 다른 갈래도 이어졌습니다.',
  groups:[
   ['초원의 초기 정치체',[
    ['turk','돌궐 카간국','552년 성립','유연을 무너뜨린 뒤 동·서 카간국으로 분립'],
    ['turksplit','동·서 돌궐','6세기 말~7세기 초','각기 다른 정치 경로로 전개'],
    ['orkhon','제2 돌궐과 오르혼 비문','682~744년 · 비문은 732년','고대 튀르크어와 초원 정치의 기록']
   ]],
   ['서쪽 가지 · 아나톨리아',[
    ['seljuk','오구즈계 대셀주크','11세기','중앙아시아에서 이란·이라크 방면으로 이동하고 정착'],
    ['rum','룸 셀주크','11세기 말~14세기 초','셀주크 일족이 아나톨리아에 세운 별개의 술탄국'],
    ['ottoman-rise','오스만 베이국과 제국','1300년 무렵~1922년','룸 셀주크가 약해진 뒤 여러 베이국 가운데 오스만이 성장'],
    ['turkey','튀르키예 공화국','1923년 이후','술탄제 폐지와 독립전쟁을 거쳐 공화국 수립']
   ]],
   ['동쪽 가지 · 초원과 오아시스',[
    ['uyghur','위구르 카간국','744~840년','제2 돌궐 뒤 몽골 초원의 주도권을 차지'],
    ['uyghur','초원 밖의 위구르 공동체','9세기 이후','카간국이 무너진 뒤 일부 집단이 간쑤와 타림분지 방면으로 이동']
   ]]
  ],
  polities:{'First Turkic Khaganate':'돌궐 카간국','Second Turkic Khaganate':'제2 돌궐과 오르혼 비문','Eastern Turkic Khaganate':'동·서 돌궐','Western Turkic Khaganate':'동·서 돌궐','Uyghur Khaganate':'위구르 카간국','Seljuk Empire':'오구즈계 대셀주크','Sultanate of Rum':'룸 셀주크','Ottoman Beylik':'오스만 베이국과 제국','Ottoman Empire':'오스만 베이국과 제국','Republic of Turkey':'튀르키예 공화국','Republic of Türkiye':'튀르키예 공화국'},
  aliases:[[/^(?:First |Second |Eastern |Western )?(?:Turkic|Göktürk|Gokturk) (?:Khaganate|Empire)$/i,'돌궐 카간국'],[/^(?:Eastern|Western) Göktürks$/,'동·서 돌궐'],[/^(?:Great )?(?:Seljuk|Seljuq)|^Oghuz Turks$/i,'오구즈계 대셀주크'],[/^Turkey$/i,'튀르키예 공화국']],
  sources:[sources.orkhon,sources.seljuq,['메트로폴리탄 미술관 · 오구즈와 셀주크','https://resources.metmuseum.org/resources/metpublications/pdf/Court_and_Cosmos.pdf#page=19'],['미국 의회도서관 · 오스만에서 공화국으로','https://guides.loc.gov/ottoman-turkish/reference']]
 },
 {
  title:'키이우 루스에서 갈라진 공국들',
  summary:'류리크계의 여러 공국은 몽골 정복 이후 서로 다른 길을 걸었습니다. 페레야슬라우와 랴잔은 오늘날 서로 다른 나라에 남아 있습니다.',
  groups:[
   ['함께 시작한 역사',[
    ['kyiv','키이우 루스','9세기 말~13세기','키이우 중심에서 여러 공국이 성장하고 자립']
   ]],
   ['드니프로강과 남서부',[
    [null,'페레야슬라우 공국','1054~1239년 무렵','루스의 분봉지 → 몽골의 속국 → 리투아니아 대공국 → 오늘날 우크라이나','Principality of Pereyaslavl',1236],
    [null,'체르니히우 공국','11~13세기','몽골 침입 이후 여러 분령으로 재편 · 오늘날의 우크라이나·벨라루스·러시아에 걸침','Principality of Chernigov',1236],
    [null,'할리치·볼히니아','1199년~14세기 중엽','폴란드·리투아니아 양쪽으로 편입 · 오늘날 우크라이나 서부와 폴란드 동부','Principality of Galicia-Volhynia',1236]
   ]],
   ['오카강과 루스 북동부',[
    [null,'랴잔 공국','12세기 초~1521년','체르니히우에서 분립 · 몽골 침입 뒤 수도 이전 → 모스크바 대공국 → 오늘날 러시아','Principality of Ryazan',1236],
    [null,'로스토프·수즈달 공국','12세기 이후','블라디미르 중심으로 이동 · 그 뒤 모스크바가 북동부에서 성장','Principality of Rostov-Suzdal',1236],
    [null,'노브고로드 공화국','1136~1478년','교역 도시의 자치 → 모스크바 대공국에 편입 → 오늘날 러시아','Novgorod Republic',1236]
   ]],
   ['서드비나강',[
    [null,'폴라츠크 공국','10세기~1307년경','여러 분령으로 나뉨 → 리투아니아 대공국 → 오늘날 벨라루스','Principality of Polotsky',1236]
   ]]
  ],
  polities:{"Kievan Rus'":'키이우 루스','Principality of Kiev':'키이우 루스','Principality of Pereyaslavl':'페레야슬라우 공국','Principality of Chernigov':'체르니히우 공국','Principality of Galicia-Volhynia':'할리치·볼히니아','Principality of Ryazan':'랴잔 공국','Principality of Rostov-Suzdal':'로스토프·수즈달 공국','Novgorod Republic':'노브고로드 공화국','Principality of Polotsky':'폴라츠크 공국'},
  sources:[polityHistories["Kievan Rus'"].sources[0],polityHistories['Principality of Pereyaslavl'].sources[0],polityHistories['Principality of Ryazan'].sources[1],polityHistories['Principality of Polotsky'].sources[0]]
 },
 {
  title:'나일강의 왕조 이전 문화와 초기 이집트',
  summary:'중·상류의 바다리와 나카다, 하류의 마아디, 남쪽 누비아의 여러 공동체가 나일강을 따라 각기 다른 길을 밟았습니다.',
  groups:[
   ['이집트 중·상류',[
    ['badarian','바다리 문화','기원전 4400~4000년경','상류의 앞선 토기와 장례 전통'],
    ['naqada','나카다 문화','기원전 4000~3000년경','나카다 III기에 초기 왕권과 문자의 흔적'],
    [null,'이집트 초기 왕조','기원전 3100년 무렵부터','여러 지역의 정치 통합과 초기 왕권 형성','Early Dynastic Period of Egypt',-3000]
   ]],
   ['이집트 하류',[
    ['maadi','마아디 문화','기원전 4000~3100년경','나일강 하류에서 나카다와 동시대에 전개 · 남부 레반트와 교역']
   ]],
   ['더 남쪽의 누비아',[
    ['pre-kerma','케르마 이전 취락','기원전 3200~2500년경','수단 북부의 초기 정착지'],
    ['kerma','케르마 왕국','기원전 2500~1500년경','누비아의 왕국이 성장한 뒤 이집트 신왕국이 지역을 정복']
   ]]
  ],
  polities:{'Early Dynastic Period of Egypt':'이집트 초기 왕조'},
  sources:[sources.naqada,sources.maadi,sources.kermaResearch]
 },
 {
  title:'몽골 제국에서 갈라진 여러 칸국',
  summary:'칭기즈 칸의 제국은 여러 왕가의 영지와 경쟁 속에서 분화했습니다. 각 칸국은 중국, 중앙아시아, 이란, 서부 초원에서 서로 다른 정치 질서로 발전했습니다.',
  groups:[
   ['제국의 형성',[['mongol','몽골 제국','1206년 성립','칭기즈 칸이 여러 초원 집단을 통합']]],
   ['동쪽',[['yuan','원','1271~1368년 · 중국의 왕조 기준','쿠빌라이의 왕조 · 중국에서 물러난 뒤 북원이 이어짐'],['northern','북원','1368년 이후','몽골 고원으로 중심 이동']]],
   ['중앙아시아',[['chag','차가타이 울루스','13세기 이후','차가타이 가문의 영지 · 여러 정치 세력으로 재편']]],
   ['서쪽',[['il','일한국','1256~14세기 중엽','이란과 주변 지역의 훌라구계 왕조'],['horde','주치 울루스','13세기 중엽~1502년','볼가와 서부 초원 · 카잔·크림 등 여러 칸국이 분화']]]
  ],
  polities:{'Mongol Empire':'몽골 제국','Yuan Dynasty':'원','Northern Yuan':'북원','Chagatai Khanate':'차가타이 울루스',Ilkhanate:'일한국','Golden Horde':'주치 울루스'},
  sources:[sources.khans,polityHistories['Golden Horde'].sources[0]]
 }
];
