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
function apply(){
 const category=filters?.querySelector(".filter.active")?.dataset.filter||"All";
 let shown=cards.filter(card=>
  (category==="All"||card.dataset.category===category)&&
  (!type||type.value==="All"||card.dataset.type===type.value)&&
  (!metal||metal.value==="All"||card.dataset.metal===metal.value)&&
  (!style||style.value==="All"||card.dataset.style===style.value)
 );
 if(sort?.value==="name")shown.sort((a,b)=>a.dataset.name.localeCompare(b.dataset.name));
 else shown.sort((a,b)=>originalOrder.get(a)-originalOrder.get(b));
 shown.forEach(card=>grid.appendChild(card));
 cards.forEach(card=>{const visible=shown.includes(card);card.hidden=!visible;card.style.display=visible?"":"none";});
 if(count)count.textContent=String(shown.length).padStart(2,"0")+" PIECES";
}
filters?.addEventListener("click",e=>{
 const button=e.target.closest("[data-filter]");if(!button)return;
 filters.querySelectorAll(".filter").forEach(item=>item.classList.toggle("active",item===button));
 apply();
});
[type,metal,style,sort].forEach(el=>el?.addEventListener("change",apply));
document.getElementById("clearFilters")?.addEventListener("click",()=>{
 filters?.querySelectorAll(".filter").forEach(item=>item.classList.toggle("active",item.dataset.filter==="All"));
 [type,metal,style].forEach(el=>{if(el)el.value="All";});
 if(sort)sort.value="featured";
 apply();
});
apply();
})();