// Written answers with atlas records and checked primary references.
const atlasAnswers = [
 {
  id:'ottoman-republic',
  question:'오스만이 터키가 된 거야?',
  subject:['오스만','ottoman','튀르키예','터키','ataturk','아타튀르크','케말','술탄','로잔'],
  intent:['공화국','된','되었','되기','됐','이었','같은','이름','달라','바뀌','이어','후계','해체','망','끝','폐지','로잔','수도','앙카라','칼리프'],
  answer:[
   '오늘날의 튀르키예는 오스만 제국의 중심지였던 아나톨리아와 동트라키아에 세워진 공화국이에요. 제1차 세계대전 패전 뒤 제국이 해체되고, 무스타파 케말이 이끈 독립전쟁을 거쳐 이 지역에 새 정치 체제가 들어섰어요.',
   '1922년 11월 1일 대국민의회가 오스만 술탄제를 폐지했어요. 1923년 7월 24일 로잔 조약으로 국경과 국제적 지위가 정리됐고, 10월 29일 앙카라에서 공화국을 선포했어요. 케말이 초대 대통령이 됐고, 칼리프제는 이듬해인 1924년에 폐지됐어요.',
   '지도에서 오스만 전성기와 1923년을 비교하면 차이가 보여요. 발칸·중동·북아프리카에 걸쳤던 제국의 영토는 여러 나라와 통치 지역으로 갈라졌어요.'
  ],
  records:['saltanat','lausanne-1923','turkey','suleiman'],
  sources:[
   ['아타튀르크 연구센터 · 술탄제 폐지와 정치 개혁','https://atam.gov.tr/siyasal-devrimler/'],
   ['튀르키예 외교부 · 로잔 조약 원문','https://www.mfa.gov.tr/lausanne-peace-treaty-part-i_-political-clauses.en.mfa'],
   ['아타튀르크 연구센터 · 공화국 선포','https://atam.gov.tr/cumhuriyetin-ilani/']
  ]
 },
 {
  id:'goguryeo-balhae',
  question:'발해는 고구려를 이은 나라야?',
  subject:['고구려','발해'],
  intent:['계승','이은','이어','후계','관계','같은','달라','유민'],
  answer:[
   '발해의 건국에는 고구려 유민과 말갈 집단이 참여했어요. 698년 대조영이 동모산 일대에서 세운 나라는 고구려의 유산을 이어받았고, 발해가 일본에 보낸 외교 문서에도 고구려 계승을 내세운 표현이 남아 있어요.',
   '발해의 주민과 영토 구성에는 고구려 때와 달라진 점이 있어요. 지도에서 고구려 전성기와 발해 전성기를 번갈아 보면, 평양 중심의 고구려와 상경을 중심으로 연해주·흑룡강 방면으로 성장한 발해를 비교할 수 있어요.'
  ],
  records:['gogu-hanseong','gogu-fall','bal','bal-jp','bal-high'],
  sources:[['국사편찬위원회 · 발해의 성립과 도성','https://contents.history.go.kr/mobile/km/view.do?levelId=km_039_0070_0020_0020_0020'],
   ['국사편찬위원회 · 발해의 전성','https://contents.history.go.kr/front/hm/view.do?levelId=hm_030_0060']]
 },
 {
  id:'gojoseon-size',
  question:'고조선은 어디까지 있었어?',
  subject:['고조선','위만조선','단군'],
  intent:['어디','영토','강역','범위','크기','요동','요서','평양','국경','지도','넓'],
  answer:[
   '고조선은 요동과 한반도 서북부를 함께 봐야 이해하기 쉬워요. 초기 중심지가 요동에 있다가 평양 일대로 옮겨졌다는 견해와 평양 일대에 계속 있었다는 견해가 있어요.',
   '이 지도는 여러 연구와 윤명철의 해륙 관점을 참고해 시대별 추정 범위를 그렸어요. 색으로 칠한 추정 범위와 점선으로 표시한 교류를 함께 보면, 정치 영역과 사람·물자가 오간 공간의 규모를 비교할 수 있어요.'
  ],
  records:['goj-network','goj-early','goj-yan-frontier','wiman'],
  sources:[['국사편찬위원회 · 고조선의 중심지와 국가 형성','https://contents.history.go.kr/front/nh/view.do?levelId=nh_001_0040_0020'],
   ['윤명철 · 고조선문명권과 해륙활동','https://db.history.go.kr/id/hb_184_01_000036']]
 },
 {
  id:'ww1-ww2',
  question:'1차와 2차 세계대전은 어떻게 이어졌어?',
  subject:['세계대전','베르사유'],
  intent:['이어','관계','원인','왜','베르사유','1차','2차','차이'],
  answer:[
   '제1차 세계대전이 끝난 뒤 베르사유 조약은 독일의 영토와 군비를 제한하고 배상 책임을 부과했어요. 전후 질서에 대한 불만과 1929년 시작된 대공황이 겹치며 나치가 세력을 키울 환경이 만들어졌어요.',
   '제2차 세계대전에는 나치 독일의 팽창, 이를 저지하려던 국제 질서의 실패, 아시아에서 일본의 침략 같은 여러 요인이 함께 작용했어요. 유럽 전쟁은 1939년 독일의 폴란드 침공으로 시작됐고, 동아시아에서는 그 전부터 중일전쟁이 진행 중이었어요.'
  ],
  records:['war-armistice','war-versailles','depression','war-poland','pearl'],
  sources:[['미국 홀로코스트 기념박물관 · 제2차 세계대전','https://encyclopedia.ushmm.org/content/en/article/world-war-ii-in-depth'],
   ['영국 국립육군박물관 · 제1차 세계대전','https://www.nam.ac.uk/explore/first-world-war']]
 }
];

const ottomanFoundingSource = ['아타튀르크 연구센터 · 공화국 선포','https://atam.gov.tr/cumhuriyetin-ilani/'];
const lausanneSource = ['튀르키예 외교부 · 로잔 조약 원문','https://www.mfa.gov.tr/lausanne-peace-treaty-part-i_-political-clauses.en.mfa'];
sources.ottomanRepublic = ottomanFoundingSource;
sources.lausanneTreaty = lausanneSource;
Object.assign(events.find(event=>event.id==='turkey'),{date:'1923년 10월 29일',source:'ottomanRepublic'});
events.push({
 id:'lausanne-1923',year:1923,region:'an',title:'로잔 조약 체결',topic:'state',date:'1923년 7월 24일',
 detail:'앙카라 정부와 연합국 등이 스위스 로잔에서 조약을 맺어 전쟁을 마무리하고 튀르키예의 국경과 국제적 지위를 정리했습니다. 앙카라는 10월 13일 정부 소재지가 됐고, 10월 29일 공화국이 선포됐습니다.',
 source:'lausanneTreaty'
});
places['lausanne-1923']=[6.63,46.52];
events.sort((a,b)=>a.year-b.year);
