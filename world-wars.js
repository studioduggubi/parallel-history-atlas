const warCampaigns={
 '1':{name:'제1차 세계대전',start:1914,end:1919,defaultYear:1914,source:'warNam'},
 '2':{name:'제2차 세계대전',start:1939,end:1946,defaultYear:1939,source:'warUshmm'}
};
const warTheaters={
 europe:{label:'유럽',camera:[17,49,2.95]},
 africa:{label:'중동·아프리카',camera:[30,21,2.2]},
 pacific:{label:'아시아·태평양',camera:[133,20,1.9]}
};
Object.assign(sources,{
 warNam:['영국 국립육군박물관 · 제1차 세계대전','https://www.nam.ac.uk/explore/first-world-war'],
 warIwm:['영국 제국전쟁박물관 · 제1차 세계대전','https://www.iwm.org.uk/history/first-world-war'],
 warChristmas:['영국 제국전쟁박물관 · 1914년 크리스마스 휴전','https://www.iwm.org.uk/history/the-real-story-of-the-christmas-truce'],
 warUshmm:['미국 홀로코스트 기념박물관 · 제2차 세계대전 지도','https://encyclopedia.ushmm.org/content/en/gallery/world-war-ii-maps'],
 warPoland:['미국 홀로코스트 기념박물관 · 독소 협정 이후의 동유럽','https://encyclopedia.ushmm.org/content/en/map/eastern-europe-after-the-german-soviet-pact-1939-1940'],
 warNazi:['미국 홀로코스트 기념박물관 · 독일의 점령 지도','https://encyclopedia.ushmm.org/content/en/gallery/german-occupation-maps'],
 warEast:['미국 홀로코스트 기념박물관 · 동부전선','https://encyclopedia.ushmm.org/content/en/article/world-war-ii-in-eastern-europe-1942-1945'],
 warArmy:['미 육군 군사사센터 · 유럽·아프리카·중동 전역','https://history.army.mil/Research/Reference-Topics/Army-Campaigns/Brief-Summaries/World-War-II/World-War-II-European-African-Middle-Eastern-Theater/'],
 warPacific:['미 육군 군사사센터 · 태평양과 인접 전역','https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/C%20Img/campaigns-wwii/pdf/7.pdf#page=41'],
 warMidway:['미 해군 역사유산사령부 · 미드웨이','https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1942/midway.html'],
 warIwo:['미 해군 역사유산사령부 · 이오지마','https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1945/battle-of-iwo-jima.html'],
 warRhineland:['미 육군 군사사센터 · 1944년 말 서부전선과 라인란트','https://history.army.mil/portals/143/Images/Publications/catalog/72-25.pdf#page=32'],
 warGermanyOccupation:['미 육군 군사사센터 · 독일 점령 1944~1946','https://history.army.mil/Publications/Publications-Catalog/US-Army-in-the-Occupation-of-Germany/'],
 warKorea:['미 국무부 외교문서 · 38선과 한반도 진주','https://history.state.gov/historicaldocuments/frus1945v06/d776'],
 warTokyo:['미 국무부 외교문서 · 극동국제군사재판','https://history.state.gov/historicaldocuments/frus1946v08/d306'],
 warOccupation:['미 국무부 역사실 · 일본 점령과 재건','https://history.state.gov/milestones/1945-1952/japan-reconstruction'],
 warNuremberg:['미국 홀로코스트 기념박물관 · 국제군사재판','https://encyclopedia.ushmm.org/content/en/article/the-nuremberg-trials']
});
const warRecords=[
 ['war-marne',1914,'eu','마른 전투와 참호전','독일군의 프랑스 진격이 마른강 일대에서 멈췄습니다. 이후 북해부터 스위스 쪽까지 참호가 이어지며 서부전선이 굳어졌습니다.','9월','warNam',[3.42,49.03]],
 ['war-christmas',1914,'eu','참호 사이의 크리스마스 휴전','서부전선 일부 구간에서 병사들이 자발적으로 사격을 멈추고 참호 밖에서 만났습니다. 휴전은 군 전체에 일괄 적용되지 않았습니다.','12월','warChristmas',[2.90,50.80]],
 ['war-tsingtao',1914,'ea','칭다오의 독일 조차지가 일본군에 함락','일본은 영국과 함께 독일의 칭다오 거점을 공격했습니다. 유럽의 전쟁이 산둥과 태평양의 독일령에도 영향을 줬습니다.','11월','warNam',[120.32,36.06]],
 ['war-gallipoli',1915,'an','갈리폴리 전역','연합군이 다르다넬스 해협을 확보하려 갈리폴리반도에 상륙했습니다. 오스만군과 대치한 뒤 1916년 초 철수를 마쳤습니다.','1915~1916년','warIwm',[26.28,40.26]],
 ['war-gorlice',1915,'eu','동부전선과 바르샤바 점령','독일군과 오스트리아·헝가리군은 고를리체 방면에서 공세를 벌였습니다. 러시아군 후퇴로 바르샤바 등 폴란드의 여러 도시가 점령됐습니다.','5~8월','warNam',[21.01,52.23]],
 ['war-somme',1916,'eu','솜 전투','프랑스 북부에서 영국군과 프랑스군이 독일군에 맞서 공세를 벌였습니다. 수개월에 걸친 전투로 양측에 막대한 희생이 발생했습니다.','7~11월','warNam',[2.72,50.01]],
 ['war-verdun',1916,'eu','베르됭 전투','프랑스군은 독일군의 공격에 맞서 베르됭 일대를 방어했습니다. 장기간 이어진 소모전은 프랑스 전쟁 기억의 중심이 됐습니다.','2~12월','warNam',[5.40,49.16]],
 ['war-kut',1916,'wa','쿠트에서 영국·인도군이 항복','티그리스강의 쿠트에서 포위된 영국·인도군이 오스만군에 항복했습니다. 이듬해 영국군은 다시 진격해 바그다드를 점령했습니다.','4월','warNam',[45.82,32.51]],
 ['war-east-africa',1917,'af','동아프리카의 전쟁이 모잠비크로 이어지다','독일령 동아프리카에서 밀려난 독일군은 포르투갈령 모잠비크로 넘어갔습니다. 아프리카 병사와 운반 인력이 대규모로 동원됐습니다.','11월','warNam',[38.35,-11.42]],
 ['war-brest',1918,'eu','브레스트리토프스크 조약','볼셰비키 정부가 독일 등과 강화해 전쟁에서 이탈했습니다. 조약으로 러시아가 지배하던 서쪽 지역의 정치 질서가 바뀌었습니다.','3월','warNam',[23.69,52.08]],
 ['war-armistice',1918,'eu','콩피에뉴 휴전','11월 11일 독일과 연합국의 휴전이 발효됐습니다. 이보다 앞서 불가리아, 오스만, 오스트리아·헝가리도 각각 휴전에 들어갔습니다.','11월 11일','warNam',[2.91,49.43]],
 ['war-versailles',1919,'eu','베르사유 조약과 전후 지도','승전국과 독일이 베르사유 조약을 체결했습니다. 독일의 유럽 영토와 해외 식민지 처분이 정해졌고, 다른 조약들도 중부유럽과 중동의 경계를 바꿨습니다.','6월 28일','warNam',[2.12,48.80]],
 ['war-poland',1939,'eu','폴란드를 침공한 독일과 소련','9월 1일 독일군이, 17일에는 소련군이 폴란드를 침공했습니다. 폴란드의 여러 지역이 두 나라에 점령됐습니다.','9월','warPoland',[21.01,52.23]],
 ['war-winter',1939,'eu','핀란드와 소련의 겨울전쟁','소련은 11월 핀란드를 침공했습니다. 핀란드는 이듬해 강화 조약에서 카렐리야 일부 등을 양도했습니다.','1939년 11월~1940년 3월','warUshmm',[29.17,60.70]],
 ['war-britain',1940,'eu','영국 본토 항공전','프랑스가 패전한 뒤 독일 공군은 영국을 공격했습니다. 영국은 본토 방공을 유지했고 독일의 상륙 계획은 실행되지 않았습니다.','7~10월','warUshmm',[0.44,51.03]],
 ['war-barbarossa',1941,'eu','독일군의 소련 침공','독일과 동맹군은 6월 소련을 침공해 발트해에서 흑해에 이르는 전역으로 진격했습니다. 점령지에서는 유대인 등 민간인을 대상으로 한 대규모 학살이 벌어졌습니다.','6월 22일','warEast',[28.13,53.67]],
 ['war-north-africa',1942,'af','엘알라메인과 북아프리카 상륙','영국군이 이집트의 엘알라메인에서 추축군의 진격을 막았습니다. 연합군은 그해 11월 모로코와 알제리에도 상륙하며 전세를 바꿨습니다.','10~11월','warArmy',[28.95,30.83]],
 ['war-midway',1942,'oc','미드웨이 해전','미 해군이 미드웨이 인근에서 일본 항공모함 네 척을 격침했습니다. 이후 과달카날을 비롯한 태평양 전역에서 양측의 전투가 이어졌습니다.','6월 4~7일','warMidway',[-177.36,28.20]],
 ['war-singapore',1942,'se','싱가포르 함락','일본군이 말라야반도를 따라 진격해 싱가포르를 점령했습니다. 같은 해 필리핀과 네덜란드령 동인도 대부분도 일본군의 수중에 들어갔습니다.','2월 15일','warPacific',[103.85,1.29]],
 ['war-stalingrad',1943,'eu','스탈린그라드 전투의 끝','포위된 독일군이 1943년 2월 항복했습니다. 이후 소련군은 동부전선에서 점차 주도권을 잡았고, 도시에는 막대한 피해가 남았습니다.','1942년 8월~1943년 2월','warEast',[44.51,48.71]],
 ['war-sicily',1943,'eu','시칠리아 상륙과 이탈리아의 휴전','북아프리카의 추축군이 항복한 뒤 연합군은 시칠리아에 상륙했습니다. 이탈리아 정부가 휴전에 들어가자 독일군은 이탈리아 중·북부를 점령했습니다.','7~9월','warArmy',[14.30,37.09]],
 ['war-guadalcanal',1943,'oc','과달카날에서 일본군 철수','1942년부터 계속된 전투 끝에 일본군이 과달카날에서 철수했습니다. 연합군은 솔로몬제도의 주요 거점을 확보했습니다.','2월','warPacific',[160.03,-9.43]],
 ['war-normandy',1944,'eu','노르망디 상륙','6월 6일 연합군이 프랑스 북서부 노르망디 해안에 상륙했습니다. 교두보를 넓힌 뒤 8월 파리가 해방됐습니다.','6월 6일','warArmy',[-0.85,49.37]],
 ['war-bagration',1944,'eu','바그라티온 작전과 민스크 탈환','소련군의 대규모 공세로 독일군은 벨라루스 일대에서 크게 후퇴했습니다. 민스크 탈환 뒤 전선은 폴란드 쪽으로 이동했습니다.','6~8월','warEast',[27.56,53.90]],
 ['war-leyte',1944,'se','레이테 상륙과 필리핀 전역','미군이 필리핀 레이테섬에 상륙했습니다. 이어진 레이테만 해전에서 일본 해군은 큰 손실을 입었습니다.','10월','warPacific',[125.31,10.83]],
 ['war-auschwitz',1945,'eu','아우슈비츠 해방','소련군이 아우슈비츠 수용소 단지에 도착했습니다. 나치 독일이 운영한 이곳은 유대인을 비롯한 수많은 희생자가 살해된 학살의 현장입니다.','1월 27일','warUshmm',[19.20,50.03]],
 ['war-berlin',1945,'eu','베를린 함락과 독일 항복','소련군이 베를린을 점령했고, 독일의 무조건 항복은 유럽에서 5월 8일 발효됐습니다. 이후 연합국이 독일을 분할 점령했습니다.','5월','warEast',[13.41,52.52]],
 ['war-iwo-jima',1945,'jp','이오지마 전투','미군이 도쿄 남쪽의 이오지마에 상륙했고 일본군은 섬에서 저항했습니다. 전투는 2월부터 3월까지 이어졌습니다.','2~3월','warIwo',[141.32,24.76]],
 ['war-kobe',1945,'jp','고베 공습과 도시 민간인','1945년 미군의 소이탄 공습으로 고베의 시가지와 민간인 생활이 큰 피해를 입었습니다. 일본 여러 도시에서 대규모 공습이 이어졌습니다.','1945년','warPacific',[135.20,34.69]],
 ['war-surrender',1945,'jp','일본 항복과 태평양 전쟁 종전','원폭 투하와 소련의 참전 뒤 일본은 8월 15일 항복 수용을 공표했고 9월 2일 항복 문서에 서명했습니다. 한반도는 식민 지배에서 벗어났습니다.','8~9월','warOccupation',[139.78,35.30]],
 ['war-nuremberg',1946,'eu','뉘른베르크 국제군사재판 판결','국제군사재판소는 나치 독일 주요 지도자들에게 전쟁범죄와 반인도적 범죄 등에 대한 판결을 내렸습니다. 재판은 1945년 말 시작됐습니다.','9~10월','warNuremberg',[11.04,49.45]],
 ['war-tokyo-trial',1946,'jp','도쿄재판 시작','극동국제군사재판이 도쿄에서 시작됐습니다. 일본은 이 시기 연합국의 점령 아래 있었고, 정치와 법제 개편이 진행됐습니다.','5월','warTokyo',[139.73,35.69]]
];
for(const [id,year,region,title,detail,date,source,geo] of warRecords){
 events.push({id,year,region,title,topic:'war',detail,date:date.startsWith(String(year))?date:year+'년 '+date,source});
 places[id]=geo;
}
events.sort((a,b)=>a.year-b.year);

