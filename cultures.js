// Branches trace selected relationships. Positions and line styles do not represent territory.
const relations = {
  exchange:['교류·전파','#237b73'],
  split:['분기·재편','#9a5a2d'],
  conflict:['정복·강제 이동','#993d52'],
  continuity:['문화의 지속','#446295']
};
Object.assign(sources, {
  xiongnu:['Science Advances · 흉노 제국의 고대 DNA와 지역 사회','https://doi.org/10.1126/sciadv.adf3904'],
  xiongnuHistory:['Encyclopaedia Iranica · 흉노의 형성과 분립','https://www.iranicaonline.org/articles/xiongnu/'],
  formerZhao:['케임브리지 중국사 · 오호십육국','https://www.cambridge.org/core/books/cambridge-history-of-china/sixteen-kingdoms/EFA116423191EA9A0895B1BCEDD6B063'],
  xiongnuHuns:['PNAS · 흉노와 유럽 훈족 시기 인골의 유전적 연결','https://doi.org/10.1073/pnas.2418485122'],
  imperialRome:['메트로폴리탄 미술관 · 로마 제국','https://www.metmuseum.org/essays/the-roman-empire-27-b-c-393-a-d'],
  sahelEmpires:['메트로폴리탄 미술관 · 사헬의 예술과 제국들','https://www.metmuseum.org/exhibitions/sahel-art-empire-sahara'],
  vilcabamba:['Journal of Latin American Studies · 1572년 빌카밤바','https://doi.org/10.1017/S0022216X00011147'],
  classicMaya:['메트로폴리탄 미술관 · 고전기와 후기 마야의 조각','https://www.metmuseum.org/essays/ancient-maya-sculpture'],
  petenItza:['American Antiquity · 페텐이차호와 이차 마야의 수도','https://doi.org/10.2307/280599'],
  tenochtitlan:['멕시코 국립인류학역사연구소 · 테노치티틀란과 삼국동맹','https://lugares.inah.gob.mx/es/node/4833'],
  strait:['국사편찬위원회 · 한반도와 열도의 교섭','https://contents.history.go.kr/front/km/view.do?levelId=km_030_0030_0020_0020'],
  buddhism:['국사편찬위원회 · 일본의 불교 전수','https://contents.history.go.kr/front/nh/print.do?levelId=nh_008_0080_0020&whereStr='],
  seljuq:['메트로폴리탄 미술관 · 아나톨리아의 셀주크','https://www.metmuseum.org/essays/the-art-of-the-seljuq-period-in-anatolia-1081-1307'],
  khans:['메트로폴리탄 미술관 · 칭기즈 칸의 유산','https://www.metmuseum.org/essays/the-legacy-of-genghis-khan'],
  orkhon:['유네스코 · 오르혼 계곡 문화경관','https://whc.unesco.org/en/list/1081/'],
  slavery:['유네스코 · 노예제 연구와 기억','https://www.unesco.org/en/routes-enslaved-peoples'],
  cusco:['유네스코 · 쿠스코','https://whc.unesco.org/en/list/273/'],
  cahokia:['유네스코 · 카호키아 토루 유적','https://whc.unesco.org/en/list/198/'],
  maya:['유네스코 · 티칼 국립공원','https://whc.unesco.org/en/list/64/'],
  andes:['유네스코 · 카팍냔, 안데스 도로망','https://whc.unesco.org/en/list/1459/'],
  byz:['메트로폴리탄 미술관 · 비잔티움','https://www.metmuseum.org/essays/byzantium-ca-330-1453'],
  atlantic:['스미스소니언 · 대서양 노예무역','https://nmaahc.si.edu/explore/exhibitions/slavery-and-freedom'],
  japan:['메트로폴리탄 미술관 · 일본 열도의 시대별 연표','https://www.metmuseum.org/toah/chronology']
});
const additional = [
 ['dongs',384,'kr','백제 왕실의 불교 수용','society','동진에서 승려 마라난타가 와 백제 왕실의 환대를 받았다고 전합니다. 대륙의 불교가 한반도와 열도로 이어지는 경로의 하나입니다.',null,'strait'],
 ['gaya-wa',450,'kr','가야와 왜의 해협 교류','trade','낙동강 하구와 일본 열도에서는 철제 무기·갑옷과 토기 등으로 서로의 교류를 읽을 수 있습니다. 정치체마다 교류의 시기와 방식에는 차이가 있었습니다.','4~6세기','strait'],
 ['buddha-wa',552,'ea','백제 불교가 왜에 전해지다','society','백제 성왕이 왜 왕실에 불상과 경전을 보냈다는 기록이 있습니다. 538년설과 552년설이 전하며, 개인과 이주민을 통한 전파도 있었습니다.','538년·552년설','buddhism'],
 ['hyeja',595,'ea','혜자·혜총과 열도의 불교','knowledge','고구려 승려 혜자와 백제 승려 혜총이 열도에서 활동했습니다. 사원 건축과 불교 교학은 여러 경로를 통해 정착했습니다.',null,'buddhism'],
 ['baekgang',663,'kr','백강 전투와 유민의 이동','war','백제 부흥군을 도우러 온 왜군이 나당 연합군에 패했습니다. 백제 유민의 열도 이주도 이어졌습니다. 교류가 이때 끊긴 것은 아닙니다.',null,'strait'],
 ['bal-jp',727,'kr','발해의 첫 일본 사절','trade','발해는 대륙과 열도를 잇는 외교·교역에 참여했습니다. 발해와 일본의 사신 왕래는 이후에도 이어졌습니다.',null,'old'],
 ['byz',330,'eu','콘스탄티노폴리스의 새 수도','state','콘스탄티누스는 보스포루스 해협의 새 수도를 봉헌했습니다. 동로마 제국은 서방의 황제권이 사라진 뒤에도 이어졌습니다.',null,'byz'],
 ['rome476',476,'eu','서로마 황제권의 종말','state','오도아케르가 로물루스 아우구스툴루스를 폐위했습니다. 서로마 황제권의 종점을 표시할 때 흔히 쓰이는 연대이며, 로마법과 기독교 공동체 등은 지속됐습니다.'],
 ['andalus',711,'wa','알안달루스의 형성','state','이베리아반도로 건너온 무슬림 군대의 정복 뒤 알안달루스가 형성되었습니다. 이후 수세기 동안 정치 질서와 종교 공동체가 바뀌며 공존과 갈등이 이어졌습니다.'],
 ['kyiv',988,'eu','키이우 루스의 기독교 수용','society','블라디미르가 비잔티움 계통의 기독교를 받아들인 시기로 전해집니다. 전례와 문자의 확산은 여러 세대에 걸쳐 진행됐습니다.','988년 (전통 연대)','byz'],
 ['turk',552,'st','돌궐 카간국 성립','state','부민 카간이 유연을 무너뜨리고 초원에 새 정치 질서를 세웠습니다. 이후 동·서로 갈라졌고, 서로 다른 튀르크어 사용 집단의 역사가 여러 방향으로 전개되었습니다.',null,'orkhon'],
 ['turksplit',603,'st','동·서 돌궐의 분립','state','돌궐 지배층의 권력 다툼 속에서 동쪽과 서쪽 카간국이 따로 전개되었습니다. 이 분류의 시점과 정치 관계는 사료와 시대에 따라 달라집니다.','6세기 말~7세기 초','orkhon'],
 ['orkhon',732,'st','오르혼 비문','knowledge','퀼 테긴을 기리는 비문이 초원에 세워졌습니다. 고대 튀르크어와 카간국의 정치적 기억을 남긴 자료입니다.',null,'orkhon'],
 ['uyghur',744,'st','위구르 카간국 성립','state','위구르가 초원의 주도권을 차지했습니다. 뒤에 초원 정권이 무너진 뒤에도 여러 위구르 집단은 다른 지역에서 정치체와 문화를 이어 갔습니다.',null,'orkhon'],
 ['manzi',1071,'wa','만지케르트 전투','war','셀주크가 비잔티움군에 승리했습니다. 전투와 이후의 정착은 아나톨리아에서 튀르크어권과 기존 문화가 만나는 계기가 되었습니다.',null,'seljuq'],
 ['rum',1080,'wa','룸 셀주크의 형성','state','셀주크 계열 정권이 아나톨리아에 뿌리를 내렸습니다. 그곳의 건축과 예술에는 이란·중앙아시아와 비잔티움·아르메니아 전통이 얽혀 있습니다.','11세기 말','seljuq'],
 ['ottoman-rise',1300,'wa','오스만 세력의 성장','state','북서 아나톨리아의 여러 변경 세력 가운데 오스만 가문이 성장했습니다. 룸 셀주크와 오스만은 별개의 왕조입니다.','1300년 무렵','seljuq'],
 ['chag',1227,'st','차가타이 울루스','state','칭기즈 칸의 아들 차가타이 계열의 영지가 중앙아시아에 자리 잡았습니다. 뒤에 지역별 정치 질서가 달라졌습니다.','13세기 전반','khans'],
 ['horde',1240,'st','주치 울루스의 서쪽 팽창','war','바투 등의 원정 이후 금장 칸국으로도 불리는 정치체가 볼가 유역과 서부 초원에 자리 잡았습니다.','13세기 중엽','khans'],
 ['il',1256,'wa','일한국의 성립','state','훌라구가 이란을 중심으로 정치체를 세웠습니다. 몽골계 지배 아래 이란의 도시 문화와 동아시아 미술 양식이 교류했습니다.',null,'khans'],
 ['bagfall',1258,'wa','몽골군의 바그다드 함락','war','훌라구가 바그다드를 점령하면서 그곳의 아바스 왕조가 끝났습니다. 이후에도 이슬람 지식과 문화는 여러 지역에서 이어졌습니다.',null,'khans'],
 ['northern',1368,'st','원 조정의 북쪽 이동','state','명이 대도를 점령한 뒤 원의 황실과 세력이 북쪽으로 이동했습니다. 중국에서 원의 지배가 끝난 뒤에도 몽골 초원의 정치사는 계속됐습니다.',null,'khans'],
 ['maya-site',300,'am','고전기 마야의 도시 네트워크','state','티칼과 여러 마야 도시국가는 각자의 왕조를 세우고 협력과 전쟁을 반복했습니다. 석비와 달력 기록은 이 역사를 복원하는 단서입니다.','3세기 이후','maya'],
 ['tawan',1450,'am','잉카의 안데스 도로망','trade','카팍냔은 안데스 산맥과 여러 생태 지역을 잇는 도로·교량·거점의 체계였습니다. 잉카 이전부터 있던 길도 확장해 이용했습니다.','15세기 이후','andes'],
 ['cuscofall',1533,'am','쿠스코 점령','war','스페인 세력이 잉카의 수도를 점령했습니다. 잉카계 정치 세력은 빌카밤바 등에서 계속 저항했고 안데스 공동체와 언어도 이어졌습니다.',null,'cusco'],
 ['atlantic',1650,'af','대서양 노예무역의 확대','trade','유럽 제국과 식민지 농장 경제가 성장하면서 아프리카인들이 노예로 팔려 대서양을 강제로 건넜습니다. 카리브해와 아메리카에서 아프리카 디아스포라 문화가 형성됐습니다.','16~19세기','slavery'],
 ['hidden',1789,'am','식민지 아래 이어진 안데스의 삶','society','식민 통치와 종교적 압력에도 안데스의 여러 공동체와 케추아어·아이마라어가 이어졌습니다. 새로운 제도와 신앙이 기존 관습과 결합하기도 했습니다.','식민 시대','andes']
];
events.push(...additional.map(([id,year,region,title,topic,detail,date,source])=>({id,year,region,title,topic,detail,date,source:source||'world'})));
events.find(e=>e.id==='mongol').region='st';
events.find(e=>e.id==='cahokia').source='cahokia';
events.sort((a,b)=>a.year-b.year);

