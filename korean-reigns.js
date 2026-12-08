// These are calendar-year ranges. Include both reigns when a succession falls in the same year.
const koreanReignReferences={
 three:['국사편찬위원회 · 삼국사기 본기와 연표','https://db.history.go.kr/ancient/level.do?itemId=sg'],
 earlyThree:['국사편찬위원회 · 삼국사기 초기 연표와 주석','https://db.history.go.kr/id/sg_029r_0030'],
 middleThree:['국사편찬위원회 · 삼국사기 중기 연표와 주석','https://db.history.go.kr/id/sg_030r_0020'],
 laterSilla:['국사편찬위원회 · 삼국사기 신라 하대 연표','https://db.history.go.kr/id/sg_031r_0020'],
 gaya:['국사편찬위원회 · 삼국유사 가락국기','https://db.history.go.kr/id/sy_002r_0010_0230'],
 gayaEnd:['국사편찬위원회 · 구형왕의 항복과 금관가야의 종말','https://contents.history.go.kr/mobile/hm/view.do?levelId=hm_011_0040'],
 daegaya:['국사편찬위원회 · 삼국사기 대가야 왕명과 확인 연대','https://db.history.go.kr/ancient/level.do?levelId=sg_032r_0030_0160'],
 gojoseonEarly:['국사편찬위원회 · 삼국유사와 고조선 건국 전승','https://contents.history.go.kr/front/hm/view.do?levelId=hm_001_0010'],
 gojoseonWei:['국사편찬위원회 · 위략에 전하는 조선후와 준왕','https://contents.history.go.kr/front/hm/view.do?levelId=hm_001_0020'],
 gojoseonHan:['국사편찬위원회 · 사기 조선열전','https://contents.history.go.kr/front/hm/view.do?levelId=hm_001_0050'],
 gojoseonUgeo:['국사편찬위원회 · 위만조선과 우거왕이 기록된 시기','https://contents.history.go.kr/data/pdf/nh/nh_003_0030.pdf#page=17'],
 buyeoLine:['국사편찬위원회 · 삼국지에 전하는 부여의 왕위 계승','https://contents.history.go.kr/front/nh/view.do?levelId=nh_004_0040_0030'],
 buyeo:['국사편찬위원회 · 부여 의려·의라·현왕','https://contents.history.go.kr/front/nh/view.do?levelId=nh_004_0040_0020_0020_0030'],
 balhae:['한국학중앙연구원 · 발해 15대 왕계','https://encykorea.aks.ac.kr/Article/E0021626'],
 balhaeEarly:['국사편찬위원회 · 문왕 사후의 왕위 계승','https://contents.history.go.kr/data/pdf/nh/nh_010_0030.pdf#page=2'],
 laterBaekje:['국사편찬위원회 · 삼국사기의 견훤과 신검','https://contents.history.go.kr/front/hm/view.do?levelId=hm_032_0030'],
 taebong:['국사편찬위원회 · 삼국사기의 궁예와 후고구려·마진·태봉','https://contents.history.go.kr/front/hm/view.do?levelId=hm_032_0040'],
 baekjeRestoration:['국사편찬위원회 · 삼국사기의 백제 부흥 운동','https://db.history.go.kr/ancient/level.do?levelId=sg_006r_0020_0370'],
 goryeo:['국사편찬위원회 · 고려사 역대 국왕 34대','https://db.history.go.kr/id/kr'],
 wangChang:['국사편찬위원회 · 고려사에 기록된 1269년 왕창 옹립','https://db.history.go.kr/goryeo/level.do?levelId=kr_091r_0010_0100&types=r'],
 joseon:['국사편찬위원회 · 조선왕조실록','https://sillok.history.go.kr/main/main.do'],
 royal:['국가유산청 궁능유적본부 · 조선과 대한제국 군주 즉위표','https://royal.khs.go.kr/ROYAL/contents/R308020000.do?grpCode=acm&pageType=academic_info2'],
 royalNames:['국사편찬위원회 · 선원계보기략과 왕의 이름','https://contents.history.go.kr/front/km/view.do?levelId=km_023_0030_0030_0030'],
 gojong:['국사편찬위원회 · 고종실록 즉위 기록','https://sillok.history.go.kr/popup/viewer.do?id=kza_10012013_002']
};

