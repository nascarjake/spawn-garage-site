(() => {
const groups=[
  {
    "id": "first",
    "name": "First visit",
    "short": "First visit",
    "link": "https://www.spawn.co/@theflying314/spawn-garage",
    "label": "Play Spawn Garage",
    "lessons": [
      [
        "What is Spawn Garage?",
        "0:42",
        "6fa6dc5f18b699bb4b431b297cfa1a0147d4317beef411d4aedfd979fe51d70b",
        "start intro overview what is game garage tour"
      ],
      [
        "How do I browse and import cars?",
        "2:29",
        "840acb0b8329b3c91e1e4952902677fc07657567533d757b911d96aede4750b8",
        "Assetto World assettoworld download link without a link car finder modslocker search import browse library upload archive"
      ],
      [
        "How do I customize my car?",
        "1:24",
        "141f4c315f8431fb937f4d396cfcabc4b23ad7e38ec7c29e80fa80406275eed8",
        "doors door paint livery dyno hood trunk customization paint studio change setup colors gauges"
      ],
      [
        "What do I do if there’s a problem?",
        "1:07",
        "21f7e882a76be7c899586246351a4652e62bb68b6b68d661488ad91211f3b7ef",
        "workshop report reporting problem issue bug wheel wheels Mustang A04 flag existing reports help feedback"
      ],
      [
        "How do I drive it?",
        "0:47",
        "900577c1857905708d858aaf37d2227c5d2fb56b84f5f14e6e6427d594168219",
        "enter exit keyboard controls airfield driving"
      ]
    ]
  },
  {
    "id": "garage",
    "name": "Spawn Garage mod",
    "short": "Garage mod",
    "link": "https://www.spawn.co/mods/spawn-garage-cars",
    "label": "View Spawn Garage mod",
    "lessons": [
      [
        "What is the Spawn Garage mod?",
        "0:30",
        "043ad2bd4221b5e8da9be6d7fcc3f965a926839f22c2f1bab914318bb1c83381",
        "shared library display model scenery install"
      ],
      [
        "Can I use it in my game?",
        "0:30",
        "5972e924f14e7fdd8aaf5130f9fe7d110a962cdc8c3de99446a3b021bfda2ee5",
        "creator builder install spawn 7 library"
      ],
      [
        "How do I place a car on my map?",
        "0:39",
        "5f3cebe87702981ef39f71cf597c6bf0bed8bac9013cf18ec5a347fcea77598b",
        "god mode place save to map library placement"
      ],
      [
        "Which version should I choose?",
        "0:30",
        "4f9b80c6fbe6b8a7d88ca54153f919d6a85cdb5246e20e5f231ea47de467ede0",
        "lod original version quality performance details"
      ],
      [
        "Why isn’t my import in my game?",
        "0:36",
        "9b130721f7cace50fdeece933cf5fb6b45a200741c79cf04ad74a811f30da05a",
        "refresh shared library missing car sync import"
      ]
    ]
  },
  {
    "id": "physics",
    "name": "Pi’s Car Physics",
    "short": "Pi’s physics",
    "link": "https://www.spawn.co/mods/pis-car-physics",
    "label": "View Pi’s Car Physics",
    "lessons": [
      [
        "What does Pi’s Car Physics do?",
        "0:52",
        "2f1fbbfef9d8bd3a04b02380c040bcf81c0dd964a49a7e1ef69dd59a9a037904",
        "physics drive simulation tyres suspension engine drivetrain"
      ],
      [
        "How do I make a library car drive?",
        "0:47",
        "457dc49b3ff653ad82276eb99ed888bab323f0117adcf893d8735ab082f4a82e",
        "enable driving drive pi place model car"
      ],
      [
        "Can I drive a model I made myself?",
        "0:57",
        "a7538390002a29667bda7975a21aab9922b1562031a1763d7c399bb73440dd70",
        "custom model fit body donor axle wheelbase"
      ],
      [
        "Why aren’t my wheels turning?",
        "0:41",
        "e62b560aa6bae032b95681cc63eeb3b922ba9d4f8150599b2f256bbb952a8bab",
        "rig wheels steer roll separate mesh baked wheels"
      ],
      [
        "How do I change the handling?",
        "0:49",
        "e3b010de71664247b32ca26e9ca21166bf8a77162dd411875beb540caf5ccde9",
        "tuning suspension grip arcade drift simulation power setup tyre pressure"
      ]
    ]
  },
  {
    "id": "radio",
    "name": "Spawn Radio",
    "short": "Radio",
    "link": "https://www.spawn.co/mods/spawn-radio-fm",
    "label": "View Spawn Radio",
    "lessons": [
      [
        "How do I use Spawn Radio?",
        "0:48",
        "58cb18550c38fad456e9f9e452a5e7d1ccbfad6b3647760a78ee0c516155959a",
        "listen player stations fm volume keyboard"
      ],
      [
        "Why did the song start halfway in?",
        "0:42",
        "9e25c76429cb943d284c585befea6703c8b550362f4b52bdf49df26a917a7204",
        "mid song live schedule on demand clock radio station"
      ],
      [
        "How do I get radio in my game?",
        "0:50",
        "aeeb9892f29a7872c60b4cb3f87594851cca1e977de0c5febea2eb275e1dcfec",
        "install mod studio builder player theme face"
      ],
      [
        "How do I add my own music?",
        "0:48",
        "36116f17bfca9cbb6635f0f4b461ae459b45a7685f0f3d39284ec0aa487a5615",
        "upload share submit tracks songs review approve library"
      ],
      [
        "Can my game start with my playlist?",
        "0:38",
        "e4373f4515906b9d732b87d6802f2fcdf97e9807def54f7611e6f695029f23cd",
        "playlist local station startup music lineup default"
      ]
    ]
  }
];
let number=0;
const lessons=groups.flatMap(group=>group.lessons.map(([title,duration,hash,keywords])=>({id:String(++number).padStart(2,'0'),title,duration,url:'https://www.spawn.co/cdn/value.'+hash+'.mp4',keywords,group})));
const $=s=>document.querySelector(s);
const consoleEl=$('#tv-console'),video=$('#tv-player'),search=$('#tv-search'),results=$('#tv-results'),categories=$('#tv-categories'),clear=$('#tv-clear'),menu=$('#tv-menu'),watch=$('#tv-watch'),remote=$('#tv-remote'),searchPanel=$('#tv-search-panel'),searchToggle=$('#tv-search-toggle'),playOverlay=$('#tv-play'),back=$('#tv-back');
if(!consoleEl||!video||!search)return;
const captionFiles=new Set(["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20"]);
let selected=lessons[0],activeGroup=selected.group.id,lastHash=location.hash,mode='menu',loadGeneration=0;
const anchor=id=>'#garage-tv-'+id,normalize=s=>s.toLowerCase().normalize('NFKD').replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const make=(tag,cls,content)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(content!==undefined)el.textContent=content;return el;};
const query=()=>normalize(search.value).split(' ').filter(Boolean);
function matches(lesson,terms){const text=normalize([lesson.title,lesson.keywords,lesson.group.name].join(' '));return terms.every(term=>text.includes(term));}
function render(){
 const terms=query(),searching=terms.length>0;
 [...categories.children].forEach(button=>button.setAttribute('aria-pressed',String(!searching&&button.dataset.category===activeGroup)));
 clear.hidden=!search.value;
 results.replaceChildren();
 const found=lessons.filter(l=>searching?matches(l,terms):l.group.id===activeGroup);
 if(searching)results.append(make('p','tv-match-count',found.length+' '+(found.length===1?'lesson':'lessons')+' found'));
 if(!found.length){results.append(make('p','tv-empty','No matching lesson. Try “paint”, “download link” or “radio”.'));return;}
 groups.forEach(group=>{
  const list=found.filter(lesson=>lesson.group===group);if(!list.length)return;
  const section=make('section','tv-group');section.dataset.category=group.id;
  if(searching)section.append(make('h4',null,group.name));
  const ol=make('ol');
  list.forEach(lesson=>{
   const li=make('li'),link=make('a','tv-question');link.href=anchor(lesson.id);link.dataset.lesson=lesson.id;
   if(lesson.id===selected.id)link.setAttribute('aria-current','true');
   const icon=make('span','tv-play-icon','▶');icon.setAttribute('aria-hidden','true');
   link.append(icon,make('span','tv-question-title',lesson.title),make('span','tv-duration',lesson.duration));
   link.addEventListener('click',event=>{if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return;event.preventDefault();choose(lesson,{push:true,play:true,focus:true});});
   li.append(link);ol.append(li);
  });section.append(ol);results.append(section);
 });
}
function setHash(hash){if(location.hash!==hash)history.pushState({garageTv:hash},'',hash);lastHash=location.hash;}
function setSearch(open){searchPanel.hidden=!open;searchToggle.setAttribute('aria-expanded',String(open));if(!open){search.value='';render();}}
function showMenu({push=false,focus=false,scroll=false}={}){
 ++loadGeneration;mode='menu';video.pause();video.removeAttribute('src');video.replaceChildren();video.load();watch.hidden=true;remote.hidden=true;menu.hidden=false;
 consoleEl.dataset.mode='menu';consoleEl.dataset.category=activeGroup;
 if(push)setHash('#garage-tv');
 setSearch(false);render();
 if(focus)results.querySelector('[aria-current=true]')?.focus({preventScroll:true});
 if(scroll)$('#garage-tv').scrollIntoView({block:'start'});
}
function startPlayback(){
 if(mode!=='watch')return;
 const generation=loadGeneration;
 playOverlay.hidden=true;
 const pending=video.play();if(pending)pending.catch(()=>{if(mode==='watch'&&generation===loadGeneration)playOverlay.hidden=false;});
}
function choose(lesson,{push=false,scroll=false,focus=false,play=false}={}){
 ++loadGeneration;mode='watch';selected=lesson;activeGroup=lesson.group.id;
 video.pause();menu.hidden=true;watch.hidden=false;remote.hidden=false;
 consoleEl.dataset.mode='watch';consoleEl.dataset.category=activeGroup;
 if(push)setHash(anchor(lesson.id));
 $('#tv-meta').textContent=lesson.id+' / '+lesson.group.name+' · '+lesson.duration;
 $('#tv-title').textContent=lesson.title;video.setAttribute('aria-label',lesson.title);
 $('#tv-open').href=lesson.url;
 $('#tv-destination').textContent=lesson.group.label+' ↗';$('#tv-destination').href=lesson.group.link;
 $('#tv-status').textContent='';
 $('#tv-caption-status').textContent=captionFiles.has(lesson.id)?'English captions · transcribed from narration and text-checked.':'Reviewed captions are not yet available for this lesson.';
 $('#tv-error').hidden=true;playOverlay.hidden=false;video.replaceChildren();
 if(captionFiles.has(lesson.id)){
  const track=document.createElement('track');track.kind='captions';track.srclang='en';track.label='English (transcribed)';track.src='assets/captions/'+lesson.id+'.vtt'+(lesson.id==='04'?'?v=workshop':'');video.append(track);
 }
 video.poster="assets/lessons/"+lesson.id+".jpg"+(lesson.id==='04'?'?v=workshop':'');video.preload='metadata';video.src=lesson.url;video.load();
 if(play)startPlayback();
 if(scroll)$('#garage-tv').scrollIntoView({block:'start'});
 if(focus)back.focus({preventScroll:true});
}
groups.forEach(group=>{
 const button=make('button','tv-category',group.short);button.type='button';button.dataset.category=group.id;
 button.addEventListener('click',()=>{activeGroup=group.id;consoleEl.dataset.category=activeGroup;search.value='';render();});
 categories.append(button);
});
searchToggle.addEventListener('click',()=>{const open=searchPanel.hidden;setSearch(open);if(open)search.focus();});
search.addEventListener('input',render);
clear.addEventListener('click',()=>{search.value='';render();search.focus();});
back.addEventListener('click',()=>showMenu({push:true,focus:true}));
playOverlay.addEventListener('click',startPlayback);
function onLocation(initial=false){
 const match=location.hash.match(/^#garage-tv-(\d{2})$/);
 const lesson=match&&lessons.find(l=>l.id===match[1]);
 if(lesson)choose(lesson,{scroll:true});
 else if(mode==='watch'||initial||location.hash==='#garage-tv'||!location.hash)showMenu();
 lastHash=location.hash;
}
window.addEventListener('popstate',()=>{if(location.hash!==lastHash)onLocation();});
window.addEventListener('hashchange',()=>{if(location.hash!==lastHash)onLocation();});
document.addEventListener('click',event=>{
 const link=event.target.closest('a[href^="#garage-tv-"]');if(!link||link.dataset.lesson||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return;
 const lesson=lessons.find(l=>anchor(l.id)===link.getAttribute('href'));if(!lesson)return;
 event.preventDefault();choose(lesson,{push:true,scroll:true,play:true,focus:true});
});
$('#tv-share').addEventListener('click',async()=>{
 const url=new URL(location.href);url.hash=anchor(selected.id);
 try{await navigator.clipboard.writeText(url.href);$('#tv-status').textContent='Lesson link copied.';}
 catch{const a=make('a',null,'Copy this lesson URL');a.href=url.href;$('#tv-status').replaceChildren(a);}
});
video.addEventListener('play',()=>{playOverlay.hidden=true;$('#tour')?.pause();});
video.addEventListener('ended',()=>{if(mode==='watch')playOverlay.hidden=false;});
video.addEventListener('error',()=>{if(mode==='watch'){$('#tv-error').hidden=false;playOverlay.hidden=true;}});
onLocation(true);
})();
