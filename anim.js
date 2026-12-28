const wide=matchMedia('(min-width:801px)'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('main h2,.top h1').forEach(h=>{if(h.closest('.cap'))return;h.classList.add('sp');h.closest('.r')?.classList.remove('r');h.innerHTML=h.textContent.split(' ').map((w,i)=>`<span><i style="transition-delay:${i*70}ms">${w}</i></span>`).join(' ')});
const see=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.2});
document.querySelectorAll('.sp,.rv').forEach(e=>see.observe(e));
const top_=document.querySelector('header'),hs=document.querySelector('.hs'),track=document.querySelector('.track');let last=scrollY,x=0;
addEventListener('scroll',()=>{top_.classList.toggle('up',scrollY>last&&scrollY>200);last=scrollY},{passive:true});
if(hs)(function move(){requestAnimationFrame(move);
 if(!wide.matches){track.style.transform='';return}
 const p=Math.min(1,Math.max(0,-hs.getBoundingClientRect().top/(hs.offsetHeight-innerHeight)));
 x+=(p*(track.scrollWidth-innerWidth)-x)*(still?1:.1);track.style.transform=`translateX(${-x}px)`})();