function reignSequence(years,lastYear){
 return years.map(([from,name,note],index)=>({from,to:years[index+1]?.[0]??lastYear,name,note,number:index+1}));
}

const koreanReignGroups=[
 {id:'gojoseon',label:'고조선',polities:['Gojoseon'], theme:'overview',
  note:'건국 전승과 문헌에 인물이 나타나는 시점을 모았습니다. 재위 연대를 알 수 없는 시기가 많습니다.',
  refs:['gojoseonEarly','gojoseonWei','gojoseonHan','gojoseonUgeo'],
  reigns:[
   {from:-2333,to:-2333,name:'단군왕검',note:'건국 전승'},
   {from:null,to:null,name:'부왕',date:'기원전 3세기 무렵',note:'사료에 전하는 대략의 시기'},
   {from:-194,to:-194,name:'준왕',date:'기원전 2세기 초까지',note:'위만에게 왕위를 잃음'},
   {from:-194,to:-194,name:'위만',date:'기원전 194년 무렵 즉위',note:'퇴위·사망 연도 미상'},
   {from:-128,to:-108,name:'우거왕',date:'기원전 128~108년 문헌에 등장',note:'즉위 연도 미상'}
  ]},
 {id:'buyeo',label:'부여',polities:['Buyeo'],theme:'overview',
  note:'문헌에서 이름과 활동 시기를 함께 확인할 수 있는 왕을 모았습니다.',
  refs:['buyeoLine','buyeo'],
  reigns:[
   {from:null,to:null,name:'위구태왕',date:'2세기 말 무렵',note:'공손도와 혼인 동맹'},
   {from:null,to:null,name:'간위거왕',date:'3세기 무렵',note:'정확한 재위 연도 미상'},
   {from:null,to:null,name:'마여왕',date:'3세기 무렵',note:'정확한 재위 연도 미상'},
   {from:285,to:285,name:'의려왕',date:'285년 기록'},
   {from:286,to:286,name:'의라왕',date:'286년 즉위',note:'이후 재위 기간 미상'},
   {from:346,to:346,name:'현왕',date:'346년 기록'}
  ]},
 {id:'goguryeo',label:'고구려',polities:['Goguryeo'],theme:'kingdoms',
  note:'초기 왕대는 삼국사기 편년을 따랐습니다. 광개토왕의 즉위와 사망 연도는 광개토왕릉비에 따른 편년을 적용했습니다.',
  refs:['three','earlyThree','middleThree'],
  reigns:reignSequence([
   [-37,'동명성왕 (주몽)','건국 전승'],[-19,'유리명왕'],[18,'대무신왕'],[44,'민중왕'],[48,'모본왕'],
   [53,'태조대왕'],[146,'차대왕'],[165,'신대왕'],[179,'고국천왕'],[197,'산상왕'],
   [227,'동천왕'],[248,'중천왕'],[270,'서천왕'],[292,'봉상왕'],[300,'미천왕'],
   [331,'고국원왕'],[371,'소수림왕'],[384,'고국양왕'],[391,'광개토대왕'],[413,'장수왕'],
   [491,'문자명왕'],[519,'안장왕'],[531,'안원왕'],[545,'양원왕'],[559,'평원왕'],[590,'영양왕'],
   [618,'영류왕'],[642,'보장왕']
  ],668).map(reign=>reign.name==='광개토대왕'?{...reign,to:412}:reign)},
 {id:'baekje',label:'백제',polities:['Baekje'],theme:'kingdoms',
  note:'삼국사기 백제본기의 편년을 따랐습니다. 초기 왕들의 재위 연대는 후대에 정리된 기록입니다.',
  refs:['three','earlyThree','middleThree'],
  reigns:reignSequence([
   [-18,'온조왕','건국 전승'],[28,'다루왕'],[77,'기루왕'],[128,'개루왕'],[166,'초고왕'],
   [214,'구수왕'],[234,'사반왕'],[234,'고이왕'],[286,'책계왕'],[298,'분서왕'],[304,'비류왕'],
   [344,'계왕'],[346,'근초고왕'],[375,'근구수왕'],[384,'침류왕'],[385,'진사왕'],[392,'아신왕'],
   [405,'전지왕'],[420,'구이신왕'],[427,'비유왕'],[455,'개로왕'],[475,'문주왕'],[477,'삼근왕'],
   [479,'동성왕'],[501,'무령왕'],[523,'성왕'],[554,'위덕왕'],[598,'혜왕'],[599,'법왕'],
   [600,'무왕'],[641,'의자왕']
  ],660)},
 {id:'baekje-restoration',label:'백제 부흥군',polities:[],theme:'kingdoms',
  note:'660년 백제 멸망 뒤 부흥군이 부여풍을 왕으로 추대했습니다. 옹립 시점에는 이견이 있습니다.',
  refs:['baekjeRestoration'],
  reigns:[{from:662,to:663,name:'부여풍',date:'662년 무렵~663년'}]},
 {id:'silla',label:'신라·통일신라',polities:['Silla','Unified Silla'],theme:'kingdoms',
  note:'삼국사기 신라본기의 편년을 따랐습니다. 초기 왕들의 재위 연대는 후대에 정리된 기록입니다.',
  refs:['three','earlyThree','middleThree','laterSilla'],
  reigns:reignSequence([
   [-57,'박혁거세 거서간','건국 전승'],[4,'남해 차차웅'],[24,'유리 이사금'],[57,'탈해 이사금'],
   [80,'파사 이사금'],[112,'지마 이사금'],[134,'일성 이사금'],[154,'아달라 이사금'],
   [184,'벌휴 이사금'],[196,'내해 이사금'],[230,'조분 이사금'],[247,'첨해 이사금'],
   [261,'미추 이사금'],[284,'유례 이사금'],[298,'기림 이사금'],[310,'흘해 이사금'],
   [356,'내물 마립간'],[402,'실성 마립간'],[417,'눌지 마립간'],[458,'자비 마립간'],
   [479,'소지 마립간'],[500,'지증왕'],[514,'법흥왕'],[540,'진흥왕'],[576,'진지왕'],[579,'진평왕'],
   [632,'선덕여왕'],[647,'진덕여왕'],[654,'태종 무열왕'],[661,'문무왕'],[681,'신문왕'],[692,'효소왕'],
   [702,'성덕왕'],[737,'효성왕'],[742,'경덕왕'],[765,'혜공왕'],[780,'선덕왕'],[785,'원성왕'],
   [798,'소성왕'],[800,'애장왕'],[809,'헌덕왕'],[826,'흥덕왕'],[836,'희강왕'],
   [838,'민애왕'],[839,'신무왕'],[839,'문성왕'],[857,'헌안왕'],[861,'경문왕'],[875,'헌강왕'],
   [886,'정강왕'],[887,'진성여왕'],[897,'효공왕'],[912,'신덕왕'],[917,'경명왕'],[924,'경애왕'],[927,'경순왕']
  ],935)},
 {id:'geumgwan',label:'금관가야',polities:['Geumgwan Gaya'],theme:'kingdoms',
  note:'삼국유사 가락국기 계통의 왕계입니다. 특히 초기의 긴 재위 연대는 전승으로 전하며, 마지막 왕의 항복은 삼국사기의 532년을 적용했습니다.',
  refs:['gaya','gayaEnd'],
  reigns:reignSequence([
   [42,'수로왕'],[199,'거등왕'],[253,'마품왕'],[291,'거질미왕'],[346,'이시품왕'],
   [407,'좌지왕'],[421,'취희왕'],[451,'질지왕'],[492,'겸지왕'],[521,'구형왕 (구해왕)']
  ],532)},
 {id:'daegaya',label:'대가야',polities:['Daegaya'],theme:'kingdoms',
  note:'이진아시왕은 건국 전승에 나옵니다. 연도가 남은 왕은 문헌에서 확인되는 해를 표시했습니다.',
  refs:['daegaya'],
  reigns:[
   {from:null,to:null,name:'이진아시왕',date:'연대 미상',note:'건국 전승'},
   {from:479,to:479,name:'하지왕',date:'479년 기록'},
   {from:522,to:522,name:'이뇌왕',date:'522년 기록'},
   {from:562,to:562,name:'도설지왕',date:'562년 기록'}
  ]},
 {id:'balhae',label:'발해',polities:['Balhae'],theme:'north',
  note:'문왕 사후의 계승기와 발해 후기에는 왕이 바뀐 해의 기록이 엇갈립니다. ‘무렵’은 해당 연도가 추정임을 뜻합니다.',
  refs:['balhae','balhaeEarly'],
  reigns:[
   {from:698,to:719,name:'고왕 대조영',number:1},
   {from:719,to:737,name:'무왕 대무예',number:2},
   {from:737,to:793,name:'문왕 대흠무',number:3},
   {from:793,to:794,name:'대원의',number:4,date:'793~794년 무렵'},
   {from:793,to:794,name:'성왕 대화여',number:5,date:'793~794년 무렵'},
   {from:794,to:809,name:'강왕 대숭린',number:6},
   {from:809,to:812,name:'정왕 대원유',number:7},
   {from:812,to:817,name:'희왕 대언의',number:8,date:'812~817년 무렵'},
   {from:817,to:818,name:'간왕 대명충',number:9,date:'817~818년 무렵'},
   {from:818,to:830,name:'선왕 대인수',number:10},
   {from:831,to:857,name:'대이진',number:11},
   {from:858,to:871,name:'대건황',number:12},
   {from:872,to:894,name:'대현석',number:13,date:'872~894년 무렵'},
   {from:895,to:906,name:'대위해',number:14,date:'895~906년 무렵'},
   {from:907,to:926,name:'대인선',number:15,date:'907년 무렵~926년'}
  ]},
 {id:'hubaekje',label:'후백제',polities:['Hubaekje'],theme:'later',refs:['laterBaekje'],
  reigns:reignSequence([[900,'견훤'],[935,'신검']],936)},
 {id:'taebong',label:'후고구려·태봉',polities:['Taebong'],theme:'later',refs:['taebong'],
  reigns:reignSequence([[901,'궁예','후고구려 → 마진(904) → 태봉(911)']],918)},
 {id:'goryeo',label:'고려',polities:['Goryeo'],theme:'later',
  note:'복위한 왕은 재위 구간을 각각 표시했습니다. 1269년 임시로 옹립된 왕창도 함께 실었습니다.',
  refs:['goryeo','wangChang'],
  reigns:[
   ...reignSequence([
    [918,'태조 왕건'],[943,'혜종'],[945,'정종 (3대)'],[949,'광종'],[975,'경종'],[981,'성종'],
    [997,'목종'],[1009,'현종'],[1031,'덕종'],[1034,'정종 (10대)'],[1046,'문종'],[1083,'순종'],
    [1083,'선종'],[1094,'헌종'],[1095,'숙종'],[1105,'예종'],[1122,'인종'],[1146,'의종'],
    [1170,'명종'],[1197,'신종'],[1204,'희종'],[1211,'강종'],[1213,'고종'],[1259,'원종']
   ],1274),
   {from:1269,to:1269,name:'안경공 왕창',note:'임시 옹립. 원종이 같은 해에 복위'},
   {from:1274,to:1298,name:'충렬왕',number:25},
   {from:1298,to:1298,name:'충선왕',number:26,note:'첫 재위'},
   {from:1298,to:1308,name:'충렬왕',number:25,note:'복위'},
   {from:1308,to:1313,name:'충선왕',number:26,note:'복위'},
   {from:1313,to:1330,name:'충숙왕',number:27},
   {from:1330,to:1332,name:'충혜왕',number:28},
   {from:1332,to:1339,name:'충숙왕',number:27,note:'복위'},
   {from:1339,to:1344,name:'충혜왕',number:28,note:'복위. 원의 책봉은 1340년'},
   {from:1344,to:1348,name:'충목왕',number:29},
   {from:1348,to:1351,name:'충정왕',number:30},
   {from:1351,to:1374,name:'공민왕',number:31},
   {from:1374,to:1388,name:'우왕',number:32},
   {from:1388,to:1389,name:'창왕',number:33},
   {from:1389,to:1392,name:'공양왕',number:34}
  ]},
 {id:'joseon',label:'조선·대한제국',polities:['Joseon','Joseon Dynasty','Korean Empire'],theme:'joseon',
  note:'조선에서 대한제국까지 이어진 27명의 군주입니다. 즉위 연도는 왕실 연표의 표기를 따릅니다.',
  refs:['royal','joseon','royalNames','gojong'],
  reigns:reignSequence([
   [1392,'태조 이성계','즉위 후 이름 이단'],[1398,'정종 이방과','즉위 후 이름 이경'],[1400,'태종 이방원'],[1418,'세종 이도'],
   [1450,'문종 이향'],[1452,'단종 이홍위'],[1455,'세조 이유'],[1468,'예종 이황'],
   [1469,'성종 이혈'],[1494,'연산군 이융'],[1506,'중종 이역'],[1544,'인종 이호'],
   [1545,'명종 이환'],[1567,'선조 이연'],[1608,'광해군 이혼'],[1623,'인조 이종'],
   [1649,'효종 이호'],[1659,'현종 이연'],[1674,'숙종 이순'],[1720,'경종 이윤'],
   [1724,'영조 이금'],[1776,'정조 이산'],[1800,'순조 이공'],[1834,'헌종 이환'],
   [1849,'철종 이변'],[1863,'고종 이희','왕실 연표 1863년 음력 즉위 · 양력 1864년 · 1897년 대한제국 초대 황제'],[1907,'순종 이척','대한제국 제2대 황제']
  ],1910)}
];

