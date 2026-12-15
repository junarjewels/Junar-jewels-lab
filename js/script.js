(() => {
"use strict";
const toggle=document.getElementById("menuToggle");
const nav=document.getElementById("navLinks");
const header=document.getElementById("header");
const close=()=>{if(!toggle||!nav)return;toggle.setAttribute("aria-expanded","false");nav.classList.remove("open");};
toggle?.addEventListener("click",()=>{const open=toggle.getAttribute("aria-expanded")==="true";toggle.setAttribute("aria-expanded",String(!open));nav?.classList.toggle("open",!open);});
nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",close));
document.addEventListener("keydown",event=>{if(event.key==="Escape")close();});
document.addEventListener("click",event=>{if(nav?.classList.contains("open")&&!event.target.closest("#header"))close();});
let ticking=false;
window.addEventListener("scroll",()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{header?.classList.toggle("is-scrolled",window.scrollY>12);ticking=false;});},{passive:true});
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
})();