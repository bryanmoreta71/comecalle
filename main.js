// ===== Datos del negocio: cambiar aquí =====
// shortcut: contacto y dirección de ejemplo; reemplazar con los datos oficiales antes de publicar
const NEGOCIO = {
  whatsapp: "593000000000", // formato internacional sin "+"
  mensaje: "¡Hola Come Calle! Quiero hacer un pedido 🍟",
  direccion: "Dirección por confirmar, Ecuador",
  horario: "Horario por confirmar",
  telefono: "+593 00 000 0000",
  mapaQuery: "Come Calle Ecuador",
};

// Carta oficial (historia de Instagram del 25 de noviembre). price: número o [[variante, precio], ...]
const MENU = [
  { cat: "Papas", img: "cat-papas.jpg", items: [
    { name: "Salchipapa", price: [["Pequeña", 3.48], ["Clásica", 4.98]] },
    { name: "Papipollo", price: 5.98, desc: "Papas fritas y pollo crispy." },
    { name: "Papachilli", price: 5.98, desc: "Papas fritas, chilli y queso." },
    { name: "Papas Bacon Cheddar", price: 5.98, desc: "Papas fritas, queso cheddar y tocino." },
    { name: "Papanceta", price: 8.48, desc: "Papas fritas, panceta crocante, guacamole y pico de gallo." },
    { name: "Callejeras", price: 10.98, badge: "Para compartir", desc: "Papas fritas, pollo, carne, chorizo, salchicha, jamón y tocino." },
    { name: "Urbano", price: 10.98, badge: "De la casa", desc: "Papas fritas, pollo crispy, panceta crocante, salchicha, tocino, queso derretido y maíz dulce." },
  ]},
  { cat: "Hamburguesas", img: "cat-hamburguesas.jpg", items: [
    { name: "Clásica", price: 5.98, desc: "Pan, carne, queso cheddar, tocino, lechuga, tomate y cebolla." },
    { name: "Clásica de pollo", price: 5.98, desc: "Pan, pollo crispy, lechuga y tomate." },
    { name: "911", price: 6.98, badge: "Picante", desc: "Pan, carne, queso cheddar, tocino y chilli." },
    { name: "La Crispy", price: 6.98, desc: "Pan, pollo crispy, coleslaw, pickles y salsa aleñada." },
    { name: "Callejera", price: 7.48, desc: "Pan, carne, queso cheddar, tocino, jamón, huevo y ripio de papa." },
    { name: "Urbana", price: 7.98, badge: "De la casa", desc: "Pan, carne, queso cheddar, mermelada de tocino, pickles, cebolla crispy y salsa urbana." },
    { name: "Smoke96", price: 7.98, desc: "Pan, carne, queso cheddar, tocino, aros de cebolla y salsa BBQ." },
  ]},
  { cat: "Hot dogs", img: "cat-hotdogs.jpg", items: [
    { name: "Perro Clásico", price: 2.98, desc: "Pan, salchicha, cebolla, ripio de papa y salsas al gusto." },
    { name: "Chilli Perro", price: 3.98, desc: "Pan, salchicha, queso cheddar derretido y chilli." },
    { name: "Callejero", price: 3.98, desc: "Pan, salchicha, tocino, cheddar rayado, coleslaw, cebolla, ripio de papa y salsas." },
    { name: "Urbano", price: 4.98, badge: "De la casa", desc: "Pan, salchicha enrollada en tocino, cebolla crispy, cheddar rayado y salsa aleñada." },
  ]},
  { cat: "De la calle", img: "cat-calle.jpg", items: [
    { name: "Chuzos", price: [["Pollo", 3.48], ["Carne", 4.98]] },
    { name: "Bandejitas", price: [["Pollo", 4.98], ["Carne", 5.98], ["Mixto", 7.48]], desc: "Menestra, choclo y proteína a la elección." },
    { name: "Choclo", price: [["Entero", 2.98], ["Desgranado", 4.48]], desc: "Choclo cocido, salsa de queso y queso rayado." },
    { name: "Wrap de Pollo", price: 4.98, desc: "Tortilla, pollo, tocino, mozzarella, guacamole, lechuga, tomate y cebolla." },
    { name: "Taco Callejero", price: [["Pollo", 4.48], ["Carne", 4.98]] },
    { name: "Sanduche callejero", price: [["Pollo", 3.98], ["Lomo", 4.48], ["Mixto", 5.48]] },
    { name: "ChanchiPops", price: 4.98, badge: "Nuevo", desc: "Panceta crocante, guacamole y pico de gallo." },
  ]},
  { cat: "Bebidas y salsas", img: "cat-salsas.jpg", items: [
    { name: "Jugos", price: 1.78 }, { name: "Agua", price: 1.28 }, { name: "Agua con gas", price: 1.98 },
    { name: "Cola", price: [["Botella", 1.48], ["Vaso", 1.98]] }, { name: "Té", price: 2.98 }, { name: "Cerveza", price: 2.48 },
    { name: "Salsas de la casa", price: [["Urbana", 0.98], ["Aleñada", 0.98], ["Miel Mostaza", 0.98], ["Chipotle", 1.48], ["Smoky BBQ", 1.48]] },
  ]},
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(pointer: fine)").matches;
const money = (n) => `$${n.toFixed(2)}`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// ===== Loader =====
const t0 = performance.now();
const done = () => setTimeout(() => document.body.classList.remove("is-loading"), Math.max(0, 900 - (performance.now() - t0)));
document.readyState === "complete" ? done() : addEventListener("load", done);
setTimeout(() => document.body.classList.remove("is-loading"), 2500); // por si un recurso tarda

// ===== Datos en la página =====
const waUrl = `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(NEGOCIO.mensaje)}`;
$$("[data-wa]").forEach((a) => { a.href = waUrl; a.target = "_blank"; a.rel = "noopener"; });
$$("[data-field]").forEach((el) => { el.textContent = NEGOCIO[el.dataset.field]; });
$("#maps-link").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(NEGOCIO.mapaQuery)}`;
$("#map").src = `https://www.google.com/maps?q=${encodeURIComponent(NEGOCIO.mapaQuery)}&output=embed`;
$("#year").textContent = new Date().getFullYear();

