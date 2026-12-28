(()=>{
'use strict';
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));

const cap=(n,a=0,b=1)=>Math.max(a,Math.min(b,n)),mix=(a,b,f)=>a+(b-a)*f;
const ease=t=>t*t*(3-2*t);
const inMotion=()=>!document.documentElement.classList.contains('quiet');
const animate=(el,delay=0,dy=18)=>{if(inMotion()&&el.animate)el.animate([{transform:'translateY('+dy+'px)',opacity:.08},{transform:'translateY(0px)',opacity:1}],{duration:590,delay,easing:'cubic-bezier(.18,.78,.3,1)',fill:'backwards'})};
function menu(open){$('#menu').classList.toggle('open',open);$('#burger').setAttribute('aria-expanded',String(open))}
$('#burger').onclick=()=>menu(!$('#menu').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
$('.offer ul').querySelectorAll('li').forEach(el=>el.insertAdjacentHTML('afterbegin','<svg aria-hidden="true"><use href="#check"/></svg>'));
const screen=$('#cinema'),player=$('#player'),moreFilm=$('#moreFilm');
const clips=[['Secuencia de encendido · Animación sin audio','logica','logica-poster'],['Bosch 8 L · Mediciones con tester','terreno-bosch','terreno-bosch'],['Haceb 12 L · Falla del transformador','terreno-haceb','terreno-haceb']];

function play(title,video,poster){
 $('#movieTitle').textContent=title;
 const haceb=video==='terreno-haceb';
 moreFilm.textContent=haceb?'Ver la clase de Haceb · 6:12 →':'Ver las 3 clases gratis →';
 moreFilm.onclick=()=>{
   screen.close();
   if(haceb){window.detail(11);return}
   level(video==='terreno-bosch');
   window.acMuestra();
 };
 const v=document.createElement('video');
 v.src='assets/'+video+'.mp4';v.poster='assets/'+poster+'.jpg';
 v.controls=true;v.playsInline=true;v.setAttribute('aria-label',title);
 player.replaceChildren(v);screen.showModal();openMotion(screen);v.play().catch(()=>{});
}
window.detail=i=>{
 const id=clases[i]?.[1];if(!id)return;
 window.openClassroom(id);
 window.trk?.("Lead",{content_name:"Clase gratis",content_category:i<5?"Animación":"Terreno"});
};
screen.onclose=()=>player.replaceChildren();
screen.onclick=e=>{if(e.target===screen){const r=screen.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)screen.close()}};
$('#closeVideo').onclick=$('#goPrice').onclick=()=>screen.close();
all('[data-clip]').forEach(b=>b.onclick=()=>play(...clips[+b.dataset.clip]));
function makeLesson(i){
 const [title,,d]=clases[i],btn=document.createElement('button');
 btn.innerHTML='<svg aria-hidden="true"><use href="#play"/></svg><span></span><small></small>';
 btn.querySelector('span').textContent=title;
 btn.querySelector('small').textContent=d?Math.floor(d/60)+':'+String(d%60).padStart(2,'0'):'';
 btn.onclick=()=>window.detail(i);return btn;
}
function level(pro){
 $('#more').replaceChildren(...(pro?[11,8,7,5,6,4,0,1,2]:[4,5,6,7,8,11,0,1,2]).map(makeLesson));
 all('[data-level]').forEach(b=>b.setAttribute('aria-pressed',String(!!+b.dataset.level===pro)));
 const ids=pro?[9,10,3]:[3,9,10];
 $('#recommend').textContent=pro?'Parte por el presostato y sigue con un caso real de tiro forzado.':'Empieza por las piezas y después observa cómo se diagnostica un equipo en terreno.';
 $('#offers').replaceChildren(...ids.map(makeLesson));
 $('#preview img').src='assets/'+(pro?'sensor':'agua')+'.jpg';$('#stillCaption').textContent=clases[ids[0]][0];$('#preview').onclick=()=>window.detail(ids[0]);
 $('.levels').classList.toggle('pro',pro);if(inMotion()){$('#preview img').animate([{clipPath:'inset(0 94% 0 0)',transform:'scale(1.12)'},{clipPath:'inset(0)',transform:'scale(1)'}],{duration:680,easing:'cubic-bezier(.16,.83,.2,1)'});all('#offers button').forEach((btn,i)=>animate(btn,60*i,14))}
}
level(location.hash==='#tecnico');
all('[data-level]').forEach(b=>b.onclick=()=>level(!!+b.dataset.level));
all('.faq details').forEach(d=>d.ontoggle=()=>{if(d.open)animate(d.querySelector('p'),0,8)});

