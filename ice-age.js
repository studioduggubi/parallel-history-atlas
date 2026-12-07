Object.assign(sources,{
 dispersal50:['Nature · 호모 사피엔스의 아프리카 밖 확산','https://doi.org/10.1038/s41586-025-09154-0'],
 levantsapiens:['Science · 미슬리야 동굴의 초기 호모 사피엔스','https://doi.org/10.1126/science.aap8369'],
 bachokiro:['Nature · 바초키로 동굴의 호모 사피엔스','https://www.nature.com/articles/s41586-020-2259-z'],
 tianyuan:['PNAS · 톈위안 동굴의 인골과 고대 DNA','https://doi.org/10.1073/pnas.1221359110'],
 salkhit:['Nature Communications · 몽골 살히트 인골의 연대','https://doi.org/10.1038/s41467-018-08018-8'],
 malta:['Nature · 바이칼 서쪽 말타 유적의 고대 DNA','https://doi.org/10.1038/nature12736'],
 baikalDna:['Cell · 우스트캬흐타와 바이칼 주변의 고대 DNA','https://doi.org/10.1016/j.cell.2020.04.037'],
 amurDna:['Cell · 아무르 유역의 고대 인구사','https://doi.org/10.1016/j.cell.2021.04.040'],
 primoryeDna:['Science Advances · 연해주 악마의 문 동굴 인골','https://doi.org/10.1126/sciadv.1601877'],
 koreaPalaeolithic:['Radiocarbon · 한반도 후기 구석기 유적의 연대 검토','https://www.cambridge.org/core/journals/radiocarbon/article/early-upper-paleolithic-of-korea-a-chronological-review/122B2B48CE6EE1A77EB0BB4BF97F7D78'],
 koreaNeolithicDna:['Nature · 한반도 신석기 인골과 주변 인구의 비교','https://doi.org/10.1038/s41586-021-04108-8'],
 yoonBaikal:['윤명철 · 바이칼과 한민족의 연관에 관한 강연','https://www.youtube.com/watch?v=NCH4jBZe2Y8'],
 laos:['Nature Communications · 라오스 탐빠링 동굴','https://www.nature.com/articles/s41467-023-38715-y'],
 sahul:['Nature · 마제드베베 발굴 연구','https://doi.org/10.1038/nature22968'],
 sahuldate:['PNAS · 사훌 이주 연대 검토','https://doi.org/10.1073/pnas.1808385115'],
 bering:['Climate of the Past · 베링 육교의 침수','https://doi.org/10.5194/cp-13-991-2017'],
 beringearly:['PNAS · 빙하기 베링해협 퇴적물 연구','https://doi.org/10.1073/pnas.2206742119'],
 doggerland:['Quaternary Research · 북해 도거뱅크의 옛 지형','https://www.sciencedirect.com/science/article/pii/S0033589405000657'],
 lapadosanto:['Cell · 남아메리카의 초기 인구사','https://doi.org/10.1016/j.cell.2018.10.027'],
 yellowsea:['Quaternary International · 서해 퇴적층과 해안선 변화','https://www.sciencedirect.com/science/article/pii/S1040618205000959'],
 seaStack:['NOAA · 후기 플라이스토세 전 지구 해수면 추정치','https://doi.org/10.25921/rd66-5820'],
 glacialSea:['PNAS · 빙하기와 홀로세의 전 지구 해수면','https://doi.org/10.1073/pnas.1411762111'],
 etopo:['NOAA · ETOPO5 전 지구 고도·수심','https://doi.org/10.7289/V5D798BF']
});

