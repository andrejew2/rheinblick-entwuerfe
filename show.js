const EMAIL=''; // Empfängeradresse für die Rückmeldung, optional
const D=[
 {dir:'blick',name:'Der Blick',line:'Viermal derselbe Ausblick. Die Seite zeigt den Rhein zu der Tageszeit, zu der man sie öffnet.',
  idea:['Der Name ist ein Versprechen: Rheinblick. Diese Richtung löst es ein, noch bevor jemand ein Wort gelesen hat.','Wer morgens kommt, sieht Nebel. Wer abends kommt, sieht Licht in den Fenstern. Ziehen Sie am Punkt unter dem Bild. Der Bogen aus dem R des Logos wird später zum Fluss, an dem das Verwaltungsjahr entlangläuft.'],
  row:['Ruhig, hochwertig, mit dem Ort verbunden','Der Rhein im Lauf eines Tages','Eigentümer und Kapitalanleger zuerst über den Eindruck überzeugt werden sollen','Eigene Fotos vom Fluss und von verwalteten Häusern','Steht und fällt mit der Qualität der Fotografie']},
 {dir:'haus',name:'Das Haus',line:'Ein gezeichneter Schnitt vom Dach bis in den Keller. Wer scrollt, geht durchs Haus und versteht, was Verwaltung ist.',
  idea:['Die meisten Menschen wissen nicht, was eine Hausverwaltung den ganzen Tag macht. Diese Richtung zeigt es.','Jede Station im Haus steht für eine Aufgabe. Achten Sie im Heizungskeller auf die Rohre, und schalten Sie weiter unten um zwischen dem, was allen gehört, und dem, was einem allein gehört.'],
  row:['Nahbar, klug, erklärend','Ein begehbarer Hausschnitt','Besucher verstehen sollen, was sie für ihr Geld bekommen','Illustration ist vorhanden und lässt sich erweitern, kein Fototermin nötig','Wirkt weniger klassisch als Fotografie']},
 {dir:'klartext',name:'Klartext',line:'Keine Bilder, nur Sprache. Man sagt zuerst, wer man ist, und die ganze Seite antwortet in dieser Farbe.',
  idea:['Eigentümer, Vermieter und Mieter wollen Unterschiedliches. Die drei Reiter oben trennen sie sofort, und jeder liest nur, was ihn betrifft.','Dazu kommt ein Ton, den man in dieser Branche selten hört. Das Wörterbuch übersetzt Verwalterdeutsch, das Formular ist ein Brief mit Lücken.'],
  row:['Direkt, selbstbewusst, schnell','Die Sprache. Farbe folgt der Rolle des Besuchers','viele Anliegen über die Website ankommen und gleich richtig sortiert sein sollen','Nur Texte, am einfachsten selbst zu pflegen','Der mutigste Ton. Er muss zum Umgang im Alltag passen']},
 {dir:'inventar',name:'Inventar',line:'Schlüssel, Klingelschild, Dachschiefer. Acht Gegenstände, fotografiert wie im Museumskatalog, stehen für acht Aufgaben.',
  idea:['Ein Haus besteht aus Dingen, die niemand beachtet, bis sie fehlen. Diese Richtung schaut genau hin, und genau das soll man Rheinblick zutrauen.','Jeder Gegenstand lässt sich öffnen. Weiter unten wird aus dem Verwalterwechsel eine Übergabeliste zum Abhaken.'],
  row:['Kultiviert, präzise, eigen','Acht Gegenstände aus einem Haus','sich Rheinblick bewusst im gehobenen Segment zeigen will','Objektfotos lassen sich einzeln ergänzen','Erzählt über Bilder und nimmt sich dafür etwas mehr Zeit']}];
const ROWS=['Charakter','Im Mittelpunkt','Passt gut, wenn','Was es braucht','Zu bedenken'];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get:k=>{try{return localStorage.getItem('rb-'+k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem('rb-'+k,v)}catch{}}};
let fav=store.get('fav')===null||store.get('fav')===''?-1:+store.get('fav'),cur=0,dev='desk',second=1,opener=null;

