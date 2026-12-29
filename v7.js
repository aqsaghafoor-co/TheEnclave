(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],cl=v=>Math.min(1,Math.max(0,v));
const make=(c,h)=>{const e=document.createElement('section');e.className=c;e.innerHTML=h;return e},jobs=[];
/* site visit: same house as the hero, lettering behind it */
const ct=$('.cta');
if(ct){const n=make('sv',`<h3><small>Arrange a</small><span>SITE VISIT</span></h3><img src="media/house-cut.webp" alt="Concept view: a finished home"><div class="act"><p>See the plots and streets in person.</p><a href="contact.html">Book a visit<i>→</i></a></div>`);
 ct.replaceWith(n);jobs.push(()=>{const r=n.getBoundingClientRect(),k=cl(1-r.top/innerHeight);
  $('h3',n).style.translate=`0 ${(1-k)*35}vh`;$('img',n).style.scale=.9+k*.1})}
/* questions: no photos, rolling text */
$('.fol')?.remove();$$('.er button span').forEach(s=>{s.innerHTML=`<u data-t="${s.textContent}">${s.textContent}</u>`});
/* colony panels: more to read */
const more=[['One guarded entrance welcomes you in, with planting on both sides and a single point of arrival for every family.','Guarded entry|Single entrance'],['Tree-lined roads and footpaths connect the homes, so an evening walk can start right at your own door.','Footpaths|Street lighting'],['Open lawns, shaded benches and a timber pergola give children space to play and elders a place to sit.','Open lawns|Shaded seating']];
$$('.cl article').forEach((a,i)=>{const d=$('div',a);$('p',d).textContent=more[i][0];d.insertAdjacentHTML('beforeend',`<ul>${more[i][1].split('|').map(t=>`<li>${t}</li>`).join('')}</ul>`);a.insertAdjacentHTML('beforeend',`<b>0${i+1}</b>`)});
/* one magazine spread instead of repeated rows and cards */
const rows=$$('section').find(s=>s.textContent.includes('masjid at the heart'));
if(rows){const d=[['park','Walk','Curving paths, shaded benches and a timber pergola.'],['mosque','Pray','A masjid at the heart of the streets, in cream stone and walnut.'],['park2','Gather','Green corners where neighbours meet.']];
 const n=make('mag',`<h3>Life at The Enclave</h3>${d.map(([m,t,p],i)=>`<figure class="m${i}"><div><img src="media/${m}.webp" alt="Concept view: ${t}"></div><figcaption><b>${t}</b><span>${p}</span></figcaption></figure>`).join('')}<p>Gated entry — Tree-lined streets — Open lawns — Water, sewerage and street lighting</p>`);
 rows.replaceWith(n);$('.life2')?.remove();
 jobs.push(()=>$$('figure',n).forEach((f,i)=>{const r=f.getBoundingClientRect(),o=(r.top+r.height/2)/innerHeight-.5;$('img',f).style.translate=`0 ${-o*(8+i*3)}%`}))}
/* room by room: pinned showcase */
const rm=$$('section').find(s=>$('h2',s)?.textContent.trim().replace(/\s+/g,' ')==='Room by room');
if(rm){const d=$$('img',rm).map(m=>[m.getAttribute('src'),$('h3',m.closest('article')).textContent,$('p',m.closest('article')).textContent]);
 const n=make('rooms',`<div class="rp"><div class="rl"><h3>Room by room</h3><ol>${d.map(x=>`<li><button>${x[1]}</button></li>`).join('')}</ol></div><div class="rs">${d.map(([s,t,p],i)=>`<figure><img src="${s}" alt="${t}"><figcaption><b>${String(i+1).padStart(2,'0')} / ${String(d.length).padStart(2,'0')}</b><h4>${t}</h4><p>${p}</p></figcaption></figure>`).join('')}</div></div>`);
 n.style.height=d.length*45+100+'vh';rm.replaceWith(n);const li=$$('li',n),fg=$$('figure',n);let cur=-1;
 li.forEach((l,i)=>l.onclick=()=>scrollTo({top:n.offsetTop+(n.offsetHeight-innerHeight)*(i+.5)/d.length,behavior:'smooth'}));
 jobs.push(()=>{const r=n.getBoundingClientRect(),i=Math.min(d.length-1,Math.floor(cl(-r.top/(r.height-innerHeight))*d.length));
  if(i!==cur){cur=i;li.forEach((l,j)=>l.classList.toggle('on',i===j));fg.forEach((f,j)=>f.classList.toggle('on',j<=i))}})}
(function tick(){jobs.forEach(j=>j());requestAnimationFrame(tick)})();
})();
(()=>{
const size=new URLSearchParams(location.search).get('size');
if(size)document.querySelectorAll('input[name=s]').forEach(i=>{if(i.value===size)i.click()});
const q=document.querySelector('.ed .eh');
if(q)q.insertAdjacentHTML('beforeend','<a href="contact.html">Ask us something else →</a>');
document.querySelector('.ed .er button')?.click();
})();