const icePeriods=[
 {year:-50000,id:'sapiens-dispersal',label:'아프리카에서 유라시아로',place:'africa',summary:'아프리카에서 기원한 호모 사피엔스는 여러 차례 아프리카 밖으로 이동했습니다. 약 5만 년 전을 전후해 넓은 유라시아로 퍼졌습니다.'},
 {year:-45000,id:'bacho-k',label:'유럽과 동남아시아의 흔적',place:'europe',summary:'불가리아의 바초키로 동굴에는 약 4만 5천 년 전 호모 사피엔스의 인골이 남아 있습니다. 동남아시아에서는 이보다 이른 시기의 인골도 보고됐습니다.'},
 {year:-40000,id:'tianyuan-cave',label:'화북과 한반도의 후기 구석기',place:'northeast',summary:'화북 톈위안의 인골과 한반도의 비슷한 시기 석기를 나란히 봅니다.'},
 {year:-23000,id:'yellow-shelf',label:'빙하기 절정 · 서해와 베링 육교',place:'yellow',summary:'바닷물이 낮아지며 오늘날 서해 바닥의 넓은 부분이 드러났습니다. 같은 무렵 시베리아와 알래스카 사이에도 베링 육교가 놓여 있었습니다.'},
 {year:-15000,id:'ice-melt',label:'빙하가 녹고 해안이 움직이다',place:'sahul',summary:'빙하가 녹으면서 전 지구 해수면이 빠르게 높아졌습니다. 사훌, 순다, 서해, 북해의 낮은 평야부터 물에 잠겼습니다.'},
 {year:-12000,id:'lapa-do-santo',label:'아메리카 남쪽에 남은 흔적',place:'south',summary:'브라질 라파두산투에는 약 1만 2천 년 전부터 사람들이 머문 흔적이 남아 있습니다. 아메리카로 건너온 정확한 이동 시기와 경로는 계속 연구 중입니다.'},
 {year:-8000,id:'gosan',label:'해수면 상승과 신석기 정착',place:'yellow',summary:'서해 쪽 해안이 한반도 가까이 물러난 시기입니다. 제주 고산리에는 이 무렵의 신석기 생활 흔적이 남아 있습니다.'},
 {year:-6000,id:'ice-holocene',label:'오늘날에 가까워진 해안선',place:'yellow',summary:'해수면이 오늘날 높이에 가까워지면서 얕은 대륙붕은 대부분 잠겼습니다. 남은 해안 변화는 지역별로 달랐습니다.'}
];
const icePlaces={
 africa:{label:'아프리카·서아시아',lon:35,lat:19,scale:1.2},
 europe:{label:'유럽·지중해',lon:25,lat:40,scale:2.2},
 east:{label:'동아시아',lon:116,lat:43,scale:2.05},
 northeast:{label:'바이칼·아무르·한반도',lon:119,lat:45.5,scale:2.5},
 yellow:{label:'한반도 서해',lon:124,lat:35.3,scale:4.7},
 sunda:{label:'순다 · 동남아시아',lon:109,lat:2,scale:2.9},
 sahul:{label:'사훌 · 호주·뉴기니',lon:133,lat:-14,scale:2.75},
 bering:{label:'베링해협 · 시베리아·알래스카',lon:-169,lat:64,scale:3.45},
 north:{label:'북아메리카 · 화이트샌즈',lon:-112,lat:39,scale:2.2},
 south:{label:'남아메리카 · 라파두산투',lon:-58,lat:-16,scale:2.1},
 patagonia:{label:'파타고니아 · 남대서양',lon:-64,lat:-47,scale:3.2},
 dogger:{label:'북해 · 도거랜드',lon:3,lat:54,scale:5.0}
};