// ===== Menú =====
const tabs = $("#tabs"), panel = $("#menu-panel");
tabs.innerHTML = MENU.map((c, i) => `<button class="tab" role="tab" aria-selected="${i === 0}" data-i="${i}">${esc(c.cat)}</button>`).join("");

function renderMenu(i) {
  const c = MENU[i];
  panel.innerHTML = `
    <figure class="cat-card"><img src="assets/${c.img}" alt="${esc(c.cat)} de Come Calle" loading="lazy"><h3>${esc(c.cat)}</h3></figure>
    <ul class="items">${c.items.map((d, j) => `
      <li class="item" style="animation-delay:${j * 55}ms">
        <div class="item-top">
          <h4>${esc(d.name)}</h4>${d.badge ? `<span class="badge">${esc(d.badge)}</span>` : ""}
          ${typeof d.price === "number" ? `<span class="leader"></span><span class="price">${money(d.price)}</span>` : ""}
        </div>
        ${d.desc ? `<p>${esc(d.desc)}</p>` : ""}
        ${Array.isArray(d.price) ? `<div class="variants">${d.price.map(([v, p]) => `<span>${esc(v)} <b>${money(p)}</b></span>`).join("")}</div>` : ""}
      </li>`).join("")}
    </ul>`;
}
tabs.addEventListener("click", (e) => {
  const b = e.target.closest(".tab");
  if (!b) return;
  $$(".tab", tabs).forEach((t) => t.setAttribute("aria-selected", t === b));
  renderMenu(+b.dataset.i);
});
renderMenu(0);

// Menú en datos estructurados para que Google lo muestre en búsquedas
const ld = {
  "@context": "https://schema.org", "@type": "Restaurant", name: "Come Calle by Urbano", url: "https://comecalle.ec/",
  image: "https://comecalle.ec/assets/hero.jpg", logo: "https://comecalle.ec/assets/logo.png", slogan: "Insaciable, sin parar",
  servesCuisine: ["Comida callejera", "Comida rápida", "Ecuatoriana"], priceRange: "$",
  sameAs: ["https://www.instagram.com/comecalle.ec"], address: { "@type": "PostalAddress", addressCountry: "EC" },
  hasMenu: { "@type": "Menu", hasMenuSection: MENU.map((c) => ({
    "@type": "MenuSection", name: c.cat,
    hasMenuItem: c.items.map((d) => ({
      "@type": "MenuItem", name: d.name, ...(d.desc && { description: d.desc }),
      offers: (Array.isArray(d.price) ? d.price : [[d.name, d.price]]).map(([v, p]) => ({ "@type": "Offer", name: v, price: p.toFixed(2), priceCurrency: "USD" })),
    })),
  })) },
};
const s = document.createElement("script");
s.type = "application/ld+json";
s.textContent = JSON.stringify(ld);
document.head.append(s);

