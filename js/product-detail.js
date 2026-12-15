(() => {
"use strict";
const products={
 "axis-signet":{name:"Men's Ring 01",code:"MEN / 01",price:"₹3,500",image:"IMG_0382.jpeg",alt:"Men's Ring 01 geometric silver ring",description:"A modern geometric ring defined by a confident silhouette and clean architectural lines. A considered statement designed to bring structure and character to everyday styling.",style:"Modern geometric ring",weight:"To be confirmed for the finished piece",size:"Sizing details to be confirmed",stone:"Stone details: confirm for this design"},
 "monolith-signet":{name:"Men's Ring 02",code:"MEN / 02",price:"₹1,199",image:"IMG_0370.jpeg",alt:"Men's Ring 02 minimalist silver ring",description:"A minimal ring with a strong, understated profile. Its clean form keeps the focus on proportion, surface and the quiet character of silver.",style:"Minimal sculptural ring",weight:"To be confirmed for the finished piece",size:"Sizing details to be confirmed",stone:"No stone specification supplied"},
 "halo-solitaire":{name:"Women's Ring 01",code:"WOMEN / 01",price:"₹1,999",image:"IMG_0378.jpeg",alt:"Women's Ring 01 elegant silver ring",description:"An elegant design with delicate detailing and a refined silhouette. Created to bring a subtle point of light and character to the hand.",style:"Elegant ring",weight:"To be confirmed for the finished piece",size:"Sizing details to be confirmed",stone:"Stone specification to be confirmed"},
 "aurora-solitaire":{name:"Women's Ring 02",code:"WOMEN / 02",price:"₹2,499",image:"IMG_0380.jpeg",alt:"Women's Ring 02 crossover silver ring",description:"A crossover-inspired form paired with a stone detail. The intersecting lines create movement while keeping the overall expression refined.",style:"Crossover ring with stone",weight:"To be confirmed for the finished piece",size:"Sizing details to be confirmed",stone:"Stone type and dimensions to be confirmed"}
};
const id=new URLSearchParams(location.search).get("id");
const p=products[id];
const root=document.getElementById("productDetail");
if(!root)return;
if(!p){root.innerHTML="<p>Product not found. <a href='index.html#collection'>Return to collection</a>.</p>";return;}
document.title="JUNAR JEWELS — "+p.name;
const subject=encodeURIComponent("Order enquiry: "+p.name);
const body=encodeURIComponent("Hello JUNAR JEWELS, I would like to enquire about "+p.name+". Please confirm current availability, actual weight, sizing, stone specifications, delivery and return details.");
root.innerHTML=`
<div class="detail-gallery"><div class="detail-main-image"><img src="${p.image}" alt="${p.alt}"></div><p class="detail-gallery-note">JUNAR JEWELS / ${p.code}</p></div>
<section class="detail-copy">
<p class="eyebrow">${p.code} / THE FIRST COLLECTION</p><h1>${p.name}</h1>
<p class="detail-style">${p.style}</p>
<p class="detail-description">${p.description}</p>
<div class="detail-spec"><span>Material</span><strong>925 Sterling Silver</strong></div>
<div class="detail-spec"><span>Actual weight</span><strong>${p.weight}</strong></div>
<div class="detail-spec"><span>Ring size / fit</span><strong>${p.size}</strong></div>
<div class="detail-spec"><span>Stone details</span><strong>${p.stone}</strong></div>
<div class="detail-care"><h2>Care</h2><p>Store separately in a dry place. Avoid direct contact with perfumes, chemicals and household cleaners. Use a soft jewellery cloth for gentle cleaning.</p></div>
<p class="detail-price-label">PRICE</p><p class="detail-price">${p.price}</p>
<a class="button button-dark detail-enquiry" href="mailto:hello@junarjewels.com?subject=${subject}&body=${encodeURIComponent(body)}">ENQUIRE TO ORDER <span>↗</span></a>
<p class="detail-note">Please contact JUNAR to confirm stock, exact product specifications, delivery timelines and applicable return terms before placing an order.</p>
</section>`;
})();