const iceEvents=[
 ['sapiens-dispersal',-50000,'wa','호모 사피엔스, 아프리카 밖으로 확산','trade','약 30만 년 전 아프리카에는 초기 호모 사피엔스가 살았습니다. 서아시아와 동남아시아에는 5만 년 전보다 이른 이동의 흔적도 있습니다. 약 5만 년 전 전후의 넓은 확산은 오늘날 아프리카 밖 여러 인구 집단의 조상과 이어집니다.','약 5만 년 전 전후','dispersal50',[36.8,31.7]],
 ['bacho-k',-45000,'eu','바초키로 동굴의 호모 사피엔스','science','오늘날 불가리아에서 발견된 호모 사피엔스의 인골을 직접 연대 측정했습니다. 당시 유럽에는 네안데르탈인도 살고 있었습니다.','약 4만 6천~4만 3천 년 전','bachokiro',[25.43,42.95]],
 ['tianyuan-cave',-40000,'ea','톈위안 동굴의 호모 사피엔스','science','베이징 남서쪽 동굴에서 호모 사피엔스의 인골이 발견됐습니다. 고대 DNA는 당시 동아시아에 살았던 인구 집단을 살피는 단서입니다.','약 4만 2천~3만 9천 년 전','tianyuan',[115.9,39.68]],
 ['sahul-settlement',-50000,'oc','사훌에 자리 잡은 사람들','society','해수면이 낮았을 때 호주와 뉴기니는 사훌 대륙으로 이어졌습니다. 동남아시아에서 사훌로 가려면 그 사이의 깊은 바다를 여러 차례 건너야 했습니다. 호주 북부 마제드베베의 초기 거주 연대는 약 6만 5천 년 전으로도 보고됐으며 해석에 논쟁이 있습니다.','약 5만 년 전 무렵 · 더 이른 연대도 보고됨','sahul',[132.93,-12.51]],
 ['yellow-shelf',-23000,'kr','서해가 드넓은 육지였을 때','science','빙하기 해수면이 낮아지며 오늘날 서해를 이루는 얕은 대륙붕이 넓게 드러났습니다. 연구자들은 시추한 퇴적층에서 당시 육상·하천 환경을 조사합니다. 지도에서 해안선을 바꿔 같은 자리의 현재 모습을 볼 수 있습니다.','약 2만 3천 년 전 · 빙하기 절정 무렵','yellowsea',[124.25,35.2]],
 ['bering-shelf',-23000,'nam','시베리아와 알래스카를 잇던 베링 육교','science','해수면이 낮아졌을 때 베링해협 일대에 넓은 육지가 드러났습니다. 아메리카로 향한 이동의 중요한 지역이었지만, 그 이후 해안과 내륙 중 어디를 얼마나 일찍 통과했는지는 연구 중입니다. 퇴적물은 약 1만 1천 년 전 이 해역으로 바닷물이 다시 흘러들었음을 보여 줍니다.','약 2만 3천 년 전 · 빙하기 절정 무렵','bering',[-168.5,65.8]],
 ['ice-melt',-15000,'gl','빙하가 녹으며 다시 잠기는 대륙붕','science','마지막 빙하기가 끝나가며 빙상이 줄고 세계 평균 해수면이 빠르게 상승했습니다. 얕은 대륙붕이 물에 잠기면서 지역마다 해안선이 크게 달라졌습니다.','약 1만 5천 년 전 무렵','glacialSea',[139,-10]],
 ['lapa-do-santo',-12000,'and','브라질 라파두산투의 초기 거주지','society','브라질 동부의 바위 그늘에서는 약 1만 2,700~1만 1,700년 전 거주 흔적이 조사됐습니다. 이곳 사람들은 이후 독특한 매장 관습도 남겼습니다.','약 1만 2,700~1만 1,700년 전','lapadosanto',[-44.04,-19.48]],
 ['ice-holocene',-6000,'kr','서해안이 오늘날에 가까워지다','science','마지막 빙하기 이후의 해수면 상승은 홀로세 중기에 크게 둔화했습니다. 서해 주변에서는 퇴적과 침식, 하천과 조석의 영향으로 해안과 갯벌이 계속 달라졌습니다.','기원전 6000년 무렵','yellowsea',[126.35,36.8]]
];

