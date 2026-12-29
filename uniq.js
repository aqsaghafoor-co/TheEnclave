(()=>{
const $$=(s,r=document)=>[...r.querySelectorAll(s)],cl=v=>Math.min(1,Math.max(0,v)),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const sec=t=>$$('section').find(s=>s.querySelector('h2,h3')?.textContent.trim().replace(/\s+/g,' ')===t);
/* questions become doors */
const q=document.querySelector('.faq');
if(q){const d=$$('.q',q).map(x=>[x.querySelector('span').textContent,x.querySelector('.an p').textContent]);
 q.className='doors';q.innerHTML=`<h3 class="dh">Knock, and we answer</h3><p>Common questions. Open a door.</p><div class="row">${d.map(([a,b],i)=>`<button class="door" aria-expanded="false" style="--i:${i}"><span class="in"><span>${b}</span></span><span class="leaf"><b>0${i+1}</b><span>${a}</span></span></button>`).join('')}</div>`;
 $$('.door',q).forEach(e=>e.onclick=()=>e.setAttribute('aria-expanded',e.classList.toggle('open')))}
/* site visit: the gate opens */
let g=sec('Arrange a site visit');
if(g){g.className='gate';g.innerHTML=`<div class="gp"><img class="bk" src="media/aerial.webp" alt="Concept view: the colony"><div class="msg"><h3>Arrange a site visit</h3><p>See the plots and streets in person.</p><a class="seal" href="contact.html"><svg viewBox="0 0 200 200" aria-hidden="true"><path id="c" d="M100 18a82 82 0 1 1-.1 0" fill="none"/><text><textPath href="#c" textLength="510">BOOK A VISIT • WALK THE STREETS •</textPath></text></svg><span>Book a visit</span></a></div><div class="wing l"><img src="media/gate.webp" alt=""></div><div class="wing r2"><img src="media/gate.webp" alt=""></div><em>Scroll to open the gate</em></div>`}
/* sizes: live plot */
const z=sec('Sizes');
if(z){const d=[['5 Marla',3,1,'h5',.5],['10 Marla',4,2,'h10',.707],['1 Kanal',5,3,'k1',1]];
 z.className='plot';z.innerHTML=`<h3 class="dh">Find your plot</h3><div class="tabs">${d.map(x=>`<button>${x[0]}</button>`).join('')}<i></i></div><div class="pg"><figure><img alt=""></figure><div><div class="land"><div class="lot"><span></span></div></div><small>Plot area, drawn to compare</small><dl><div><dt>Bedrooms</dt><dd></dd></div><div><dt>Car spaces</dt><dd></dd></div><div><dt>Price</dt><dd class="pr">On request</dd></div></dl><a class="btn" href="contact.html">Ask for price</a></div></div>`;
 const img=z.querySelector('img'),dd=$$('dd',z),tabs=$$('.tabs button',z);
 const pick=i=>{const [n,b,c,m,s]=d[i];tabs.forEach((t,j)=>t.setAttribute('aria-pressed',i===j));z.querySelector('.tabs i').style.translate=`${i*100}% 0`;
  img.src=`media/${m}.webp`;img.alt=`Concept view: ${n} home`;if(!calm)img.animate([{clipPath:'circle(0% at 50% 100%)',scale:1.3},{clipPath:'circle(140% at 50% 100%)',scale:1}],{duration:1100,easing:'cubic-bezier(.7,0,.2,1)'});
  const l=z.querySelector('.lot');l.style.width=l.style.height=s*100+'%';l.firstChild.textContent=n;
  dd[0].innerHTML='<u></u>'.repeat(b)+b;dd[1].innerHTML='<u></u>'.repeat(c)+c};
 tabs.forEach((t,i)=>t.onclick=()=>pick(i));pick(0)}
g=document.querySelector('.gate');
let k=0;if(g)(function tick(){requestAnimationFrame(tick);
 const r=g.getBoundingClientRect(),p=calm?1:cl(-r.top/(r.height-innerHeight));k+=(p-k)*.1;const o=cl((k-.08)/.62),e=o*o*(3-2*o);
 g.querySelector('.l').style.translate=`${-e*101}% 0`;g.querySelector('.r2').style.translate=`${e*101}% 0`;
 g.querySelector('.bk').style.scale=1.35-.35*e;const m=g.querySelector('.msg');m.style.opacity=cl((k-.45)/.3);m.style.translate=`0 ${(1-e)*60}px`;
 g.querySelector('em').style.opacity=1-cl(k*6)})();
})();
