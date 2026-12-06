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
const wikipediaArticles=new Map();
function detailPhotoMarkup({record,artifact,query,polity,photo,article,language=polity?'en':'ko'}){
 const local=renderArtifact(artifact||artifactByEvent[record?.id]||artifactByPolity[polity]);
 if(local)return local;
 const photoId=record?.id||polityPhotoRecords[polity];
 const hint=photo||detailPhotos[photoId]||polityDetailPhotos[polity];
 const lookup=article||polity||record?.title;
 if(!lookup)return '';
 const data=hint?' data-detail-photo="'+safe(hint[0])+'" data-photo-caption="'+safe(hint[1])+'"':'';
 return '<div class="detail-photo"'+data+' data-photo-article="'+safe(lookup)+'" data-photo-language="' +safe(language)+
  '" data-photo-search="'+safe(commonsSearch(query||lookup))+'">'+
  '<p class="photo-status" aria-live="polite">사진을 불러오는 중…</p></div>';
}
async function queryWikimedia(host,params){
 const url='https://'+host+'/w/api.php?'+new URLSearchParams({
  action:'query',format:'json',formatversion:'2',origin:'*',...params
 });
 const response=await fetch(url,{credentials:'omit',signal:AbortSignal.timeout(7000)});
 if(!response.ok)throw new Error('Wikimedia request failed');
 return (await response.json()).query?.pages||[];
}
const commonsMetadata='Artist|LicenseShortName|LicenseUrl|Categories|ImageDescription';
const nonIllustrativeFile=/\b(maps?|locator|flags?|(?:coat of )?arms|emblems?|logos?|icons?|flagicons?|sigils?|diagrams?|charts?|timelines?|atlas|drapeau|bandera|bandeira|wappen|landkarten?|karten?|mapas?|herb|지도|地圖|地图)\b/i;
const nonIllustrativeCategory=/^(?:(?:old|historical|blank|locator|political|location|administrative|historische|outline|topographic|world) )*(?:maps?|cartes?|karten?|kaart(?:en)?|mapas?|flags?|banderas?|bandeiras?|drapeaux?|coats? of arms|heraldry|emblems?|logos?|locator maps|diagrams?|charts?|timelines?|peta)\b/i;
const culturalImage=/\b(coins?|portrait|paintings?|engravings?|artworks?|temples?|palaces?|architecture|mosques?|churches?|monuments?|castles?|sculptures?|pottery|ceramics?|jewellery|jewelry|archaeology|archaeological|ruins|manuscripts?|murals?|fresco(?:es)?|textiles?|statues?|reliefs?|reliquaries|tools|house|landscapes?)\b/i;
function commonsText(html){
 const content=document.createElement('template');
 content.innerHTML=html||'';
 return content.content.textContent.trim().replace(/\s+/g,' ');
}
function readCommonsPhoto(page){
 const info=page.imageinfo?.[0];
 if(!info?.descriptionurl||!(info.thumburl||info.url))return null;
 const name=page.title.slice(5);
 const categories=(info.extmetadata?.Categories?.value||'').split('|');
 const description=commonsText(info.extmetadata?.ImageDescription?.value);
 if(nonIllustrativeFile.test(name.replaceAll('_',' '))||categories.some(category=>nonIllustrativeCategory.test(category))||
  /^(?:a |an |the |historical |political |location |outline |locator )*(?:maps?|flag|coat of arms|chart|diagram)\b/i.test(description))return null;
 const thumb=new URL(info.thumburl||info.url);
 const original=new URL(info.descriptionurl);
 const meta=info.extmetadata||{};
 const license=meta.LicenseShortName?.value;
 if(!['https://upload.wikimedia.org','https://thumb.wikimedia.org'].includes(thumb.origin)||
  original.origin!=='https://commons.wikimedia.org'||
  !/^(?:CC BY(?:-SA)? [\d.]+|CC0(?: 1.0)?|Public domain|Public Domain Mark)$/i.test(license))return null;
 const artist=commonsText(meta.Artist?.value).slice(0,180);
 if(/^CC BY/i.test(license)&&!artist)return null;
 const licenseUrl=meta.LicenseUrl?.value?.replace(/^http:/,'https:')||'';
 for(const field of ['utm_source','utm_campaign','utm_content'])thumb.searchParams.delete(field);
 const context=[name,...categories,description].join(' ');
 return {thumb:thumb.href,original:original.href,artist,license,context,
  cultural:culturalImage.test(context),
  licenseUrl:licenseUrl.startsWith('https://creativecommons.org/')?licenseUrl:''};
}
async function commonsArticlePhotos(titles){
 const pages=await queryWikimedia('commons.wikimedia.org',{
  titles:titles.map(title=>'File:'+title).join('|'),prop:'imageinfo',iiprop:'url|extmetadata',
  iiurlwidth:'640',iiextmetadatafilter:commonsMetadata
 });
 const photos=new Map(pages.map(page=>[page.title.slice(5),readCommonsPhoto(page)]));
 return titles.map(title=>photos.get(title.replaceAll('_',' '))).filter(Boolean);
}
function fetchCommonsPhoto(title){
 if(!commonsPhotos.has(title)){
  commonsPhotos.set(title,commonsArticlePhotos([title]).then(([photo])=>photo).catch(error=>{
   commonsPhotos.delete(title);
   throw error;
  }));
 }
 return commonsPhotos.get(title);
}
function lookupWikipediaArticle(title,language){
 const key=language+':'+title;
 if(!wikipediaArticles.has(key)){
  const host=language==='en'?'en.wikipedia.org':'ko.wikipedia.org';
  const request=queryWikimedia(host,{titles:title,prop:'pageimages|pageprops|images|langlinks',
   piprop:'name',pilicense:'free',ppprop:'disambiguation|wikibase_item',imlimit:'30',lllang:'ko',redirects:'1'
  }).then(([page])=>page&&!page.missing&&page.pageprops?.disambiguation===undefined?page:null).catch(error=>{
   wikipediaArticles.delete(key);
   throw error;
  });
  wikipediaArticles.set(key,request);
 }
 return wikipediaArticles.get(key);
}
function relevantPhotoFile(name){
 return name&&/\.(jpe?g|png|webp)$/i.test(name)&&!nonIllustrativeFile.test(name.replaceAll('_',' '));
}
async function searchCommonsPhotos(title){
 const topic=title.replace(/ \([^)]*\)$/,'');
 if(!/^[\p{L}\p{N} .’'(),–-]{5,100}$/u.test(topic))return [];
 const pages=await queryWikimedia('commons.wikimedia.org',{
  generator:'search',gsrnamespace:'6',gsrlimit:'10',gsrsearch:'"'+topic+'" filetype:bitmap',
  prop:'imageinfo',iiprop:'url|extmetadata',iiurlwidth:'640',iiextmetadatafilter:commonsMetadata
 });
 const term=topic.toLowerCase();
 return pages.sort((a,b)=>a.index-b.index).map(readCommonsPhoto)
  .filter(photo=>photo?.cultural&&photo.context.toLowerCase().includes(term));
}
function findRepresentativePhotos(title,language){
 const key=language+':'+title;
 if(!articlePhotos.has(key)){
  const request=lookupWikipediaArticle(title,language).then(page=>{
   const attached=page?.images?.map(file=>file.title.replace(/^[^:]+:/,''))||[];
   const candidates=[...new Set([page?.pageimage,...attached].filter(relevantPhotoFile))].slice(0,10);
   return candidates.length?commonsArticlePhotos(candidates):[];
  }).then(photos=>photos.sort((a,b)=>Number(b.cultural)-Number(a.cultural)))
   .catch(error=>{articlePhotos.delete(key);throw error;});
  articlePhotos.set(key,request);
 }
 return articlePhotos.get(key);
}
function loadPolityArticle(scope){
 const slot=scope.querySelector('[data-polity-article]');
 if(!slot)return;
 lookupWikipediaArticle(slot.dataset.polityArticle,'en').then(page=>{
  if(!page||!slot.isConnected)return;
  const korean=page.langlinks?.[0]?.title;
  const host=korean?'https://ko.wikipedia.org/wiki/':'https://en.wikipedia.org/wiki/';
  slot.innerHTML=sourceLink([korean?'한국어 백과사전':'백과사전 원문',
   host+encodeURIComponent((korean||page.title).replaceAll(' ','_'))]);
 }).catch(()=>{});
}
function loadDetailPhotos(scope){
 for(const box of scope.querySelectorAll(':is([data-detail-photo],[data-photo-article]):not([data-photo-started])')){
  box.dataset.photoStarted='';
  const {detailPhoto,photoArticle,photoLanguage}=box.dataset;
  const deadline=Date.now()+14000;
  let expired=false;
  const timer=setTimeout(()=>{expired=true;fallback();},14000);
  const fallback=()=>{
   clearTimeout(timer);
   if(!box.isConnected)return;
   box.innerHTML='<a href="'+safe(box.dataset.photoSearch)+'" target="_blank" rel="noopener">위키미디어에서 사진 찾아보기 ↗</a>';
  };
  const render=(photos,caption,onEmpty=fallback)=>{
   if(expired||!box.isConnected)return;
   const [photo,...remaining]=photos.filter(Boolean);
   if(!photo){onEmpty();return;}
   const img=new Image();
   img.alt=caption;
   img.decoding='async';
   const next=()=>{
    clearTimeout(wait);
    img.onload=null;
    img.onerror=null;
    render(remaining,caption,onEmpty);
   };
   const wait=setTimeout(next,Math.min(4000,Math.max(0,deadline-Date.now())));
   img.onerror=next;
   img.onload=()=>{
    clearTimeout(wait);
    if(expired||!box.isConnected)return;
    if(!img.naturalWidth||!img.naturalHeight){next();return;}
    clearTimeout(timer);
    box.innerHTML='<figure class="artifact-photo"><a href="'+safe(photo.original)+'" target="_blank" rel="noopener"></a>'+
     '<figcaption><strong>'+safe(caption)+'</strong>'+
     '<span>'+sourceLink([photo.artist?photo.artist+' · 원본':'위키미디어 원본',photo.original])+' · '+
     (photo.licenseUrl?sourceLink([photo.license,photo.licenseUrl]):safe(photo.license))+'</span></figcaption></figure>';
    box.querySelector('figure > a').append(img);
   };
   img.src=photo.thumb;
  };
  const caption='관련 그림·사진 · 시기와 장소는 원본 참고';
  const fromCommons=()=>box.isConnected&&searchCommonsPhotos(photoArticle).then(photos=>render(photos,caption)).catch(fallback);
  const fromArticle=()=>findRepresentativePhotos(photoArticle,photoLanguage).then(photos=>
   render(photos,caption,fromCommons)).catch(fromCommons);
  const request=detailPhoto
   ?fetchCommonsPhoto(detailPhoto).catch(()=>null).then(photo=>photo
    ?render([photo],box.dataset.photoCaption,()=>fromArticle().catch(fallback))
    :fromArticle())
   :fromArticle();
  request.catch(()=>{if(box.isConnected)fallback();});
 }
}
