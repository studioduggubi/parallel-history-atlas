Object.assign(mediaGroups,{
 'war-world':['europe','제1차 세계대전'],
 'war-europe':['europe','제2차 세계대전 · 유럽'],
 'war-asia':['japan','제2차 세계대전 · 아시아·태평양']
});
periodMedia.push(
 {id:'joyeux-noel',group:'war-world',title:'메리 크리스마스',original:'Joyeux Noël',release:'2005',type:'영화',basis:'실제 휴전에 바탕을 둔 극화',from:1914,to:1914,event:'war-christmas',setting:'1914년 12월 · 서부전선',
  plot:'참호전이 이어지던 크리스마스에 프랑스·스코틀랜드·독일 병사들이 잠시 무기를 내려놓습니다.',
  history:'여러 구간에서 각각 벌어진 휴전을 한곳의 인물들로 압축했습니다.',
  url:'https://www.sonypictures.com/movies/joyeuxnoelmerrychristmas'},
 {id:'battle-of-somme-film',group:'war-world',title:'솜 전투',original:'The Battle of the Somme',release:'1916',type:'기록영화',basis:'당시 촬영한 기록과 재연',from:1916,to:1916,event:'war-somme',setting:'1916년 · 프랑스 솜강 전역',
  plot:'전투 전후의 병사와 전장을 담아 전쟁이 한창이던 1916년 영국에서 상영한 무성영화입니다.',
  history:'전선에서 촬영한 기록과 일부 재연 장면이 함께 들어 있습니다.',
  url:'https://film.iwmcollections.org.uk/r/1310'},
 {id:'stalingrad-1993',group:'war-europe',title:'스탈린그라드',original:'Stalingrad',release:'1993',type:'영화',basis:'실제 전투를 배경으로 한 창작',from:1942,to:1943,event:'war-stalingrad',setting:'1942~1943년 · 독소전 스탈린그라드',
  plot:'독일 병사들이 스탈린그라드 전투에 투입되고 포위망 속에서 겨울을 맞습니다.',
  history:'포위와 항복은 실제 사건입니다. 영화는 가상의 병사들을 통해 이 전투를 좇습니다.',
  url:'https://www.filmportal.de/en/movie/stalingrad_ea43d4a6fbc95006e03053d50b37753d'},
 {id:'midway-2019',group:'war-asia',title:'미드웨이',original:'Midway',release:'2019',type:'영화',basis:'실제 해전 바탕',from:1941,to:1942,event:'war-midway',setting:'1941~1942년 · 진주만에서 미드웨이까지',
  plot:'진주만 공격 이후 미 해군의 조종사와 정보 장교들이 미드웨이 해전에 이릅니다.',
  history:'미드웨이 해전은 1942년 6월에 벌어졌습니다. 진주만 공격 장면은 그보다 앞선 1941년에 해당합니다.',
  url:'https://tv.apple.com/us/movie/midway/umc.cmc.1jedii9h5diwz4gedndnmpqfe'},
 {id:'saving-private-ryan',group:'war-europe',title:'라이언 일병 구하기',original:'Saving Private Ryan',release:'1998',type:'영화',basis:'실제 상륙을 배경으로 한 창작',from:1944,to:1944,event:'war-normandy',setting:'1944년 6월 · 프랑스 노르망디',
  plot:'상륙 작전에서 살아남은 분대가 한 병사를 찾아 프랑스 내륙으로 들어갑니다.',
  history:'오마하 해변 상륙은 실제 작전입니다. 영화 속 분대와 라이언 구출은 극화된 이야기입니다.',
  url:'https://amblin.com/movie/saving-private-ryan/'},
 {id:'band-of-brothers',group:'war-europe',title:'밴드 오브 브라더스',original:'Band of Brothers',release:'2001',type:'드라마',basis:'실재 부대의 증언과 기록 각색',from:1942,to:1945,event:'war-normandy',setting:'1942~1945년 · 훈련과 서유럽 전선',
  plot:'미 제101공수사단 이지 중대의 훈련부터 노르망디와 이후의 전투를 따라갑니다.',
  history:'지도는 중대가 참전한 1944년 노르망디 전역을 엽니다. 훈련과 다른 전투는 여러 해에 걸쳐 있습니다.',
  url:'https://www.hbo.com/band-of-brothers'},
 {id:'letters-iwo-jima',group:'war-asia',title:'이오지마에서 온 편지',original:'Letters from Iwo Jima',release:'2006',type:'영화',basis:'실제 전투와 편지에서 출발한 극화',from:1945,to:1945,event:'war-iwo-jima',setting:'1945년 · 이오지마',
  plot:'섬을 방어하던 일본군 병사들의 시점에서 이오지마 전투를 그립니다.',
  history:'구리바야시 다다미치와 이오지마 전투는 실재합니다. 등장인물의 구체적인 경험은 각색을 거쳤습니다.',
  url:'https://www.warnerbros.com/movies/letters-iwo-jima'},
 {id:'fireflies',group:'war-asia',title:'반딧불이의 묘',original:'Grave of the Fireflies',release:'1988',type:'애니메이션',basis:'전쟁 경험에서 나온 소설 각색',from:1945,to:1945,event:'war-kobe',setting:'1945년 · 일본 고베 일대',
  plot:'공습 이후 부모를 잃은 두 남매가 전쟁과 식량난 속에서 살아가려 합니다.',
  history:'고베 공습이라는 실제 배경에서 벌어지는 소설 속 이야기입니다. 군사 지도와 함께 민간인이 겪은 전쟁도 살펴볼 수 있습니다.',
  url:'https://www.ghibli.jp/works/hotarunohaka/'}
);
const warFilmIds=new Set(['joyeux-noel','gallipoli-film','battle-of-somme-film','lawrence','film-1917','all-quiet','dunkirk','schindlers-list','midway-2019','saving-private-ryan','band-of-brothers','stalingrad-1993','letters-iwo-jima','fireflies']);
function filmsForWar(id){
 const {start,end}=warCampaigns[id];
 return periodMedia.filter(work=>warFilmIds.has(work.id)&&work.from<=end&&work.to>=start);
}