const koreanReignsByGroup=new Map(koreanReignGroups.map(group=>[group.id,group]));
const koreanReignsByPolity=new Map(koreanReignGroups.flatMap(group=>group.polities.map(name=>[name,group])));

function reignsAt(group,year){
 return group.reigns.filter(reign=>reign.from!==null&&reign.to!==null&&reign.from<=year&&year<=reign.to);
}

function koreanRulersAt(year){
 return koreanReignGroups.flatMap(group=>{
  const reigns=reignsAt(group,year);
  return reigns.length?[{group,reigns}]:[];
 });
}

function koreanReignName(group,year){
 if(group.id==='joseon')return year>=1897?'대한제국':'조선';
 if(group.id==='silla')return year>=676?'통일신라':'신라';
 if(group.id==='taebong')return year>=911?'태봉':year>=904?'마진':'후고구려';
 return group.label;
}

function koreanReignDate({from,to,date}){
 if(date)return date;
 if(from===to)return yearText(from);
 if(to<0)return '기원전 '+Math.abs(from)+'~'+Math.abs(to)+'년';
 return yearText(from)+'~'+yearText(to);
}

function koreanReignLabel(reigns){
 const separator=reigns.some(reign=>reign.date?.includes('무렵'))?' · ':' → ';
 return reigns.map(reign=>reign.name).join(separator);
}

