// Lets each page talk to the desktop (click sound, opening windows)
const FILES={"profile": "profile.html", "about": "about.html", "work": "work.html", "projects": "projects.html", "archive": "archive.html", "contact": "contact.html", "second": "second-sight.html", "taru": "taru.html", "mandi": "mandi.html", "dhanush": "dhanushkodi.html", "flights": "fragile-flights.html", "lushe": "lushe.html"};
const inside=parent!==window,send=m=>parent.postMessage(m,'*');
document.querySelectorAll('[data-open]').forEach(b=>{b.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 16 16"><path fill="#000" d="M3 1h10v14H3z"/><path fill="#fff" d="M4 2h8v12H4z"/><path fill="#000080" d="M5 4h6v1H5z"/><path fill="#000" d="M5 7h6v1H5zM5 10h4v1H5z"/></svg>');
 b.onclick=()=>inside?send({open:b.dataset.open}):location.href=FILES[b.dataset.open]});
const all=document.querySelector('[data-all]');if(all)all.onclick=()=>inside&&send({all:true});
addEventListener('click',()=>inside&&send({click:true}));
// Clickable areas on the profile picture
document.querySelectorAll('[data-go]').forEach(a=>a.addEventListener('click',e=>{if(inside){e.preventDefault();send({open:a.dataset.go})}}));
// Filter buttons on the profile picture: hide the projects without that keyword
const filters=document.querySelectorAll('[data-filter]');
filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(x=>x.setAttribute('aria-pressed',x===b));
 document.querySelectorAll('[data-tags]').forEach(a=>{const off=b.dataset.filter!=='all'&&!a.dataset.tags.split(' ').includes(b.dataset.filter);a.classList.toggle('off',off);a.tabIndex=off?-1:0;a.setAttribute('aria-hidden',off)})}));