const cultureLanes = [
 ['kr','한국사','#244e3e','한반도와 주변'],
 ['ea','동아시아 대륙','#9a4a35','황허·장강과 대륙 왕조'],
 ['jp','일본 열도','#3f7162','왜·열도 왕권·해협'],
 ['st','유라시아 초원','#76503c','돌궐·위구르·몽골'],
 ['sa','남아시아','#775789','인더스·갠지스·인도양'],
 ['se','동남아 해륙 교역권','#2e7375','자바·메콩·말라카'],
 ['wa','서아시아·이슬람권','#80551f','이란·아라비아·아나톨리아'],
 ['eu','유럽·지중해','#476184','로마·동서 기독교권'],
 ['af','아프리카 교역권','#755e31','나일·홍해·사하라·대서양'],
 ['mes','메소아메리카','#a04069','올메카·마야·멕시코 중앙고원'],
 ['and','안데스','#825534','쿠스코·안데스 고원'],
 ['nam','북아메리카·대서양','#79517a','미시시피·카리브·대서양'],
 ['oc','태평양·오세아니아','#3d6e4b','섬과 바닷길'],
 ['gl','국제 질서','#5c6670','여러 문화권이 만난 사건']
];
const laneOverrides = {
 japan:['nara','edo','meiji','pearl','fuku','buddha-wa','hyeja'],
 mes:['olmec','teo','maya','maya-site','aztec','azfall','mexico'],
 and:['inca','tawan','cuscofall','hidden']
};
for (const event of events) {
 if (laneOverrides.japan.includes(event.id)) event.region='jp';
 else if (laneOverrides.mes.includes(event.id)) event.region='mes';
 else if (laneOverrides.and.includes(event.id)) event.region='and';
 else if(event.region==='am') event.region='nam';
}
const lineage = [
 { title:'한반도와 일본 열도', subtitle:'해협을 건넌 사람들, 서로 다른 정치 질서', eras:[1,2], lead:'삼국·가야와 왜는 외교·교역·이주로 긴밀하게 연결됐습니다. 7세기 전쟁과 재편 뒤에도 발해와 일본, 신라와 일본의 교류가 이어졌습니다.', columns:[['gog','dongs','gaya-wa'],['hyeja','buddha-wa'],['baekgang','tangwar','nara','bal-jp']], links:[[0,0,1,0,'exchange'],[0,1,1,1,'exchange'],[0,2,1,1,'exchange'],[1,1,2,0,'conflict'],[2,0,2,1,'split'],[1,0,2,2,'continuity'],[2,2,2,3,'exchange']] },
 { title:'초원의 튀르크어권', subtitle:'돌궐에서 아나톨리아까지, 이주와 언어의 여러 경로', eras:[1,2,3,4,5,7], lead:'돌궐은 고대 초원의 정치체입니다. 훗날 오구즈계 셀주크는 서쪽으로 이동했고 아나톨리아에서 여러 전통과 만났습니다. 선은 언어·이주의 연결과 지역 재편을 나타냅니다.', columns:[['turk','turksplit'],['orkhon','uyghur','seljuk'],['manzi','rum'],['ottoman-rise','turkey']], links:[[0,0,0,1,'split'],[0,1,1,0,'continuity'],[1,0,1,1,'split'],[1,2,2,0,'conflict'],[2,0,2,1,'split'],[2,1,3,0,'split'],[3,0,3,1,'split']] },
 { title:'몽골 제국과 네 갈래', subtitle:'초원에서 중국·중앙아시아·이란·볼가로', eras:[3,4], lead:'13세기 정복 뒤 제국은 여러 칸국으로 분화했습니다. 원이 중국에서 물러난 뒤에도 몽골 세력과 교역망은 각 지역에서 서로 다른 형태로 이어졌습니다.', columns:[['mongol'],['yuan','chag','il','horde'],['northern','bagfall'],['ming']], links:[[0,0,1,0,'split'],[0,0,1,1,'split'],[0,0,1,2,'split'],[0,0,1,3,'split'],[1,0,2,0,'continuity'],[1,2,2,1,'conflict'],[2,0,3,0,'split']] },
 { title:'로마 이후의 유럽과 지중해', subtitle:'라틴 서방, 비잔티움, 이슬람 지중해', eras:[1,2,3,4], lead:'서로마의 황제권이 사라진 뒤 라틴 서방은 여러 왕국으로 바뀌었습니다. 동로마는 이어졌고, 이베리아와 동지중해에서는 이슬람권과 기독교권이 만나거나 충돌했습니다.', columns:[['rome'],['rome476','byz'],['charl','kyiv','andalus'],['reform','ottoman']], links:[[0,0,1,0,'split'],[0,0,1,1,'split'],[1,0,2,0,'continuity'],[1,1,2,1,'exchange'],[2,0,3,0,'split'],[1,1,3,1,'conflict']] },
 { title:'아메리카, 대서양 이전과 이후', subtitle:'마야·멕시코 중앙고원·안데스·카리브의 다른 궤적', eras:[0,1,2,3,4,5,6], lead:'마야·아스테카·잉카·카호키아는 서로 다른 사회였습니다. 정복은 정치 질서를 바꿨지만 원주민 공동체는 이어졌고, 노예무역으로 새로운 디아스포라가 형성됐습니다.', columns:[['maya-site','teo','cahokia'],['maya','aztec','inca','col'],['azfall','cuscofall','atlantic'],['hidden','haiti']], links:[[0,0,1,0,'continuity'],[1,1,2,0,'conflict'],[1,2,2,1,'conflict'],[1,3,2,0,'conflict'],[1,3,2,2,'conflict'],[2,1,3,0,'continuity'],[2,2,3,1,'conflict']] }
];

