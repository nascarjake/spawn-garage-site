(() => {
 const film=document.querySelector('#tour'), poster=document.querySelector('#tour-toggle');
 const close=document.querySelector('#tour-close'), label=document.querySelector('#media-label');
 if(!film||!poster||!close||!label)return;
 poster.setAttribute('role','button');
 poster.setAttribute('aria-controls','tour');
 poster.addEventListener('keydown',e=>{if(e.key===' '){e.preventDefault();poster.click()}});
 poster.addEventListener('click',e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   e.preventDefault();
   poster.hidden=true; film.hidden=false; close.hidden=false;
   label.textContent='Spawn 7 gameplay trailer';
   if(!film.getAttribute('src'))film.src=poster.href;
   film.play().catch(()=>{});
   film.focus({preventScroll:true});
 });
 close.addEventListener('click',()=>{
   film.pause(); film.hidden=true; close.hidden=true; poster.hidden=false;
   label.textContent='Spawn 7 trailer preview';
   poster.focus({preventScroll:true});
 });
 // Never run competing soundtracks on the same page.
 const lesson=document.querySelector('#tv-player');
 film.addEventListener('play',()=>lesson?.pause());
 lesson?.addEventListener('play',()=>film.pause());
})();
