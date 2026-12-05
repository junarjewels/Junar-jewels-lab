
/* ============================================
   JUNAR JEWELS — V2
   LIQUID GLASS + SHATTER ENGINE
============================================ */

(() => {
  "use strict";

  /* ==========================================
     01. ELEMENTS
  ========================================== */

  const canvas = document.getElementById("shatterCanvas");
  const ctx = canvas?.getContext("2d", {
    alpha: true,
    desynchronized: true
  });

  const nav = document.getElementById("liquidNav");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (!canvas || !ctx || !nav) {
    console.error("JUNAR: Required elements not found.");
    return;
  }

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  /* ==========================================
     02. PERFORMANCE SETTINGS
  ========================================== */

  const SETTINGS = {
    maxDPR: 2,
    desktopColumns: 12,
    desktopRows: 8,
    mobileColumns: 8,
    mobileRows: 6,
    duration: 1050,
    gravity: 0.32
  };

  let width = 0;
  let height = 0;
  let animationFrame = null;
  let isAnimating = false;
  let lastTime = 0;
  let fragments = [];
  let pendingNavigation = null;

  /* ==========================================
     03. CANVAS RESIZE
  ========================================== */

  function resizeCanvas() {
    const dpr = Math.min(
      window.devicePixelRatio || 1,
      SETTINGS.maxDPR
    );

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeCanvas();

  window.addEventListener("resize", () => {
    resizeCanvas();

    if (isAnimating) {
      stopAnimation();
    }
  }, { passive: true });


  /* ==========================================
     04. LIQUID GLASS NAVIGATION
  ========================================== */

  let scrollScheduled = false;

  function updateNavigation() {
    if (window.scrollY > 35) {
      nav.classList.add("is-scrolled");
    } else {
      nav.classList.remove("is-scrolled");
    }

    scrollScheduled = false;
  }

  window.addEventListener("scroll", () => {
    if (!scrollScheduled) {
      scrollScheduled = true;
      requestAnimationFrame(updateNavigation);
    }
  }, { passive: true });

  updateNavigation();


  /* ==========================================
     05. MOBILE MENU
  ========================================== */

  function closeMenu() {
    if (!menuToggle || !navLinks) return;

    menuToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
  }

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
      const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

      menuToggle.setAttribute(
        "aria-expanded",
        String(!isOpen)
      );

      navLinks.classList.toggle("open", !isOpen);
    });

    document.addEventListener("click", (event) => {
      if (
        !nav.contains(event.target) &&
        navLinks.classList.contains("open")
      ) {
        closeMenu();
      }
    });

  }


  /* ==========================================
     06. GLASS SHARD GENERATOR
  ========================================== */

  function random(min, max) {
    return Math.random() * (max - min) + min;
  }

  function createFragments(originX, originY) {

    const mobile = width < 650;

    const columns = mobile
      ? SETTINGS.mobileColumns
      : SETTINGS.desktopColumns;

    const rows = mobile
      ? SETTINGS.mobileRows
      : SETTINGS.desktopRows;

    const cellWidth = width / columns;
    const cellHeight = height / rows;

    const pieces = [];

    for (let row = 0; row < rows; row++) {

      for (let col = 0; col < columns; col++) {

        const x = col * cellWidth;
        const y = row * cellHeight;

        const jitter = Math.min(cellWidth, cellHeight) * 0.16;

        const points = [
          { x: x + random(-jitter, jitter),
            y: y + random(-jitter, jitter) },

          { x: x + cellWidth + random(-jitter, jitter),
            y: y + random(-jitter, jitter) },

          { x: x + cellWidth + random(-jitter, jitter),
            y: y + cellHeight + random(-jitter, jitter) },

          { x: x + random(-jitter, jitter),
            y: y + cellHeight + random(-jitter, jitter) }
        ];

        // Divide each cell into two triangular shards.

        const triangles = [
          [points[0], points[1], points[2]],
          [points[0], points[2], points[3]]
        ];

        triangles.forEach((triangle) => {

          const centerX = (
            triangle[0].x +
            triangle[1].x +
            triangle[2].x
          ) / 3;

          const centerY = (
            triangle[0].y +
            triangle[1].y +
            triangle[2].y
          ) / 3;

          const dx = centerX - originX;
          const dy = centerY - originY;

          const distance = Math.sqrt(dx * dx + dy * dy) || 1;

          const force = random(5, 12);

          pieces.push({
            points: triangle,

            x: 0,
            y: 0,

            vx: (dx / distance) * force + random(-2, 2),
            vy: (dy / distance) * force + random(-5, 1),

            rotation: 0,
            rotationSpeed: random(-0.09, 0.09),

            opacity: random(0.55, 0.95),

            scale: 1,
            delay: random(0, 90)
          });

        });

      }

    }

    return pieces;
  }


  /* ==========================================
     07. DRAW GLASS SHARDS
  ========================================== */

  function drawShard(fragment) {

    const points = fragment.points;

    ctx.save();

    ctx.translate(
      fragment.x,
      fragment.y
    );

    ctx.translate(
      points.reduce((sum, p) => sum + p.x, 0) / 3,
      points.reduce((sum, p) => sum + p.y, 0) / 3
    );

    ctx.rotate(fragment.rotation);

    ctx.translate(
      -points.reduce((sum, p) => sum + p.x, 0) / 3,
      -points.reduce((sum, p) => sum + p.y, 0) / 3
    );

    ctx.globalAlpha = fragment.opacity;

    // Glass surface.

    const gradient = ctx.createLinearGradient(
      points[0].x,
      points[0].y,
      points[2].x,
      points[2].y
    );

    gradient.addColorStop(
      0,
      "rgba(255,255,255,0.25)"
    );

    gradient.addColorStop(
      0.45,
      "rgba(100,133,255,0.12)"
    );

    gradient.addColorStop(
      1,
      "rgba(36,76,255,0.035)"
    );

    ctx.beginPath();

    ctx.moveTo(points[0].x, points[0].y);

    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x, points[i].y);
    }

    ctx.closePath();

    ctx.fillStyle = gradient;
    ctx.fill();

    // Reflective glass edges.

    ctx.strokeStyle = "rgba(255,255,255,0.65)";
    ctx.lineWidth = 1.1;
    ctx.stroke();

    // Blue light reflection.

    ctx.beginPath();

    ctx.moveTo(points[0].x, points[0].y);
    ctx.lineTo(points[1].x, points[1].y);

    ctx.strokeStyle = "rgba(100,133,255,0.8)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.restore();
  }


  /* ==========================================
     08. ANIMATION LOOP
  ========================================== */

  function animateShatter(timestamp) {

    if (!isAnimating) return;

    if (!lastTime) lastTime = timestamp;

    const delta = Math.min(
      (timestamp - lastTime) / 16.667,
      2
    );

    lastTime = timestamp;

    const elapsed = timestamp - animationStart;

    ctx.clearRect(0, 0, width, height);

    let activePieces = 0;

    fragments.forEach((fragment) => {

      if (elapsed < fragment.delay) {
        activePieces++;
        return;
      }

      fragment.x += fragment.vx * delta;
      fragment.y += fragment.vy * delta;

      fragment.vy += SETTINGS.gravity * delta;

      fragment.rotation +=
        fragment.rotationSpeed * delta;

      const progress = Math.max(
        0,
        (elapsed - fragment.delay) / SETTINGS.duration
      );

      fragment.opacity *= Math.pow(0.992, delta);

      if (progress < 1 && fragment.opacity > 0.015) {
        drawShard(fragment);
        activePieces++;
      }

    });

    if (activePieces > 0 && elapsed < SETTINGS.duration + 300) {

      animationFrame = requestAnimationFrame(
        animateShatter
      );

    } else {

      finishTransition();

    }

  }

  let animationStart = 0;


  /* ==========================================
     09. START SHATTER TRANSITION
  ========================================== */

  function startShatter(x, y, callback) {

    if (isAnimating) return;

    if (reducedMotion.matches) {
      callback?.();
      return;
    }

    isAnimating = true;

    animationStart = performance.now();
    lastTime = 0;

    canvas.style.display = "block";

    fragments = createFragments(x, y);

    // Reveal the destination behind the shards.

    pendingNavigation = callback;

    animationFrame = requestAnimationFrame(
      animateShatter
    );

  }


  /* ==========================================
     10. FINISH TRANSITION
  ========================================== */

  function finishTransition() {

    if (!isAnimating) return;

    isAnimating = false;

    if (animationFrame) {
      cancelAnimationFrame(animationFrame);
    }

    ctx.clearRect(0, 0, width, height);

    canvas.style.display = "none";

    fragments = [];

    if (pendingNavigation) {
      pendingNavigation();
      pendingNavigation = null;
    }

  }


  /* ==========================================
     11. STOP ANIMATION
  ========================================== */

  function stopAnimation() {

    isAnimating = false;

    if (animationFrame) {
      cancelAnimationFrame(animationFrame);
    }

    ctx.clearRect(0, 0, width, height);

    canvas.style.display = "none";

    fragments = [];

    if (pendingNavigation) {
      pendingNavigation();
      pendingNavigation = null;
    }

  }


  /* ==========================================
     12. NAVIGATION TRANSITIONS
  ========================================== */

  function navigateTo(target, x, y) {

    if (!target) return;

    closeMenu();

    if (target.id === "home") {
      window.scrollTo({
        top: 0,
        behavior: reducedMotion.matches ? "instant" : "smooth"
      });
    } else {
      target.scrollIntoView({
        behavior: reducedMotion.matches ? "instant" : "smooth",
        block: "start"
      });
    }

    if (!reducedMotion.matches) {
      startShatter(x, y);
    }

  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

      const href = link.getAttribute("href");

      if (!href || href === "#") return;

      const target = document.querySelector(href);

      if (!target) return;

      event.preventDefault();

      if (isAnimating) return;

      const rect = link.getBoundingClientRect();

      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      closeMenu();

      if (reducedMotion.matches) {

        navigateTo(target, x, y);

      } else {

        startShatter(x, y, () => {
          window.scrollTo({
            top: target.offsetTop,
            behavior: "instant"
          });
        });

      }

      history.pushState(null, "", href);

    });

  });


  /* ==========================================
     13. ACTIVE NAVIGATION
  ========================================== */

  const sections = document.querySelectorAll(
    "main section[id]"
  );

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (!entry.isIntersecting) return;

          const id = entry.target.id;

          document.querySelectorAll(".nav-link").forEach(
            (link) => {

              const active =
                link.getAttribute("href") === "#" + id;

              link.classList.toggle("active", active);

            }
          );

        });

      },
      {
        threshold: 0,
        rootMargin: "-30% 0px -60% 0px"
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

  }


  /* ==========================================
     14. ACCESSIBILITY
  ========================================== */

  document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
      closeMenu();
    }

  });


  /* ==========================================
     15. INITIALIZE
  ========================================== */

  console.log(
    "%c JUNAR JEWELS ",
    "background:#080808;color:#6485ff;font-size:18px;padding:10px;"
  );

  console.log(
    "Liquid Glass Interface Initialized."
  );

})();