function koreanReignContext(reigns){
 if(reigns.length<2)return reigns[0].note||(reigns[0].date?.includes('무렵')?'재위 연대 추정':'');
 return reigns.some(reign=>reign.date?.includes('무렵'))?'같은 시기로 추정되는 왕들':'같은 해에 기록된 군주';
}

function koreanPolityReigns(key,year){
 const group=koreanReignsByPolity.get(key);
 const reigns=group?reignsAt(group,year):[];
 if(!reigns.length)return '';
 const note=koreanReignContext(reigns);
 const label=koreanReignLabel(reigns);
 return '<div class="timeline-ruler-detail"><div class="timeline-ruler-line"><span>'+safe(yearText(year))+' 통치자</span><strong>'+
  safe(label)+'</strong></div>'+(note?'<small>'+safe(note)+'</small>':'')+
  '<button type="button" class="reign-detail-link" data-reign-open="'+group.id+'">왕계 보기</button></div>';
}

function koreanReignShortcut(year){
 const matches=koreanRulersAt(year);
 if(!matches.length)return '';
 if(matches.length>1)return '왕계 · '+matches.length+'개 나라';
 const [{group,reigns}]=matches;
 const nation=koreanReignName(group,year);
 if(reigns.length>1)return nation+' · 군주 '+reigns.length+'명';
 const name=group.id==='joseon'?reigns[0].name.split(' ')[0]:reigns[0].name;
 return nation+' '+name;
}

