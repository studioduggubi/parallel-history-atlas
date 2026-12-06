// Approximate display periods and public representative locations. End dates
// describe an archaeological phase or dated record, rather than a living people.
const culturalRegions={
 africa:['아프리카','나일강의 왕조 이전 문화, 사하라와 투르카나호, 서아프리카 토기와 도시'],
 east:['동아시아','조몬 토기, 장강 하류의 물 관리, 요서 제의와 한반도의 청동기 문화'],
 southeast:['동남아시아','보르네오 동굴, 메콩 농경과 청동기, 산지의 계단식 논'],
 south:['남아시아','인더스 도시와 초기 농경 공동체, 불교의 건축과 예술'],
 west:['서아시아','아나톨리아 초기 취락, 메소포타미아의 채색 토기와 도시, 아라비아의 돌무덤'],
 central:['중앙아시아·초원','코페트다그 산록의 농경 마을, 제라프샨 계곡, 말과 초원'],
 europe:['유럽','거석 유적과 청동기·철기 문화, 소금과 금속의 교역'],
 pacific:['오세아니아','호주 원주민의 물 관리, 뉴기니의 농경, 멜라네시아·미크로네시아·폴리네시아의 항해와 섬 사회'],
 north:['북미·중미·카리브','북극의 이누이트부터 평원과 삼림, 푸에블로, 마야와 카리브의 타이노까지'],
 andes:['남아메리카','태평양 해안의 어로 공동체, 안데스의 의례와 농경, 아마존의 토목과 마을']
};

