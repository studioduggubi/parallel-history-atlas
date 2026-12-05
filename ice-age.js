Object.assign(sources,{
 dispersal50:['Nature · 호모 사피엔스의 아프리카 밖 확산','https://doi.org/10.1038/s41586-025-09154-0'],
 levantsapiens:['Science · 미슬리야 동굴의 초기 호모 사피엔스','https://doi.org/10.1126/science.aap8369'],
 bachokiro:['Nature · 바초키로 동굴의 호모 사피엔스','https://www.nature.com/articles/s41586-020-2259-z'],
 tianyuan:['PNAS · 톈위안 동굴의 인골과 고대 DNA','https://doi.org/10.1073/pnas.1221359110'],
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
 {year:-40000,id:'tianyuan-cave',label:'동아시아의 인골과 사훌의 사람들',place:'east',summary:'중국 톈위안 동굴에서는 약 4만 년 전 인골이 확인됐습니다. 호주·뉴기니를 이룬 사훌에는 이 시기보다 앞서 사람들이 자리 잡았습니다.'},
 {year:-23000,id:'yellow-shelf',label:'빙하기 절정 · 서해와 베링 육교',place:'yellow',summary:'바닷물이 낮아지며 오늘날 서해 바닥의 넓은 부분이 드러났습니다. 같은 무렵 시베리아와 알래스카 사이에도 베링 육교가 놓여 있었습니다.'},
 {year:-15000,id:'ice-melt',label:'빙하가 녹고 해안이 움직이다',place:'sahul',summary:'빙하가 녹으면서 전 지구 해수면이 빠르게 높아졌습니다. 사훌, 순다, 서해, 북해의 낮은 평야부터 물에 잠겼습니다.'},
 {year:-12000,id:'lapa-do-santo',label:'아메리카 남쪽에 남은 흔적',place:'south',summary:'브라질 라파두산투에는 약 1만 2천 년 전부터 사람들이 머문 흔적이 남아 있습니다. 아메리카로 건너온 정확한 이동 시기와 경로는 계속 연구 중입니다.'},
 {year:-8000,id:'gosan',label:'해수면 상승과 신석기 정착',place:'yellow',summary:'서해 쪽 해안이 한반도 가까이 물러난 시기입니다. 제주 고산리에는 이 무렵의 신석기 생활 흔적이 남아 있습니다.'},
 {year:-6000,id:'ice-holocene',label:'오늘날에 가까워진 해안선',place:'yellow',summary:'해수면이 오늘날 높이에 가까워지면서 얕은 대륙붕은 대부분 잠겼습니다. 남은 해안 변화는 지역별로 달랐습니다.'}
];
const icePlaces={
 africa:{label:'아프리카·서아시아',lon:35,lat:19,scale:1.2},
 europe:{label:'유럽·지중해',lon:25,lat:40,scale:2.2},
 east:{label:'동아시아',lon:112,lat:33,scale:2.15},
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
for(const [id,year,region,title,topic,detail,date,source,coordinates] of iceEvents){
 events.push({id,year,region,title,topic,detail,date,source});
 places[id]=coordinates;
}
events.sort((a,b)=>a.year-b.year);

const iceRoutes=[
 {year:-50000,id:'sapiens-dispersal',points:[[27,1],[34,10],[37,20],[34,30],[37,34]]},
 {year:-50000,id:'sahul-settlement',points:[[37,34],[53,30],[70,24],[88,21],[99,15],[105,4],[117,-4],[128,-6],[133,-12.5]]},
 {year:-45000,id:'bacho-k',points:[[37,34],[32,38],[25.43,42.95]]},
 {year:-40000,id:'tianyuan-cave',points:[[53,30],[68,42],[87,44],[102,43],[115.9,39.68]]},
 {year:-23000,id:'white',points:[[115.9,39.68],[131,53],[152,63],[173,65],[-165,63],[-146,58],[-131,49],[-119,39],[-106.2,32.8]]},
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
function isIceYear(year){return year>=startYear&&year<=iceEndYear;}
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
