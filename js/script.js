(function () {
  "use strict";

  /* ---- Settings: edit these ---- */
  // WhatsApp number with country code, digits only. Example: "919876543210"
  var WHATSAPP_NUMBER = "91XXXXXXXXXX";

  var $ = function (s) { return document.querySelector(s); };
  var esc = function (v) {
    return String(v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch (e) { return []; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage blocked */ } }
  };

  var products = (window.PRODUCTS || []).filter(function (p) { return p.published; });
  var wish = store.get("junar_wish");
  var cart = store.get("junar_cart");
  var filter = "All";
  var lastFocus = null;

  function byId(id) { return products.filter(function (p) { return p.id === id; })[0]; }
  function priceText(p) { return p.price ? "\u20B9" + Number(p.price).toLocaleString("en-IN") : "Price on WhatsApp"; }

  /* ---- Shop grid ---- */
  function renderGrid() {
    var list = products.filter(function (p) { return filter === "All" || p.cut === filter; });
    $("#grid").innerHTML = list.length ? list.map(function (p) {
      var on = wish.indexOf(p.id) > -1;
      return '<article class="card">' +
        '<div class="card-img">' +
          '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + ', ' + esc(p.metal) + '" loading="lazy">' +
          '<button class="heart" data-wish="' + esc(p.id) + '" aria-pressed="' + on + '" aria-label="Save ' + esc(p.name) + ' to wishlist">' + (on ? "\u2665" : "\u2661") + '</button>' +
        '</div>' +
        '<div class="card-body">' +
          '<h3>' + esc(p.name) + '</h3>' +
          '<p class="meta">' + esc(p.metal) + ' \u00B7 ' + esc(p.id) + '</p>' +
          '<p class="price">' + esc(priceText(p)) + '</p>' +
          '<button class="btn btn-line" data-open="' + esc(p.id) + '">View details</button>' +
        '</div></article>';
    }).join("") : "<p>No rings in this collection yet.</p>";
  }

  function setFilter(f) {
    filter = f;
    document.querySelectorAll(".chip").forEach(function (c) { c.classList.toggle("on", c.dataset.filter === f); });
    renderGrid();
  }

  /* ---- Wishlist ---- */
  function toggleWish(id) {
    var i = wish.indexOf(id);
    if (i > -1) wish.splice(i, 1); else wish.push(id);
    store.set("junar_wish", wish);
    $("#wishCount").textContent = wish.length;
    renderGrid();
  }

  /* ---- Cart ---- */
  function addToCart(id) {
    var item = cart.filter(function (c) { return c.id === id; })[0];
    if (item) item.qty += 1; else cart.push({ id: id, qty: 1 });
    saveCart();
    openDrawer();
  }
  function saveCart() {
    store.set("junar_cart", cart);
    $("#cartCount").textContent = cart.reduce(function (n, c) { return n + c.qty; }, 0);
    renderCart();
  }
  function renderCart() {
    var rows = cart.filter(function (c) { return byId(c.id); });
    $("#cartList").innerHTML = rows.map(function (c) {
      var p = byId(c.id);
      return '<li><img src="' + esc(p.image) + '" alt=""><div><strong>' + esc(p.name) + '</strong><br><span class="meta">Qty ' + c.qty + ' \u00B7 US 8</span></div>' +
        '<button data-remove="' + esc(c.id) + '" aria-label="Remove ' + esc(p.name) + '">Remove</button></li>';
    }).join("");
    $("#cartEmpty").hidden = rows.length > 0;
    var msg = "Hello JUNAR JEWELS, I would like to order:\n" + rows.map(function (c) {
      var p = byId(c.id);
      return "- " + p.name + " (" + p.id + ") x " + c.qty;
    }).join("\n") + "\nPlease confirm price, stock and delivery.";
    var wa = $("#waBtn");
    wa.hidden = rows.length === 0;
    wa.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
  }

  /* ---- Drawer and dialog ---- */
  function openDrawer() {
    lastFocus = document.activeElement;
    $("#drawer").hidden = false;
    $("#scrim").hidden = false;
    $("#drawerClose").focus();
  }
  function closeDrawer() {
    $("#drawer").hidden = true;
    $("#scrim").hidden = true;
    if (lastFocus) lastFocus.focus();
  }
  function openDetail(id) {
    var p = byId(id);
    if (!p) return;
    var dlg = $("#detail");
    $("#dBody").innerHTML =
      '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + ' design sheet">' +
      '<div class="d-info"><h2 id="dTitle">' + esc(p.name) + '</h2>' +
      '<p class="meta">' + esc(p.id) + '</p><p>' + esc(p.blurb) + '</p>' +
      '<p class="price">' + esc(priceText(p)) + '</p>' +
      '<dl>' + p.specs.map(function (s) { return "<dt>" + esc(s[0]) + "</dt><dd>" + esc(s[1]) + "</dd>"; }).join("") + '</dl>' +
      '<p class="cert">Supplied with a 925 purity certificate.</p>' +
      '<p class="meta">Stock: confirmed on WhatsApp.</p>' +
      '<button class="btn btn-blue" data-add="' + esc(p.id) + '">Add to bag</button></div>';
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  }

  /* ---- Events ---- */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("button, a");
    if (!t) return;
    if (t.dataset.open) openDetail(t.dataset.open);
    else if (t.dataset.wish) toggleWish(t.dataset.wish);
    else if (t.dataset.add) { $("#detail").close(); addToCart(t.dataset.add); }
    else if (t.dataset.remove) { cart = cart.filter(function (c) { return c.id !== t.dataset.remove; }); saveCart(); }
    else if (t.dataset.filter) {
      setFilter(t.dataset.filter);
      if (t.classList.contains("tile")) $("#shop").scrollIntoView({ behavior: "smooth" });
    }
    else if (t.hasAttribute("data-soon")) { e.preventDefault(); alert("This page is coming soon."); }
  });

  $("#cartBtn").addEventListener("click", openDrawer);
  $("#drawerClose").addEventListener("click", closeDrawer);
  $("#scrim").addEventListener("click", closeDrawer);
  $("#dClose").addEventListener("click", function () { $("#detail").close(); });
  $("#wishBtn").addEventListener("click", function () {
    if (!wish.length) { alert("Tap the heart on a ring to save it here."); return; }
    $("#shop").scrollIntoView({ behavior: "smooth" });
  });
  $("#detail").addEventListener("click", function (e) { if (e.target === this) this.close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !$("#drawer").hidden) closeDrawer(); });

  var menuBtn = $("#menuBtn"), links = $("#navLinks");
  menuBtn.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { links.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  });

  /* Newsletter: checks the address only. Connect to Mailchimp, Brevo, etc. before launch. */
  $("#newsForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var input = $("#email"), msg = $("#newsMsg");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
      msg.textContent = "Enter a valid email address, like name@example.com.";
      input.focus();
      return;
    }
    msg.textContent = "Thank you. Sign-ups are not connected yet, so nothing has been saved.";
  });

  /* ---- Init ---- */
  $("#year").textContent = new Date().getFullYear();
  $("#wishCount").textContent = wish.length;
  renderGrid();
  saveCart();
})();