const newCultureRecords=[
 ['budj-bim',-4600,'oc','군디츠마라의 버지빔 양식장','용암 지형을 이용해 수로와 둑을 만들고 코양이라 부르는 뱀장어를 길렀습니다. 군디츠마라 사람들은 수천 년 동안 수생 자원을 관리했고 오늘날에도 이 문화 경관을 돌봅니다.','약 6600년 전부터 이어진 전통','https://whc.unesco.org/en/list/1577/',[141.81,-38.12]],
 ['kakadu-kunbim',-2000,'oc','카카두의 쿠빈 암벽화','비닌지·뭉구이 공동체의 암벽화에는 동물의 뼈와 장기를 그린 그림, 사냥과 의례가 남아 있습니다. 그림은 여러 시기에 그려졌고 오늘날에도 이야기와 장소를 잇는 기록입니다.','여러 시대에 걸친 전통 · 지도는 대표 시점','https://kakadu.gov.au/things-do/activities/rock-art/',[132.95,-12.43]],
 ['anangu-uluru',1500,'oc','아낭구의 울루루와 카타추타','아낭구 공동체는 울루루와 카타추타를 창조 이야기와 행동 규범을 포괄하는 추쿠르파(Tjukurpa)와 연결합니다. 공개된 문화 경관을 대표 지점으로 표시합니다.','오래 이어진 아낭구 전통 · 지도는 대표 시점','https://whc.unesco.org/en/list/447/',[131.03,-25.35]],
 ['lapita-teouma',-1000,'oc','바누아투 테우마의 라피타 토기','에파테섬의 공동묘지에서는 기하무늬 토기와 여러 형태의 매장이 확인됐습니다. 라피타 항해자들이 섬에 정착하며 새로운 공동체를 만든 흔적입니다.','기원전 1천년기 초','https://doi.org/10.17746/2658-6193.2026.32.1.459-466',[168.41,-17.77]],
 ['lapita-fiji',-1050,'oc','피지 부레와의 라피타 정착지','비티레부섬 남서부의 부레와에서 무늬 토기와 조개 등 초기 정착 흔적이 발견됐습니다. 산호초와 얕은 바다는 먹거리를 얻는 데 중요한 장소였습니다.','기원전 2천년기 말~1천년기 초 · 초기 정착 연대에 차이','https://doi.org/10.70460/jpa.v4i2.118',[177.31,-18.12]],
 ['lapita-tonga',-890,'oc','통가에 닿은 라피타 항해자','통가타푸의 이른 라피타 유적은 항해자들이 서폴리네시아에 도달한 시기를 보여 줍니다. 이후 통가와 사모아에서 토기 양식과 섬 생활 방식이 달라졌습니다.','기원전 10~9세기 무렵','https://doi.org/10.1371/journal.pone.0120795',[-175.16,-21.14]],
 ['samoa-plainware',-500,'oc','사모아의 민무늬 토기와 섬 생활','마누아 제도 오푸섬의 토아가 유적에서 민무늬 토기와 패류가 발견됐습니다. 통가·사모아의 초기 공동체가 해안 환경에 적응해 간 모습을 보여 줍니다.','기원전 1천년기 후반 · 배경 구간은 개략','https://pmc.ncbi.nlm.nih.gov/articles/PMC6728074/',[-169.66,-14.17]],
 ['taputapuatea',1350,'oc','라이아테아의 타푸타푸아테아','라이아테아섬의 마라에(제의 공간)는 마오히 사회의 조상 신앙과 정치·항해 네트워크를 잇는 곳이었습니다. 지금도 폴리네시아 여러 공동체에 중요한 장소입니다.','서기 2천년기 전반의 대표 시점','https://whc.unesco.org/en/list/1529/',[-151.36,-16.84]],
 ['rapa-nui-moai',1350,'oc','라파누이의 모아이와 아후','섬 주민들은 화산암을 깎아 모아이를 만들고 아후라 부르는 단에 세웠습니다. 채석장과 마을·의례 유적을 통해 폴리네시아 동쪽 끝의 섬 사회를 볼 수 있습니다.','13~17세기 무렵의 대표 시점','https://whc.unesco.org/en/list/715/',[-109.29,-27.12]],
 ['hawaii-refuge',1450,'oc','하와이 호나우나우의 피난처와 사원','호나우나우의 푸우호누아에서는 전쟁을 피해 온 사람이나 카푸 규범을 어긴 사람이 보호를 받았습니다. 그곳에는 헤이아우(사원)와 큰 돌담이 남아 있습니다.','15~19세기 초의 대표 시점','https://www.nps.gov/puho/learn/management/puho-foundation-document.htm',[-155.9,19.42]],
 ['tonga-lapaha',1450,'oc','통가 라파하의 왕릉과 바닷길','통가타푸의 라파하에는 큰 산호석으로 쌓은 왕릉이 있습니다. 이곳을 중심으로 투이 통가 계열의 통치가 여러 섬에 미쳤고 주변 섬들과 항해·혼인·교역으로도 이어졌습니다.','13~19세기 전반 · 옛 수도의 대표 시점','https://whc.unesco.org/en/tentativelists/5167',[-175.12,-21.18]],
 ['hawaii-heiau',1791,'oc','하와이의 헤이아우와 정치 통합','카메하메하가 하와이섬에 푸우코홀라 헤이아우를 세웠습니다. 이 사원은 여러 섬으로 나뉘어 있던 정치 질서가 하나의 왕국으로 통합되는 과정과 연결됩니다.','1790~1791년 · 사원 건설','https://www.nps.gov/puhe/learn/historyculture/index.htm',[-155.82,20.03]],
 ['yap-rai',1750,'oc','얍의 라이 돌화폐','얍의 항해자들은 팔라우에서 석회암을 깎아 큰 돌을 들여왔습니다. 라이의 가치는 크기뿐 아니라 그것을 구해 옮긴 사람과 이야기에도 달려 있었습니다.','역사시대 전통 · 지도는 대표 시점','https://repository.si.edu/server/api/core/bitstreams/88da4261-711a-4f00-9c34-e9c4ff1fb2a5/content#page=20',[138.12,9.53]],
 ['marshall-charts',1890,'oc','마셜제도의 파도 항해술','마셜제도 항해자들은 파도가 섬과 암초를 만나 어떻게 바뀌는지 익혔습니다. 막대와 조개를 엮은 항해 도구는 바다의 움직임을 가르치는 데 쓰였습니다.','19세기 수집품 등으로 확인되는 전통','https://ocean.si.edu/human-connections/history-cultures/navigating-waters-micronesian-stick-charts',[171.31,7.1]],
 ['hokulea',1976,'oc','호쿨레아와 전통 항해의 부흥','양동선 호쿨레아가 하와이에서 타히티로 항해했습니다. 미크로네시아 사타왈의 항해사 마우 피아일룩이 별과 너울을 읽어 길을 잡았습니다.','1976년','https://archive.hokulea.com/rapanui/1976.html',[-156.64,21.01]],
 ['dorset-arctic',400,'nam','북극의 도싯 문화','캐나다 북극과 그린란드에 살던 공동체가 바다표범을 사냥하고 정교한 석기와 새김 조각을 남겼습니다. 북극 생활 방식은 툴레 이누이트가 동쪽으로 이동하기 전에도 다양했습니다.','기원전 1천년기 후반~서기 2천년기 초 · 지역별 차이','https://www.cambridge.org/core/elements/archaeology-of-arctic-foodways/D53677C2BB8BA2A59A6B7A3DD331A1C7',[-76.58,64.22]],
 ['thule-inuit',1250,'nam','툴레 계통 이누이트의 북극 이동','알래스카 일대에서 발달한 해양 수렵 공동체가 캐나다 북극과 그린란드로 동진했습니다. 고래 사냥과 가죽배, 썰매 기술은 오늘날 이누이트의 역사와 이어집니다.','13세기 전후 · 캐나다 북극 확산','https://natmus.dk/organisation/forskning-og-kulturarv/nyere-tid-og-verdens-kulturer/etnografisk-samling/arktisk-forskning/prehistory-of-greenland/thule/',[-89.9,70.48]],
 ['haida-sgang',1750,'nam','하이다의 스갱 과이 마을','하이다 과이 해안 주민들은 삼나무 판재로 큰 집을 짓고 가문을 나타내는 기둥과 장례·기념 기둥을 세웠습니다. 하이다 공동체가 오늘날에도 이 장소를 돌봅니다.','하이다의 오랜 전통 · 지도는 옛 마을의 대표 시점','https://parks.canada.ca/culture/spm-whs/sites-canada/sec02f',[-131.22,52.10]],
 ['sonoran-canals',1200,'nam','소노라 사막의 호호캄 관개','소노라 사막의 선조 공동체는 길라강과 솔트강의 물을 수로로 끌어들여 마을과 경작지를 유지했습니다. 호호캄은 이 유적군에 쓰이는 고고학 명칭이며 후손에는 오오담 공동체가 있습니다.','450~1450년 무렵의 대표 시점','https://www.nps.gov/cagr/learn/historyculture/the-ancestral-sonoran-desert-people.htm',[-111.54,33.00]],
 ['chumash-tomol',1750,'nam','추마시의 판재 카누 토몰','캘리포니아 해안과 채널 제도의 추마시 사람들은 판재를 이어 만든 카누로 바다를 건너고 물자를 교환했습니다. 오늘날 공동체도 토몰 항해를 이어 갑니다.','오래 이어진 전통 · 지도는 대표 시점','https://www.nps.gov/chis/learn/news/pr081023.htm',[-119.73,34.02]],
 ['adena-mounds',-400,'nam','아데나의 토루와 장례','오하이오강과 그 지류 주변에서 여러 공동체가 흙을 쌓은 무덤을 만들었습니다. 토루는 초기 우드랜드 시기의 장례와 교류를 보여 줍니다.','기원전 800년~기원 전후 · 지역별 차이','https://parkplanning.nps.gov/showFile.cfm?projectID=59960&sfid=236770#page=11',[-80.75,39.92]],
 ['fremont-rockart',1000,'nam','프리몬트 문화의 농경과 암각화','오늘날 유타와 그 주변에는 옥수수를 재배하며 수렵과 채집도 했던 공동체의 저장고, 토기, 암각화가 남아 있습니다. 생활 방식은 계곡마다 달랐습니다.','서기 1~2천년기 초의 대표 시점','https://www.nps.gov/articles/visit-indigenous-landscapes.htm',[-109.32,40.44]],
 ['haudenosaunee',1600,'nam','하우데노사우니의 대평화법','오대호 동쪽의 다섯 나라가 연맹을 이루었다는 전승이 전해집니다. 이후 투스카로라가 합류했습니다. 평의회와 대평화법은 오늘날에도 이어지는 정치 전통입니다.','1600년은 탐색 기준 · 연맹 창립 연대에는 여러 견해가 있음','https://www.haudenosauneeconfederacy.com/confederacys-creation/',[-76.16,42.95]],
 ['plains-lakota',1780,'nam','북부 대평원의 라코타와 들소','라코타와 여러 평원 공동체는 들소에 의존하는 물질문화와 장거리 교환망을 발전시켰습니다. 말이 확산되면서 이동과 수렵 방식이 달라졌습니다.','18세기 이후의 대표 시점 · 평원에는 여러 공동체가 공존','https://www.nps.gov/fous/learn/historyculture/tribes.htm',[-102.55,44.1]],
 ['cherokee-writing',1821,'nam','체로키의 음절 문자','세쿼야는 체로키어를 적을 수 있는 음절 문자를 만들었습니다. 체로키어 신문이 발간됐고, 문자와 언어를 가르치는 일은 오늘날에도 이어집니다.','1821년 무렵','https://umbraco.cherokee.org/about-the-nation/history/',[-84.92,34.40]],
 ['taino-caribbean',1300,'mes','카리브해의 타이노 마을과 항해','타이노 공동체는 카사바를 기르고 카누로 섬 사이를 오갔습니다. 세미라 부르는 조상·신령의 조각은 의례를 보여 주며, 오늘날에도 타이노의 정체성과 문화가 이어집니다.','서기 800~1500년 무렵 · 박물관 유물 편년','https://americanindian.si.edu/nk360/resources/Taino-Native-Heritage-Identity-Caribbean-Gallery-Guide',[-70.55,19.04]],
 ['inuit-declaration',2009,'nam','이누이트의 북극 주권 선언','알래스카, 캐나다, 그린란드, 추코트카 이누이트를 잇는 이누이트 환북극협의회가 이누이트의 자결과 북극 관리 참여를 주장했습니다. 선언 작성은 지도에 표시한 퀘벡 북부 쿠주아크 회의에서 시작됐고, 이듬해 노르웨이 트롬쇠에서 발표됐습니다.','2009년','https://www.inuitcircumpolar.com/press-releases/circumpolar-inuit-launch-declaration-on-arctic-sovereignty/',[-68.41,58.11]],
 ['caral-supe',-2600,'and','카랄·수페의 해안 정착과 의례','페루 해안에 큰 단과 광장을 갖춘 카랄이 번성했습니다. 수페 계곡의 여러 정착지 사이에서 해안과 내륙의 자원이 오갔습니다.','기원전 3000~1800년경','https://whc.unesco.org/en/list/1269/',[-77.52,-10.89]],
 ['sanchi-stupa',-200,'sa','산치의 불교 스투파와 순례','중부 인도의 산치에는 스투파(탑)와 조각으로 꾸민 문이 남았습니다. 기원전 3세기부터 여러 세기에 걸쳐 불교 의례와 순례의 중심지로 쓰였습니다.','기원전 3세기~서기 12세기','https://whc.unesco.org/en/list/524/',[77.739,23.48]],
 ['tsodilo-rockart',1000,'af','초딜로의 바위그림과 살아 있는 전통','칼라하리의 초딜로에는 서로 다른 시기에 그린 수천 점의 그림이 남아 있습니다. 산 공동체의 구전과 장소에 대한 기억도 이 경관에 이어집니다.','서로 다른 시기에 그린 그림 · 지도는 대표 시점','https://whc.unesco.org/en/list/1021/',[21.74,-18.75]],
 ['marajo-pottery',800,'and','아마존 하구의 마라조아라 토기','마라조섬 주민들은 흙을 쌓아 단을 만들고 정교하게 새기거나 채색한 토기를 썼습니다. 큰 유적은 아마존 하구에도 규모 있는 정착 사회가 발전했음을 보여 줍니다.','400~1300년경 · 박물관 유물 편년','https://americanindian.si.edu/exhibitions/infinityofnations/amazon/241938.html',[-49.60,-0.87]],
 ['mehrgarh-villages',-6500,'sa','메르가르의 초기 농경 마을','볼란 고개 인근 평야에 흙벽돌 집과 저장 시설이 들어섰습니다. 발굴에서는 토기를 쓰기 전부터 농작물을 재배하고 가축을 기른 흔적이 확인됐습니다.','기원전 7천년기의 대표 시점','https://whc.unesco.org/en/tentativelists/1876',[67.62,29.39]],
 ['trypillia-settlements',-3700,'eu','트리필리아의 대형 농경 취락','드니프로강과 남부크강 사이에서 집을 둥글게 배치한 대형 마을들이 발전했습니다. 취락 규모와 내부 구조는 당시 공동체의 조직을 연구할 자료입니다.','기원전 4100~3400년경 · 대형 취락 시기','https://www.cambridge.org/core/journals/cambridge-archaeological-journal/article/trypillia-megasites-in-context-independent-urban-development-in-chalcolithic-eastern-europe/C33D85AF4EE4BA2D61AAB77D3E399E4D',[30.57,48.75]],
 ['acacus-art',-5500,'af','아카쿠스의 목축과 암벽화','리비아 남서부 타드라르트 아카쿠스의 암벽에 기후와 생활의 변화가 여러 차례 새겨졌습니다. 수렵 장면과 가축 그림은 사하라가 지금과 다른 환경이던 시기를 보여 줍니다.','여러 시대에 걸친 유적 · 지도는 대표 시점','https://whc.unesco.org/en/list/287/',[10.32,24.83]],
 ['wadi-rum-inscriptions',-1000,'wa','와디룸의 바위그림과 비문','요르단 남부의 바위에는 서로 다른 시기에 새긴 사람과 동물, 글자가 남아 있습니다. 목축인과 오가는 사람들의 생활이 건조한 환경 속에서 어떻게 바뀌었는지 보여 줍니다.','약 1만 2천 년에 걸친 여러 흔적 · 지도는 대표 시점','https://whc.unesco.org/en/decisions/4286',[35.42,29.55]],
 ['ifugao-terraces',1800,'se','이푸가오의 계단식 논과 물 관리','루손 북부 산지에서 이푸가오 공동체가 숲과 수로, 논을 연결해 물을 관리했습니다. 논의 조성 연대에는 이견이 있으며 지금도 경작과 공동 작업이 이어집니다.','오늘날까지 이어진 전통 · 지도는 대표 시점','https://whc.unesco.org/en/list/722/',[121.14,16.93]]
];