// Una sola pista muda y continua para la portada. Las lecciones completas se abren aparte.
const reel=$('.reel'), film=$('.footage'), selectors=all('.slices button'), toggle=$('#pause');
const order=[1,0,2], tags=['En terreno · Bosch 8 L','Animación del curso','En terreno · Haceb 12 L'];
const viewer=$('#viewer'), controller=$('#acViewer');
const lowData=navigator.connection?.saveData;
const v=film.querySelector('video'), cover=film.querySelector('img'), title=$('.filmTitle');
const starts=[0,7.42,14.42], boundaries=[0,7.21,14.21,21.42];
const fluid='cubic-bezier(.16,.8,.24,1)';
let stopped=false,visible=false,slot=0,backup=false,pending=null,blocked=false;
let timer=0,check=0,lastRun=0,elapsed=0,playing=false;
const wantsMotion=()=>!stopped&&visible&&!document.hidden&&!document.querySelector('dialog[open]');
function openMotion(dialog){
 sync();
 if(!inMotion())return;
 dialog.animate([{opacity:0,transform:'translateY(22px) scale(.94)'},{opacity:1,transform:'none'}],{duration:410,easing:fluid});
}
function label(n){
 if(n===slot)return;
 slot=n;
 selectors.forEach((b,i)=>{b.setAttribute('aria-pressed',i===n);b.style.removeProperty('--elapsed')});
 title.querySelector('small').textContent=tags[n];
 const name=selectors[n].getAttribute('aria-label');
 title.querySelector('b').textContent=name;
 $('.watch').setAttribute('aria-label','Reproducir '+name.toLowerCase());
 $('.index').firstChild.textContent='0'+(n+1)+' ';
 if(backup)poster();
 if(!stopped&&visible)animate(title,0,9);
}
function progress(){
 if(backup||pending!==null||!visible)return;
 const t=v.currentTime;
 const n=t<boundaries[1]?0:t<boundaries[2]?1:2;
 label(n);
 selectors[n].style.setProperty('--elapsed',Math.max(.035,cap((t-boundaries[n])/(boundaries[n+1]-boundaries[n]))));
}
function poster(){
 cover.src='assets/'+clips[order[slot]][2]+'.jpg';
 cover.classList.toggle('fit',slot===1);
 film.classList.add('stillMode');
 if(!stopped&&visible)cover.animate?.([{transform:'scale(1.005)'},{transform:'scale(1.055)'}],{duration:7000,easing:'linear',fill:'forwards'});
}
function stopBackup(){
 if(timer){clearInterval(timer);timer=0;elapsed+=performance.now()-lastRun}
 cover.getAnimations?.().forEach(a=>a.cancel());
}
function startBackup(){
 if(!wantsMotion()||timer)return;
 backup=true;poster();
 lastRun=performance.now();
 timer=setInterval(()=>{
   const now=performance.now();
   if(now-lastRun+elapsed>=7000){lastRun=now;elapsed=0;label((slot+1)%3)}
   selectors[slot].style.setProperty('--elapsed',Math.max(.035,(now-lastRun+elapsed)/7000));
 },250);
}
function watchLoad(){
 clearTimeout(check);
 if(!backup&&wantsMotion())check=setTimeout(()=>{if(!playing)startBackup()},1800);
}
function resume(){
 if(!wantsMotion())return;
 playing=true;clearTimeout(check);stopBackup();backup=false;elapsed=0;
 film.classList.remove('stillMode');progress()
}
function sync(){
 const run=wantsMotion();
 $('.hero .lines').classList.toggle('rest',!run);
 if(!run){clearTimeout(check);playing=false;stopBackup();v.pause();return}
 if(blocked||v.error){startBackup();return}
 if(!v.paused&&v.readyState>=3){resume();return}
 if(backup)startBackup();
 watchLoad();
 v.play().catch(err=>{
  if(!wantsMotion()||err.name==='AbortError')return;
  blocked=true;playing=false;startBackup()
 });
}
function choose(num){
 elapsed=0;lastRun=performance.now();label(num);
 selectors[num].style.setProperty('--elapsed',.035);
 if(v.error){poster();return}
 blocked=false;pending=starts[num];
 if(v.readyState>=1)seek();
 if(!stopped)sync();
}
function seek(){
 if(pending===null)return;
 const t=pending;pending=null;v.currentTime=t;
}
v.muted=true;v.defaultMuted=true;
v.addEventListener('loadedmetadata',seek);
v.addEventListener('playing',resume);
v.addEventListener('timeupdate',progress);
v.addEventListener('seeked',progress);
v.addEventListener('waiting',()=>{playing=false;watchLoad()});
v.addEventListener('error',()=>{blocked=true;startBackup()});
v.addEventListener('pause',()=>{playing=false;if(wantsMotion())watchLoad()});
$('.watch').onclick=()=>play(...clips[order[slot]]);
selectors.forEach((b,i)=>b.onclick=()=>choose(i));
toggle.onclick=()=>{
 stopped=!stopped;
 toggle.setAttribute('aria-label',stopped?'Reanudar efectos':'Pausar efectos');
 toggle.innerHTML=stopped?'<svg><use href="#play"/></svg><span>Reanudar efectos</span>':'<svg viewBox="0 0 24 24"><path d="M9 6V18M15 6V18" stroke-width="3.6"/></svg>';
 document.documentElement.classList.toggle('quiet',stopped);
 $('#ac-muestra-aula').classList.toggle('stillRoom',stopped);
 if(!stopped)blocked=false;
 sync();
};
const dialogObserver=new MutationObserver(sync);
all('dialog').forEach(d=>dialogObserver.observe(d,{attributes:true,attributeFilter:['open']}));
document.addEventListener('visibilitychange',sync);
window.addEventListener('pageshow',sync);
if(window.IntersectionObserver){
 new IntersectionObserver(entries=>{visible=entries[entries.length-1].isIntersecting;sync()},{threshold:0}).observe(reel)
}else{visible=true;sync()}

