(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const T={5:['5 Marla home','3 bedrooms, 1 car','h5'],10:['10 Marla home','4 bedrooms, 2 cars','h10'],20:['1 Kanal home','5 bedrooms, 3 cars','k1'],gate:['Main entrance','One guarded point of arrival.','mp-gate'],masjid:['Masjid','Cream stone and walnut, at the heart of the streets.','mp-masjid'],park:['Central park','Lawns, shaded benches and a pergola.','mp-park']};
// Boxes [x, y, width, height] measured on each render
const row=(xs,y,w,h)=>xs.map(x=>[x,y,w,h]);
const MAP={
flat:{w:1264,h:848,
5:[...row([80,137,194,251,308,366,423,480,537],66,51,130),...row([80,137,194,251,308,366,423,480,537],243,51,141)],
10:[...row([687,776,864,952,1040,1128],56,73,136),...row([687,776,864,952,1040,1128],237,73,141)],
20:[...row([95,216,341,462],462,96,143),...row([90,213,339,460],612,96,143)],
park:[[668,445,350,332]],masjid:[[1025,430,185,350]],gate:[[550,715,164,48]]},
iso:{w:2576,h:1438,
5:[...row([248,357,465,573,681,790,898,1006,1114],102,88,215),...row([208,321,434,547,660,772,885,997,1109],355,105,235)],
10:[...row([1397,1562,1727,1891,2056,2220],80,140,232),...row([1402,1573,1744,1915,2086,2257],336,148,248)],
20:[...row([200,446,698,946],720,195,228),...row([160,423,680,938],958,205,250)],
park:[[1360,700,700,600]],masjid:[[2088,560,420,740]],gate:[[1118,1165,345,108]]}};
const cam=$('#cam'),stage=$('.stage'),card=$('#info'),tip=$('#tip'),out=$('#out'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let view='day',filter='all',sel='A-1';
const match=k=>filter==='all'||filter===k||(filter==='land'&&!+k);
const box=([x,y,w,h])=>`M${x} ${y}h${w}v${h}h${-w}z`;
function plots(){const M=view==='iso'?MAP.iso:MAP.flat,list=[];
 for(const [k,p] of [['5','A'],['10','B'],['20','C']])M[k].forEach((b,i)=>list.push({k,id:p+'-'+(i+1),b}));
 for(const k of ['park','masjid','gate'])list.push({k,id:k,b:M[k][0]});return {M,list}}
function draw(){const {M,list}=plots(),r=M.w/1264;
 const hot=list.map(({k,id,b:[x,y,w,h]})=>`<g class="hot${match(k)?'':' dim'}${id===sel?' sel':''}" tabindex="${match(k)?0:-1}" role="button" aria-label="${+k?'Plot '+id+', ':''}${T[k][0]}" data-k="${k}" data-id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${6*r}"/></g>`).join('');
 const pins=list.filter(p=>!+p.k&&match(p.k)).map(({b:[x,y,w,h]})=>`<circle class="ring" cx="${x+w/2}" cy="${y+h/2}" r="${9*r}"/><circle class="pin" cx="${x+w/2}" cy="${y+h/2}" r="${9*r}"/>`).join('');
 const shade=box([0,0,M.w,M.h])+list.filter(p=>match(p.k)).map(p=>box(p.b)).join('');
 $('#cam svg')?.remove();
 cam.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 ${M.w} ${M.h}" role="group" aria-label="Concept master plan"><path class="shade${filter==='all'?'':' on'}" d="${shade}"/>${hot}${pins}</svg>`)}
function show(k,id){sel=id;const [t,d,m]=T[k],home=!!+k;
 card.innerHTML=`<img src="media/${m}.webp" alt="Concept view: ${t}"><small>${home?'Plot '+id:'Landmark'}</small><h3>${t}</h3><p>${d}</p><a class="btn" href="contact.html${home?'?size='+encodeURIComponent(t.replace(' home','')):''}">${home?'Ask about this size':'Book a visit'}</a>`;
 card.classList.remove('swap');void card.offsetWidth;card.classList.add('swap');
 $$('.hot').forEach(g=>g.classList.toggle('sel',g.dataset.id===id))}
function zoom(id){const {M,list}=plots(),p=list.find(p=>p.id===id);
 if(!p){cam.style.transform='';out.hidden=true;return}
 const [x,y,w,h]=p.b,s=+p.k?2.3:1.7,clamp=v=>Math.min(0,Math.max(100-100*s,v));
 cam.style.transform=`translate(${clamp(50-(x+w/2)/M.w*100*s)}%,${clamp(50-(y+h/2)/M.h*100*s)}%) scale(${s})`;out.hidden=false;tip.hidden=true}
cam.innerHTML='<img id="day" src="media/mp-day.webp" alt="Aerial concept view of the colony"><img id="eve" class="off" src="media/mp-eve.webp" alt=""><img id="iso" class="off" src="media/mp-3d.webp" alt="">';
function setView(v){view=v;['day','eve','iso'].forEach(n=>$('#'+n).classList.toggle('off',n!==v));
 stage.classList.toggle('iso',v==='iso');$$('[data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));zoom(null);draw()}
cam.addEventListener('click',e=>{const g=e.target.closest('.hot');if(!g)return zoom(null);show(g.dataset.k,g.dataset.id);zoom(sel)});
cam.addEventListener('keydown',e=>{const g=e.target.closest('.hot');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();g.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
addEventListener('keydown',e=>e.key==='Escape'&&zoom(null));
stage.addEventListener('pointermove',e=>{const g=e.target.closest('.hot');tip.hidden=!g||e.pointerType==='touch';if(tip.hidden)return;
 const r=stage.getBoundingClientRect(),k=g.dataset.k;tip.textContent=+k?`Plot ${g.dataset.id}, ${T[k][0].replace(' home','')}`:T[k][0];
 tip.style.left=Math.min(r.width-80,Math.max(80,e.clientX-r.left))+'px';tip.style.top=Math.max(40,e.clientY-r.top)+'px'});
stage.addEventListener('pointerleave',()=>tip.hidden=true);
out.onclick=()=>zoom(null);
$$('[data-v]').forEach(b=>b.onclick=()=>setView(b.dataset.v));
$$('[data-f]').forEach(b=>b.onclick=()=>{filter=b.dataset.f;$$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));zoom(null);draw();
 const f=plots().list.find(p=>match(p.k));if(filter!=='all')show(f.k,f.id)});
draw();show('5','A-1');
})();
