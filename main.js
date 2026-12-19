// ===== Datos del negocio: cambiar aquí =====
// shortcut: datos de ejemplo hasta tener los oficiales del restaurante
const NEGOCIO = {
  whatsapp: "593000000000", // formato internacional sin "+"
  mensaje: "¡Hola Come Calle! Quiero hacer un pedido 🍟",
  direccion: "Dirección por confirmar, Ecuador",
  horario: "Mar – Dom · 17:00 – 23:00",
  telefono: "+593 00 000 0000",
  mapaQuery: "Ecuador",
};

// Precios de demostración. img = archivo en assets/ (opcional).
const MENU = [
  { cat: "Salchipapas", name: "La Clásica", desc: "Papas crocantes, salchicha dorada, salsas de la casa.", price: 3.5, emoji: "🍟", tag: "La más pedida", img: "plato-1.jpg", c: ["#ffc21a", "#e63323"] },
  { cat: "Salchipapas", name: "La Bestia", desc: "Doble salchicha, queso fundido, tocino y huevo.", price: 5.5, emoji: "🧀", tag: "Para compartir", img: "plato-2.jpg", c: ["#ff9f1a", "#b3201a"] },
  { cat: "Hamburguesas", name: "Calle Burger", desc: "Carne smash, cheddar, cebolla caramelizada y pan brioche.", price: 5.0, emoji: "🍔", tag: "Favorita", img: "plato-3.jpg", c: ["#e63323", "#5a1410"] },
  { cat: "Hamburguesas", name: "La Picantona", desc: "Carne, jalapeños, salsa de ají de la casa y queso.", price: 5.5, emoji: "🌶️", img: "plato-4.jpg", c: ["#ff5a1a", "#7a1a10"] },
  { cat: "Hot dogs", name: "Perro Callejero", desc: "Pan suave, salchicha jumbo, papitas al hilo y salsas.", price: 3.0, emoji: "🌭", img: "plato-5.jpg", c: ["#ffc21a", "#c4501a"] },
  { cat: "Alitas", name: "Alitas BBQ", desc: "8 alitas bañadas en BBQ ahumada, con papas.", price: 6.5, emoji: "🍗", tag: "Nuevo", img: "plato-6.jpg", c: ["#d9781a", "#4a1a0e"] },
  { cat: "Bebidas", name: "Limonada de la Casa", desc: "Natural, bien fría, con hierbabuena.", price: 1.5, emoji: "🍋", c: ["#f4e04d", "#8fb33a"] },
  { cat: "Bebidas", name: "Cola helada", desc: "La compañera perfecta del antojo.", price: 1.0, emoji: "🥤", c: ["#e63323", "#2a0e0a"] },
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ===== Datos en la página =====
const waUrl = `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(NEGOCIO.mensaje)}`;
$$("[data-wa]").forEach((a) => { a.href = waUrl; a.target = "_blank"; a.rel = "noopener"; });
$$("[data-field]").forEach((el) => { el.textContent = NEGOCIO[el.dataset.field]; });
$("#maps-link").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(NEGOCIO.mapaQuery)}`;
$("#map").src = `https://www.google.com/maps?q=${encodeURIComponent(NEGOCIO.mapaQuery)}&output=embed`;
$("#year").textContent = new Date().getFullYear();

// ===== Menú con pestañas =====
const cats = ["Todo", ...new Set(MENU.map((d) => d.cat))];
const tabs = $("#tabs"), grid = $("#menu-grid");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function renderMenu(cat) {
  const items = cat === "Todo" ? MENU : MENU.filter((d) => d.cat === cat);
  grid.innerHTML = items.map((d, i) => `
    <article class="dish" style="--c1:${d.c[0]};--c2:${d.c[1]};animation-delay:${i * 60}ms">
      <div class="dish-media">
        ${d.tag ? `<span class="dish-tag">${esc(d.tag)}</span>` : ""}
        <span class="dish-emoji" aria-hidden="true">${d.emoji}</span>
        ${d.img ? `<img src="assets/${esc(d.img)}" alt="${esc(d.name)}" loading="lazy" onerror="this.remove()">` : ""}
      </div>
      <div class="dish-body">
        <div class="dish-top"><h3>${esc(d.name)}</h3><span class="price">$${d.price.toFixed(2)}</span></div>
        <p>${esc(d.desc)}</p>
      </div>
    </article>`).join("");
  if (!reduced) $$(".dish", grid).forEach(tilt);
}
tabs.innerHTML = cats.map((c, i) => `<button class="tab" role="tab" aria-selected="${i === 0}">${c}</button>`).join("");
tabs.addEventListener("click", (e) => {
  const b = e.target.closest(".tab");
  if (!b) return;
  $$(".tab", tabs).forEach((t) => t.setAttribute("aria-selected", t === b));
  renderMenu(b.textContent);
});
renderMenu("Todo");

// ===== Efectos =====
function tilt(el) {
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px)`;
  });
  el.addEventListener("pointerleave", () => { el.style.transform = ""; });
}

if (!reduced && matchMedia("(pointer: fine)").matches) {
  $$(".magnetic").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
}

// Nav con fondo al hacer scroll
const nav = $("#nav");
const onScroll = () => nav.classList.toggle("scrolled", scrollY > 40);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Aparición al entrar en pantalla + contadores
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    const n = $("[data-count]", en.target);
    if (n) countUp(n);
    io.unobserve(en.target);
  });
}, { threshold: 0.15 });
$$(".reveal").forEach((el) => io.observe(el));

function countUp(el) {
  const end = +el.dataset.count, t0 = performance.now(), dur = 1400;
  const step = (t) => {
    const p = Math.min((t - t0) / dur, 1);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  reduced ? (el.textContent = end) : requestAnimationFrame(step);
}

// Manifiesto: las palabras se encienden con el scroll
const mt = $("[data-words]");
mt.innerHTML = mt.textContent.split(" ").map((w) => `<span class="w">${w}</span>`).join(" ");
const words = $$(".w", mt);
function lightWords() {
  const r = mt.getBoundingClientRect();
  const p = Math.min(Math.max((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.3), 0), 1);
  const on = Math.round(p * words.length);
  words.forEach((w, i) => w.classList.toggle("on", i < on));
}
reduced ? words.forEach((w) => w.classList.add("on")) : (addEventListener("scroll", lightWords, { passive: true }), lightWords());

// Videos de "En la calle": se cargan y reproducen solo cuando se ven
const vio = new IntersectionObserver((entries) => {
  entries.forEach(({ target: v, isIntersecting }) => {
    if (isIntersecting) {
      if (!v.dataset.tried) {
        v.dataset.tried = 1;
        v.src = v.dataset.src;
        v.addEventListener("loadeddata", () => v.parentNode.classList.add("has-video"), { once: true });
        v.addEventListener("error", () => v.removeAttribute("src"), { once: true });
      }
      if (!reduced) v.play().catch(() => {});
    } else v.pause();
  });
}, { threshold: 0.3 });
$$(".reel video").forEach((v) => vio.observe(v));