// Dates on the world timeline are rounded. Captions retain the calibrated
// BP ages from each study and distinguish a basin from an excavated point.
const northeastIceSites=[
 ['korea-upper-palaeolithic',-43000,'kr','한반도의 이른 후기 구석기','science','용수재울·송암리·단양 수양개 하진리 등에서 출토된 석기와 방사성탄소 연대는 약 4만 3천~4만 년 전 전환을 가리킵니다. 몽골과 바이칼 동쪽에서도 비슷한 시기 후기 구석기 유적이 확인됩니다. 석기 편년으로 확인되는 것은 사람의 활동 시기와 기술이며, 이동 방향은 연구 중입니다. 지도 점은 단양 일대를 대표합니다.','약 4만 3천~4만 년 전','koreaPalaeolithic',[128.34,36.96],'한반도 후기 구석기','tool'],
 ['salkhit-skull',-34000,'st','몽골 살히트의 호모 사피엔스','science','몽골 동부 살히트에서 발견된 두개골 윗부분을 직접 연대 측정했습니다. 이 인골은 몽골 고원의 후기 구석기 사람을 보여 주는 별도의 표본입니다.','약 3만 4천 년 전','salkhit',[112.36,48.27],'살히트','dna'],
 ['malta-baikal',-24000,'st','바이칼 서쪽 말타 유적의 인골','science','앙가라강 유역 말타의 약 2만 4천 년 전 인골은 이곳 고인류의 유전적 구성이 바이칼과 동북아 전체에 걸쳐 시대마다 달랐음을 살피는 자료입니다. 말타와 연관된 조상 성분은 아메리카 원주민의 형성에도 일부 기여한 것으로 연구됐습니다.','약 2만 4천 년 전','malta',[103.52,52.84],'말타','dna'],
 ['ust-kyakhta',-14000,'st','바이칼 남쪽 우스트캬흐타의 인골','science','바이칼 남쪽 셀렝가강의 후기 구석기 유적에서 나온 치아의 DNA를 분석했습니다. 말타 유적과 수천 년 차이가 나며, 바이칼 일대 인구가 여러 시기에 걸쳐 다양한 집단과 연관됐음을 보여 줍니다.','약 1만 4천 년 전','baikalDna',[106.43,50.59],'우스트캬흐타','dna'],
 ['amur-ancient-dna',-14000,'ea','아무르강 유역에 남은 고대 DNA','science','아무르 유역의 여러 인골을 비교한 연구는 약 1만 4천 년 전부터 지역에서 유전적 연속성이 나타났다고 보고했습니다. 더 이른 표본에는 톈위안과 관련된 조상 성분도 확인됩니다. 지도 점은 하나의 무덤 대신 아무르 유역을 가리킵니다.','약 1만 4천 년 전부터 비교','amurDna',[131.1,48.1],'아무르 유역','dna'],
 ['devils-gate-dna',-5800,'ea','연해주 악마의 문 동굴 인골','science','러시아 연해주의 신석기 동굴에서 약 7700년 전 사람들의 DNA가 분석됐습니다. 조사된 인골은 오늘날 아무르강 하류의 울치족 등과 유전적 유사성을 보입니다. 연해주와 한반도 표본을 비교할 때 중요한 자료입니다.','약 7700년 전 · 기원전 5800년 무렵','primoryeDna',[132.95,44.55],'연해주 동굴','dna'],
 ['korea-neolithic-dna',-4100,'kr','한반도 남해안의 신석기 인골','science','한반도 남해안 신석기 인골을 비교한 연구에서는 약 6000년 전까지 아무르 유역과 관련된 조상 성분이 한반도에 있었던 것으로 추정합니다. 장항·연대도·욕지도 등 표본의 구성이 서로 달라, 한반도 인구 형성을 여러 시기의 교류와 이동으로 살펴볼 수 있습니다. 지도 점은 남해안 표본 지역을 대표합니다.','기원전 4100년 무렵 · 일부 표본 기준','koreaNeolithicDna',[128.3,34.77],'한반도 남해안','dna']
];
const northeastIceStops=[
 {year:-40000,id:'korea-upper-palaeolithic',label:'한반도와 화북의 후기 구석기',summary:'한반도 석기와 약 4만 년 전 톈위안 인골을 비교합니다.'},
 {year:-34000,id:'salkhit-skull',label:'몽골의 살히트 인골',summary:'화북과 한반도에 더해 몽골 고원의 인골을 봅니다.'},
 {year:-24000,id:'malta-baikal',label:'바이칼 서쪽의 말타',summary:'빙하기 절정 무렵의 바이칼과 한반도 서해를 함께 봅니다.'},
 {year:-14000,id:'ust-kyakhta',label:'바이칼 남쪽과 아무르강',summary:'빙하기가 끝나갈 때 두 곳의 고대 DNA 자료를 비교합니다.'},
 {year:-5800,id:'devils-gate-dna',label:'연해주의 신석기 인골',summary:'연해주 동굴에서 확인된 수렵·채집인의 DNA를 살펴봅니다.'},
 {year:-4100,id:'korea-neolithic-dna',label:'한반도 남해안의 신석기 인골',summary:'아무르 유역과 관련된 조상 성분이 보고된 한반도 표본을 봅니다.'}
];
for(const [id,year,region,title,topic,detail,date,source,coordinates] of [...iceEvents,...northeastIceSites]){
 events.push({id,year,region,title,topic,detail,date,source});
 places[id]=coordinates;
}
events.sort((a,b)=>a.year-b.year);

