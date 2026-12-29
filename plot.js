(()=>{
const sec=document.querySelector('.plot'),land=sec&&sec.querySelector('.land');if(!land)return;
// Typical plot sizes in feet, drawn on one scale
const P=[{n:'5 Marla',w:25,d:45,cars:1},{n:'10 Marla',w:35,d:65,cars:2},{n:'1 Kanal',w:50,d:90,cars:3}];
const INFO={lawn:['Back garden','Private open space behind the house.'],house:['Covered home','Living, dining, kitchen and bedrooms over two floors.'],porch:['Car porch','Off-street parking inside your boundary wall.'],front:['Front lawn','A planted strip between the gate and your door.']};
const CX=250,BY=480;
const box=document.createElement('div');box.className='pp';
box.innerHTML=`<svg viewBox="90 -12 320 542" role="img">
<g class="zones">${Object.keys(INFO).map(z=>`<g class="z z-${z}" data-z="${z}" tabindex="0" role="button" aria-label="${INFO[z][0]}"><rect rx="4"/><text>${INFO[z][0]}</text></g>`).join('')}</g>
<g class="cars"></g><rect class="wall" pathLength="1" rx="3"/><path class="dim"/><text class="tw"></text><text class="td"></text><text class="road" x="250" y="522">Street</text></svg>
<div class="side"><div class="view"><button class="big" aria-label="Open photo full screen"><img class="ph" alt=""></button><i class="bar"></i><button class="play"></button></div><div class="thumbs">${Object.keys(INFO).map(z=>`<button data-z="${z}"><img alt=""><span>${INFO[z][0]}</span></button>`).join('')}</div><p class="pcap"></p><p class="facts"><b></b><span></span></p></div><dialog class="lb" aria-label="Photo viewer"><img alt=""><p></p><div><button data-s="-1">Previous</button><button data-s="0">Close</button><button data-s="1">Next</button></div></dialog>`;
const head=document.createElement('h3');head.className='pph';head.textContent='Walk around your plot';sec.querySelector('.pg').after(head,box);land.style.display='none';sec.querySelector('.land~small')?.remove();
const $=s=>box.querySelector(s),set=(e,o)=>{for(const k in o)e.style[k]=o[k]+'px'};
const KEYS=Object.keys(INFO),SIZE=[5,10,20];let size=5,zone='house';
const src=z=>`media/zone-${size}-${z}.webp`;
const cap=z=>{zone=z;box.querySelectorAll('.z').forEach(g=>g.classList.toggle('on',g.dataset.z===z));
 box.querySelectorAll('.thumbs button').forEach(t=>{t.setAttribute('aria-pressed',t.dataset.z===z);t.firstChild.src=src(t.dataset.z)});
 const im=$('.ph');if(im.getAttribute('src')!==src(z)){const old=im.cloneNode();old.className='old';if(im.getAttribute('src')){im.before(old);setTimeout(()=>old.remove(),900)}
  im.src=src(z);im.alt=`Sample view: ${INFO[z][0]}`;if(!still)im.animate([{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0 0 0 0)'}],{duration:850,easing:'cubic-bezier(.7,0,.2,1)'});
  im.style.animation='none';void im.offsetWidth;im.style.animation=''}
 $('.pcap').innerHTML=`<b>${INFO[z][0]}.</b> ${INFO[z][1]}`;
 if($('.lb').open)full()};
const step=n=>cap(KEYS[(KEYS.indexOf(zone)+n+KEYS.length)%KEYS.length]);
const full=()=>{$('.lb img').src=src(zone);$('.lb img').alt=INFO[zone][0];$('.lb p').textContent=`${INFO[zone][0]}, ${size===20?'1 Kanal':size+' Marla'} sample`};
// Automatic tour: runs while visible, stops as soon as the visitor picks something
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;let auto=!still,seen=false,timer;
const tour=()=>{clearInterval(timer);const on=auto&&seen;box.classList.toggle('playing',on);$('.play').textContent=auto?'Pause tour':'Play tour';
 const bar=$('.bar');bar.style.animation='none';void bar.offsetWidth;bar.style.animation='';if(on)timer=setInterval(()=>{step(1);tour()},4500)};
const pick=z=>{auto=false;tour();cap(z)};
let area=0,raf;
function draw(i){size=SIZE[i];const p=P[i],K=[320,385,450][i]/p.d,w=p.w*K,d=p.d*K,x=CX-w/2,y=BY-d,h={lawn:.16,house:.52,porch:.22,front:.10};
 let t=y;for(const z of ['lawn','house','porch','front']){const g=$('.z-'+z),zh=d*h[z];
  const pw=z==='porch'?w*.68:w,zx=z==='porch'?x+w-pw:x;
  set(g.querySelector('rect'),{x:zx+4,y:t+3,width:pw-8,height:zh-6});const tx=g.querySelector('text');
  tx.style.translate=`${zx+pw/2}px ${z==='porch'?t+16:t+zh/2+4}px`;t+=zh}
 set($('.wall'),{x,y,width:w,height:d});
 const cw=Math.min(36,w*.68/p.cars-8),ch=Math.min(cw*1.8,d*.22-26),px=x+w*.32,step=w*.68/p.cars;
 $('.cars').innerHTML=Array.from({length:p.cars},(_,c)=>{const cx=px+step*c+(step-cw)/2,cy=y+d*.9-ch-5;
  return `<g style="--d:${.45+c*.18}s"><rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="${cw*.3}"/><rect class="glass" x="${cx+cw*.15}" y="${cy+ch*.25}" width="${cw*.7}" height="${ch*.2}" rx="3"/></g>`}).join('');
 $('.dim').setAttribute('d',`M${x} ${y-12}H${x+w}M${x} ${y-17}v10M${x+w} ${y-17}v10M${x-12} ${y}V${BY}M${x-17} ${y}h10M${x-17} ${BY}h10`);
 $('.tw').textContent=p.w+' ft';set($('.tw'),{x:CX,y:y-20});$('.tw').style.translate=`${CX}px ${y-20}px`;
 $('.td').textContent=p.d+' ft';$('.td').style.translate=`${x-22}px ${y+d/2}px`;
 $('svg').setAttribute('aria-label',`${p.n} sample plot, ${p.w} by ${p.d} feet`);
 $('.wall').classList.remove('go');void box.offsetWidth;$('.wall').classList.add('go');
 const to=p.w*p.d,from=area,t0=performance.now();cancelAnimationFrame(raf);
 (function count(now){const k=Math.min(1,((now||t0)-t0)/900);area=Math.round(from+(to-from)*(1-(1-k)**3));$('.facts b').textContent=area.toLocaleString('en-US')+' sq ft';if(k<1)raf=requestAnimationFrame(count)})();
 $('.facts span').textContent=`Typical ${p.n} plot. Confirm exact dimensions with our team.`;
 cap('house');tour()}
box.querySelectorAll('.z').forEach(g=>g.onmouseenter=g.onfocus=g.onclick=()=>pick(g.dataset.z));
box.querySelectorAll('.thumbs button').forEach(t=>t.onclick=()=>pick(t.dataset.z));
$('.play').onclick=()=>{auto=!auto;tour()};
$('.big').onclick=()=>{auto=false;tour();full();$('.lb').showModal()};
box.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>+b.dataset.s?step(+b.dataset.s):$('.lb').close());
$('.lb').onkeydown=e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)};
const tabs=[...sec.querySelectorAll('.tabs button')];tabs.forEach((b,i)=>b.addEventListener('click',()=>draw(i)));
draw(Math.max(0,tabs.findIndex(b=>b.getAttribute('aria-pressed')==='true')));
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)box.classList.add('in');tour()},{threshold:.35}).observe(box);
})();