let release,init3D;
$('#show3d').onclick=async()=>{
 viewer.showModal();openMotion(viewer);
 try{
  if(!init3D)init3D=new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='assets/motor-28.js';s.onload=resolve;s.onerror=reject;document.head.append(s)});
  await init3D;
  if(!viewer.open)return;
  const canvas=controller.querySelector('canvas').cloneNode(false);
  controller.querySelector('canvas').replaceWith(canvas);
  release=mountHeater(canvas,controller);
 }catch{controller.hidden=true;$('#noViewer').hidden=false}
};
viewer.onclose=()=>{release?.();release=null};
$('#close3d').onclick=()=>viewer.close();
$('#noViewer button').onclick=()=>{viewer.close();play(...clips[0])};
viewer.addEventListener('click',e=>{if(e.target===viewer){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()}});

// Líneas inspiradas en las curvas de un serpentín
all('.lines').forEach((node,k)=>{
 const id='beam'+k;
 const paths=(cool)=>Array.from({length:14},(_,i)=>{
  const d=cool?'M-100 '+(504+i*9)+'C360 '+(1070-i*13)+' 845 '+(220+i*23)+' 1130 '+(485+i*5)+'S 1610 '+(240+i*17)+' 1760 88':'M 340 860 C 765 '+(883-i*14)+' 946 '+(-170+i*22)+' 1250 '+(150-i*5)+' S 1570 '+(200+i*22)+' 1700 78';
  const color=cool?'blue':'orange';
  return '<path d="'+d+'" stroke="url(#'+id+color+')" stroke-width="'+(i===7?1.8:.85)+'"/>';
 }).join('');
 node.innerHTML='<svg viewBox="0 0 1600 820" preserveAspectRatio="none"><defs>'+['blue','orange'].map((c,i)=>'<linearGradient id="'+id+c+'"><stop stop-color="'+(i?'#fa6b2f':'#368aff')+'" stop-opacity="0"/><stop offset=".5" stop-color="'+(i?'#ff9c42':'#449aff')+'" stop-opacity=".27"/><stop offset="1" stop-color="'+(i?'#ff702f':'#689edb')+'" stop-opacity=".5"/></linearGradient>').join('')+'</defs>'+paths(true)+paths(false)+'</svg>';
});

