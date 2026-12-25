// Entwurfsmodus: Formulare validieren, versenden aber nichts.
document.addEventListener('submit',e=>{
  const f=e.target; if(!f.matches('[data-demo]'))return;
  e.preventDefault();
  const o=f.querySelector('[data-status]');
  o.textContent='Ihre Eingaben sind vollständig. In diesem Entwurf wird noch nichts versendet.';
  o.focus();
});
// Mobiles Menü schließen
document.querySelectorAll('.mnu').forEach(m=>{const s=m.querySelector('summary');
  m.addEventListener('toggle',()=>{s.textContent=m.open?'Schließen':'Menü'});
  m.addEventListener('click',e=>{if(e.target.closest('a'))m.open=false});
  document.addEventListener('click',e=>{if(!m.contains(e.target))m.open=false});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&m.open){m.open=false;s.focus()}})});
