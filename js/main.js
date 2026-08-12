/* ===========================================================
   FITX GYM STATION — Front-end Interactivity
   - Reads everything from window.SITE_CONFIG
   =========================================================== */
(function () {
  "use strict";
  const C = window.SITE_CONFIG;
  if (!C) { console.warn("SITE_CONFIG missing"); return; }

  /* ---------- Helpers ---------- */
  const $  = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => [...p.querySelectorAll(s)];
  const safe = (s) => (s || "").replace(/"/g, "&quot;");

  /* ---------- Build a Tel, WhatsApp & Maps link from config ---------- */
  const tel  = (n) => `tel:${n}`;
  const wa   = (n) => `https://wa.me/${n}`;
  const maps = (u) => u;

  /* ---------- Inject dynamic values ---------- */
  function paint() {
    // Title
    document.title = C.seo.title;

    // Meta description + keywords
    setMeta("description", C.seo.description);
    setMeta("keywords",    C.seo.keywords);
    setMeta("theme-color", "#0c0e13");
    setMeta("og:title",     C.seo.title,    "property");
    setMeta("og:description", C.seo.description, "property");
    setMeta("og:type",       "website",     "property");
    setMeta("og:url",        C.seo.canonical, "property");
    setMeta("og:image",      C.seo.ogImage, "property");
    setMeta("twitter:card",  "summary_large_image", "property");
    setMeta("twitter:title",    C.seo.title,    "property");
    setMeta("twitter:description", C.seo.description, "property");

    // Canonical
    let can = document.querySelector('link[rel="canonical"]');
    if (!can) { can = document.createElement("link"); can.rel = "canonical"; document.head.appendChild(can); }
    can.href = new URL(C.seo.canonical, location.href).href;

    // JSON-LD LocalBusiness
    addJsonLd({
      "@context": "https://schema.org",
      "@type":    "HealthClub",
      "@id":      new URL("./", location.href).href + "#gym",
      "name":     C.business.name,
      "description": C.business.description,
      "image":    new URL(C.images.hero, location.href).href,
      "url":      location.href,
      "telephone": C.contact.phoneTel,
      "priceRange": "₹₹",
      "address": {
        "@type":          "PostalAddress",
        "streetAddress":  C.address.line1 + ", " + C.address.line2,
        "addressLocality": C.address.city,
        "addressRegion":   C.address.state,
        "postalCode":      C.address.pin,
        "addressCountry":  "IN"
      },
      "openingHoursSpecification": [{
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
        "opens": "06:00",
        "closes": "22:00"
      }]
    });

    /* Bind every data-attr element */
    $$("[data-fill]").forEach(el => {
      const path = el.dataset.fill;
      const val  = resolve(path);
      if (val != null) el.textContent = val;
    });
    $$("[data-href]").forEach(el => {
      const path = el.dataset.href;
      const val  = resolve(path);
      if (val) el.setAttribute("href", val);
    });
    $$("[data-attr]").forEach(el => {
      const [attr, path] = el.dataset.attr.split("|");
      const val = resolve(path);
      if (val != null) el.setAttribute(attr, val);
    });
  }
  function setMeta(name, content, attr = "name") {
    if (!content) return;
    let el = document.querySelector(`meta[${attr}="${name}"]`);
    if (!el) { el = document.createElement("meta"); el.setAttribute(attr, name); document.head.appendChild(el); }
    el.setAttribute("content", content);
  }
  function addJsonLd(obj) {
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(obj);
    document.head.appendChild(s);
  }
  function resolve(path) {
    return path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), C);
  }

  /* ---------- Build gallery ---------- */
  function buildGallery() {
    const grid = $("#gallery-grid");
    if (!grid) return;
    grid.innerHTML = "";
    C.images.gallery.forEach((g, i) => {
      const item = document.createElement("button");
      item.className = "g-item " + (
        i === 0 ? "g-large" :
        i === 1 ? "g-medium" :
        i === 2 ? "g-small" :
        i === 3 ? "g-small" :
        i === 4 ? "g-medium" : "g-small"
      );
      item.setAttribute("aria-label", "Open gallery image " + (i + 1));
      item.innerHTML = `
        <!-- REPLACE WITH REAL FITX PHOTO (gallery-${i+1}) -->
        <img src="${safe(g.src)}" alt="${safe(g.alt)}" loading="lazy" decoding="async" />`;
      item.addEventListener("click", () => openLightbox(g.src, g.alt));
      grid.appendChild(item);
    });
  }

  /* ---------- Lightbox ---------- */
  function openLightbox(src, alt) {
    const lb = $("#lightbox");
    $("#lightbox-img").src = src;
    $("#lightbox-img").alt = alt || "";
    $("#lightbox-caption").textContent = alt || "";
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    $("#lightbox").classList.remove("open");
    document.body.style.overflow = "";
  }
  function bindLightbox() {
    $("#lightbox-close").addEventListener("click", closeLightbox);
    $("#lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLightbox(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });
  }

  /* ---------- Reviews ---------- */
  function buildReviews() {
    const wrap = $("#reviews-list");
    const empty = $("#reviews-empty");
    if (!wrap) return;
    if (!C.reviews.items || C.reviews.items.length === 0) {
      if (empty) empty.style.display = "";
      return;
    }
    empty.style.display = "none";
    wrap.innerHTML = C.reviews.items.map(r => `
      <article class="review">
        <div class="stars" aria-label="Rated ${r.rating} out of 5">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</div>
        <p>"${safe(r.text)}"</p>
        <div class="author">— ${safe(r.author)}</div>
      </article>
    `).join("");
  }

  /* ---------- Navbar shrink + mobile menu ---------- */
  function bindNav() {
    const nav = $(".nav");
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const burger = $(".hamburger");
    const menu   = $(".mobile-menu");
    burger.addEventListener("click", () => {
      burger.classList.toggle("open");
      menu.classList.toggle("open");
      document.body.style.overflow = menu.classList.contains("open") ? "hidden" : "";
    });
    $$("a", menu).forEach(a => a.addEventListener("click", () => {
      burger.classList.remove("open");
      menu.classList.remove("open");
      document.body.style.overflow = "";
    }));

    /* Active link highlight on scroll */
    const sections = ["home","about","why","gallery","reviews","location","contact"]; // about/why optional, guard
    $$(".nav-links a, .mobile-menu a").forEach(a => {
      a.classList.toggle("active", a.getAttribute("href") === "#" + (location.hash || "#home").slice(1) || (location.hash === "" && a.getAttribute("href") === "#home"));
    });
  }

  /* ---------- Smooth scroll for placeholder anchors ---------- */
  function bindSmooth() {
    $$('a[href^="#"]').forEach(a => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        if (id.length < 2) return;
        const tgt = $(id);
        if (tgt) { e.preventDefault(); tgt.scrollIntoView({ behavior: "smooth", block: "start" }); }
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  function bindReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(e => io.observe(e));
  }

  /* ---------- Year ---------- */
  function setYear() {
    $$("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
  }

  /* ---------- Hero background from config image ---------- */
  function paintHero() {
    const hero = $(".hero, .experience");
    if (!hero) return;
    // For .hero use images.hero (dark fitness shot)
    if (hero.classList.contains("hero")) {
      hero.style.backgroundImage = `url('${C.images.hero}')`;
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    paint();
    paintHero();
    buildGallery();
    buildReviews();
    bindNav();
    bindLightbox();
    bindSmooth();
    bindReveal();
    setYear();
  });
})();