// Übersicht
$('#wall').innerHTML=D.map((d,i)=>`<li><a href="#${i+1}"><div class="win"><img src="img/prev-${d.dir}.webp" alt="Vorschau der Startseite ${d.name}" width="720" height="2600"></div><h2><i>${i+1}</i>${d.name}</h2><p>${d.line}</p><span class="go">Entwurf öffnen</span></a></li>`).join('');
$$('.win img').forEach(im=>{im.style.height='auto';im.removeAttribute('width');im.removeAttribute('height');const f=()=>{im.style.setProperty('--wh',im.parentNode.clientHeight+'px');im.style.setProperty('--dur',Math.max(6,(im.clientHeight-im.parentNode.clientHeight)/190)+'s')};im.onload=f;f();addEventListener('resize',f)});
const wide=matchMedia('(min-width:1001px)');
function table(){$('#table').innerHTML=wide.matches
 ?`<table><thead><tr><td></td>${D.map(d=>`<th scope="col">${d.name}</th>`).join('')}</tr></thead><tbody>${ROWS.map((r,j)=>`<tr><th scope="row">${r}</th>${D.map(d=>`<td>${d.row[j]}</td>`).join('')}</tr>`).join('')}</tbody></table>`
 :`<div class="cards">${D.map(d=>`<article><h3>${d.name}</h3><dl>${ROWS.map((r,j)=>`<dt>${r}</dt><dd>${d.row[j]}</dd>`).join('')}</dl></article>`).join('')}</div>`}
table();wide.onchange=table;
$('#opts').insertAdjacentHTML('beforeend',D.map((d,i)=>`<label><input type="radio" name="v" value="${i}"><span>${d.name}</span></label>`).join(''));
$('#opts').onchange=e=>setFav(+e.target.value);
$('#note').value=store.get('note')||'';$('#note').oninput=e=>store.set('note',e.target.value);
function setFav(i){fav=i;store.set('fav',i<0?'':i);paint();$('#msg').textContent=''}
function text(){const n=$('#note').value.trim();return `Guten Tag,\n\nwir haben uns die vier Richtungen angesehen. Unser Favorit ist Entwurf ${fav+1}, „${D[fav].name}“.${n?`\n\nAnmerkungen:\n${n}`:''}\n\nViele Grüße`}
const need=()=>{if(fav<0){$('#msg').textContent='Bitte wählen Sie zuerst einen der vier Entwürfe aus.';return true}};
$('#send').onclick=()=>{if(need())return;location.href=`mailto:${EMAIL}?subject=${encodeURIComponent('Rheinblick Website: unser Favorit ist „'+D[fav].name+'“')}&body=${encodeURIComponent(text())}`;$('#msg').textContent='Ihr E-Mail-Programm sollte sich jetzt öffnen.'+(EMAIL?'':' Bitte tragen Sie unsere Adresse als Empfänger ein.')+' Falls nichts passiert, kopieren Sie den Text.'};
$('#copy').onclick=async()=>{if(need())return;const old=()=>{const a=document.createElement('textarea');a.value=text();a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();const ok=document.execCommand('copy');a.remove();$('#copy').focus();if(!ok)throw 0};try{try{await navigator.clipboard.writeText(text())}catch{old()}$('#msg').textContent='Text kopiert. Sie können ihn jetzt in jede Nachricht einfügen.'}catch{$('#msg').textContent='Kopieren wurde vom Browser blockiert. Bitte öffnen Sie den Text als E-Mail.'}};

if(!EMAIL){$('#send').classList.remove('p');$('#send').textContent='Als E-Mail öffnen';$('#copy').classList.add('p');$('#copy').after($('#send'))}