// ===== Spray en el hero: sigue el cursor/dedo y hace un trazo solo al cargar =====
const cv = $(".spray-canvas");
if (cv && !reduced) {
  const ctx = cv.getContext("2d");
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const size = () => { cv.width = cv.offsetWidth * dpr; cv.height = cv.offsetHeight * dpr; ctx.scale(dpr, dpr); };
  size(); addEventListener("resize", size);
  let pts = [], visible = true;
  const spray = (x, y, n = 26, r = 26) => {
    for (let k = 0; k < n; k++) {
      const a = Math.random() * Math.PI * 2, d = Math.random() ** 1.6 * r;
      pts.push([x + Math.cos(a) * d, y + Math.sin(a) * d, Math.random() * 2 + .4]);
    }
  };
  cv.parentElement.addEventListener("pointermove", (e) => {
    const b = cv.getBoundingClientRect(); spray(e.clientX - b.left, e.clientY - b.top);
  });
  // trazo automático tipo "firma" al entrar
  const auto = performance.now() + 1200;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(cv);
  (function loop(t) {
    if (visible) {
      const p = (t - auto) / 2600;
      if (p > 0 && p < 1) spray(cv.offsetWidth * (.18 + .64 * p), cv.offsetHeight * (.78 + Math.sin(p * Math.PI * 3) * .05), 30, 20);
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,.035)";
      ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#ff5a30";
      for (const [x, y, r] of pts) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
      pts = [];
    }
    requestAnimationFrame(loop);
  })(performance.now());
}

// ===== Movimiento =====
if (!reduced && finePointer) {
  $$(".magnetic").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px, ${(e.clientY - r.top - r.height / 2) * 0.32}px)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
}
$$("[data-tilt]").forEach((el) => { el.style.rotate = `${el.dataset.tilt}deg`; });

const nav = $("#nav");
const parallax = $$("[data-parallax]");
const visitImg = $(".visit-bg img");
const mt = $("[data-words]");
const hot = new Set(["fuego", "salsas", "Come", "Calle", "orgullo."]);
mt.innerHTML = mt.textContent.split(" ").map((w) => `<span class="w${hot.has(w) ? " hot" : ""}">${w}</span>`).join(" ");
const words = $$(".w", mt);

function onScroll() {
  nav.classList.toggle("scrolled", scrollY > 40);
  if (reduced) return;
  const vh = innerHeight;
  const r = mt.getBoundingClientRect();
  const p = Math.min(Math.max((vh * 0.85 - r.top) / (r.height + vh * 0.3), 0), 1);
  const on = Math.round(p * words.length);
  words.forEach((w, i) => w.classList.toggle("on", i < on));
  parallax.forEach((el) => {
    const b = el.getBoundingClientRect();
    el.style.transform = `translateY(${(b.top + b.height / 2 - vh / 2) * el.dataset.parallax}px)`;
  });
  const vb = visitImg.parentElement.getBoundingClientRect();
  if (vb.top < vh && vb.bottom > 0) visitImg.style.transform = `translateY(${-(vh - vb.top) * 0.12}px)`;
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();
if (reduced) words.forEach((w) => w.classList.add("on"));

// Aparición, trazos de grafiti y contadores
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    const n = $("[data-count]", en.target);
    if (n) countUp(n);
    io.unobserve(en.target);
  });
}, { threshold: 0.2 });
$$(".reveal, .draw").forEach((el) => io.observe(el));

function countUp(el) {
  const end = +el.dataset.count, start = performance.now();
  if (reduced) return (el.textContent = end);
  const step = (t) => {
    const p = Math.min((t - start) / 1400, 1);
    el.textContent = Math.round(end * (1 - (1 - p) ** 3));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// Videos: se cargan y reproducen solo cuando se ven
const vio = new IntersectionObserver((entries) => {
  entries.forEach(({ target: v, isIntersecting }) => {
    if (isIntersecting) {
      if (!v.dataset.tried) { v.dataset.tried = 1; v.src = v.dataset.src; }
      if (!reduced) v.play().catch(() => {});
    } else v.pause();
  });
}, { threshold: 0.35 });
$$(".reel video").forEach((v) => vio.observe(v));
const heroVideo = $(".hero-video");
if (reduced) { heroVideo.removeAttribute("autoplay"); heroVideo.pause(); }
