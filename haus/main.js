const $=(s,q=document)=>q.querySelector(s),$$=(s,q=document)=>[...q.querySelectorAll(s)];
const cam=$('#cam'),stage=$('.stage'),pins=$('#pins'),mq=matchMedia('(max-width:820px)');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const art=house();cam.innerHTML=art;$('#ownsvg').innerHTML=art;$$('[data-mini]').forEach(s=>s.innerHTML=art);
// Ausschnitt je Station: Mitte x, y, Breite, Höhe
const S={all:[800,585,880,1010],dach:[760,262,740,330],treppe:[800,600,300,440],wohnung:[1029,545,330,190],papier:[571,828,330,190],flur:[1038,826,320,190],keller:[588,908,330,250]};
const P={dach:[872,306],treppe:[800,590],wohnung:[1110,615],papier:[508,908],flur:[1110,768],keller:[560,1064]};
let now=null,raf,at='all';
function box(k){const [x,y,w,h]=S[k],W=stage.clientWidth,H=stage.clientHeight,m=mq.matches;
 const fx=m?W/2:W*.7,fw=m?W*.94:W*.56,fh=m?H*(k==='all'?.8:.88):H*(k==='all'?.84:.94),fy=k==='all'?H*(m?.57:.545):H*.5;
 const s=Math.min(fw/w,fh/h);return [x-fx/s,y-fy/s,W/s,H/s]}
function put(b){now=b;cam.setAttribute('viewBox',b.map(v=>v.toFixed(2)).join(' '))}
function go(k,jump){at=k;stage.dataset.at=k;pins.classList.toggle('off',k!=='all');const to=box(k),from=now;cancelAnimationFrame(raf);
 if(jump||still||!from){put(to);place();return}
 const t0=performance.now();(function f(n){const p=Math.min(1,Math.max(0,(n-t0)/1100)),e=p<.5?4*p**3:1-(-2*p+2)**3/2;put(from.map((v,i)=>v+(to[i]-v)*e));if(p<1)raf=requestAnimationFrame(f);else place()})(t0)}
const names={dach:'Dach',treppe:'Treppenhaus',wohnung:'Wohnung',papier:'Papierkram',flur:'Hausflur',keller:'Heizungskeller'};
Object.keys(P).forEach(k=>{const b=document.createElement('button');b.textContent=names[k];b.onclick=()=>$('#'+k).scrollIntoView({behavior:still?'auto':'smooth',block:'center'});b.dataset.k=k;pins.append(b)});
function place(){if(at!=='all')return;const b=now,W=stage.clientWidth;$$('button',pins).forEach(e=>{const [x,y]=P[e.dataset.k],s=W/b[2];e.style.left=(x-b[0])*s+'px';e.style.top=(y-b[1])*s+'px'})}
const steps=$$('.step');
function track(){const line=mq.matches?innerHeight*.66:innerHeight*.55;let k='all';steps.forEach(s=>{if(s.getBoundingClientRect().top<line)k=s.dataset.s});if(k!==at)go(k)}
addEventListener('scroll',track,{passive:true});new ResizeObserver(()=>stage.clientWidth&&go(at,true)).observe(stage);go('all',true);track();
// Eigentum
const O={g:['Dach, Fassade und tragende Wände','Treppenhaus, Hausflur, Keller','Heizungsanlage und Steigleitungen','Fenster und Wohnungstüren. Ja, auch Ihre.'],s:['Bodenbeläge, Tapeten und Innenputz','Innentüren und nicht tragende Wände','Einbauküche und Sanitärobjekte']};
const own=$('#ownsvg');function mode(m){own.setAttribute('class',m);$('#otext').innerHTML='<ul>'+O[m].map(x=>`<li>${x}</li>`).join('')+'</ul>';$$('.sw button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m))}
$$('.sw button').forEach(b=>b.onclick=()=>mode(b.dataset.m));mode('g');