/* JUNAR cylinder archive — responsive 3D desktop / swipe gallery mobile */
(() => {
  const cylinder = document.getElementById("junarCylinder");
  if (!cylinder) return;
  const cards = Array.from(cylinder.querySelectorAll(".jj-cylinder-card"));
  const count = document.getElementById("junarCylinderCount");
  const prev = document.querySelector(".jj-cylinder-arrow.jj-prev");
  const next = document.querySelector(".jj-cylinder-arrow.jj-next");
  if (!cards.length) return;
  let active = 0;
  const angle = 360 / cards.length;
  const radius = Math.max(220, Math.round(190 / Math.tan(Math.PI / cards.length)));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobile = window.matchMedia("(max-width: 650px)");
  function render() {
    const isMobile = mobile.matches;
    cards.forEach((card, index) => {
      const selected = index === active;
      card.style.transform = isMobile ? "none" : "rotateY(" + (angle * index) + "deg) translateZ(" + radius + "px)";
      card.style.opacity = isMobile ? (selected ? "1" : "0") : (selected ? "1" : ".58");
      card.style.filter = isMobile || selected ? "none" : "brightness(.68)";
      card.style.pointerEvents = selected ? "auto" : "none";
      card.setAttribute("aria-hidden", selected ? "false" : "true");
    });
    cylinder.style.transform = isMobile ? "none" : "rotateY(" + (-angle * active) + "deg)";
    if (count) count.textContent = String(active + 1).padStart(2,"0") + " / " + String(cards.length).padStart(2,"0");
  }
  function move(step) { active = (active + step + cards.length) % cards.length; render(); }
  prev?.addEventListener("click", () => move(-1));
  next?.addEventListener("click", () => move(1));
  let startX = 0;
  cylinder.addEventListener("touchstart", e => { startX = e.changedTouches[0].clientX; }, {passive:true});
  cylinder.addEventListener("touchend", e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 35) move(dx < 0 ? 1 : -1);
  }, {passive:true});
  if (reduced.matches) cylinder.style.transition = "none";
  mobile.addEventListener?.("change", render);
  render();
  window.addEventListener("resize", render, {passive:true});
})();