for(const [id,year,region,title,detail,date,url,geo] of newCultureRecords){
 sources[id]=['자료 출처',url];
 events.push({id,year,region,title,detail,date,topic:'society',source:id});
 places[id]=geo;
}
const culturalPlaces={
 pacific:[
  ['willandra-prints',-23000,-19000,'윌랜드라 발자국','Willandra Lakes Region'],
  ['kuk',-5100,-2000,'쿠크의 습지 농경','Kuk Early Agricultural Site'],
  ['budj-bim',-4600,endYear,'군디츠마라 · 버지빔','Budj Bim Cultural Landscape'],
  ['kakadu-kunbim',-3000,endYear,'카카두 암벽화','Kakadu National Park'],
  ['anangu-uluru',1100,endYear,'아낭구 · 울루루','Uluru'],
  ['lapita',-1500,-900,'비스마르크 · 라피타','Lapita culture','lapita'],
  ['lapita-teouma',-1050,-700,'바누아투 · 라피타','Teouma','lapita'],
  ['lapita-fiji',-1120,-800,'피지 · 라피타','Bourewa, Fiji'],
  ['lapita-tonga',-900,-650,'통가 · 라피타','Lapita culture'],
  ['samoa-plainware',-750,100,'사모아 · 초기 토기','Toʻaga Site'],
  ['oc-latte',800,1700,'차모로 · 라테 기둥','Latte stone'],
  ['nan',1200,1600,'폰페이 · 난마돌','Nan Madol'],
  ['aot',1250,endYear,'아오테아로아 · 마오리','Māori people'],
  ['taputapuatea',1100,1800,'라이아테아 · 마오히','Taputapuātea marae'],
  ['rapa-nui-moai',1200,1722,'라파누이 · 모아이','Rapa Nui National Park','rapa-nui'],
  ['roimata',1550,1720,'바누아투 · 로이 마타','Chief Roi Mata’s Domain'],
  ['hawaii-refuge',1400,1819,'하와이 · 호나우나우','Puʻuhonua o Hōnaunau National Historical Park'],
  ['tonga-lapaha',1250,1850,'통가 · 라파하','Lapaha'],
  ['hawaii-heiau',1790,1893,'하와이 왕국 · 헤이아우','Puʻukoholā Heiau National Historic Site'],
  ['yap-rai',1700,endYear,'얍 · 돌화폐','Rai stones'],
  ['marshall-charts',1850,endYear,'마셜제도 · 파도 항해술','Marshall Islands stick chart'],
  ['hokulea',1976,endYear,'호쿨레아 · 전통 항해','Hōkūleʻa']
 ],
 north:[
  ['white',-23000,-21000,'화이트샌즈 발자국','White Sands National Park'],
  ['chumash-tomol',1700,endYear,'캘리포니아 · 추마시','Chumash people'],
  ['adena-mounds',-800,-1,'아데나 토루','Adena culture'],
  ['plains-bison',-3800,1850,'대평원 · 들소 사냥터','Head-Smashed-In Buffalo Jump'],
  ['poverty',-1700,-1100,'포버티 포인트 토루','Poverty Point'],
  ['dorset-arctic',-700,1300,'북극 · 도싯 문화','Dorset culture'],
  ['hopewell',1,400,'호프웰 교환망','Hopewell Ceremonial Earthworks'],
  ['sonoran-canals',450,1450,'호호캄 관개망','Casa Grande Ruins National Monument','casa-grande'],
  ['chaco',850,1220,'차코 · 조상 푸에블로','Chaco Culture National Historical Park'],
  ['fremont-rockart',400,1300,'프리몬트 문화','Fremont culture'],
  ['cahokia',900,1350,'미시시피 문화 · 카호키아','Cahokia'],
  ['mesa-verde',1180,1300,'메사베르데 · 푸에블로','Mesa Verde National Park','mesa-verde'],
  ['thule-inuit',1200,1670,'북극 · 툴레 이누이트','Thule people'],
  ['haida-sgang',1600,endYear,'하이다 과이','SGang Gwaay'],
  ['haudenosaunee',1600,endYear,'하우데노사우니 연맹','Iroquois'],
  ['plains-lakota',1700,endYear,'북부 대평원 · 라코타','Lakota people'],
  ['pueblo-revolt',1680,1692,'푸에블로 봉기','Pueblo Revolt'],
  ['cherokee-writing',1821,1838,'체로키 음절 문자','Cherokee syllabary'],
  ['trail-tears',1838,1839,'체로키의 강제 이주','Trail of Tears'],
  ['inuit-declaration',2009,endYear,'이누이트 환북극협의회','Inuit Circumpolar Council'],
  ['olmec',-1500,-400,'올메카 문명','Olmecs'],
  ['monte-alban',-500,850,'사포테카 · 몬테알반','Monte Albán'],
  ['teo',1,600,'테오티우아칸','Teotihuacan'],
  ['calakmul-rivalry',250,900,'고전기 마야 도시','Calakmul'],
  ['taino-caribbean',800,1500,'카리브 · 타이노','Taíno'],
  ['paquime',1200,1450,'파키메 교역 거점','Casas Grandes']
 ],
 andes:[
  ['cueva-manos',-7300,-2500,'파타고니아 손동굴','Cueva de las Manos'],
  ['chinchorro',-5000,-1500,'친초로의 미라 전통','Chinchorro culture'],
  ['caral-supe',-3000,-1800,'카랄·수페','Caral'],
  ['chavin',-1200,-400,'차빈의 의례 중심지','Chavín de Huántar'],
  ['nazca-lines',-500,500,'나스카·팔파 지상화','Nazca Lines'],
  ['san-agustin',1,900,'산아구스틴 석상','San Agustín Archaeological Park'],
  ['moche',100,800,'모체 문화','Moche culture'],
  ['tiwanaku',500,1000,'티와나쿠','Tiwanaku'],
  ['marajo-pottery',400,1300,'아마존 하구 · 마라조아라','Marajoara culture'],
  ['casarabe',500,1400,'아마존 · 카사라베','Casarabe culture'],
  ['quil-in',1641,1818,'마푸체 · 킬린 협상','Parliament of Quillín']
 ],
 africa:[
  ['acacus-art',-6500,-2500,'사하라 · 아카쿠스','Tadrart Acacus'],
  ['tassili',-6000,-2000,'사하라 · 타실리 암벽화','Tassili n’Ajjer'],
  ['kerma',-2500,-1500,'누비아 · 케르마 문화','Kerma'],
  ['tsodilo-rockart',1000,endYear,'초딜로 바위그림','Tsodilo'],
  ['nok-terracotta',-500,200,'녹 문화','Nok culture'],
  ['djenne-jeno',-250,1400,'젠네젠노','Djenné-Djenno'],
  ['ife-sculpture',1100,1500,'이페의 조각','Ifẹ̀'],
  ['kilwa-port',1000,1500,'스와힐리 해안 · 킬와','Kilwa Kisiwani'],
  ['zimbabwe',1100,1450,'그레이트 짐바브웨','Great Zimbabwe']
 ],
 east:[
  ['gosan',-8200,-7600,'제주 · 고산리식 토기','Gosan-ri, Jeju'],
  ['hongshan-jade',-4500,-3000,'홍산문화 · 우하량','Niuheliang'],
  ['xiaoheyan-culture',-3000,-2000,'소하연문화','Xiaoheyan culture'],
  ['jomon',-13000,-300,'조몬 문화','Jōmon period'],
  ['liangzhu',-3300,-2300,'량주 문화','Liangzhu culture'],
  ['lower-xiajiadian',-2000,-1200,'하가점하층문화','Lower Xiajiadian culture'],
  ['kr-bronze',-1500,-400,'한반도 청동기 문화','Korean Bronze Age']
 ],
 southeast:[
  ['niah',-50000,-7000,'보르네오 · 니아 동굴','Niah National Park'],
  ['banchiang',-1500,200,'반치앙의 토기와 청동기','Ban Chiang'],
  ['dongson',-600,200,'동선 문화 · 청동북','Dong Son culture'],
  ['ifugao-terraces',1700,endYear,'이푸가오 계단식 논','Rice Terraces of the Philippine Cordilleras']
 ],
 south:[
  ['mehrgarh-villages',-7000,-3300,'메르가르의 농경 마을','Mehrgarh'],
  ['indus',-2600,-1900,'인더스 문명','Mohenjo-daro'],
  ['sanchi-stupa',-250,1200,'산치 · 불교 건축','Sanchi']
 ],
 west:[
  ['tepe',-9600,-8200,'괴베클리 테페','Göbekli Tepe'],
  ['jericho',-9500,-8000,'예리코 · 텔에스술탄','Tell es-Sultan'],
  ['catal',-7400,-6200,'차탈회위크','Çatalhöyük'],
  ['uruk',-4000,-3100,'우루크 · 도시와 초기 문자','Uruk'],
  ['wadi-rum-inscriptions',-7000,500,'와디룸 암벽화와 비문','Wadi Rum']
 ],
 central:[],
 europe:[['trypillia-settlements',-4100,-3400,'트리필리아 대형 취락','Cucuteni–Trypillia culture'],
  ...ancientEuropeSites.map(([from,to,id,name])=>[id,from,to,name])]
};