// Betrachter
const stage=$('#stage'),frames=[];
$('#tabs').innerHTML=D.map((d,i)=>`<button data-i="${i}" aria-label="Entwurf ${i+1}: ${d.name}"><i>${i+1}</i><span class="t">${d.name}</span></button>`).join('');
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(b)location.replace('#'+(+b.dataset.i+1))};
function frame(i){if(!frames[i]){const f=document.createElement('iframe');f.title=D[i].name;f.src=D[i].dir+'/';f.addEventListener('load',()=>{try{f.contentWindow.addEventListener('keydown',keys);f.contentWindow.addEventListener('keydown',e=>e.key==='Escape'&&idea(false));f.contentWindow.addEventListener('pointerdown',()=>idea(false))}catch{}});stage.append(f);frames[i]=f}return frames[i]}
function layout(){if(innerWidth<=1180)dev='desk';stage.dataset.d=dev;const shown=dev==='two'?[cur,second]:[cur];shown.forEach(frame);
 frames.forEach((f,i)=>{if(!f)return;const k=shown.indexOf(i);f.classList.toggle('on',k>=0);f.tabIndex=k>=0?0:-1;f.style.cssText='';
  if(dev==='two'&&k>=0){const g=8,w=(stage.clientWidth-g)/2,s=w/1360;f.style.cssText=`width:1360px;height:${stage.clientHeight/s}px;transform:translateX(${k*(w+g)}px) scale(${s})`}});
}
function paint(){
 $$('#wall li').forEach((l,i)=>l.classList.toggle('isfav',i===fav));
 $$('#opts input').forEach((x,i)=>x.checked=i===fav);
 $$('#tabs button').forEach((b,i)=>{b.setAttribute('aria-pressed',i===cur);b.classList.toggle('s',i===fav);b.classList.toggle('sec',dev==='two'&&i===second)});
 $$('.dev button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.d===dev));
 const on=fav===cur;$('#fav').setAttribute('aria-pressed',on);$('#fav').textContent=on?'Ihr Favorit':(innerWidth<760?'Favorit':'Als Favorit wählen');
 $('#ideabox').innerHTML=`<h2>${D[cur].name}</h2>`+D[cur].idea.map(x=>`<p>${x}</p>`).join('');
}
function idea(o){$('#ideabox').hidden=!o;$('#idea').setAttribute('aria-expanded',o)}
$('#idea').onclick=()=>idea($('#ideabox').hidden);
$('#fav').onclick=()=>{if(fav===cur){location.hash='entscheidung'}else setFav(cur)};
$('#back').onclick=()=>{location.hash='uebersicht'};
$('.dev').onclick=e=>{const b=e.target.closest('button');if(!b)return;dev=b.dataset.d;layout();paint()};
function keys(e){if($('#viewer').hidden||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key>='1'&&e.key<='4')location.replace('#'+e.key)}
addEventListener('keydown',keys);addEventListener('keydown',e=>e.key==='Escape'&&idea(false));
function route(){const h=location.hash.slice(1),i=+h-1;
 if(D[i]){const was=$('#viewer').hidden;if(was)opener=i;if(i!==cur)second=cur;if(second===i)second=(i+1)%4;cur=i;$('#viewer').hidden=false;$('#overview').hidden=true;document.title=D[i].name+' | Rheinblick';idea(false);layout();paint();if(was)$('#viewer').focus({preventScroll:true})}
 else{const was=!$('#viewer').hidden;$('#viewer').hidden=true;$('#overview').hidden=false;document.title='Vier Richtungen für Rheinblick';paint();dispatchEvent(new Event('resize'));
  if(was){const t=h&&h!=='uebersicht'&&document.getElementById(h);t?(t.scrollIntoView({behavior:'instant'}),t.tabIndex=-1,t.focus({preventScroll:true})):$$('#wall a')[opener??0].focus()}}
}
addEventListener('hashchange',route);addEventListener('resize',()=>{if(!$('#viewer').hidden){layout();paint()}});route();
