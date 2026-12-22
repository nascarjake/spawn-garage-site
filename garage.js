(() => {
 const film=document.querySelector('#tour'), toggle=document.querySelector('#tour-toggle'),label=document.querySelector('#media-label'), cover=document.querySelector('.cover');
 if(!film||!toggle||!label||!cover)return;
 toggle.setAttribute('role','button');
 toggle.setAttribute('aria-controls','tour');
 toggle.setAttribute('aria-expanded','false');
 toggle.addEventListener('keydown',e=>{if(e.key===' '){e.preventDefault();toggle.click()}});
 function showFilm(show){
   film.hidden=!show;cover.hidden=show;
   toggle.textContent=show?'Back to preview':'Watch the trailer';
   toggle.setAttribute('aria-expanded',String(show));
   label.textContent=show?'Spawn 7 gameplay trailer':'Spawn 7 trailer preview';
   if(!show)film.pause();
 }
 toggle.addEventListener('click',e=>{e.preventDefault();const show=film.hidden;showFilm(show);if(show){film.muted=false;film.play().catch(()=>{});}});
 // Do not start a 100 MB movie until a viewer chooses the trailer.
 film.addEventListener('play',()=>document.querySelector('#tv-player')?.pause());
})();