regionalTracks.splice(regionalTracks.findIndex(track=>track.id==='east')+1,0,
 {id:'central',label:'중앙아시아·초원',areas:['ca'],color:'#dbc097',subtitle:'초원과 오아시스의 교류'});
cultureLanes.push(['ca','중앙아시아·초원','#846541','초원과 오아시스']);
hubs.ca=[64,42];
trackContext.central=[
 [startYear,-4801,'초원과 산록의 초기 정착','유라시아 내륙에서는 산록과 강 계곡, 초원 등 서로 다른 환경에 맞추어 생활했습니다.'],
 [-4800,-1601,'초원의 말과 오아시스 마을','북쪽 초원의 보타이와 남쪽 산기슭의 나마즈가, 사라즘, 고누르데페에서 서로 다른 정착과 교류 방식을 볼 수 있습니다.','sarazm'],
 [-1600,endYear,'중앙아시아의 초원과 교역로','후대의 초원 세력과 실크로드 기록은 동아시아·초원 연표에서도 볼 수 있습니다.']
];
for(const [region,lane,entries] of earlyCultureGroups){
 for(const [id,from,to,year,name,detail,date,author,url,point,article,artifact] of entries){
  sources[id]=[author,url];
  places[id]=point;
  events.push({id,region:lane,year,title:name,detail,date,topic:'society',source:id});
  if(lane==='an')linkedTracks[id]=[region];
  culturalPlaces[region].push([id,from,to,name,article,artifact]);
 }
}
events.sort((a,b)=>a.year-b.year);