function showKoreanReigns(year,{groupId,back}={}){
 const current=koreanRulersAt(year);
 const selected=koreanReignsByGroup.get(groupId)||current.at(-1)?.group||koreanReignsByGroup.get('joseon');
 const options=koreanReignGroups.map(group=>'<option value="'+group.id+'"'+(group===selected?' selected':'')+'>'+
  safe(group.label)+'</option>').join('');
 const atYear=current.map(({group,reigns})=>
  '<button type="button" data-reign-open="'+group.id+'" aria-pressed="'+(group===selected)+'"><span>'+
  safe(koreanReignName(group,year))+'</span><strong>'+safe(koreanReignLabel(reigns))+'</strong>'+
  '<small>'+safe(reigns.length===1?koreanReignDate(reigns[0]):koreanReignContext(reigns))+'</small></button>').join('');
 const active=reignsAt(selected,year);
 const history=selected.reigns.map(reign=>{
  const date=koreanReignDate(reign);
  const visit=reign.from!==null;
  const destination=visit&&reign.to>reign.from+1&&selected.id!=='gojoseon'?reign.from+1:reign.from;
  const number=reign.number?'<span class="reign-number">'+reign.number+'대</span>':'';
  const detail='<span>'+number+'<strong>'+safe(reign.name)+'</strong><small>'+safe(date)+'</small>'+
   (reign.note?'<small>'+safe(reign.note)+'</small>':'')+'</span>';
  const show=visit?'<button type="button" data-reign-map="'+destination+'" data-reign-group="'+selected.id+'" aria-label="'+
   safe(reign.name+' · '+yearText(destination)+' 지도로 이동')+'">'+detail+'<span class="reign-arrow" aria-hidden="true">↗</span></button>':detail;
  return '<li'+(active.includes(reign)?' class="reign-active"':'')+'>'+show+'</li>';
 }).join('');
 const refs=selected.refs.map(key=>sourceLink(koreanReignReferences[key])).join('');
 showPanel('한국 역대 왕계','<div class="reign-panel" data-reign-year="'+year+'"'+(back?' data-reign-back-to="'+back+'"':'')+'>'+
  (back?'<button type="button" class="reign-back" data-reign-back>‹ '+(back==='timeline'?'타임라인':'한국사')+'</button>':'')+
  '<h3>'+safe(yearText(year))+'의 통치자</h3>'+
  (atYear?'<div class="reign-contemporary">'+atYear+'</div><p class="reign-note">왕이 바뀐 해에는 그해의 군주를 함께 표시합니다.</p>':
   '<p class="reign-note">이 해에 재위한 왕이 확인되지 않습니다. 아래에서 왕조별 기록을 볼 수 있어요.</p>')+
  '<label class="reign-picker" for="reign-group"><span>왕조 선택</span><select id="reign-group">'+options+'</select></label>'+
  (selected.note?'<p class="reign-note">'+safe(selected.note)+'</p>':'')+
  '<ol class="reign-list">'+history+'</ol><div class="modal-actions reign-sources">'+refs+'</div></div>');
}

function visitKoreanReign(id,year){
 const group=koreanReignsByGroup.get(id);
 if(!group||!Number.isInteger(year)||year===0||year<startYear||year>endYear)return;
 if(id==='gojoseon'){
  visitNorthern('gojoseon',year);
  return;
 }
 visitKoreaMap(group.theme,year);
}
