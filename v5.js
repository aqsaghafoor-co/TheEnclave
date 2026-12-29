(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],cl=v=>Math.min(1,Math.max(0,v)),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// new photo if it has been added to media/, otherwise the old one
const pic=(n,f)=>`<img src="media/${n}.webp" onerror="this.onerror=null;this.src='media/${f}.webp'" alt="">`;
const make=(c,h)=>{const e=document.createElement('section');e.className=c;e.innerHTML=h;return e},jobs=[];
const prog=e=>{const r=e.getBoundingClientRect();return cl(-r.top/(r.height-innerHeight))},view=e=>{const r=e.getBoundingClientRect();return cl((innerHeight-r.top)/(innerHeight+r.height))};
const w=$('#intro .word');
if(w){const t=w.lastChild,s=t.textContent.trim();t.remove();w.insertAdjacentHTML('beforeend',`<span class="ch">${[...s].map((c,i)=>`<i style="--i:${i}">${c}</i>`).join('')}</span>`);
 addEventListener('mousemove',e=>{if(!calm)$('.ch',w).style.translate=`${(.5-e.clientX/innerWidth)*30}px 0`})}
const st=$('.steps');
if(st){const d=$$('li',st).map(l=>[$('h4',l).textContent,$('p',l).textContent]),f=['door','gate','h10','house'];
 const n=make('hz',`<div class="hp"><div class="tr"><div class="th"><h3>How buying works</h3><p>Four steps from first message to booking.</p><span>Scroll →</span></div>${d.map(([a,b],i)=>`<article><b>0${i+1}</b><figure>${pic('step'+(i+1),f[i])}</figure><div><h4>${a}</h4><p>${b}</p></div></article>`).join('')}</div><i></i></div>`);
 st.replaceWith(n);const tr=$('.tr',n);let k=0;
 jobs.push(()=>{k+=(prog(n)-k)*.09;const x=-k*(tr.scrollWidth-innerWidth);tr.style.transform=`translateX(${x}px)`;$('.hp>i',n).style.scale=`${k} 1`;
  $$('article',n).forEach(a=>{const o=(a.getBoundingClientRect().left+a.offsetWidth/2-innerWidth/2)/innerWidth;$('img',a).style.translate=`${-o*9}% 0`;$('b',a).style.translate=`${o*160}px 0`})})}
const dr=$('.doors');
if(dr){const d=$$('.door',dr).map(x=>[$('.leaf>span',x).textContent,$('.in>span',x).textContent]),f=['h10','k1','gate','house'];
 const n=make('ed',`<div class="eh"><h3>Questions, answered</h3><p>What families ask before they visit.</p></div>${d.map(([a,b],i)=>`<div class="er"><button aria-expanded="false"><small>0${i+1}</small><span>${a}</span><em>Read</em></button><div><div><p>${b}</p></div></div></div>`).join('')}<figure class="fol" aria-hidden="true">${d.map((_,i)=>pic('faq'+(i+1),f[i])).join('')}</figure>`);
 dr.replaceWith(n);const fol=$('.fol',n),rows=$$('.er',n);
 rows.forEach((r,i)=>{const b=r.firstChild;b.onclick=()=>{const o=r.classList.toggle('open');b.setAttribute('aria-expanded',o);b.lastChild.textContent=o?'Close':'Read'};
  b.onmouseenter=()=>{fol.classList.add('on');$$('img',fol).forEach((m,j)=>m.classList.toggle('s',i===j))};b.onmouseleave=()=>fol.classList.remove('on')});
 n.onmousemove=e=>{fol.style.transform=`translate(${e.clientX+30}px,${e.clientY-110}px)`}}
const gt=$('.gate');
if(gt){const n=make('cta',`<div class="cp"><figure>${pic('visit','house')}</figure><h3><span>Arrange a</span><span>site visit</span></h3><div class="card"><p>See the plots and streets in person.</p><a href="contact.html">Book a visit <b>→</b></a></div></div>`);
 gt.replaceWith(n);let k=0;jobs.push(()=>{k+=(prog(n)-k)*.1;const e=cl(k/.7),q=1-e*e*(3-2*e);
  $('figure',n).style.clipPath=`inset(${q*30}% ${q*32}% round ${q*400}px ${q*400}px 8px 8px)`;$('img',n).style.scale=1+q*.3;
  const [a,b]=$$('h3 span',n);a.style.translate=`${-q*14}vw 0`;b.style.translate=`${q*14}vw 0`;
  const c=$('.card',n);c.style.opacity=cl((k-.6)/.2);c.style.translate=`0 ${(1-cl((k-.6)/.2))*50}px`})}
const ar=$$('section').find(s=>$('h2',s)?.textContent.trim().replace(/\s+/g,' ')==='Around you');
if(ar){const d=[['colony1','gate','Arrive','Main entrance','A guarded gateway with planting.'],['colony2','aerial','Wander','Streets and homes','An orderly layout with trees.'],['colony3','park','Breathe','Green corners','Gardens beside each home.']];
 const mq=make('mq',['Planned streets · Green corners · Quiet evenings · ','Gated entry · Open lawns · Family homes · '].map(t=>`<div>${t.repeat(4)}</div>`).join(''));
 const n=make('col',`<div class="cl">${d.map(([a,f,v,t,p],i)=>`<article>${pic(a,f)}<div><small>${v}</small><h3>${t}</h3><p>${p}</p></div></article>`).join('')}</div>`);
 ar.replaceWith(mq,n);const cards=$$('article',n);
 jobs.push(()=>{const v=view(mq)-.5;$$('div',mq).forEach((e,i)=>e.style.translate=`${(i?1:-1)*v*500-600}px 0`);
  const i=Math.min(2,Math.floor(prog(n)*3));cards.forEach((c,j)=>c.classList.toggle('on',i===j))})}
(function tick(){jobs.forEach(j=>j());requestAnimationFrame(tick)})();
})();
