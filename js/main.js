/* =========================================================
   LVKYBOYZZ · Lógica de la tienda
   ---------------------------------------------------------
   PARA PONER TUS FOTOS:
   1. Guarda cada foto en la carpeta img/ (ej. img/gorra1.jpg)
   2. En la lista PRODUCTOS, escribe la ruta en "imagen".
      Mientras "imagen" esté vacía, se dibuja una gorra del
      color del producto.
   ========================================================= */

const PRODUCTOS = [
  {
    id: 1, nombre: "Gorra Illegal Business", tipo: "gorra", precio: 950, color: "#e8e6e1",
    etiqueta: "Edición limitada",
    descripcion: "Blanca con visera negra.",
    imagen: "img/gorra-illegal-business.jpg", posicion: "center 30%",
  },
  {
    id: 2, nombre: "Playera Graffiti", tipo: "playera", precio: 450, color: "#c9c3ea",
    etiqueta: "Pintada a mano",
    descripcion: "Lila con trazos en aerosol.",
    imagen: "img/playera-graffiti.jpg", posicion: "70% 75%",
  },
  {
    id: 3, nombre: "Gorro Graffiti", tipo: "gorro", precio: 350, color: "#f1f1f1",
    etiqueta: "Nuevo",
    descripcion: "Blanco con aerosol negro y azul.",
    imagen: "img/gorro-graffiti.jpg", posicion: "center",
  },
];

const TIPOS = { gorra: "Gorra", playera: "Playera", gorro: "Gorro" };
const ENVIO_GRATIS_DESDE = 799;
const COSTO_ENVIO = 99;

/* WHATSAPP: pon aquí el número con lada de país, sin espacios ni signos.
   México = 52 + 10 dígitos. Ejemplo: "5215512345678" o "525512345678". */
const WHATSAPP = "525513010806";

function linkWhatsApp(mensaje) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}

/* ---------- Utilidades ---------- */
const $ = (sel) => document.querySelector(sel);
const dinero = (n) => "$" + n.toLocaleString("es-MX");

/* Dibujo de una gorra en SVG (se usa mientras no haya foto) */
function dibujoGorra(color) {
  return `
  <svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <ellipse cx="102" cy="126" rx="78" ry="7" fill="#000" opacity=".12"/>
    <path d="M28 100 C26 42, 172 34, 172 98 Z" fill="${color}"/>
    <path d="M28 100 C26 42, 172 34, 172 98 Z" fill="url(#brillo)"/>
    <path d="M100 44 C86 58, 80 78, 78 99" stroke="#000" stroke-opacity=".18" stroke-width="2" fill="none"/>
    <path d="M100 44 C114 58, 122 78, 124 98" stroke="#000" stroke-opacity=".18" stroke-width="2" fill="none"/>
    <circle cx="100" cy="44" r="5" fill="${color}" stroke="#000" stroke-opacity=".25" stroke-width="1.5"/>
    <path d="M22 99 Q100 88 192 103 Q156 124 64 118 Q24 114 22 99 Z" fill="${color}"/>
    <path d="M22 99 Q100 88 192 103 Q156 124 64 118 Q24 114 22 99 Z" fill="#000" opacity=".22"/>
    <text x="100" y="80" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="15" fill="#fff" fill-opacity=".85" stroke="#000" stroke-opacity=".15" stroke-width=".5">LVKY</text>
    <defs>
      <linearGradient id="brillo" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity=".25"/>
        <stop offset=".6" stop-color="#fff" stop-opacity="0"/>
      </linearGradient>
    </defs>
  </svg>`;
}

/* Foto si existe; si no (o si falla), el dibujo */
function imagenProducto(p) {
  if (!p.imagen) return dibujoGorra(p.color);
  return `<img src="${p.imagen}" alt="${p.nombre}" loading="lazy"
           style="object-position:${p.posicion || "center"}"
           onerror="this.outerHTML = dibujoGorra('${p.color}')">`;
}

function claseEtiqueta(texto) {
  const t = texto.toLowerCase();
  if (t.includes("nuevo")) return "badge badge--nuevo";
  if (t.includes("limitada")) return "badge badge--limitada";
  return "badge";
}

/* ---------- Catálogo ---------- */
let filtroActual = "todas";
let ordenActual = "destacadas";

