const $=s=>document.querySelector(s);
const T=[
 ['schluessel','Schlüsselbund','Alte Bartschlüssel neben neuen Zylindern. In den meisten Häusern sind mehrere Generationen von Schlössern gleichzeitig in Betrieb.','Schließplan führen, Schlüssel ausgeben und wieder einsammeln.','78% 50%','schluessel-hoch'],
 ['klingel','Klingelschild','Vier Knöpfe, vier Haushalte. Wer hier steht, erwartet zu Recht, dass jemand zuhört.','Ansprechpartner für Bewohner, Mieterwechsel, Hausordnung.'],
 ['schiefer','Dachschiefer','Eine einzelne Platte wiegt wenig. Fehlt sie, wird es im dritten Stock nass.','Zustand prüfen, Reparaturen beauftragen, größere Maßnahmen zur Entscheidung vorbereiten.'],
 ['ventil','Heizungsventil','Fällt niemandem auf, solange es sich drehen lässt. Danach allen gleichzeitig.','Wartung planen, Störungen annehmen, Fachbetriebe koordinieren.','56% 60%'],
 ['handlauf','Handlauf','Eiche, von vielen Händen glatt geworden. Er gehört niemandem allein.','Gemeinschaftseigentum erhalten und sicher halten.','70% 50%'],
 ['schalter','Treppenlicht','Ein Knopfdruck, ein paar Minuten Licht. Gerade lang genug bis zur eigenen Tür.','Allgemeinstrom, Beleuchtung, Verkehrssicherheit im Treppenhaus.'],
 ['akten','Aktenstapel','Ein Jahr im Leben eines Hauses: Rechnungen, Belege, Verträge, Zählerstände.','Buchhaltung, Wirtschaftsplan, Abrechnung.'],
 ['glocke','Versammlungsglocke','Früher eröffnete sie die Sitzung. Heute genügt meist ein Räuspern, die Tagesordnung ist geblieben.','Eigentümerversammlung vorbereiten, leiten, protokollieren.','50% 60%']];
const strip=$('#strip'),dlg=$('#tafel');let cur=0;
T.forEach((t,i)=>{const d=document.createElement('div');d.setAttribute('role','listitem');
 d.innerHTML=`<button><img src="../img/${t[5]||t[0]}.webp" alt="" style="object-position:${t[5]?'50% 50%':t[4]||'50% 50%'}"><span>${t[1]}</span></button>`;
 d.firstChild.onclick=()=>{open(i);dlg.showModal()};strip.append(d)});
function open(i){cur=(i+T.length)%T.length;const t=T[cur];$('#t-img').src=`../img/${t[0]}.webp`;$('#t-img').alt=t[1];$('#t-img').style.objectPosition=t[4]||'50% 50%';
 $('#t-nr').textContent=`${cur+1} von ${T.length}`;$('#t-name').textContent=t[1];$('#t-text').textContent=t[2];$('#t-job').textContent=t[3]}
$('#next').onclick=()=>open(cur+1);$('#prev').onclick=()=>open(cur-1);$('.close').onclick=()=>dlg.close();
dlg.addEventListener('keydown',e=>{if(e.key==='ArrowRight')open(cur+1);if(e.key==='ArrowLeft')open(cur-1)});
dlg.onclick=e=>e.target===dlg&&dlg.close();
const page=d=>strip.scrollBy({left:d*strip.clientWidth*.6,behavior:'smooth'});$('#sl').onclick=()=>page(-1);$('#sr').onclick=()=>page(1);
const ends=()=>{$('#sl').disabled=strip.scrollLeft<4;$('#sr').disabled=strip.scrollLeft>strip.scrollWidth-strip.clientWidth-4};strip.addEventListener('scroll',ends,{passive:true});new ResizeObserver(ends).observe(strip);ends();
// Mit der Maus ziehen
let sx,sl,drag=false;strip.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;sx=e.clientX;sl=strip.scrollLeft;drag=false;const mv=e=>{if(Math.abs(e.clientX-sx)>6){drag=true;strip.classList.add('drag')}strip.scrollLeft=sl-(e.clientX-sx)};const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);strip.classList.remove('drag');setTimeout(()=>drag=false)};addEventListener('pointermove',mv);addEventListener('pointerup',up)});
strip.addEventListener('click',e=>{if(drag){e.stopPropagation();e.preventDefault()}},true);strip.addEventListener('dragstart',e=>e.preventDefault());
// Übergabeliste
const boxes=[...document.querySelectorAll('#liste input')];
$('#liste').onchange=()=>{const n=boxes.filter(b=>b.checked).length;$('#stand').textContent=n===0?'Noch nichts abgehakt. Auch das ist ein guter Anfang.':n<4?`${n} von 8 liegen bereit. Für ein erstes Gespräch reicht das.`:n<8?`${n} von 8 liegen bereit. Damit lässt sich ein Angebot gut vorbereiten.`:'Alles beisammen. So gut vorbereitet beginnt kaum ein Wechsel.'};
document.querySelectorAll('[data-topic]').forEach(a=>a.addEventListener('click',()=>{const m=$('#msg'),p=a.dataset.topic+': ';if(!m.value.trim()||m.value===m.dataset.p)m.value=p;m.dataset.p=p}));