const warYears={
 1914:['동맹국과 협상국이 참전하다',['war-marne','war-christmas','war-tsingtao']],
 1915:['동부전선과 오스만 전선',['war-gorlice','war-gallipoli']],
 1916:['서부의 소모전과 티그리스강',['war-somme','war-verdun','war-kut']],
 1917:['서부전선 재편과 제국의 전쟁',['westernfront1917','aqaba1917','war-east-africa','rus']],
 1918:['러시아의 이탈과 독일의 휴전',['war-brest','war-armistice']],
 1919:['조약이 바꾼 전후 세계',['war-versailles','march']],
 1939:['폴란드 분할 점령과 겨울전쟁',['war-poland','war-winter','ww2']],
 1940:['서유럽 점령과 영국의 방어',['dunkirk-evacuation','war-britain']],
 1941:['독소전과 태평양 전쟁',['war-barbarossa','krakow1941','pearl']],
 1942:['태평양·북아프리카의 전환점',['war-north-africa','war-midway','war-singapore']],
 1943:['동부전선과 지중해의 반격',['war-stalingrad','war-sicily','war-guadalcanal']],
 1944:['노르망디·벨라루스·필리핀',['war-normandy','war-bagration','war-leyte']],
 1945:['독일과 일본의 항복',['war-berlin','war-auschwitz','war-iwo-jima','war-kobe','war-surrender','lib']],
 1946:['점령 통치와 전범 재판',['war-nuremberg','war-tokyo-trial']]
};
Object.assign(places,{pearl:[-157.95,21.36]});