function pintarProductos() {
  let lista = PRODUCTOS.filter((p) => filtroActual === "todas" || p.tipo === filtroActual);
  if (ordenActual === "menor") lista = [...lista].sort((a, b) => a.precio - b.precio);
  if (ordenActual === "mayor") lista = [...lista].sort((a, b) => b.precio - a.precio);

  const contenedor = $("#productos");
  if (!lista.length) {
    contenedor.innerHTML = `<p class="empty">No hay piezas en esta categoría por ahora.</p>`;
    return;
  }

  contenedor.innerHTML = lista.map((p, i) => `
    <article class="card" style="animation-delay:${i * 40}ms">
      <div class="card__img">
        ${p.etiqueta ? `<span class="${claseEtiqueta(p.etiqueta)}">${p.etiqueta}</span>` : ""}
        ${imagenProducto(p)}
      </div>
      <div class="card__body">
        <span class="card__type">${TIPOS[p.tipo]}</span>
        <h3 class="card__name">${p.nombre}</h3>
        <p class="card__desc">${p.descripcion}</p>
        <div class="card__foot">
          <span class="card__price">${dinero(p.precio)} <small>MXN</small></span>
          <button class="add-btn" data-id="${p.id}">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
            Agregar
          </button>
        </div>
      </div>
    </article>`).join("");
}

$("#filtros").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  document.querySelectorAll(".chip").forEach((c) => c.classList.remove("is-active"));
  chip.classList.add("is-active");
  filtroActual = chip.dataset.filtro;
  pintarProductos();
});

$("#orden").addEventListener("change", (e) => {
  ordenActual = e.target.value;
  pintarProductos();
});

$("#productos").addEventListener("click", (e) => {
  const btn = e.target.closest(".add-btn");
  if (!btn) return;
  agregar(Number(btn.dataset.id));
  btn.classList.add("is-added");
  btn.lastChild.textContent = " Agregada";
  setTimeout(() => {
    btn.classList.remove("is-added");
    btn.lastChild.textContent = " Agregar";
  }, 1200);
});

/* ---------- Carrito ---------- */
let carrito = cargarCarrito(); // [{ id, cantidad }]

function cargarCarrito() {
  try { return JSON.parse(localStorage.getItem("lvky-carrito")) || []; }
  catch { return []; }
}
function guardarCarrito() {
  try { localStorage.setItem("lvky-carrito", JSON.stringify(carrito)); } catch { /* sin almacenamiento */ }
}

function agregar(id) {
  const item = carrito.find((i) => i.id === id);
  if (item) item.cantidad++;
  else carrito.push({ id, cantidad: 1 });
  actualizarCarrito();
  const p = PRODUCTOS.find((x) => x.id === id);
  avisar(`${p.nombre} se agregó al carrito`);
  const contador = $("#contador");
  contador.classList.remove("bump");
  void contador.offsetWidth; // reinicia la animación
  contador.classList.add("bump");
}

function cambiarCantidad(id, delta) {
  const item = carrito.find((i) => i.id === id);
  if (!item) return;
  item.cantidad += delta;
  if (item.cantidad <= 0) carrito = carrito.filter((i) => i.id !== id);
  actualizarCarrito();
}

function quitar(id) {
  carrito = carrito.filter((i) => i.id !== id);
  actualizarCarrito();
}

function actualizarCarrito() {
  guardarCarrito();

  const piezas = carrito.reduce((s, i) => s + i.cantidad, 0);
  $("#contador").textContent = piezas;

  const cuerpo = $("#carritoItems");
  const pie = $("#carritoFoot");

  if (!carrito.length) {
    cuerpo.innerHTML = `
      <div class="cart__empty">
        ${dibujoGorra("#9a9a9a")}
        <p>Tu carrito está vacío.</p>
        <a href="#tienda" class="btn btn--primary" id="irTienda">Ver productos</a>
      </div>`;
    pie.hidden = true;
    return;
  }

  pie.hidden = false;
  cuerpo.innerHTML = carrito.map(({ id, cantidad }) => {
    const p = PRODUCTOS.find((x) => x.id === id);
    return `
      <div class="cart-item">
        <div class="cart-item__img">${imagenProducto(p)}</div>
        <div>
          <div class="cart-item__name">${p.nombre}</div>
          <div class="cart-item__price">${TIPOS[p.tipo]} · ${dinero(p.precio)}</div>
          <div class="qty">
            <button data-accion="menos" data-id="${id}" aria-label="Quitar una">−</button>
            <span>${cantidad}</span>
            <button data-accion="mas" data-id="${id}" aria-label="Agregar una">+</button>
          </div>
        </div>
        <div style="text-align:right">
          <strong>${dinero(p.precio * cantidad)}</strong><br>
          <button class="cart-item__remove" data-accion="quitar" data-id="${id}">Quitar</button>
        </div>
      </div>`;
  }).join("");

  const subtotal = carrito.reduce((s, i) => s + PRODUCTOS.find((p) => p.id === i.id).precio * i.cantidad, 0);
  const envio = subtotal >= ENVIO_GRATIS_DESDE ? 0 : COSTO_ENVIO;
  $("#subtotal").textContent = dinero(subtotal);
  $("#envio").textContent = envio === 0 ? "Gratis" : dinero(envio);
  $("#total").textContent = dinero(subtotal + envio);
  $("#hintEnvio").innerHTML = envio === 0
    ? "Tu envío es <strong>gratis</strong>."
    : `Te faltan <strong>${dinero(ENVIO_GRATIS_DESDE - subtotal)}</strong> para el envío gratis.`;
}

