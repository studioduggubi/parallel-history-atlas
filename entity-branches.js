// Branches link atlas records. The connecting phrases describe the actual
// relationship, including cases where the link is only a historical comparison.
const branchTrails=[
 {
  title:'한반도와 주변의 여러 갈래',
  summary:'고조선 이후 여러 지역에서 정치체가 성장했습니다. 삼국·가야와 발해를 지나 한반도의 왕조가 재편되고, 20세기에는 남북에 별도 정부가 들어섭니다.',
  groups:[
   ['고대 동북아',[
    ['hongshan-jade','홍산문화','기원전 4500~3000년경','요서 선사문화 · 고조선과의 관계는 연구 중'],
    ['wiman','고조선','형성 시기에는 이견 · 기원전 108년까지','한의 정복 이후 여러 지역에서 다른 정치 질서가 성장'],
    ['buyeo-century','부여','기원전 2세기경 문헌 등장~494년','고구려·백제 왕실의 건국·계승 전승에 등장']
   ]],
   ['삼국과 가야',[
    ['dongs','백제','기원전 18년(전승)~660년','부여 계승 의식 · 660년 나당 연합군에 멸망'],
    ['gogu-hanseong','고구려','기원전 37년(전승)~668년','부여와 건국 전승으로 연결 · 유민 일부는 발해 건국에 참여'],
    ['tangwar','신라','기원전 57년(전승)~935년','가야를 병합하고 나당전쟁 뒤 한반도 중남부를 통합'],
    ['gaya-wa','가야','여러 소국의 형성~562년','낙동강 유역의 여러 정치체 · 대가야는 562년 신라에 병합']
   ]],
   ['남북국과 후삼국',[
    ['tangwar','통일신라','676~935년','옛 백제·고구려의 일부 지역과 주민을 편입'],
    ['bal-high','발해','698~926년','고구려 유민과 말갈 집단이 참여 · 거란 정복 뒤 일부는 고려로 이동'],
    ['goryeo','후삼국과 고려의 통합','9세기 말~936년','935년 신라가 귀부하고 936년 고려가 후백제를 통합']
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
  polities:{Gojoseon:'고조선',Goguryeo:'고구려',Baekje:'백제',Silla:'신라','Unified Silla':'통일신라',Balhae:'발해',Goryeo:'고려',Joseon:'조선','Korean Empire':'대한제국','Japanese Korea':'해방 이후','Republic of Korea':'대한민국 · 조선민주주의인민공화국',"Democratic People's Republic of Korea":'대한민국 · 조선민주주의인민공화국'},
  topics:{gojoseon:'고조선',buyeo:'부여',goguryeo:'고구려',balhae:'발해'},
  sources:[['국사편찬위원회 · 백제·고구려 멸망과 신라의 통합','https://contents.history.go.kr/mobile/kc/view.do?code=kc_age_10&levelId=kc_i101220'],['국사편찬위원회 · 후삼국과 고려','https://contents.history.go.kr/mobile/kc/view.do?code=kc_age_10&levelId=kc_i101800'],['국사편찬위원회 · 해방 뒤 남북의 정부 수립','https://contents.history.go.kr/mobile/kc/view.do?code=kc_age_50&levelId=kc_i502320'],sources.buddhism]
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