const hubs = {
 kr:[127,37],ea:[111,34],jp:[138,37],st:[100,47],sa:[78,24],se:[104,10],wa:[44,32],eu:[14,47],af:[18,7],mes:[-96,19],and:[-73,-14],nam:[-83,35],oc:[162,-25],gl:[-30,30]
};
const places = {
 gog:[125,39],dongs:[127,37], 'gaya-wa':[128.7,35.2], 'buddha-wa':[135.8,34.5],hyeja:[135.8,34.5],baekgang:[126.7,36],nara:[135.8,34.7],'bal-jp':[129,44],jang:[126.7,34.3],goryeo:[126.6,38],hun:[127,37.5],jik:[127.5,36.6],wc:[127,37],panmun:[126.7,38],turk:[102,47],turksplit:[88,44],orkhon:[102,47],uyghur:[102,47],seljuk:[44,33],manzi:[42.5,39],rum:[32.5,38],'ottoman-rise':[29.9,40],turkey:[32.9,39.9],mongol:[102,47],yuan:[116.4,39.9],chag:[68,42],horde:[47,48],il:[46,38],bagfall:[44.4,33.3],northern:[105,45],ming:[118.8,32.1],rome:[12.5,42],byz:[29,41],rome476:[12.2,44.4],charl:[6,51],kyiv:[30.5,50.4],andalus:[-4.8,37.9],ottoman:[29,41],reform:[12.7,51.9], 'maya-site':[-89.6,17.2],maya:[-89.6,17.2],teo:[-98.8,19.7],aztec:[-99.1,19.4],azfall:[-99.1,19.4],cahokia:[-90.1,38.7],inca:[-72,-13.5],cuscofall:[-72,-13.5],hidden:[-72,-13.5],col:[-74,24],atlantic:[-15,14],haiti:[-72.3,19],zheng:[118.8,32.1],malacca:[102.2,2.2],gama:[75.8,11.3],bag:[44.4,33.3],suez:[32.4,30.6],sino:[123,38],summit:[125.7,39],911:[-74,40.7],ukraine:[30.5,50.4]
};
const reviewedLineageRecords=[
 ['xiongnu-modu',-209,'st','묵특 선우와 흉노 연맹의 성장','state','묵특(모둔)이 기원전 209년 무렵 선우가 됐습니다. 몽골 초원을 중심으로 여러 집단이 연맹에 들어갔습니다. 고분의 인골은 연맹 안의 다양한 조상 구성을 보여 줍니다.','기원전 209년경','xiongnu',[104,48]],
 ['xiongnu-split',48,'st','남흉노와 북흉노의 분립','state','선우 자리를 둘러싼 갈등 끝에 남북으로 나뉘었습니다. 남흉노는 후한의 북방 변경에 정착했고, 북흉노는 몽골 초원에 남아 독자적인 세력을 유지했습니다.',null,'xiongnuHistory',[110.5,41]],
 ['northern-xiongnu-91',91,'st','북흉노의 약화와 초원의 재편','state','89~91년 후한과 남흉노가 북흉노를 공격했습니다. 북흉노의 초원 지배가 무너진 뒤 남은 집단 일부가 선비에 합류했고, 다른 집단은 서쪽에서도 기록됩니다.','89~91년 무렵','xiongnuHistory',[101,48]],
 ['former-zhao-304',304,'ea','유연(劉淵)이 한을 세우다','state','남흉노 계통의 유연이 서진 말에 한(漢)을 세웠습니다. 훗날 국호를 조(趙)로 바꿨고, 후대 역사에서는 한·전조로 부릅니다.',null,'formerZhao',[111.52,36.08]],
 ['european-huns',375,'eu','유럽에 등장한 훈족','state','370년대 훈족이 흑해 북쪽에 등장했습니다. 흉노 상층 무덤에 묻힌 몇몇 사람과 유럽 훈족 시기 일부 인골 사이에 유전적 연결이 확인됐습니다. 이동 경로와 정치 조직의 연속성은 연구 중입니다.','370년대','xiongnuHuns',[32,48]],
 ['rome-395',395,'eu','동·서의 로마 황제권','state','테오도시우스 1세 사후 아르카디우스와 호노리우스가 각각 동방과 서방을 맡았습니다. 이후 서방의 황제권은 약해졌고, 동방의 제국은 콘스탄티노폴리스 중심으로 이어졌습니다.',null,'imperialRome',[18.6,40]],
 ['songhai-1591',1591,'af','송가이의 패배와 니제르강 유역의 재편','war','모로코 사드 왕조의 군대가 송가이를 격파했습니다. 가오와 팀북투 등 주요 도시는 새 통치에 들어갔고, 니제르강 일대의 정치 질서는 여러 갈래로 재편됐습니다.',null,'sahelEmpires',[-0.15,16]],
 ['vilcabamba-1572',1572,'and','빌카밤바의 잉카 정권이 끝나다','state','스페인 식민 당국이 빌카밤바를 점령하고 마지막 통치자 투팍 아마루를 처형했습니다. 잉카계 정치체가 끝난 뒤에도 안데스의 언어와 여러 공동체는 이어졌습니다.',null,'vilcabamba',[-73.19,-13.10]],
 ['itza-1697',1697,'am','페텐이차호의 이차 마야 정권이 끝나다','state','스페인 세력이 페텐이차호 섬의 이차 마야 수도를 점령했습니다. 그 수도는 오늘날 과테말라의 플로레스에 해당합니다.',null,'petenItza',[-89.89,16.93]]
];
for(const [id,year,region,title,topic,detail,date,source,coordinates] of reviewedLineageRecords){
 events.push({id,year,region,title,topic,detail,date,source});
 places[id]=coordinates;
}
events.sort((a,b)=>a.year-b.year);
const routes = [
 [1,'gaya-wa','buddha-wa','exchange','가야·백제와 열도를 잇는 바닷길'],
 [1,'gog','hyeja','exchange','고구려 승려가 열도로'],
 [1,'dongs','buddha-wa','exchange','백제에서 왜로 이어진 불교'],
 [1,'buddha-wa','baekgang','conflict','백제 부흥을 둘러싼 전쟁'],
 [2,'bal-jp','nara','exchange','발해와 열도의 외교'],
 [2,'jang','nara','exchange','신라에서 열도로 이어진 해상 교역'],
 [3,'mongol','yuan','split','몽골 제국에서 원으로'],
 [3,'mongol','chag','split','차가타이 울루스'],
 [3,'mongol','horde','split','주치 울루스'],
 [3,'mongol','il','split','일한국'],
 [3,'mongol','mongkol','conflict','몽골의 고려 침입'],
 [3,'seljuk','manzi','conflict','아나톨리아 전선과 정착'],
 [4,'zheng','malacca','exchange','명의 함대와 말라카'],
 [4,'malacca','gama','exchange','인도양과 동남아 교역권'],
 [4,'col','azfall','conflict','카리브해에서 메소아메리카로 이어진 정복'],
 [4,'col','cuscofall','conflict','아메리카의 식민화'],
 [5,'atlantic','haiti','conflict','서아프리카에서 카리브로의 강제 이동'],
 [6,'meiji','ganghwa','conflict','일본의 대외 팽창과 조선의 개항']
];
