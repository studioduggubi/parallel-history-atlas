// Keep only references in the atlas. Commons supplies preview, author and
// license metadata when the corresponding record is opened.
const detailPhotos={
 'early-aegean-iron':['Dipylon amphora detail.jpg','아테네의 디필론 항아리 · 에게해 기하학 문양의 후대 사례'],
 polis:['Dipylon amphora detail.jpg','아테네의 디필론 항아리 · 기원전 8세기 기하학 문양'],
 'massalia-port':['001-Massalia-tetrobol-02.jpg','마살리아 은화 · 기원전 200~150년경 주조'],
 'stonehenge-circle':['Stonehenge and Aerodrome 1928.jpg','스톤헨지와 주변 지형 · 1928년 항공사진'],
 'early-cyclades':['Marble female figure, Early Cycladic, MET, 19M04051.jpg','초기 키클라데스 대리석 인물상 · 메트로폴리탄 미술관'],
 'minoan-palaces':['Knossos North entrance bull fresco.jpg','크노소스 궁전 북쪽 입구 · 복원된 벽화와 기둥'],
 'nebra-disc':['Nebra Scheibe.jpg','네브라 하늘 원반 · 작센안할트 주립 선사박물관 소장'],
 'mycenaean-centres':['Lion Gate, Mycenae, 201507.jpg','미케네 성채의 사자문'],
 'hallstatt-salt':['Sabata de xiquet, segles VIII a III aC, mina de sal de Hallstatt.JPG','할슈타트의 소금 광산에서 발견된 어린이 신발'],
 'sicily-syracuse':['Greek theater of Syracuse AvL.JPG','시라쿠사의 그리스 극장 · 도시에 남은 후대 건축'],
 'etruscan-cities':['Phersu from the painted walls of the tomb of the Augurs at Tarquinia, 525-500 BCE, Etruscan.jpg','타르퀴니아의 에트루리아 무덤 벽화 · 기원전 6세기 말'],
 'pontic-scythians':['Scythian gold pectoral Tovsta Mohyla (detail 1).jpg','스키타이 고분에서 발견된 금제 가슴 장식 일부'],
 'iberian-ullastret':['Enceinte-Ibère-Ullastret.jpg','울라스트레트에 남은 이베리아 성곽'],
 'rome-republic':['Roman Forum Temple of Saturn.jpg','오늘날의 로마 포룸 · 공화정기부터 쓰인 장소와 후대에 재건된 신전'],
 'athenian-reforms':['Parthenon from south.jpg','아테네 아크로폴리스의 파르테논 · 개혁 이후 기원전 5세기에 지어진 신전'],
 'la-tene-sites':['Bibracte Porte Rebout.jpg','후기 라텐 시기의 비브락테 성곽 입구 · 발굴 뒤 복원'],
 'bibracte-oppidum':['Bibracte Porte Rebout.jpg','비브락테의 성곽 입구 · 발굴 뒤 복원'],
 'rome-after-zama':['Punic Ports (Ports Puniques) of Carthage, Tunisia January 2024 - 1.jpg','지금의 카르타고 포에니 항구 유적'],
 'sicily-punic-war':['Greek theater of Syracuse AvL.JPG','시칠리아의 시라쿠사 그리스 극장 · 전쟁 배경 지역'],
 'carthage-found':['Punic Ports (Ports Puniques) of Carthage, Tunisia January 2024 - 1.jpg','오늘날 튀니지 카르타고에 남은 포에니 항구']
};
const polityPhotoRecords={
 'Greek City-States':'athenian-reforms','Greek Colonies':'massalia-port',
 'Etruscans':'etruscan-cities','Roman Republic':'rome-republic','Carthage':'carthage-found',
 'Minoan civilization':'minoan-palaces','Mycenaean Greece':'mycenaean-centres'
};
const polityDetailPhotos={
 'Kingdom of Armenia':['Arsames I coin 240 BC.jpg','소페네의 아르사메스 1세 주화 · 기원전 240년경, 인근 오론테스 왕조 계열'],
 'Seleucid Empire':['Seleukos I Nikator Tetradrachm from Babylon.jpg','셀레우코스 1세 치하 바빌론의 은화 · 기원전 311~300년경']
};
const commonsPhotos=new Map();
const articlePhotos=new Map();
const commonsSearch=query=>'https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&search='+encodeURIComponent(query);
function detailPhotoMarkup({record,artifact,query,polity}){
 const local=renderArtifact(artifact||artifactByEvent[record?.id]||artifactByPolity[polity]);
 if(local)return local;
 const photoId=record?.id||polityPhotoRecords[polity];
 const hint=detailPhotos[photoId]||polityDetailPhotos[polity];
 const lookup=polity||record?.title;
 if(!lookup)return '';
 const data=hint?' data-detail-photo="'+safe(hint[0])+'" data-photo-caption="'+safe(hint[1])+'"':
  ' data-photo-article="'+safe(lookup)+'" data-photo-language="'+(polity?'en':'ko')+'"';
 return '<div class="detail-photo"'+data+' data-photo-search="'+safe(commonsSearch(query||lookup))+'">'+
  '<p class="photo-status" aria-live="polite">사진을 불러오는 중…</p></div>';
}
async function fetchCommonsPhoto(title){
 if(!commonsPhotos.has(title)){
  const request=(async()=>{
   const params=new URLSearchParams({
    action:'query',format:'json',formatversion:'2',origin:'*',titles:'File:'+title,prop:'imageinfo',
    iiprop:'url|extmetadata',iiurlwidth:'640',
    iiextmetadatafilter:'Artist|LicenseShortName|LicenseUrl|UsageTerms'
   });
   const response=await fetch('https://commons.wikimedia.org/w/api.php?'+params,{
    credentials:'omit',signal:AbortSignal.timeout(9000)
   });
   if(!response.ok)throw new Error('Photo metadata unavailable');
   const info=(await response.json()).query?.pages?.[0]?.imageinfo?.[0];
   const thumb=new URL(info?.thumburl||info?.url);
   const original=new URL(info.descriptionurl);
   const meta=info.extmetadata||{};
   const license=meta.LicenseShortName?.value;
   if(!['https://upload.wikimedia.org','https://thumb.wikimedia.org'].includes(thumb.origin)||
    original.origin!=='https://commons.wikimedia.org'||
    !/^(?:CC BY(?:-SA)? [\d.]+|CC0(?: 1.0)?|Public domain)$/i.test(license))throw new Error('Photo metadata incomplete');
   const credit=document.createElement('template');
   credit.innerHTML=meta.Artist?.value||'';
   const artist=credit.content.textContent.trim().replace(/\s+/g,' ').slice(0,180);
   if(/^CC BY/i.test(license)&&!artist)throw new Error('Photo credit unavailable');
   const licenseUrl=meta.LicenseUrl?.value?.replace(/^http:/,'https:')||'';
   for(const field of ['utm_source','utm_campaign','utm_content'])thumb.searchParams.delete(field);
   return {thumb:thumb.href,original:original.href,artist,license,
    licenseUrl:licenseUrl.startsWith('https://creativecommons.org/')?licenseUrl:''};
  })().catch(error=>{commonsPhotos.delete(title);throw error;});
  commonsPhotos.set(title,request);
 }
 return commonsPhotos.get(title);
}
async function findArticlePhoto(title,language){
 const key=language+':'+title;
 if(!articlePhotos.has(key)){
  const load=(async()=>{
   const params=new URLSearchParams({action:'query',format:'json',formatversion:'2',origin:'*',titles:title,
    prop:'pageimages|pageprops',piprop:'name',pilicense:'free',ppprop:'disambiguation',redirects:'1'});
   const response=await fetch((language==='en'?'https://en.wikipedia.org':'https://ko.wikipedia.org')+'/w/api.php?'+params,{
    credentials:'omit',signal:AbortSignal.timeout(7000)
   });
   if(!response.ok)throw new Error('Article image lookup unavailable');
   const page=(await response.json()).query?.pages?.[0];
   const name=page?.pageimage;
   if(page?.missing||page?.pageprops?.disambiguation!==undefined||!name||!/\.(jpe?g|png|webp)$/i.test(name)||
    /\b(flag|coat of arms|emblem|map|territory|logo)\b/i.test(name.replaceAll('_',' ')))throw new Error('No suitable lead image');
   return fetchCommonsPhoto(name);
  })().catch(error=>{articlePhotos.delete(key);throw error;});
  articlePhotos.set(key,load);
 }
 return articlePhotos.get(key);
}
function loadDetailPhotos(scope){
 for(const box of scope.querySelectorAll(':is([data-detail-photo],[data-photo-article]):not([data-photo-started])')){
  box.dataset.photoStarted='';
  const {detailPhoto,photoArticle,photoLanguage}=box.dataset;
  const caption=box.dataset.photoCaption||'위키백과 문서 대표 사진 · 촬영 시기와 장소는 원본에서 확인';
  const request=detailPhoto?fetchCommonsPhoto(detailPhoto):findArticlePhoto(photoArticle,photoLanguage);
  const fallback=()=>{
   box.innerHTML='<a href="'+safe(box.dataset.photoSearch)+'" target="_blank" rel="noopener">위키미디어에서 사진 보기 ↗</a>';
  };
  request.then(photo=>{
   if(!box.isConnected)return;
   box.innerHTML='<figure class="artifact-photo"><a href="'+safe(photo.original)+'" target="_blank" rel="noopener">'+
    '<img src="'+safe(photo.thumb)+'" alt="'+safe(caption)+'" decoding="async"></a><figcaption><strong>'+safe(caption)+'</strong>'+
    '<span>'+sourceLink([photo.artist?photo.artist+' · 원본':'위키미디어 원본',photo.original])+' · '+
    (photo.licenseUrl?sourceLink([photo.license,photo.licenseUrl]):safe(photo.license))+'</span></figcaption></figure>';
   box.querySelector('img').addEventListener('error',fallback,{once:true});
  }).catch(()=>{if(box.isConnected)fallback();});
 }
}
