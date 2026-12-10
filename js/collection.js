(() => {
"use strict";
const grid=document.getElementById("productGrid");
if(!grid)return;
const cards=[...grid.querySelectorAll(".product-card")];
const filters=document.getElementById("filters");
const type=document.getElementById("typeFilter");
const metal=document.getElementById("metalFilter");
const style=document.getElementById("styleFilter");
const sort=document.getElementById("sortSelect");
const count=document.getElementById("resultCount");
const originalOrder=new Map(cards.map((card,index)=>[card,index]));
function priceOf(card){
 const priceText=card.querySelector(".product-info strong")?.textContent||"";
 const price=Number(priceText.replace(/[^0-9.]/g,""));
 return Number.isFinite(price)?price:0;
}
function apply(){
 let shown=cards.filter(card=>{
  const category=filters.querySelector(".filter.active")?.dataset.filter||"All";
  return (category==="All"||card.dataset.category===category)
   &&(!type||type.value==="All"||card.dataset.type===type.value)
   &&(!metal||metal.value==="All"||card.dataset.metal===metal.value)
   &&(!style||style.value==="All"||card.dataset.style===style.value);
 });
 if(sort?.value==="name")shown.sort((a,b)=>a.dataset.name.localeCompare(b.dataset.name));
 else if(sort?.value==="price-asc")shown.sort((a,b)=>priceOf(a)-priceOf(b)||originalOrder.get(a)-originalOrder.get(b));
 else if(sort?.value==="price-desc")shown.sort((a,b)=>priceOf(b)-priceOf(a)||originalOrder.get(a)-originalOrder.get(b));
 else shown.sort((a,b)=>originalOrder.get(a)-originalOrder.get(b));
 shown.forEach(card=>grid.appendChild(card));
 cards.forEach(card=>{const visible=shown.includes(card);card.hidden=!visible;card.style.display=visible?"":"none";});
 if(count)count.textContent=String(shown.length).padStart(2,"0")+" OBJECTS";
}
filters?.addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;filters.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));apply();});
[type,metal,style,sort].forEach(el=>el?.addEventListener("change",apply));
document.getElementById("clearFilters")?.addEventListener("click",()=>{filters.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter==="All"));[type,metal,style].forEach(x=>{if(x)x.value="All";});if(sort)sort.value="featured";apply();});
document.querySelectorAll(".jj-cylinder-card").forEach(card=>{card.style.cursor="pointer";card.addEventListener("click",()=>{const id=card.dataset.productLink;if(id)location.href="product.html?id="+encodeURIComponent(id);});});
grid.addEventListener("click",e=>{const card=e.target.closest(".product-card");if(!card)return;const slug=card.dataset.name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/-$/,"");location.href="product.html?id="+slug;});
apply();
})();