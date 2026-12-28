(()=>{
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,$=s=>document.querySelector(s),cl=v=>Math.min(1,Math.max(0,v));
const mask=$('#mask'),words=$('#words'),rows=[...document.querySelectorAll('.lx a')],foot=document.createElement('div');
foot.className='giant';foot.setAttribute('aria-hidden','true');foot.innerHTML=[...'ENCLAVE'].map((c,i)=>`<i style="transition-delay:${i*70}ms;background-position:${i*16.6}% 60%">${c}</i>`).join('');
$('footer').before(foot);
if(mask&&innerWidth<innerHeight)mask.setAttribute('preserveAspectRatio','xMidYMid meet');
new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&foot.classList.add('in')),{threshold:.3}).observe(foot);
if(words)words.innerHTML=words.textContent.trim().split(/\s+/).map(w=>`<span>${w}</span>`).join(' ');
const prog=el=>{const r=el.getBoundingClientRect();return cl(-r.top/(r.height-innerHeight))};
let k=0;
(function tick(){requestAnimationFrame(tick);
 if(mask){const p=prog($('.ko'));k+=(p-k)*(calm?1:.12);
  $('#cut').style.transform=`scale(${1+Math.pow(cl(k/.8),3)*24})`;mask.style.opacity=1-cl((k-.62)/.18);
  $('.ko img').style.transform=`scale(${1.25-cl(k)*.25})`;$('.ko p').style.opacity=cl((k-.82)/.12)}
 if(words){const r=words.getBoundingClientRect(),p=calm?1:cl((innerHeight*.85-r.top)/(r.height+innerHeight*.35)),s=words.children;
  for(let i=0;i<s.length;i++)s[i].style.opacity=.12+.88*cl(p*s.length-i)}
 let best=null,d=1e9;rows.forEach(a=>{const r=a.getBoundingClientRect(),c=r.top+r.height/2-innerHeight/2;
  if(Math.abs(c)<d){d=Math.abs(c);best=a}if(!calm)a.firstElementChild.style.translate=`0 ${c*-.12}px`});
 const hov=rows.find(a=>a.matches(':hover,:focus-visible'));rows.forEach(a=>a.classList.toggle('on',a===(hov||best)));
})();
})();
