const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// Ausblick: viermal derselbe Ausblick, überblendet nach Uhrzeit
const img=Object.fromEntries($$('.view img').map(i=>[i.dataset.k,i]));
const keys=[[0,'nacht'],[300,'nacht'],[390,'morgen'],[510,'morgen'],[660,'mittag'],[960,'mittag'],[1080,'abend'],[1170,'abend'],[1290,'nacht'],[1440,'nacht']];
const lines=[[0,'Nacht. Das Haus schläft, die Heizung nicht.'],[330,'Früher Morgen. Nebel auf dem Wasser, das erste Licht im Treppenhaus.'],[510,'Vormittag. Der Lastkahn zieht vorbei, im Hof wird gefegt.'],[720,'Mittag. Der Heizungsmonteur klingelt, jemand macht auf.'],[930,'Später Nachmittag. Fahrräder kommen zurück in den Keller.'],[1050,'Abend. In den Fenstern geht das Licht an.'],[1260,'Nacht. Das Haus schläft, die Heizung nicht.']];
const z=$('#zeit'),hero=$('#hero'),ticks=$$('.ticks button');
function show(t){
  let i=0; while(i<keys.length-2&&t>=keys[i+1][0])i++;
  const [a,ka]=keys[i],[b,kb]=keys[i+1],m=ka===kb?0:(t-a)/(b-a);
  Object.values(img).forEach(e=>{e.style.opacity=0;e.style.zIndex=0});
  img[ka].style.opacity=1; if(m){img[kb].style.opacity=m;img[kb].style.zIndex=1}
  const dark=k=>k==='abend'||k==='nacht',need=e=>{if(!e.src)e.src=e.dataset.src};need(img[ka]);if(m)need(img[kb]);
  const night=dark(m>.5?kb:ka);hero.style.setProperty('--ink',night?'#fff':'#00214D');hero.style.setProperty('--shade',night?1:0);
  $('#uhr').textContent=String(t/60|0).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
  $('#satz').textContent=lines.filter(l=>l[0]<=t).pop()[1];
  z.setAttribute('aria-valuetext',$('#uhr').textContent+' Uhr, '+$('#satz').textContent);
  z.style.setProperty('--p',t/14.39+'%');
  ticks.forEach(k=>k.setAttribute('aria-pressed',(d=>Math.min(d,1440-d)<=90)(Math.abs(t-k.dataset.t))));
}
ticks.forEach(b=>{b.style.left=b.dataset.t/14.39+'%';b.onclick=()=>glide(+b.dataset.t)});
let raf;function glide(to){cancelAnimationFrame(raf);const from=+z.value,t0=performance.now(),d=matchMedia('(prefers-reduced-motion:reduce)').matches?1:900;
  (function s(n){const p=Math.min(1,Math.max(0,(n-t0)/d)),e=1-(1-p)**3;z.value=from+(to-from)*e;show(+z.value);if(p<1)raf=requestAnimationFrame(s)})(t0)}
z.oninput=()=>{cancelAnimationFrame(raf);show(+z.value)};
const now=new Date(),q=new URLSearchParams(location.search).get('t');
z.value=q??Math.round((now.getHours()*60+now.getMinutes())/5)*5; show(+z.value);
const rest=()=>Object.values(img).forEach(e=>{if(!e.src)e.src=e.dataset.src});document.readyState==='complete'?rest():addEventListener('load',rest);

// Leistungen
const arts=$$('.list article'),pics=$$('.frame img');
arts.forEach((a,i)=>$('button',a).onclick=()=>{arts.forEach((x,j)=>{const on=i===j;x.classList.toggle('on',on);$('button',x).setAttribute('aria-expanded',on);pics[j].classList.toggle('on',on)});setTimeout(()=>{if(a.getBoundingClientRect().top<0)a.scrollIntoView({block:'start'})},520)});

// Mobiles Menü
const bu=$('.burger'),me=$('#menu');
const toggle=o=>{me.hidden=!o;bu.setAttribute('aria-expanded',o);bu.textContent=o?'Schließen':'Menü';document.body.style.overflow=o?'hidden':'';$$('.day,main,footer').forEach(x=>x.inert=o)};
bu.onclick=()=>toggle(me.hidden);me.onclick=e=>e.target.closest('a')&&toggle(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!me.hidden){toggle(false);bu.focus()}});
matchMedia('(min-width:901px)').onchange=e=>e.matches&&toggle(false);
