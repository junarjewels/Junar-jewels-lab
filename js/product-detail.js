(() => {
"use strict";
const products = {
  "axis-signet": {
    name: "Men's Ring 01",
    code: "MEN / 01",
    image: "IMG_0382.jpeg",
    alt: "Men's Ring 01 — geometric silver ring concept",
    style: "Modern geometric ring",
    description: "A modern geometric concept defined by a confident silhouette and clean architectural lines. The final product description will be confirmed against the approved physical design.",
    material: "925 sterling silver — verify before publication",
    weight: "To be confirmed from the finished piece",
    size: "Sizing and adjustability to be confirmed",
    stone: "Stone details to be confirmed"
  },
  "monolith-signet": {
    name: "Men's Ring 02",
    code: "MEN / 02",
    image: "IMG_0370.jpeg",
    alt: "Men's Ring 02 — minimalist silver ring concept",
    style: "Minimal sculptural ring",
    description: "A minimal concept with a strong, understated profile. The final product description will be confirmed against the approved physical design.",
    material: "925 sterling silver — verify before publication",
    weight: "To be confirmed from the finished piece",
    size: "Sizing and adjustability to be confirmed",
    stone: "No stone specification supplied"
  },
  "halo-solitaire": {
    name: "Women's Ring 01",
    code: "WOMEN / 01",
    image: "IMG_0378.jpeg",
    alt: "Women's Ring 01 — elegant silver ring concept",
    style: "Floral / elegant ring",
    description: "An elegant concept with delicate detailing and a refined silhouette. The final product description will be confirmed against the approved physical design.",
    material: "925 sterling silver — verify before publication",
    weight: "To be confirmed from the finished piece",
    size: "Sizing and adjustability to be confirmed",
    stone: "Stone type and dimensions to be confirmed"
  },
  "aurora-solitaire": {
    name: "Women's Ring 02",
    code: "WOMEN / 02",
    image: "IMG_0380.jpeg",
    alt: "Women's Ring 02 — crossover silver ring concept",
    style: "Crossover ring with stone",
    description: "A crossover-inspired concept paired with a stone detail. The final product description will be confirmed against the approved physical design.",
    material: "925 sterling silver — verify before publication",
    weight: "To be confirmed from the finished piece",
    size: "Sizing and adjustability to be confirmed",
    stone: "Stone type and dimensions to be confirmed"
  }
};
const id = new URLSearchParams(location.search).get("id");
const product = products[id];
const root = document.getElementById("productDetail");
if (!root) return;
if (!product) {
  root.innerHTML = "<p>Product not found. <a href='index.html#collection'>Return to collection</a>.</p>";
  return;
}
document.title = "JUNAR JEWELS — " + product.name;
root.innerHTML = `
  <div class="detail-gallery">
    <div class="detail-main-image"><img src="${product.image}" alt="${product.alt}"></div>
    <p class="detail-gallery-note">JUNAR JEWELS / ${product.code}</p>
  </div>
  <section class="detail-copy">
    <p class="eyebrow">${product.code} / THE FIRST COLLECTION</p>
    <h1>${product.name}</h1>
    <p class="detail-style">${product.style}</p>
    <p class="detail-description">${product.description}</p>
    <div class="detail-spec"><span>Material</span><strong>${product.material}</strong></div>
    <div class="detail-spec"><span>Actual weight</span><strong>${product.weight}</strong></div>
    <div class="detail-spec"><span>Ring size / fit</span><strong>${product.size}</strong></div>
    <div class="detail-spec"><span>Stone details</span><strong>${product.stone}</strong></div>
    <div class="detail-care"><h2>Care</h2><p>Store separately in a dry place. Avoid direct contact with perfumes, chemicals and household cleaners. Use a soft jewellery cloth for gentle cleaning.</p></div>
    <p class="detail-price-label">PRICE</p>
    <p class="detail-price">To be confirmed</p>
    <p class="detail-note">The final selling price and product specifications will be added after JUNAR confirms the finished product. This is a design preview, not a live checkout.</p>
    <a class="button button-dark detail-enquiry" href="mailto:hello@junarjewels.com?subject=JUNAR%20JEWELS%20%E2%80%94%20Product%20enquiry&body=Hello%20JUNAR%2C%0A%0AI%27m%20interested%20in%20${encodeURIComponent(product.name)}.%0A%0APlease%20share%20availability%2C%20final%20price%2C%20weight%20and%20sizing%20details.%0A%0AThank%20you.">ENQUIRE ABOUT THIS PIECE <span>↗</span></a>
  </section>`;
})();