Object.assign(places,{
 white:[-106.32,32.79],lapita:[151.98,-4.19],aot:[174.13,-35.20],
 dongson:[105.50,20.88],jomon:[140.7,40.81],'kr-bronze':[127.16,36.28],indus:[68.14,27.33],
 tepe:[38.92,37.22],catal:[32.83,37.67],olmec:[-94.78,17.76],
 zimbabwe:[30.93,-20.27]
});
Object.assign(sources,{
 lapitaVoyages:['호주박물관 · 라피타 토기와 항해','https://museum-publications.australian.museum/media/dd/Uploads/Documents/36122/ams370_vXVII_10_lowres.7bf48a6.pdf#page=18'],
 chamorroLatte:['괌 유산 탐방 · 차모로의 라테 시대','https://www.guampedia.com/hagatna-heritage-walking-trail/'],
 maoriArrival:['뉴질랜드 백과사전 · 마오리의 정착','https://teara.govt.nz/en/maori/page-2'],
 dongsonBronze:['메트로폴리탄 미술관 · 동선 문화의 청동북','https://www.metmuseum.org/art/collection/search/50782'],
 cahokiaHeritage:['유네스코 · 카호키아 토루','https://whc.unesco.org/en/list/198/']
});
sources.kermaResearch=['스위스 케르마 조사단 · 지역의 역사','https://kerma.ch/en/history/'];
const cultureSourceOverrides={kerma:'kermaResearch',dongson:'dongsonBronze',lapita:'lapitaVoyages','oc-latte':'chamorroLatte',aot:'maoriArrival',cahokia:'cahokiaHeritage'};

const cultureMarkers=Object.entries(culturalPlaces).flatMap(([region,rows])=>rows.map(row=>{
  const [id,from,to,name,article,artifact]=row;
  return {region,from,to,id,name,article,artifact};
 }));
const cultureById=new Map(cultureMarkers.map(marker=>[marker.id,marker]));
const cultureCameras={pacific:[179,-12,1.15],north:[-103,38,1.74],west:[43,32,2.5],central:[65,44,2.15]};
const cultureRoutes=[
 {id:'lapita-voyage',region:'pacific',from:-1050,to:-700,ids:['lapita','lapita-teouma','lapita-fiji','lapita-tonga']},
 {id:'hokulea-voyage',region:'pacific',from:1976,to:1976,points:[[-156.64,21.01],[-149.57,-17.54]]}
];
