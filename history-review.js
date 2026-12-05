// Source-specific corrections from the regional review. Coordinates mark the
// named site, or the named place used as a reference for a wider event.
const checkedRecords={
 niah:{source:'https://whc.unesco.org/en/decisions/8611/',detail:'퇴적층은 약 5만 년 전 무렵부터 사람들이 열대우림을 이용한 흔적을 보여 줍니다. 이 시기는 동굴의 활동 흔적을 기준으로 하며, 그곳에서 발견된 인골 전체를 같은 연대로 보는 것은 아닙니다.'},
 'bacho-k':{source:'bachokiro'},
 white:{year:-22000,source:'https://pubs.usgs.gov/publication/fs20253046/full',detail:'미국 뉴멕시코의 옛 호숫가에 찍힌 사람의 발자국입니다. 발자국이 있는 지층의 육상 식물 꽃가루와 퇴적물 등을 따로 측정한 결과도 약 2만 3천~2만 1천 년 전이라는 범위를 뒷받침합니다.'},
 kuk:{source:'https://doi.org/10.1126/science.1085255',date:'기원전 5000~4500년경 농경의 증거',detail:'쿠크 습지의 식물 미세화석과 지층은 약 6,950~6,440년 전까지 독자적인 농경이 발달했음을 보여 줍니다. 더 이른 식물 이용과 농경 흔적은 해석이 이어집니다.'},
 banchiang:{source:'https://doi.org/10.1371/journal.pone.0137542',date:'기원전 1500년경 정착 · 청동기 연대는 논쟁 중',detail:'태국 동북부 반치앙은 농경 마을과 토기, 청동기 매장이 남은 유적입니다. 인골의 방사성탄소를 분석한 연구는 청동기 전환을 기원전 11세기 무렵으로 보며, 전환을 더 이르게 보는 편년도 있습니다.'},
 chinchorro:{source:'https://whc.unesco.org/en/decisions/7967/',year:-5450,date:'기원전 5450~890년경 유산 편년',detail:'오늘날 칠레 북부의 태평양 해안에서 어로 공동체가 발달했습니다. 유네스코에 등재된 유적과 인공 미라는 오랜 장례 전통을 보여 줍니다.'},
 indus:{source:'https://whc.unesco.org/en/list/138/',geo:[68.14,27.33]},
 'lapita':{source:'https://www.sciencedirect.com/science/article/pii/S2352409X15300833',date:'기원전 2천년기 말 무렵',detail:'무늬가 있는 토기로 알려진 라피타 문화는 서태평양의 여러 섬에서 확인됩니다. 지도 표식은 약 3천 년 전 매장과 정착 흔적이 남은 바누아투 테오우마 유적을 가리킵니다.',geo:[168.44,-17.78]},
 aot:{source:'https://doi.org/10.1073/pnas.0801507105',geo:[174.0,-41.0],detail:'동폴리네시아 항해자들이 아오테아로아에 정착했습니다. 함께 들어온 태평양쥐와 갉힌 씨앗의 연대는 13세기 말 무렵의 정착을 뒷받침합니다.'},
 aksum:{source:'https://www.metmuseum.org/fr/essays/african-christianity-in-ethiopia',year:350,date:'4세기 중엽 무렵',geo:[38.72,14.13],detail:'홍해 교역으로 성장한 악숨에서 에자나 왕이 기독교를 받아들였습니다. 비문과 주화의 변화가 그 과정을 보여 주며, 왕의 개종 이후에도 사회의 종교 변화는 점진적이었습니다.'},
 acha:{source:'https://www.metmuseum.org/de/essays/the-achaemenid-persian-empire-550-330-b-c',geo:[53.18,30.2],detail:'키루스 2세가 기원전 550년 무렵 메디아의 왕을 제압하고 넓은 제국을 세우기 시작했습니다. 지도에는 키루스의 거점인 파사르가다이 일대를 표시합니다.'},
 shang:{source:'https://whc.unesco.org/en/list/1114/',geo:[114.31,36.12],detail:'황허 중류의 상 왕조는 기원전 2천년기 중반 무렵에 성립한 것으로 봅니다. 지도 표식은 그보다 뒤의 수도 유적 은허입니다. 이곳의 갑골문과 왕릉은 상 후기의 자료입니다.'},
 rome476:{geo:[12.2,44.42],date:'476년 · 서로마 황제권의 관용적 종점'},
 angkor:{source:'https://whc.unesco.org/en/list/668/'},
 borobudur:{source:'https://whc.unesco.org/en/list/592/'},
 teo:{source:'https://whc.unesco.org/en/list/414/'},
 inca:{source:'https://whc.unesco.org/en/list/274/',date:'15세기 중엽 · 전통 연대 약 1438년'},
 cook:{source:'https://www.nma.gov.au/defining-moments/resources/cook-claims-australia',geo:[142.40,-10.72],detail:'제임스 쿡 일행이 오스트레일리아 동해안을 측량하고 포제션섬에서 영국 왕실을 위해 동부 해안의 영유를 선언했습니다. 해안에는 여러 원주민 공동체가 오랫동안 살아왔습니다.'},
 us:{source:'https://www.archives.gov/milestone-documents/declaration-of-independence',date:'1776년 7월 4일 채택',geo:[-75.15,39.95],detail:'필라델피아의 대륙회의가 7월 4일 독립선언문을 채택했습니다. 정서한 양피지 선언문에 대표들이 서명하기 시작한 날은 8월 2일입니다.'},
 berlinconf:{source:'https://archiv.diplo.de/arc-en/the-political-archive/general-act-2684414',geo:[13.39,52.52],detail:'베를린에서 열강이 콩고·니제르의 통상과 항행, 아프리카 해안의 점유 규칙을 논의했습니다. 1885년 2월 26일 일반의정서가 서명됐고 아프리카 주민은 대표되지 않았습니다.'},
 ww2:{source:'https://encyclopedia.ushmm.org/content/en/timeline-event/holocaust/1939-1941/german-invasion-of-poland',date:'1939년 9월 1일 · 유럽 전선',geo:[21.01,52.23]},
 pearl:{source:'https://encyclopedia.ushmm.org/content/en/article/the-holocaust-and-world-war-ii-key-dates',date:'1941년 12월 7일 · 하와이 현지',geo:[-157.95,21.36]},
 israel:{source:'https://history.state.gov/milestones/1945-1952/arab-israeli-war',date:'1948년 5월 · 국가 수립과 주변국 참전',geo:[34.77,32.07],detail:'1947년 유엔 분할 결의 이후 영국 위임통치령 안에서 전투가 격화했습니다. 1948년 5월 14일 이스라엘이 건국을 선언한 뒤 주변 아랍국들이 참전했습니다. 이 과정에서 많은 팔레스타인인이 피란하거나 추방됐습니다.'},
 'han-throne':{source:'https://asia-archive.si.edu/learn/for-educators/teaching-china-with-the-smithsonian/interactives/timelines/timeline-of-chinese-history-art-and-culture/'},
 'goj-yan-frontier':{source:'yanFrontier'},
 'buyeo-century':{source:'buyeoExtent'}
};
for(const event of events){
 const row=checkedRecords[event.id];
 if(!row)continue;
 const {geo,...facts}=row;
 Object.assign(event,facts);
 if(geo)places[event.id]=geo;
}
events.sort((a,b)=>a.year-b.year);
