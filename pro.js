(()=>{
const $$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion: reduce)').matches,cl=v=>Math.min(1,Math.max(0,v));
const sec=t=>$$('section').find(s=>s.querySelector('h2')?.textContent.trim().replace(/\s+/g,' ')===t);
let steps;
const b=sec('How buying works');
if(b){const d=$$('.life>div',b),img=['door','gate','h10','house'];
 b.className='steps';b.innerHTML=`<div class="pin2"><div class="st"><h3 class="ttl">How buying works</h3><div class="num"><div>${d.map((_,i)=>`<b>0${i+1}</b>`).join('')}</div></div><ol>${d.map(x=>`<li><h4>${x.querySelector('h3').textContent.replace(/^\d\.\s*/,'')}</h4><p>${x.querySelector('p').textContent}</p><i></i></li>`).join('')}</ol></div><div class="shots">${img.map(m=>`<img src="media/${m}.webp" alt="">`).join('')}</div></div>`;steps=b}
const q=sec('Common questions');
if(q){const d=$$('details',q);q.className='faq';
 q.innerHTML='<div class="fh"><h3 class="ttl">Common questions</h3><figure><img src="media/living.webp" alt=""></figure></div><div class="fl"></div>';
 const pic=q.querySelector('img'),m=['h10','k1','gate','house'];
 d.forEach((x,i)=>{const e=document.createElement('div');e.className='q';
  e.innerHTML=`<button aria-expanded="false"><span>${x.querySelector('summary').textContent}</span><em></em></button><div class="an"><div><p>${x.querySelector('p').textContent}</p></div></div>`;
  q.querySelector('.fl').append(e);const btn=e.firstChild;
  btn.onclick=()=>{const o=!e.classList.contains('open');$$('.q',q).forEach(y=>{y.classList.remove('open');y.firstChild.setAttribute('aria-expanded','false')});e.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);
   if(pic.dataset.m!==m[i]){pic.dataset.m=m[i];pic.src=`media/${m[i]}.webp`;pic.animate([{clipPath:'inset(100% 0 0 0)',scale:1.25},{clipPath:'inset(0)',scale:1}],{duration:calm?0:900,easing:'cubic-bezier(.7,0,.2,1)'})}}})}
const f=document.querySelector('form');
if(f){const s=f.closest('section'),sel=f.querySelector('select'),sizes=[['5 Marla','h5'],['10 Marla','h10'],['1 Kanal','k1']];
 sel.closest('label').outerHTML=`<fieldset><legend>Home size</legend>${sizes.map(([n,m],i)=>`<label class="pick"><input type="radio" name="s" value="${n}" ${i?'':'checked'}><img src="media/${m}.webp" alt=""><span>${n}</span></label>`).join('')}</fieldset>`;
 $$('input[name=n],textarea',f).forEach(i=>{i.placeholder=' ';const l=i.parentElement,t=document.createElement('span');l.className='fld';t.textContent=l.firstChild.textContent;l.firstChild.remove();l.append(t)});
 document.querySelector('.top')?.remove();
 s.className='contact';s.innerHTML='';
 s.insertAdjacentHTML('beforeend','<div class="cv"><img src="media/gate.webp" alt="Concept view: entrance"><div><h1>Come and see it in person</h1><p>Send your details and we will arrange a visit.</p></div></div><div class="cf"><h3 class="ttl">Contact us</h3><div class="chat" aria-hidden="true"></div></div>');
 s.querySelector('.cf .chat').before(f);f.classList.remove('r');
 const chat=s.querySelector('.chat'),show=()=>{const d=new FormData(f);chat.textContent=`Name: ${d.get('n')||'…'}\nSize: ${d.get('s')}\n${d.get('m')||''}`};
 f.addEventListener('input',show);show();
 const btn=f.querySelector('.btn');btn.onmousemove=e=>{const r=btn.getBoundingClientRect();if(!calm)btn.style.translate=`${(e.clientX-r.x-r.width/2)*.08}px ${(e.clientY-r.y-r.height/2)*.3}px`};btn.onmouseleave=()=>btn.style.translate=''}
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.15});
$$('.ttl,.q,.fld,.pick').forEach((e,i)=>{e.style.setProperty('--d',(i%4)*90+'ms');io.observe(e)});
let k=0;if(steps)(function tick(){requestAnimationFrame(tick);
 const r=steps.getBoundingClientRect(),p=cl(-r.top/(r.height-innerHeight));k+=(p*4-k)*(calm?1:.1);const n=Math.min(3,Math.floor(k));
 steps.querySelector('.num>div').style.transform=`translateY(${-n}em)`;
 $$('li',steps).forEach((l,i)=>{l.classList.toggle('on',i===n);l.lastChild.style.scale=`${cl(k-i)} 1`});
 $$('.shots img',steps).forEach((m,i)=>{const t=i?cl((k-i+.35)/.45):1;m.style.clipPath=`inset(${(1-t)*100}% 0 0 0)`;m.style.scale=1.25-.25*cl((k-i+.35)/1.3)})})();
})();
