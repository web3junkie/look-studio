{
const url=p=>window.ASSETS?.[p]||p;
const $=id=>document.getElementById(id),still=matchMedia('(prefers-reduced-motion:reduce)').matches;

const CLIP={1:'shiwoo',2:'phthy',4:'renaissance',5:'epione',6:'shiwoo',7:'phthy',9:'renaissance',10:'shiwoo',11:'phthy',12:'epione'};
const wall=$('wall');
if(wall){
  wall.innerHTML=Array.from({length:30},(_,i)=>{const n=i+1;return `<button type="button" data-n="${n}" aria-label="Keep frame ${n}" style="--d:${((i*7)%30)*.03}s"><img src="${url(`stills/${String(n).padStart(2,'0')}.jpg`)}" alt=""></button>`}).join('');
  const keep=b=>{
    wall.querySelector('video')?.remove();
    wall.querySelectorAll('.keep').forEach(x=>x.classList.remove('keep'));
    const cols=getComputedStyle(wall).gridTemplateColumns.split(' ').length,i=b.dataset.n-1,c=i%cols,rows=Math.ceil(30/cols),y=Math.floor(i/cols);
    b.classList.add('keep');
    b.style.setProperty('--x',c==0?'left':c==cols-1?'right':'center');b.style.setProperty('--y',y==0?'top':y==rows-1?'bottom':'center');
    wall.classList.add('cut');
    const clip=CLIP[b.dataset.n];
    if(clip&&!still){const v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.src=url(`media/${clip}.mp4`);v.poster=b.firstChild.src;b.append(v);v.play().catch(()=>{})}
  };
  wall.onclick=e=>{const b=e.target.closest('button');if(b)keep(b)};
  const first=()=>keep(wall.children[innerWidth<=600?9:3]);
  still?first():setTimeout(first,1400);
}

const CASES=['Virtual KOL promotion','Launch video','Viral coverage'];
if($('cases'))$('cases').innerHTML=CASES.map(t=>`<a href="case.html"><div class="slot">AI video goes here</div><h3>${t}</h3><p class="soft">Client, market and the result in one line</p></a>`).join('');

const FILM=[['shiwoo','By Shiwoo','Fashion'],['consensus','Consensus Hong Kong','Event recap',1],['renaissance','Renaissance Riverside Saigon','Commercial'],['phthy','PHTHY campaign','Fashion'],['token2049','TOKEN2049 Singapore','Event recap',1],['epione','Epione','Commercial'],['podcast','Polkadot Insider with Bifrost','Podcast',1]];
const reel=$('reel');
if(reel){
  reel.innerHTML=FILM.map(([f,t,k,w])=>`<figure${w?' class="w"':''}><video data-auto src="${url(`media/${f}.mp4`)}" poster="${url(`media/${f}.jpg`)}" muted loop playsinline preload="none" aria-label="${t}"></video><figcaption>${t}<span>${k}</span></figcaption></figure>`).join('');
}
if(!still){const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()),{threshold:.2});document.querySelectorAll('video[data-auto]').forEach(v=>io.observe(v))}
if($('tries'))$('tries').innerHTML=Array.from({length:10},(_,i)=>`<div class="slot">Video ${i+1}</div>`).join('');
}