const iceRoutes=[
 {year:-50000,id:'sapiens-dispersal',points:[[27,1],[34,10],[37,20],[34,30],[37,34]]},
 {year:-50000,id:'sahul-settlement',points:[[37,34],[53,30],[70,24],[88,21],[99,15],[105,4],[117,-4],[128,-6],[133,-12.5]]},
 {year:-45000,id:'bacho-k',points:[[37,34],[32,38],[25.43,42.95]]},
 {year:-40000,id:'tianyuan-cave',points:[[53,30],[68,42],[87,44],[102,43],[115.9,39.68]]},
 {year:-23000,id:'white',points:[[152,63],[173,65],[-165,63],[-146,58],[-131,49],[-119,39],[-106.2,32.8]]},
 {year:-12000,id:'lapa-do-santo',points:[[-106.2,32.8],[-96,18],[-82,10],[-73,2],[-57,-9],[-44.04,-19.48]]}
];
const icePoints=[
 [-50000,'sapiens-dispersal','아프리카 밖으로'],
 [-50000,'sahul-settlement','사훌'],
 [-45000,'bacho-k','바초키로'],
 [-40000,'tianyuan-cave','톈위안'],
 [-23000,'bering-shelf','베링 육교 일대'],
 [-23000,'white','화이트샌즈'],
 [-12000,'lapa-do-santo','라파두산투']
];
const iceGeography=[
 ['yellow',[123.5,34.8],'서해 대륙붕','yellow-shelf'],
 ['sunda',[107.2,1.6],'순다 대륙붕','sahul-settlement'],
 ['dogger',[3.1,54.5],'도거랜드 일대',null]
];
const iceEndYear=-6000;
const northeastIceEndYear=-4000;
const northeastConnections={
  evidence:[
   {from:-14000,id:'amur-ancient-dna',points:[[106.43,50.59],[131.1,48.1]]},
   {from:-5800,id:'devils-gate-dna',points:[[131.1,48.1],[133,46.4],[132.95,44.55]]},
   {from:-4100,id:'korea-neolithic-dna',points:[[131.1,48.1],[128.3,34.77]]}
  ],
  hypothesis:{id:'korea-neolithic-dna',points:[[108,53],[115,49],[122.7,44.5],[127.1,40.6],[128,36.5]]}
};
function isIceYear(year,end=iceEndYear){return year>=startYear&&year<=end;}
function iceSeaLevel(year){
 // The age labels on this part of the atlas are rounded to millennia.
 // NOAA's late-Holocene stack has a several-metre offset, so the map tops out at present level.
 // Older labels are rounded BP ages. Later chapters use calendar BCE dates
 // (BP is measured from 1950). Blend over the transition between these scales.
 const ageBeforeDating=-year;
 const calendarWeight=Math.min(1,Math.max(0,(year+14000)/6000));
 const age=Math.min(50,(ageBeforeDating+1949*calendarWeight)/1000);
 const lower=Math.floor(age),upper=Math.ceil(age);
 return Math.min(0,seaLevelByMillennium[lower]+(age-lower)*(seaLevelByMillennium[upper]-seaLevelByMillennium[lower]));
}