// Movimiento de los bloques, sin retener el desplazamiento.
const pointer=matchMedia('(hover:hover) and (pointer:fine)');
all('.cta,.showcase').forEach(el=>{
 let lastMove=0;
 el.addEventListener('pointermove',e=>{
   if(!pointer.matches||stopped||e.pointerType!=='mouse'||e.timeStamp-lastMove<30)return;
   lastMove=e.timeStamp;
   const r=el.getBoundingClientRect(),x=(e.clientX-r.x)/r.width,y=(e.clientY-r.y)/r.height;
   if(el.classList.contains('showcase')){
    $('.stageframe').style.setProperty('--tiltX',((.5-y)*5)+'deg');
    $('.stageframe').style.setProperty('--tiltY',((x-.5)*6)+'deg')
   }else{el.style.setProperty('--px',x*100+'%');el.style.setProperty('--py',y*100+'%')}
 });
 el.onpointerleave=()=>{if(el.classList.contains('showcase'))$('.stageframe').removeAttribute('style')};
});
all('.clips button').forEach(btn=>{
 let pv;
 btn.onpointerenter=()=>{
   if(!inMotion()||stopped||lowData||!pointer.matches||screen.open)return;
   if(!pv){
     pv=document.createElement('video');pv.muted=true;pv.loop=true;pv.playsInline=true;pv.setAttribute('aria-hidden','true');
     pv.src='assets/'+clips[+btn.dataset.clip][1]+'.mp4';btn.firstChild.prepend(pv);
   }
   pv.play().then(()=>{if(!pv.paused)pv.classList.add('ready')}).catch(()=>{});
 };
 function rest(){if(pv){pv.pause();pv.classList.remove('ready')}}
 btn.onpointerleave=rest;btn.addEventListener('click',rest)
});
let counted=false;
function enter(el){
 if(!inMotion())return;
 if(el.matches('.ribbon')){
  if(counted)return;counted=true;const nums=all('.stats b').map(x=>[x,+x.textContent]);
  let start=performance.now();
  function count(t){const time=cap((t-start)/1100);nums.forEach(([n,to])=>n.textContent=Math.round(to*(1-Math.pow(1-time,4))));if(time<1)requestAnimationFrame(count)}
  requestAnimationFrame(count);return
 }
 if(el.matches('.price'))el.classList.add('seen');
 if(el.matches('.clips button,.still,h2')){
  el.animate([{clipPath:'inset(0 0 100% 0 round 12px)',transform:'translateY(45px)',opacity:.3},{clipPath:'inset(0 0 -8% 0 round 0)',transform:'none',opacity:1}],{duration:900,delay:el.matches('.clips button')?+el.dataset.clip*95:0,easing:fluid,fill:'backwards'});
 }else animate(el,el.matches('.offer li,.faq details')?[...el.parentElement.children].indexOf(el)*55:0,30)
}
if(window.IntersectionObserver){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);enter(e.target)}}),{threshold:.06,rootMargin:'0px 0px -3%'});
 all('.ribbon,.block .kicker,.block h2,.sectionHead>p,.clips button,.levels,.still,.pick,.offer li,.price,.faq details,.teacher').forEach(el=>io.observe(el))
}
if(window.IntersectionObserver){const waves=$('#precio .lines');new IntersectionObserver(([e])=>waves.classList.toggle('rest',!e.isIntersecting)).observe(waves)}
const bars=all('#menu a[href^="#"]').map(a=>[a,$(a.hash==='#temario'?'#marcas':a.hash)]);
let raf;
function update(){
 raf=null;
 const scroll=Math.max(0,scrollY);
 $('header').classList.toggle('floating',scroll>20);
 $('#avance').style.transform='scaleX('+cap(scroll/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')';
 for(const [a,node] of bars){
  if(!node)continue;
  const r=node.getBoundingClientRect();a.classList.toggle('active',r.top<=125&&r.bottom>125)
 }
}
function request(){if(!raf)raf=requestAnimationFrame(update)}
addEventListener('scroll',request,{passive:true});addEventListener('resize',request);request();
function route(){

 if(['#temario','#planes','#buscador','#aula'].includes(location.hash))window.acExplorar?.();
 const alias={'#faq':'#dudas','#preguntas':'#dudas','#extras':'#dudas','#resenas':'#opiniones','#equipos':'#muestras','#metodo':'#seleccion','#gratis':'#seleccion','#clases':'#seleccion','#lpCmp':'#precio'};
 if(alias[location.hash])$(alias[location.hash])?.scrollIntoView();

 if(['#desde-cero','#tecnico'].includes(location.hash)){level(location.hash==='#tecnico');$('#seleccion').scrollIntoView()}
 if(location.hash==='#recorrido')$('#muestras').scrollIntoView()
}
addEventListener('hashchange',route);document.fonts.ready.then(route);
})();
