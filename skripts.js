(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],D=window.RB,t=D.t,P=D.p,I=D.b+'img/';
const kust=!matchMedia('(prefers-reduced-motion:reduce)').matches;
// galvene
const top=$('.top'),iz=$('.izv');const sk=()=>top.classList.toggle('c1',scrollY>30);addEventListener('scroll',sk,{passive:true});sk();
iz.onclick=()=>{const v=top.classList.toggle('vala');iz.setAttribute('aria-expanded',v)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&top.classList.contains('vala')){iz.click();iz.focus()}});
$$('.top nav a').forEach(a=>a.addEventListener('click',()=>{if(top.classList.contains('vala'))iz.click()}));
// logs
const dlg=$('.dlg');let atp;
const rinda=(a,b)=>b?`<dt>${a}</dt><dd>${b}</dd>`:'';
const dati=p=>rinda(t.vieta,p.v)+rinda(t.pas,p.c)+rinda(t.gads,p.a?t.akt:p.g);
function atver(html,v){dlg.classList.toggle('v',!!v);$('.sat',dlg).innerHTML=html;dlg.showModal();dlg.scrollTop=0}
const atvP=i=>{const p=P[i];atver(`<img class="im" src="${I+p.i}.webp" alt="${p.n}, ${p.v}"><div class="tx"><h3>${p.n}</h3><dl>${dati(p)}</dl></div>`)};
if(dlg){$('.aiz').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()}}
document.addEventListener('click',e=>{const a=e.target.closest('[data-obj]'),v=e.target.closest('[data-vest]');if(a)atvP(+a.dataset.obj);if(v)atver(`<img class="im" src="${I}v${v.dataset.vest}.webp" alt="${$('b',v).textContent}. ${$('.o',v).textContent}">`,1)});
// sākuma ainas
const ain=$$('.aina');if(ain.length){const pg=$$('.hero h1 button'),op=$('.objp');let c=0,tm,busy=0,sol=0;
const go=n=>{if(n===c||busy)return;busy=1;const a=ain[c],b=ain[n],im=$('img',b);if(im.dataset.src){im.srcset=im.dataset.set;im.src=im.dataset.src;delete im.dataset.src}
const dar=()=>{pg.forEach((x,i)=>x.setAttribute('aria-pressed',i===n));const o=D.h[n];op.href=o.u;$('span',op).textContent=op.textContent.split(':')[0]+`: ${o.b}, ${o.s}`;b.classList.add('nak');let bg=0;const beigt=()=>{if(bg)return;bg=1;a.classList.remove('ir');b.classList.add('ir');b.classList.remove('nak');c=n;busy=0};b.addEventListener('animationend',e=>{if(e.target===b)beigt()},{once:true});setTimeout(beigt,1200)};
(im.decode?im.decode():Promise.resolve()).then(dar,dar)};
let pask=0;pg.forEach((x,i)=>x.onclick=()=>{pask=1;clearTimeout(tm);go(i)});
const solis=()=>{if(!document.hidden){go((c+1)%3);sol++}if(sol<3)tm=setTimeout(solis,4200)};addEventListener('load',()=>{if(!pask)tm=setTimeout(solis,1500)});
addEventListener('load',()=>setTimeout(()=>ain.forEach(a=>{const i=$('img',a);if(i.dataset.src){i.srcset=i.dataset.set;i.src=i.dataset.src;delete i.dataset.src}}),300))}
// šobrīd būvējam: bilde seko rindai
const bi=$('.bimg');if(bi)$$('.buv li button').forEach(x=>{const r=()=>{bi.src=I+P[x.dataset.obj].i+'-s.webp'};x.addEventListener('pointerenter',r);x.addEventListener('focus',r)});
const vr=$('.vairs');if(vr)vr.onclick=()=>{const s=vr.closest('.gs');s.classList.add('viss');$$('li button',s)[8].focus({preventScroll:true})};
// piedāvājums: vienreiz apmeklējumā, netraucē formai, logam un izvēlnei
const pd=$('.pied');if(pd){let bija;try{bija=sessionStorage.rbp}catch{}
const ciet=()=>{pd.classList.remove('atv');setTimeout(()=>pd.hidden=true,400)};$('.aiz2',pd).onclick=ciet;addEventListener('keydown',e=>{if(e.key==='Escape'&&!pd.hidden&&!dlg.open)ciet()});
if(!bija){let gat=0,tp;const fm=$('.forma');const rada=()=>{if(gat)return;const r=fm&&fm.closest('.b').getBoundingClientRect();
if(document.hidden||dlg.open||top.classList.contains('vala')||(r&&r.top<innerHeight&&r.bottom>0)||(fm&&[...fm.querySelectorAll('input:not([type=checkbox]),textarea')].some(x=>x.value))){clearTimeout(tp);tp=setTimeout(rada,4000);return}
gat=1;clearTimeout(tp);removeEventListener('scroll',rit);try{sessionStorage.rbp=1}catch{}pd.hidden=false;pd.offsetWidth;pd.classList.add('atv')};
const rit=()=>{if(scrollY>innerHeight*1.6){removeEventListener('scroll',rit);rada()}};addEventListener('scroll',rit,{passive:true});tp=setTimeout(rada,15000)}}
// pirms / pēc
$$('.sld').forEach(s=>{const r=$('input',s),set=v=>{s.style.setProperty('--p',v+'%')};let pask=0;
r.oninput=()=>{pask=1;set(r.value)};r.addEventListener('pointerdown',()=>pask=1);
if(kust)new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();const t0=performance.now();const f=n=>{if(pask)return;const k=Math.min((n-t0)/2200,1),v=50+34*Math.sin(k*Math.PI*2)*(1-k*.35);set(v);r.value=v;if(k<1)requestAnimationFrame(f);else{set(50);r.value=50}};requestAnimationFrame(f)},{threshold:.6}).observe(s)});
// karte
const kv=$('.kv');if(kv){const g=$('g',kv),W=1000,H=D.H;let f='*',z={x:W/2,y:H/2,k:1},akt=D.s,sar=[];
const kr=$('.kart'),fp=$$('.karte .filtri button'),zp=$$('.kpog button'),sl=document.createElement('div');kv.append(sl);
const der=p=>f==='*'||(f==='akt'?p.a:p.k===f);
const merk=()=>{const w=kv.clientWidth,h=kv.clientHeight,b=Math.min(w/W,h/H);return{w,h,b}};
const poz=(x,y,m)=>[(x-z.x)*m.b*z.k+m.w/2,(y-z.y)*m.b*z.k+m.h/2];
function zim(){const m=merk();const s=m.b*z.k;g.style.transform=`translate(${m.w/2-z.x*s}px,${m.h/2-z.y*s}px) scale(${s})`;
const gr=[];P.forEach((p,i)=>{if(!der(p))return;const[a,b]=poz(p.x,p.y,m);const q=gr.find(q=>Math.hypot(q.a-a,q.b-b)<30);if(q){q.l.push(i);const n=q.l.length;q.a+=(a-q.a)/n;q.b+=(b-q.b)/n}else gr.push({a,b,l:[i]})});
sl.innerHTML='';D.n.forEach(([n,x,y,mk])=>{if(z.k<mk)return;const[a,b]=poz(x,y,m);if(a<0||b<0||a>m.w-70||b>m.h)return;if(gr.some(q=>q.b>b-20&&q.b<b+20&&q.a>a-14&&q.a<a+82))return;const e=document.createElement('span');e.className='nos';e.style.cssText=`left:${a}px;top:${b}px`;e.textContent=n;sl.append(e)});
gr.forEach(q=>{if(q.a<-10||q.b<-10||q.a>m.w+10||q.b>m.h+10)return;const n=q.l.length,e=document.createElement('button');e.type='button';e.className='pt'+(n>1?' gr':'')+(q.l.includes(akt)?' akt':'');e.style.cssText=`left:${q.a}px;top:${q.b}px`;e.innerHTML=n>1?`<i><b>${n}</b></i>`:'<i></i>';
const p0=P[q.l[0]];e.setAttribute('aria-label',n>1?`${n} ${t.obj}: ${p0.v}`:`${p0.n}, ${p0.v}`);
e.onclick=()=>{if(n===1)return izv(q.l[0]);const xs=q.l.map(i=>P[i].x),ys=q.l.map(i=>P[i].y),dx=Math.max(...xs)-Math.min(...xs),dy=Math.max(...ys)-Math.min(...ys);
const k=Math.min(60,.62*Math.min(m.w/m.b/Math.max(dx,.01),m.h/m.b/Math.max(dy,.01)));
if(k>z.k*1.25){z={x:(Math.max(...xs)+Math.min(...xs))/2,y:(Math.max(...ys)+Math.min(...ys))/2,k};if(!q.l.includes(akt))akt=q.l[0];poga();rad();zim()}else izv(q.l[(q.l.indexOf(akt)+1)%n])};
sl.append(e)})}
function rad(){const p=P[akt];sar=P.map((_,i)=>i).filter(i=>der(P[i]));const n=sar.indexOf(akt);
$('img',kr).src=I+p.i+'.webp';$('img',kr).alt=p.n+', '+p.v;$('h3',kr).textContent=p.n;$('dl',kr).innerHTML=dati(p);$('.kbot span',kr).textContent=`${n+1} / ${sar.length}`}
function izv(i){akt=i;const p=P[i],m=merk(),[a,b]=poz(p.x,p.y,m);if(a<20||b<20||a>m.w-20||b>m.h-20)z={...z,x:p.x,y:p.y};rad();zim()}
const poga=()=>zp.forEach((b,i)=>b.setAttribute('aria-pressed',i?z.k>1&&Math.abs(z.x-D.r[0])<1&&z.k===D.r[2]:z.k===1));
zp[0].onclick=()=>{z={x:W/2,y:H/2,k:1};poga();zim()};zp[1].onclick=()=>{z={x:D.r[0],y:D.r[1],k:D.r[2]};poga();zim()};
const[bp,bn]=$$('.kbot button',kr);const sol=d=>{const n=sar.indexOf(akt);izv(sar[(n+d+sar.length)%sar.length])};bp.onclick=()=>sol(-1);bn.onclick=()=>sol(1);
fp.forEach(b=>b.onclick=()=>{f=b.dataset.f;fp.forEach(x=>x.setAttribute('aria-pressed',x===b));if(!der(P[akt]))akt=P.findIndex(der);z={x:W/2,y:H/2,k:1};poga();rad();zim()});
rad();zim();let rt;new ResizeObserver(()=>{clearTimeout(rt);rt=setTimeout(zim,60)}).observe(kv)}
// projektu saraksts
const rz=$('.rezg[data-visi]');if(rz){const li=$$('li',rz),fb=$$('.mekl button'),q=$('.mekl input'),sk2=$('.skaits');let f='*',viss=0;const vel=$('.vel');vel.onclick=()=>{viss=1;fil()};
const nor=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const fil=()=>{const w=nor(q.value.trim());let n=0;li.forEach(l=>{const p=P[+$('button',l).dataset.obj],o=(f==='*'||p.k===f||p.t===f||(f==='akt'&&p.a))&&(!w||nor([p.n,p.v,p.c,p.g].join(' ')).includes(w));n+=o;l.hidden=!o||(!viss&&n>16)});vel.hidden=viss||n<=16;sk2.textContent=n?`${n} ${(document.documentElement.lang==='en'?n===1:n%10===1&&n%100!==11)?t.ob1:t.obj}`:t.nav};
const lik=x=>{f=x;fb.forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===x));fil()};
fb.forEach(b=>b.onclick=()=>lik(b.dataset.f));q.oninput=fil;const h=location.hash.slice(1);if(fb.some(b=>b.dataset.f===h)){lik(h);setTimeout(()=>$('#saraksts').scrollIntoView(),50)}else fil()}
// izvēle un forma
const fo=$('.forma');if(fo){const rd=$$('.ekas input'),ci=$('.cilv',fo),li=$('.lidz ul');
const mai=()=>{const v=(rd.find(r=>r.checked)||{}).value;if(!v)return;const c=D.c[v]||D.c.cits;ci.innerHTML=`<p><b>${c.n}</b>${c.a}</p><a href="tel:+371${c.t.replace(/ /g,'')}">${c.t}</a>`;
if(li){const l=P.map((p,i)=>[p,i]).filter(([p])=>v==='cits'?p.t==='publ'&&!p.a:p.t===v&&!p.a&&p.i!=='009').slice(0,3);li.innerHTML=l.map(([p,i])=>`<li><button type="button" data-obj="${i}"><img src="${I+p.i}-s.webp" alt="" loading="lazy" width="560" height="420">${p.v}</button></li>`).join('')}};
const ep=new URLSearchParams(location.search).get('eka'),er=rd.find(r=>r.value===ep);if(er)er.checked=true;rd.forEach(r=>r.onchange=mai);mai();
const pb=$('.poga',fo),kp=$('.kop',fo);let msg='',iet=0;
$$('[required]',fo).forEach(x=>{const c=()=>x.setCustomValidity(!x.value.trim()?t.tuks:x.type==='tel'&&x.value.replace(/\D/g,'').length<8?t.nr:'');x.addEventListener('input',c);c()});
kp.onclick=async()=>{const z=$('.zina',fo);try{await navigator.clipboard.writeText(msg);z.textContent=t.kop}catch{z.textContent=msg}};
fo.onsubmit=async e=>{e.preventDefault();if(iet)return;const z=$('.zina',fo),d=new FormData(fo),ek=rd.find(r=>r.checked);if(ek)d.set(t.eka,ek.dataset.n);
if(d.get('bot'))return;d.delete('bot');const u=fo.dataset.adrese;
if(u){iet=1;pb.disabled=true;z.textContent=t.suta;try{const r=await fetch(u,{method:'POST',headers:{Accept:'application/json'},body:d,signal:AbortSignal.timeout(20000)});if(!r.ok)throw 0;fo.reset();$$('[required]',fo).forEach(x=>x.dispatchEvent(new Event('input')));z.textContent=t.ok}catch{z.textContent=t.err}iet=0;pb.disabled=false;return}
const s=[...d].filter(([,v])=>v).map(([k,v])=>`${k}: ${v}`).join('\n');msg=s;kp.hidden=false;const sak=`mailto:info@royalbuve.lv?subject=${encodeURIComponent(t.tema+(ek?': '+ek.dataset.n:''))}&body=`,dl=x=>encodeURIComponent(x).length;
const e2=[...d].filter(([,v])=>v),ga=dl(s)>1700;let bo=s;if(ga){const da=$('textarea',fo).name;let v=[...d.get(da)];while(v.length&&dl(bo)>1700){v=v.slice(0,-20);bo=e2.map(([k,x])=>`${k}: ${k===da?v.join('')+'…':x}`).join('\n')}}
location.href=sak+encodeURIComponent(bo);z.textContent=ga?t.gars:t.mail}}
})();