$("#carritoItems").addEventListener("click", (e) => {
  if (e.target.id === "irTienda") { cerrarCarrito(); return; }
  const btn = e.target.closest("[data-accion]");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  if (btn.dataset.accion === "mas") cambiarCantidad(id, 1);
  if (btn.dataset.accion === "menos") cambiarCantidad(id, -1);
  if (btn.dataset.accion === "quitar") quitar(id);
});

function abrirCarrito() {
  $("#carrito").classList.add("is-open");
  $("#carrito").setAttribute("aria-hidden", "false");
  $("#overlay").classList.add("is-open");
  document.body.style.overflow = "hidden";
}
function cerrarCarrito() {
  $("#carrito").classList.remove("is-open");
  $("#carrito").setAttribute("aria-hidden", "true");
  $("#overlay").classList.remove("is-open");
  document.body.style.overflow = "";
}

$("#abrirCarrito").addEventListener("click", abrirCarrito);
$("#cerrarCarrito").addEventListener("click", cerrarCarrito);
$("#overlay").addEventListener("click", cerrarCarrito);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { cerrarCarrito(); cerrarModal(); }
});

/* ---------- Pedido por WhatsApp ---------- */
$("#pagar").addEventListener("click", () => {
  if (!carrito.length) return;
  let subtotal = 0;
  const lineas = carrito.map(({ id, cantidad }) => {
    const p = PRODUCTOS.find((x) => x.id === id);
    subtotal += p.precio * cantidad;
    return `- ${cantidad} x ${p.nombre} (${dinero(p.precio * cantidad)})`;
  });
  const envio = subtotal >= ENVIO_GRATIS_DESDE ? 0 : COSTO_ENVIO;
  const mensaje = [
    "Hola LVKYBOYZZ, quiero hacer este pedido:",
    ...lineas,
    `Envío: ${envio === 0 ? "gratis" : dinero(envio)}`,
    `Total: ${dinero(subtotal + envio)}`,
  ].join("\n");
  window.open(linkWhatsApp(mensaje), "_blank", "noopener");
});

/* Botones de WhatsApp de la página (flotante y contacto) */
document.querySelectorAll("[data-whatsapp]").forEach((a) => {
  a.href = linkWhatsApp("Hola LVKYBOYZZ, tengo una pregunta sobre sus productos.");
});

function cerrarModal() { /* ya no hay modal: el pedido se manda por WhatsApp */ }

/* ---------- Menú en celular ---------- */
$("#menuBtn").addEventListener("click", () => {
  const abierto = $("#nav").classList.toggle("is-open");
  $("#menuBtn").classList.toggle("is-open", abierto);
  $("#menuBtn").setAttribute("aria-expanded", abierto);
});
$("#nav").addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    $("#nav").classList.remove("is-open");
    $("#menuBtn").classList.remove("is-open");
    $("#menuBtn").setAttribute("aria-expanded", "false");
  }
});

/* ---------- Formulario de contacto ---------- */
$("#formContacto").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target;
  const nombre = form.nombre.value.trim();
  const mensaje = form.mensaje.value.trim();
  if (!nombre || !mensaje) {
    $("#formError").hidden = false;
    return;
  }
  $("#formError").hidden = true;
  window.open(linkWhatsApp(`Hola LVKYBOYZZ, soy ${nombre}. ${mensaje}`), "_blank", "noopener");
  form.reset();
});

/* ---------- Aviso flotante ---------- */
let timerAviso;
function avisar(texto) {
  const t = $("#toast");
  t.textContent = texto;
  t.classList.add("is-visible");
  clearTimeout(timerAviso);
  timerAviso = setTimeout(() => t.classList.remove("is-visible"), 2200);
}

/* ---------- Foto de portada ---------- */
(function portada() {
  const caja = $("#heroImg");
  const img = new Image();
  img.alt = "Playera LVKYBOYZZ pintada a mano";
  img.onload = () => { caja.innerHTML = ""; caja.appendChild(img); };
  img.onerror = () => { caja.innerHTML = dibujoGorra("#c6f432"); };
  img.src = "img/portada.jpg";
})();

/* ---------- Inicio ---------- */
$("#anio").textContent = new Date().getFullYear();
pintarProductos();
actualizarCarrito();
