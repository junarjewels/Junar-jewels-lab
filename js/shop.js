/* JUNAR sample shop renderer — front-end demo only; no orders or customer data are submitted. */
(() => {
  const products = (window.PRODUCTS || []).filter(p => p.published !== false);
  const grid = document.getElementById("grid");
  const chips = document.getElementById("chips");
  if (!grid || !chips) return;
  const money = n => "₹" + Number(n).toLocaleString("en-IN");
  const safe = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  let filter = "All";
  const cart = new Map();

  function render() {
    const shown = products.filter(p => filter === "All" || p.collection === filter);
    grid.innerHTML = shown.map(p => `
      <article class="product-card">
        <button class="product-image-button" type="button" data-detail="${safe(p.id)}" aria-label="View ${safe(p.name)}">
          <img class="product-image" src="${safe(p.image)}" alt="${safe(p.name)}" loading="lazy" decoding="async">
        </button>
        <div class="product-info">
          <p class="product-collection">${safe(p.collection)} · RING</p>
          <h3>${safe(p.name)}</h3>
          <p class="product-price">${money(p.price)}</p>
          <div class="product-actions">
            <button class="btn btn-blue" type="button" data-add="${safe(p.id)}">Add to bag</button>
            <button class="product-view" type="button" data-detail="${safe(p.id)}">Details</button>
          </div>
        </div>
      </article>`).join("");
    grid.querySelectorAll("[data-add]").forEach(b => b.addEventListener("click", () => add(b.dataset.add)));
    grid.querySelectorAll("[data-detail]").forEach(b => b.addEventListener("click", () => detail(b.dataset.detail)));
  }
  function add(id) {
    cart.set(id, (cart.get(id) || 0) + 1);
    const count = [...cart.values()].reduce((a,b) => a+b, 0);
    const badge = document.getElementById("cartCount");
    if (badge) badge.textContent = count;
    const drawer = document.getElementById("drawer");
    const list = document.getElementById("cartList");
    const empty = document.getElementById("cartEmpty");
    if (list) list.innerHTML = [...cart].map(([key,qty]) => {
      const p=products.find(x=>x.id===key);
      return `<li>${safe(p.name)} × ${qty} — ${money(p.price*qty)}</li>`;
    }).join("");
    if (empty) empty.hidden = count > 0;
    if (drawer) drawer.hidden = false;
    const scrim = document.getElementById("scrim");
    if (scrim) scrim.hidden = false;
  }
  function detail(id) {
    const p=products.find(x=>x.id===id);
    if (!p) return;
    const dialog=document.getElementById("detail");
    const body=document.getElementById("dBody");
    if (!dialog || !body) return;
    body.innerHTML = `<img class="detail-image" src="${safe(p.image)}" alt="${safe(p.name)}"><p class="product-collection">${safe(p.collection)} · RING</p><h2 id="dTitle">${safe(p.name)}</h2><p>${safe(p.blurb)}</p><p class="product-price">${money(p.price)}</p><p class="note">Demonstration price only. Checkout and payment are not connected.</p><button class="btn btn-blue" type="button" data-modal-add="${safe(p.id)}">Add to bag</button>`;
    body.querySelector("[data-modal-add]").addEventListener("click",()=>{add(id);dialog.close();});
    dialog.showModal();
  }
  chips.addEventListener("click",e=>{
    const b=e.target.closest("[data-filter]");
    if (!b) return;
    filter=b.dataset.filter;
    chips.querySelectorAll(".chip").forEach(x=>x.classList.toggle("on",x===b));
    render();
  });
  document.getElementById("dClose")?.addEventListener("click",()=>document.getElementById("detail")?.close());
  document.getElementById("cartBtn")?.addEventListener("click",()=>{
    const d=document.getElementById("drawer"); if(d)d.hidden=!d.hidden;
    const s=document.getElementById("scrim"); if(s)s.hidden=d?.hidden ?? true;
  });
  const close=()=>{const d=document.getElementById("drawer");if(d)d.hidden=true;const s=document.getElementById("scrim");if(s)s.hidden=true;};
  document.getElementById("drawerClose")?.addEventListener("click",close);
  document.getElementById("scrim")?.addEventListener("click",close);
  const wa=document.getElementById("waBtn");
  if(wa){wa.removeAttribute("href");wa.removeAttribute("target");wa.setAttribute("aria-disabled","true");wa.textContent="Ordering not enabled in demo";}
  render();
})();
