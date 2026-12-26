// ONE LINE PER TAB: name on screen, icon, file
const PAGES={
 profile:["Profile",'pc','profile.html'],
 about:["About Me",'pc','about.html'],
 work:["Work Experience",'doc','work.html'],
 projects:["C:\\Projects",'folder','projects.html'],
 archive:["Archive",'bin','archive.html'],
 contact:["Contact",'mail','contact.html'],
 second:["The Second Sight",'doc','second-sight.html'],
 taru:["TARU: Learn in play",'doc','taru.html'],
 mandi:["Mandi: A card game",'doc','mandi.html'],
 dhanush:["Dhanushkodi",'doc','dhanushkodi.html'],
 flights:["Fragile Flights",'doc','fragile-flights.html'],
 lushe:["Lushe",'doc','lushe.html']
};
const info=id=>({dataset:{title:PAGES[id][0],icon:PAGES[id][1]}});
const $=s=>document.querySelector(s);
// Pixel icons drawn with rectangles: [x,y,width,height,colour]
const I={folder:[[1,3,6,2,'#e8c040'],[1,5,14,9,'#000'],[2,5,12,8,'#ffdf60']],
pc:[[2,1,12,10,'#000'],[3,2,10,8,'#c0c0c0'],[4,3,8,6,'#000080'],[5,12,6,1,'#000'],[2,13,12,2,'#808080']],
doc:[[3,1,10,14,'#000'],[4,2,8,12,'#fff'],[5,4,6,1,'#000080'],[5,7,6,1,'#000'],[5,10,4,1,'#000']],
bin:[[3,3,10,2,'#000'],[6,1,4,2,'#000'],[4,5,8,10,'#000'],[5,5,6,9,'#c0c0c0'],[7,6,1,7,'#808080'],[9,6,1,7,'#808080']],
mail:[[1,3,14,10,'#000'],[2,4,12,8,'#fff'],[3,5,2,1,'#000'],[11,5,2,1,'#000'],[5,6,2,1,'#000'],[9,6,2,1,'#000'],[7,7,2,1,'#000']]};
const icon=k=>`<svg viewBox="0 0 16 16" aria-hidden="true">${I[k].map(([x,y,w,h,c])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`).join('')}</svg>`;
let z=10,n=0;const open={};
function button(id){const t=info(id),b=document.createElement('button');b.className='icon';b.innerHTML=icon(t.dataset.icon)+`<span>${t.dataset.title}</span>`;b.onclick=()=>show(id);return b}
function front(w){w.hidden=false;w.style.zIndex=++z;Object.values(open).forEach(o=>o.tab.classList.toggle('on',o.w===w))}
function show(id){
 $('#menu').hidden=true;
 if(open[id])return front(open[id].w);
 const t=info(id),w=document.createElement('section'),tab=PIN[id]||document.createElement('button'),k=n++%7;
 w.className='win';w.style.left=Math.max(4,Math.min(130+k*28,innerWidth*.06+k*28))+'px';w.style.top=10+k*24+'px';
 if(innerWidth<600){w.classList.add('max')}
 w.innerHTML=`<div class="title"><b>${t.dataset.title}</b><button aria-label="Minimise">_</button><button aria-label="Maximise">□</button><button aria-label="Close">×</button></div><div class="body"></div>`;
 const body=w.querySelector('.body');const fr=document.createElement('iframe');fr.src=PAGES[id][2];fr.title=PAGES[id][0];body.append(fr);
 const [min,max,close]=w.querySelectorAll('.title button');
 min.onclick=()=>{w.hidden=true;tab.classList.remove('on')};max.onclick=()=>w.classList.toggle('max');
 close.onclick=()=>{w.remove();delete open[id];if(PIN[id]){tab.classList.remove('on');tab.onclick=()=>show(id)}else tab.remove()};
 w.addEventListener('pointerdown',e=>{if(!e.target.closest('button'))front(w)});
 const bar=w.querySelector('.title');
 bar.onpointerdown=e=>{if(e.target.closest('button')||w.classList.contains('max'))return;const dx=e.clientX-w.offsetLeft,dy=e.clientY-w.offsetTop;bar.setPointerCapture(e.pointerId);
  bar.onpointermove=m=>{w.style.left=Math.max(-200,Math.min(innerWidth-80,m.clientX-dx))+'px';w.style.top=Math.max(0,Math.min(innerHeight-80,m.clientY-dy))+'px'};
  bar.onpointerup=bar.onpointercancel=()=>bar.onpointermove=null};
 if(!PIN[id])tab.textContent=t.dataset.title;tab.onclick=()=>tab.classList.contains('on')?min.onclick():front(w);
 if(!PIN[id])$('#tabs').append(tab);document.body.append(w);open[id]={w,tab};front(w);
}
['profile','about','work','projects','archive','contact'].forEach(id=>{$('#desktop').append(button(id));const b=document.createElement('button');b.textContent=PAGES[id][0];b.onclick=()=>show(id);$('#menu').append(b)});
$('#start').onclick=()=>$('#menu').hidden=!$('#menu').hidden;
addEventListener('pointerdown',e=>{if(!e.target.closest('#menu,#start'))$('#menu').hidden=true;if(!e.target.closest('#clock'))$('#tip').hidden=true});
addEventListener('keydown',e=>{if(e.key==='Escape')$('#menu').hidden=$('#tip').hidden=true});
// CLOCK MESSAGES: [from this hour, message]
const MOODS=[[0,'Her second shift has commenced. She is probably tinkering away somewhere.'],
[2,'The second shift rolls on, though even this night owl may be growing drowsy.'],
[4,'She is fast asleep… zzzzzzzzzzzz'],
[6,'Still deep in slumber… zzzzzzzzzzzz'],
[8,'She is still dozing, but probably on the verge of waking.'],
[10,'She has awoken to a slow yet refreshing morning.'],
[12,'Her first shift of the day is under way.'],
[15,'She is savouring a late lunch and a binge-watch, then drifting between rest and work with music on.'],
[18,'She is probably lurking somewhere, immersed in work.'],
[20,'She is probably at the gym, out for a stroll, having dinner or nibbling on something.'],
[22,'The munching continues unabated, most likely alongside a binge-watch.']];
const tick=()=>$('#clock').textContent=new Date().toLocaleString('en-IN',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
tick();setInterval(tick,1000);
// The time used for the message is India time
$('#clock').onclick=()=>{const h=+new Intl.DateTimeFormat('en-GB',{hour:'2-digit',hourCycle:'h23',timeZone:'Asia/Kolkata'}).format(new Date());$('#tip').textContent=MOODS.filter(m=>h>=m[0]).pop()[1];$('#tip').hidden=!$('#tip').hidden};
// TASKBAR PROJECT BUTTONS: the order here sets Project 1, 2, 3...
const PIN={};
['second','taru','mandi','dhanush','flights','lushe'].forEach((id,i)=>{const b=document.createElement('button');b.textContent='Project '+(i+1);b.title=PAGES[id][0];b.onclick=()=>show(id);PIN[id]=b;$('#tabs').append(b)});
// Loading screen stays for 3000 milliseconds (3 seconds), then the desktop opens
setTimeout(()=>{$('#boot').remove();show('profile');if(innerWidth<600)return;
 const w=open.profile.w,left=Math.max(220,(innerWidth-720)/2+80);
 w.style.left=left+'px';w.style.width=Math.min(720,innerWidth-left-12)+'px'},3000);

// CLICK SOUND: keep click.mp3 in the same folder as index.html
const snd=new Audio('click.mp3');
snd.volume=0.5; // 0 is silent, 1 is loudest
addEventListener('click',()=>{snd.currentTime=0;snd.play().catch(()=>{})},true);

// CRT ON / OFF
let crt=true;try{crt=localStorage.getItem('crt')!=='off'}catch(e){}
function setCrt(){$('#crt').hidden=!crt;const b=$('#crtbtn'),tip=(crt?'Disable':'Enable')+' CRT effect';b.dataset.tip=tip;b.setAttribute('aria-label',tip);b.innerHTML=icon('pc')}
$('#crtbtn').onclick=()=>{crt=!crt;setCrt();try{localStorage.setItem('crt',crt?'on':'off')}catch(e){}};setCrt();
// LOADING SCREEN: flying stars and start-up text
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cv=$('#stars'),cx=cv.getContext('2d');
cv.width=innerWidth;cv.height=innerHeight;
const stars=Array.from({length:180},()=>({x:Math.random()*2-1,y:Math.random()*2-1,z:Math.random()}));
(function fly(){if(!cv.isConnected)return;cx.clearRect(0,0,cv.width,cv.height);cx.fillStyle='#fff';
 stars.forEach(a=>{if(!calm)a.z-=.012;if(a.z<=.05)a.z=1;const q=3.5-a.z*3;cx.fillRect(cv.width/2+a.x/a.z*cv.width/4,cv.height/2+a.y/a.z*cv.height/4,q,q)});requestAnimationFrame(fly)})();
['PORTFOLIO BIOS v95','Memory check.......... OK','Loading projects...... OK','Brewing ideas......... OK','Starting desktop...'].forEach((l,i)=>setTimeout(()=>$('#bios')&&($('#bios').textContent+=l+'\n'),i*550));
// BOUNCING TEXT on the desktop (click it to open About Me)
const bo=$('#bounce');let x=200,y=120,vx=1.2,vy=1,hue=0;bo.onclick=()=>show('about');
(function move(){if(calm)return;const mx=innerWidth-bo.offsetWidth,my=innerHeight-42-bo.offsetHeight;x+=vx;y+=vy;
 if(x<=0||x>=mx){vx=-vx;x=Math.max(0,Math.min(mx,x));bo.style.color=`hsl(${hue+=67},90%,80%)`}
 if(y<=0||y>=my){vy=-vy;y=Math.max(0,Math.min(my,y));bo.style.color=`hsl(${hue+=67},90%,80%)`}
 bo.style.left=x+'px';bo.style.top=y+'px';requestAnimationFrame(move)})();

// Messages from the pages inside the windows
addEventListener('message',e=>{const hit=Object.entries(open).find(([k,o])=>o.w.querySelector('iframe').contentWindow===e.source);if(!hit)return;const d=e.data||{};
 if(d.click){front(hit[1].w);$('#menu').hidden=$('#tip').hidden=true;document.body.click()}
 if(PAGES[d.open])show(d.open);
 if(d.all)['second','taru','mandi','dhanush','flights'].forEach(show)});
