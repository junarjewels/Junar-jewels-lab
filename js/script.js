(() => {
"use strict";
const products=(window.PRODUCTS||[]).filter(p=>p.published===true);
const grid=document.getElementById("productGrid");
const filters=document.getElementById("filters");
const modal=document.getElementById("productModal");
const modalContent=document.getElementById("modalContent");
const menuToggle=document.getElementById("menuToggle");
const navLinks=document.getElementById("navLinks");
const header=document.getElementById("header");
if(!grid||!filters||!modal||!modalContent||!menuToggle||!navLinks||!header)return;
let activeFilter="All";
let lastFocused=null;
const safe=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function renderProducts(){
 const shown=products.filter(p=>activeFilter==="All"||p.cut===activeFilter);
 if(!shown.length){grid.innerHTML='<p class="empty-state">More pieces are being prepared. Check back soon.</p>';return;}
 grid.innerHTML=shown.map((p,i)=>`<article class="product-card" data-product="${safe(p.id)}" tabindex="0" role="button" aria-label="View ${safe(p.name)} details">
 <div class="product-image"><span class="product-tag">925 STERLING SILVER</span><img src="${safe(p.image)}" alt="${safe(p.name)}" loading="lazy"></div>
 <div class="product-info"><div><h3>${safe(p.name)}</h3><p>${safe(p.metal)} · ${safe(p.cut)} cut</p></div><span class="product-more">DISCOVER ↗</span></div></article>`).join("");
}
function openProduct(id){
 const p=products.find(x=>x.id===id);if(!p)return;
 lastFocused=document.activeElement;
 const specs=(p.specs||[]).map(s=>`<li><span>${safe(s[0])}</span><strong>${safe(s[1])}</strong></li>`).join("");
 modalContent.innerHTML=`<div class="modal-product"><img src="${safe(p.image)}" alt="${safe(p.name)}"><div><p class="eyebrow">JUNAR JEWELS · ${safe(p.id)}</p><h2 id="modalTitle">${safe(p.name)}</h2><p>${safe(p.blurb)}</p><ul class="spec-list">${specs}</ul><button class="copy-enquiry" id="copyEnquiry">COPY PRODUCT ENQUIRY ↗</button><p class="modal-footnote" id="copyStatus">Ask us to confirm current price, availability, sizing and delivery.</p></div></div>`;
 modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
 document.getElementById("copyEnquiry").addEventListener("click",async()=>{
  const message=`Hello JUNAR JEWELS, I am interested in the ${p.name} (${p.id}). Please share current price, availability, sizing and delivery details.`;
  const status=document.getElementById("copyStatus");
  try{await navigator.clipboard.writeText(message);status.textContent="Enquiry copied. Paste it into your message to JUNAR.";}
  catch{status.textContent=message;}
 });
 document.querySelector(".modal-close").focus();
}
function closeModal(){if(!modal.classList.contains("open"))return;modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";if(lastFocused)lastFocused.focus();}
function closeMenu(){menuToggle.setAttribute("aria-expanded","false");navLinks.classList.remove("open");}
filters.addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;filters.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
grid.addEventListener("click",e=>{const card=e.target.closest("[data-product]");if(card)openProduct(card.dataset.product);});
grid.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-product]")){e.preventDefault();openProduct(e.target.dataset.product);}});
modal.addEventListener("click",e=>{if(e.target.hasAttribute("data-close"))closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeModal();closeMenu();}});
menuToggle.addEventListener("click",()=>{const open=menuToggle.getAttribute("aria-expanded")==="true";menuToggle.setAttribute("aria-expanded",String(!open));navLinks.classList.toggle("open",!open);});
navLinks.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("click",e=>{if(!e.target.closest("#header")&&navLinks.classList.contains("open"))closeMenu();});
let scheduled=false;
window.addEventListener("scroll",()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{header.classList.toggle("is-scrolled",window.scrollY>20);scheduled=false;});}},{passive:true});
const sections=[...document.querySelectorAll("main section[id]")];
if("IntersectionObserver"in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){navLinks.querySelectorAll("a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+entry.target.id));}}),{rootMargin:"-35% 0px -55% 0px"});sections.forEach(s=>observer.observe(s));}
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();
})();

/* JUNAR restored four-object 3D cylinder */
(function(){
 const cylinder=document.getElementById("junarCylinder");
 if(!cylinder)return;
 const cards=Array.from(cylinder.querySelectorAll(".jj-cylinder-card"));
 const count=document.getElementById("junarCylinderCount");
 const prev=document.querySelector(".jj-cylinder-arrow.jj-prev");
 const next=document.querySelector(".jj-cylinder-arrow.jj-next");
 if(!cards.length)return;
 let active=0;
 const angle=360/cards.length;
 const mobile=window.matchMedia("(max-width: 650px)");
 function layout(){
  const isMobile=mobile.matches;
  const width=cards[0].getBoundingClientRect().width;
  const radius=Math.max(245,Math.round(width/(2*Math.tan(Math.PI/cards.length))));
  cards.forEach((card,i)=>{
   card.style.transform=isMobile?"none":"rotateY("+(i*angle)+"deg) translateZ("+radius+"px)";
   card.style.opacity=isMobile?(i===active?"1":"0"):(i===active?"1":".5");
   card.style.filter=isMobile||i===active?"none":"brightness(.65)";
   card.style.pointerEvents=i===active?"auto":"none";
   card.setAttribute("aria-hidden",i===active?"false":"true");
  });
  cylinder.style.transform=isMobile?"none":"rotateY("+(-active*angle)+"deg)";
  if(count)count.textContent=String(active+1).padStart(2,"0")+" / "+String(cards.length).padStart(2,"0");
 }
 function move(step){active=(active+step+cards.length)%cards.length;layout();}
 prev&&prev.addEventListener("click",()=>move(-1));
 next&&next.addEventListener("click",()=>move(1));
 let startX=0;
 cylinder.addEventListener("touchstart",e=>{startX=e.changedTouches[0].clientX;},{passive:true});
 cylinder.addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>40)move(dx<0?1:-1);},{passive:true});
 window.addEventListener("resize",layout,{passive:true});
 if(mobile.addEventListener)mobile.addEventListener("change",layout);
 layout();
})();
