/* Resolve the artwork of the exact work found by the online search. */
const screenArtworkCache=new Map();
const screenArtworkTargets=new WeakMap();

function screenArtworkURL(value,host){
 try{
  const url=new URL(value);
  return url.protocol==='https:'&&url.hostname===host?url.href:null;
 }catch(_){return null;}
}

async function screenArtworkJSON(url){
 const response=await fetch(url,{credentials:'omit',signal:AbortSignal.timeout(6500)});
 if(!response.ok)throw new Error('Artwork source unavailable');
 return response.json();
}

async function kmdbArtwork(id){
 if(!/^[A-Z]{1,2}\/\d{5,7}$/.test(id))return null;
 const url='https://www.kmdb.or.kr/db/kor/detail/movie/'+id;
 const response=await fetch(url,{credentials:'omit',signal:AbortSignal.timeout(6500)});
 if(!response.ok)return null;
 const page=await response.text();
 const poster=page.match(/class="mImg1"[^>]*>\s*<span[^>]+(https?:\/\/file\.koreafilm\.or\.kr\/thm\/02\/[\w/.%-]+\.(?:jpe?g|png|webp))(?=['"])/i)?.[1];
 return poster?[poster.replace(/^http:/,'https:'),url,'포스터 · 한국영상자료원 KMDb']:null;
}

async function tvmazeArtwork(imdb){
 if(!/^tt\d+$/.test(imdb))return null;
 const show=await screenArtworkJSON('https://api.tvmaze.com/lookup/shows?imdb='+imdb);
 const image=screenArtworkURL(show.image?.medium,'static.tvmaze.com');
 const url=screenArtworkURL(show.url,'www.tvmaze.com');
 return image&&url&&show.externals?.imdb===imdb?[image,url,'포스터 · TVmaze']:null;
}

async function commonsScreenArtwork(file){
 if(!file)return null;
 const image=await fetchCommonsPhoto(file);
 if(!image)return null;
 return [image.thumb,image.original,'위키미디어 공용 · '+[image.artist,image.license].filter(Boolean).join(' · '),image.licenseUrl,image.license];
}

function screenArtworkBox(){
 return '<div class="screen-artwork" data-screen-artwork aria-busy="true"></div>';
}
const screenArtworkObserver=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  if(!target.isConnected||!isIntersecting)continue;
  screenArtworkObserver.unobserve(target);
  const work=screenArtworkTargets.get(target);
  if(work)showScreenArtwork(target,work);
 }
},{rootMargin:'260px 0px'});

function observeScreenArtwork(container,works){
 // A reranked list replaces its old cards. Release their observation targets.
 for(const box of container.querySelectorAll('[data-screen-artwork]'))screenArtworkObserver.unobserve(box);
 if(!works)return;
 container.querySelectorAll('[data-screen-artwork]').forEach((box,index)=>{
  screenArtworkTargets.set(box,works[index]);
  screenArtworkObserver.observe(box);
 });
}

function screenArtworkCandidates(work){
 const key=work.item||work.url;
 if(!screenArtworkCache.has(key)){
  if(screenArtworkCache.size>=160)screenArtworkCache.delete(screenArtworkCache.keys().next().value);
  const task=loadScreenArtworkCandidates(work).catch(error=>{screenArtworkCache.delete(key);throw error;});
  screenArtworkCache.set(key,task);
 }
 return screenArtworkCache.get(key);
}

async function loadScreenArtworkCandidates(work){
 const metadata=Object.hasOwn(screenEditionDetails,work.item)?screenEditionDetails[work.item]:null;
 if(metadata?.preview)return [metadata.preview];
 const local=periodMedia.find(item=>String(item.release).slice(0,4)===work.release.slice(0,4)&&
  [item.title,item.original].filter(Boolean).some(title=>[work.title,work.original].some(value=>screenWorkName(title)===screenWorkName(value))));
 if(local&&Object.hasOwn(periodMediaPreviews,local.id))return [periodMediaPreviews[local.id]];

 let claims={};
 if(/^Q[1-9]\d*$/.test(work.item||'')){
  const params=new URLSearchParams({action:'wbgetentities',ids:work.item,props:'claims',format:'json',origin:'*'});
  claims=await screenArtworkJSON('https://www.wikidata.org/w/api.php?'+params)
   .then(result=>result.entities?.[work.item]?.claims||{}).catch(()=>({}));
 }
 const claim=property=>claims[property]?.find(statement=>statement.rank!=='deprecated')?.mainsnak.datavalue?.value;
 const trailer=claims.P1651?.find(statement=>statement.rank!=='deprecated'&&
  statement.qualifiers?.P3831?.some(qualifier=>qualifier.datavalue?.value?.id==='Q622550'))?.mainsnak.datavalue?.value;
 const imageTasks=[];
 if(claim('P3704'))imageTasks.push(kmdbArtwork(claim('P3704')));
 if(work.type==='드라마'||work.type==='다큐멘터리')imageTasks.push(tvmazeArtwork(claim('P345')));
 if(/^[\w-]{11}$/.test(trailer||''))imageTasks.push(Promise.resolve([
  'https://i.ytimg.com/vi/'+trailer+'/hqdefault.jpg','https://www.youtube.com/watch?v='+trailer,'예고편 미리보기']));
 if(work.freeImage||claim('P18'))imageTasks.push(commonsScreenArtwork(work.freeImage||claim('P18')));
 return (await Promise.allSettled(imageTasks)).flatMap(result=>result.status==='fulfilled'&&result.value?[result.value]:[]);
}

async function showScreenArtwork(box,work){
 const images=await screenArtworkCandidates(work).catch(()=>[]);
 let i=0;
 function next(){
  if(!box.isConnected)return;
  const preview=images[i++];
  if(!preview){
   box.hidden=true;
   return;
  }
  box.innerHTML=mediaPreview(work,preview);
  const img=box.querySelector('img');
  img.addEventListener('error',next,{once:true});
 }
 box.removeAttribute('aria-busy');
 next();
}
