/**
 * FERREMATERIALES EL CASTOR I, C.A.
 * Propuesta digital desarrollada por Obelisco Studios
 *
 * Configuración rápida:
 * Coloca el número WhatsApp móvil oficial del cliente (formato internacional sin +, ej. "584141234567")
 * en `whatsappPhone` para dirigir las cotizaciones automáticamente a ese chat.
 */
const STORE_CONFIG = {
  storeName: "FERREMATERIALES EL CASTOR I, C.A.",
  landline: "0251-8837696",
  address: "Local 4, Carretera Duaca, Km 11 San Antonio, Tamaca, Barquisimeto",
  whatsappPhone: "", // Configurar al activar con el cliente (ej. "584140000000")
  storageKey: "el_castor_quote_list_v1",
};

const CATEGORY_LABELS = {
  "obra-gris": "Obra Gris",
  plomeria: "Plomería",
  electricidad: "Electricidad",
  pintura: "Pinturas y Acabados",
  ferreteria: "Ferretería y Herramientas",
};

const CATEGORY_IMAGES = {
  "obra-gris": "assets/obra-gruesa.jpg",
  plomeria: "assets/remodelacion-acabados.jpg",
  electricidad: "assets/hero-ferremateriales.jpg",
  pintura: "assets/remodelacion-acabados.jpg",
  ferreteria: "assets/hero-ferremateriales.jpg",
};

const CATALOG_ITEMS = [
  {
    id: "OG-001",
    category: "obra-gris",
    name: "Cemento Gris Portland Tipo I",
    unit: "Saco 42.5 kg",
    desc: "Ideal para fundaciones, columnas, losas, frisos y morteros de albañilería.",
    keywords: "cemento saco gris concreto pega",
  },
  {
    id: "OG-002",
    category: "obra-gris",
    name: 'Cabilla Estriada 3/8" (10 mm)',
    unit: "Barra 6 m",
    desc: "Acero corrugado para vigas de riostra, machones, losas livianas y refuerzo.",
    keywords: "acero hierro cabilla estriada refuerzo",
  },
  {
    id: "OG-003",
    category: "obra-gris",
    name: 'Cabilla Estriada 1/2" (12 mm)',
    unit: "Barra 6 m",
    desc: "Barra estructural de alta adherencia para columnas, vigas y zapatas.",
    keywords: "acero hierro cabilla estructural",
  },
  {
    id: "OG-004",
    category: "obra-gris",
    name: "Bloque de Arcilla Hueco 10 cm / 15 cm",
    unit: "Unidad / Paquete",
    desc: "Para tabiquería interior, paredes perimetrales y cerramientos de obra.",
    keywords: "bloque arcilla pared albanileria tabique",
  },
  {
    id: "OG-005",
    category: "obra-gris",
    name: "Malla Electrosoldada 4x4 (Rollo / Paño)",
    unit: "Paño / Metro",
    desc: "Refuerzo práctico para placas de piso, aceras, patios y sobrepisos.",
    keywords: "malla trucson electrosoldada piso placa",
  },
  {
    id: "OG-006",
    category: "obra-gris",
    name: "Arena Lavada y Piedra Picada",
    unit: "Saco / Metro cúbico",
    desc: "Agregados limpios para mezclas de concreto, friso fino y nivelación.",
    keywords: "arena piedra granzon agregado mezcla",
  },
  {
    id: "PL-001",
    category: "plomeria",
    name: 'Tubo PVC Aguas Blancas 1/2" ASTM',
    unit: "Tubo 6 m",
    desc: "Tubería de alta presión para instalaciones hidráulicas residenciales y comerciales.",
    keywords: "pvc agua blanca tuberia plomeria",
  },
  {
    id: "PL-002",
    category: "plomeria",
    name: 'Tubo PVC Aguas Servidas 4"',
    unit: "Tubo 3 m / 6 m",
    desc: "Conducción sanitaria para desagües de baños, cocinas y bajantes.",
    keywords: "pvc sanitaria desague cloaca tubo 4",
  },
  {
    id: "PL-003",
    category: "plomeria",
    name: 'Conexiones PVC (Codos, Tees, Anillos 1/2" a 4")',
    unit: "Unidad",
    desc: "Accesorios lisos y roscados para empalmes de agua limpia y descarga.",
    keywords: "codo tee union adaptador pvc conexion",
  },
  {
    id: "PL-004",
    category: "plomeria",
    name: "Soldadura Líquida para PVC (1/4 Galón / 8 oz)",
    unit: "Envase",
    desc: "Adhesivo de secado rápido para sellado hermético en tuberías PVC.",
    keywords: "pega pvc soldadura cemento plomeria",
  },
  {
    id: "PL-005",
    category: "plomeria",
    name: 'Llave de Paso de Bronce 1/2" / 3/4"',
    unit: "Unidad",
    desc: "Control de paso resistente para líneas principales, tanques y baños.",
    keywords: "valvula llave paso bronce tanque",
  },
  {
    id: "EL-001",
    category: "electricidad",
    name: "Cable Eléctrico THHN #12 AWG",
    unit: "Metro / Rollo 100 m",
    desc: "Conductor de cobre aislado para circuitos de tomacorrientes y carga media.",
    keywords: "cable alambre cobre thhn 12 electricidad",
  },
  {
    id: "EL-002",
    category: "electricidad",
    name: "Cable Eléctrico THHN #14 AWG",
    unit: "Metro / Rollo 100 m",
    desc: "Ideal para circuitos de iluminación residencial y puntos de luz.",
    keywords: "cable alambre 14 iluminacion luz",
  },
  {
    id: "EL-003",
    category: "electricidad",
    name: 'Tubo Conduit PVC / EMT 1/2" y 3/4"',
    unit: "Tubo 3 m",
    desc: "Canalización protectora para cableado empotrado o superficial.",
    keywords: "conduit tuberia electrica emt pvc",
  },
  {
    id: "EL-004",
    category: "electricidad",
    name: "Breakers Termomagnéticos (15A / 20A / 30A)",
    unit: "Unidad",
    desc: "Protección confiable para tableros residenciales y equipos de taller.",
    keywords: "breaker tablero proteccion amperio",
  },
  {
    id: "PI-001",
    category: "pintura",
    name: "Pintura de Caucho Interior / Exterior Clase A",
    unit: "Galón / Cuñete 4 gal",
    desc: "Alto cubrimiento y lavabilidad para paredes de hogar, fachadas y locales.",
    keywords: "pintura caucho pared blanco fachada",
  },
  {
    id: "PI-002",
    category: "pintura",
    name: "Esmalte Sintético y Fondo Anticorrosivo",
    unit: "Galón / Cuarto",
    desc: "Protección duradera para rejas, portones, estructuras metálicas y herrería.",
    keywords: "esmalte aceite anticorrosivo herreria metal",
  },
  {
    id: "PI-003",
    category: "pintura",
    name: "Pego Gris / Blanco para Cerámica y Porcelanato",
    unit: "Saco 20 kg",
    desc: "Mortero adhesivo de alta adherencia para pisos y revestimientos.",
    keywords: "pego ceramica porcelanato piso bano",
  },
  {
    id: "PI-004",
    category: "pintura",
    name: "Impermeabilizante Acrílico / Asfáltico para Techos",
    unit: "Galón / Cuñete",
    desc: "Sellado flexible contra filtraciones para platabandas, zinc y terrazas.",
    keywords: "impermeabilizante techo platabanda filtracion",
  },
  {
    id: "FE-001",
    category: "ferreteria",
    name: 'Discos de Corte Metal y Concreto (4-1/2" y 7")',
    unit: "Unidad",
    desc: "Discos abrasivos y diamantados para esmeril angular en obra y herrería.",
    keywords: "disco esmeril corte metal concreto",
  },
  {
    id: "FE-002",
    category: "ferreteria",
    name: 'Electrodos 6013 (3/32" y 1/8")',
    unit: "Kilogramo / Caja",
    desc: "Soldadura de uso general con arco estable para estructuras livianas.",
    keywords: "electrodo soldadura 6013 herreria",
  },
  {
    id: "FE-003",
    category: "ferreteria",
    name: "Herramientas de Albañilería (Pala, Cuchara, Nivel)",
    unit: "Unidad",
    desc: "Implementos resistentes para cuadrillas de construcción y remodelación.",
    keywords: "pala cuchara nivel plomada albanil",
  },
  {
    id: "FE-004",
    category: "ferreteria",
    name: "Cerraduras, Candados y Tornillería Variada",
    unit: "Unidad / Caja",
    desc: "Herrajes de seguridad, tornillos drywall, ramplugs y anclajes metálicos.",
    keywords: "candado cerradura tornillo ramplug herraje",
  },
];

const STARTER_KITS = {
  "obra-gris": [
    { id: "OG-001", qty: 20 },
    { id: "OG-002", qty: 15 },
    { id: "OG-004", qty: 200 },
    { id: "OG-005", qty: 2 },
  ],
  plomeria: [
    { id: "PL-001", qty: 4 },
    { id: "PL-002", qty: 2 },
    { id: "PL-003", qty: 10 },
    { id: "PL-004", qty: 1 },
    { id: "PL-005", qty: 2 },
  ],
  acabados: [
    { id: "PI-001", qty: 2 },
    { id: "PI-003", qty: 6 },
    { id: "PI-004", qty: 1 },
  ],
};

const MAX_CATALOG_ROWS = 3;
const CATALOG_COLS = 3;
const DEFAULT_CATALOG_LIMIT = MAX_CATALOG_ROWS * CATALOG_COLS;

const state = {
  activeCategory: "todos",
  searchQuery: "",
  showAllCatalog: false,
  quoteItems: loadQuoteFromStorage(),
};

// DOM Refs
const catalogGrid = document.getElementById("catalogGrid");
const catalogEmpty = document.getElementById("catalogEmpty");
const catalogMoreWrap = document.getElementById("catalogMoreWrap");
const toggleShowAllCatalogBtn = document.getElementById("toggleShowAllCatalogBtn");
const catalogResultsInfo = document.getElementById("catalogResultsInfo");
const catalogSearch = document.getElementById("catalogSearch");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const categoryTabs = document.querySelectorAll(".cat-tab");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const openCustomItemBtn = document.getElementById("openCustomItemBtn");

const headerQuoteCount = document.getElementById("headerQuoteCount");
const catalogQuoteCount = document.getElementById("catalogQuoteCount");
const mobileQuoteBar = document.getElementById("mobileQuoteBar");
const mobileQuoteCount = document.getElementById("mobileQuoteCount");

const quoteDrawer = document.getElementById("quoteDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const quoteItemsList = document.getElementById("quoteItemsList");
const drawerEmptyState = document.getElementById("drawerEmptyState");
const customItemInput = document.getElementById("customItemInput");
const addCustomItemBtn = document.getElementById("addCustomItemBtn");

const drawerClientName = document.getElementById("drawerClientName");
const drawerDeliveryType = document.getElementById("drawerDeliveryType");
const drawerProjectUse = document.getElementById("drawerProjectUse");
const drawerExtraNote = document.getElementById("drawerExtraNote");
const cartSummaryCard = document.getElementById("cartSummaryCard");
const cartDistinctCount = document.getElementById("cartDistinctCount");
const cartTotalUnits = document.getElementById("cartTotalUnits");
const sendWaQuoteBtn = document.getElementById("sendWaQuoteBtn");
const clearQuoteBtn = document.getElementById("clearQuoteBtn");

const projectQuoteForm = document.getElementById("projectQuoteForm");
const toastEl = document.getElementById("toast");

// Helpers
function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function loadQuoteFromStorage() {
  try {
    const raw = localStorage.getItem(STORE_CONFIG.storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveQuoteToStorage() {
  try {
    localStorage.setItem(STORE_CONFIG.storageKey, JSON.stringify(state.quoteItems));
  } catch {
    // Ignorar si storage está bloqueado
  }
}

let toastTimer = null;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 3000);
}

function copyText(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => showToast(successMsg),
      () => showToast("Copia manual disponible en la vista previa.")
    );
  } else {
    showToast("Copia manual disponible en la vista previa.");
  }
}

function openWhatsAppWithText(message) {
  const encoded = encodeURIComponent(message);
  const cleanPhone = STORE_CONFIG.whatsappPhone.replace(/\D/g, "");
  const url = cleanPhone
    ? `https://wa.me/${cleanPhone}?text=${encoded}`
    : `https://api.whatsapp.com/send?text=${encoded}`;

  if (!cleanPhone && navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(message).catch(() => {});
  }

  window.open(url, "_blank", "noopener,noreferrer");
}

// Render Catalog
function getFilteredItems() {
  const q = normalizeText(state.searchQuery.trim());
  return CATALOG_ITEMS.filter((item) => {
    const matchesCat = state.activeCategory === "todos" || item.category === state.activeCategory;
    if (!matchesCat) return false;
    if (!q) return true;
    const haystack = normalizeText(`${item.id} ${item.name} ${item.unit} ${item.desc} ${item.keywords}`);
    return haystack.includes(q);
  });
}

function renderCatalog() {
  const items = getFilteredItems();
  catalogGrid.innerHTML = "";

  if (items.length === 0) {
    catalogGrid.hidden = true;
    catalogMoreWrap.hidden = true;
    catalogEmpty.hidden = false;
    catalogResultsInfo.textContent = "0 materiales encontrados";
    return;
  }

  catalogGrid.hidden = false;
  catalogEmpty.hidden = true;

  const isDefaultView = state.activeCategory === "todos" && !state.searchQuery.trim();
  const canCollapse = isDefaultView && items.length > DEFAULT_CATALOG_LIMIT;
  const visibleItems =
    canCollapse && !state.showAllCatalog ? items.slice(0, DEFAULT_CATALOG_LIMIT) : items;

  catalogMoreWrap.hidden = !canCollapse;
  if (canCollapse) {
    const remaining = items.length - DEFAULT_CATALOG_LIMIT;
    toggleShowAllCatalogBtn.textContent = state.showAllCatalog
      ? "Mostrar solo 3 filas (9 materiales)"
      : `Ver todo el catálogo (${remaining} materiales más)`;
  }

  const catLabel =
    state.activeCategory === "todos" ? "todas las categorías" : CATEGORY_LABELS[state.activeCategory];
  catalogResultsInfo.textContent =
    visibleItems.length < items.length
      ? `Mostrando ${visibleItems.length} de ${items.length} materiales en ${catLabel}`
      : `Mostrando ${items.length} materiales en ${catLabel}`;

  const fragment = document.createDocumentFragment();

  visibleItems.forEach((item) => {
    const inQuote = state.quoteItems.find((q) => q.id === item.id);
    const imgSrc = CATEGORY_IMAGES[item.category] || "assets/hero-ferremateriales.jpg";
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div>
        <div class="product-card__media">
          <img src="${imgSrc}" alt="${item.name}" loading="lazy" />
          <span class="product-card__media-badge">${CATEGORY_LABELS[item.category]}</span>
        </div>
        <div class="product-card__top">
          <span class="product-card__cat">${CATEGORY_LABELS[item.category]}</span>
          <span class="product-card__sku">${item.id}</span>
        </div>
        <h3 class="product-card__title">${item.name}</h3>
        <p class="product-card__desc">${item.desc}</p>
        <span class="product-card__unit">Unidad: ${item.unit}</span>
      </div>
      <div class="product-card__footer">
        <div class="qty-stepper" aria-label="Cantidad de ${item.name}">
          <button type="button" class="qty-dec" aria-label="Disminuir cantidad">−</button>
          <input type="number" class="qty-val" min="1" max="9999" value="${inQuote ? inQuote.qty : 1}" aria-label="Cantidad" />
          <button type="button" class="qty-inc" aria-label="Aumentar cantidad">+</button>
        </div>
        <button type="button" class="btn-add-quote ${inQuote ? "is-added" : ""}" data-id="${item.id}">
          ${inQuote ? `En carrito (${inQuote.qty}) · +` : "Agregar al carrito"}
        </button>
      </div>
    `;

    const qtyInput = card.querySelector(".qty-val");
    card.querySelector(".qty-dec").addEventListener("click", () => {
      const current = parseInt(qtyInput.value, 10) || 1;
      qtyInput.value = Math.max(1, current - 1);
    });
    card.querySelector(".qty-inc").addEventListener("click", () => {
      const current = parseInt(qtyInput.value, 10) || 1;
      qtyInput.value = Math.min(9999, current + 1);
    });
    card.querySelector(".btn-add-quote").addEventListener("click", () => {
      const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
      addItemToQuote({
        id: item.id,
        category: item.category,
        image: imgSrc,
        name: item.name,
        unit: item.unit,
        qty,
      });
    });

    fragment.appendChild(card);
  });

  catalogGrid.appendChild(fragment);
}

// Quote Management
function addItemToQuote(newItem, silent = false) {
  const existing = state.quoteItems.find((item) => item.id === newItem.id && item.name === newItem.name);
  if (existing) {
    existing.qty += newItem.qty;
  } else {
    state.quoteItems.push({ ...newItem });
  }
  saveQuoteToStorage();
  updateQuoteUI();
  renderCatalog();
  if (!silent) {
    showToast(`Agregado: ${newItem.name} (${newItem.qty})`);
  }
}

function updateQuoteItemQty(index, deltaOrValue, isAbsolute = false) {
  const target = state.quoteItems[index];
  if (!target) return;
  const nextQty = isAbsolute ? parseInt(deltaOrValue, 10) : target.qty + deltaOrValue;
  if (!nextQty || nextQty <= 0) {
    state.quoteItems.splice(index, 1);
  } else {
    target.qty = Math.min(9999, nextQty);
  }
  saveQuoteToStorage();
  updateQuoteUI();
  renderCatalog();
}

function removeQuoteItem(index) {
  state.quoteItems.splice(index, 1);
  saveQuoteToStorage();
  updateQuoteUI();
  renderCatalog();
}

function clearQuote() {
  state.quoteItems = [];
  saveQuoteToStorage();
  updateQuoteUI();
  renderCatalog();
  showToast("Carrito vaciado");
}

function buildWhatsAppMessage() {
  const clientName = drawerClientName.value.trim() || "Cliente";
  const delivery = drawerDeliveryType.value;
  const useCase = drawerProjectUse.value;
  const extraNote = drawerExtraNote.value.trim();

  const lines = [
    `Hola *${STORE_CONFIG.storeName}*, quiero realizar el siguiente pedido:`,
    "",
    `*Cliente:* ${clientName}`,
    `*Modalidad:* ${delivery}`,
    `*Uso:* ${useCase}`,
  ];

  if (state.quoteItems.length > 0) {
    lines.push("", "*Pedido del carrito:*");
    state.quoteItems.forEach((item, idx) => {
      lines.push(`${idx + 1}. ${item.qty}x ${item.name} (${item.unit})`);
    });
  } else {
    lines.push("", "*Consulta:* Disponibilidad y precios del día.");
  }

  if (extraNote) {
    lines.push("", `*Nota:* ${extraNote}`);
  }

  return lines.join("\n");
}

function updateQuoteUI() {
  const totalLines = state.quoteItems.length;
  const totalUnits = state.quoteItems.reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
  headerQuoteCount.textContent = totalUnits;
  catalogQuoteCount.textContent = `${totalLines} ${totalLines === 1 ? "producto" : "productos"}`;
  mobileQuoteCount.textContent = totalUnits;
  cartDistinctCount.textContent = totalLines;
  cartTotalUnits.textContent = totalUnits;
  cartSummaryCard.hidden = totalLines === 0;

  // Mostrar barra móvil si hay items y pantalla pequeña
  mobileQuoteBar.hidden = totalLines === 0 || window.innerWidth > 768;

  drawerEmptyState.hidden = totalLines > 0;
  quoteItemsList.hidden = totalLines === 0;
  quoteItemsList.innerHTML = "";

  state.quoteItems.forEach((item, index) => {
    const matchedCatalog = CATALOG_ITEMS.find((p) => p.id === item.id);
    const thumbSrc = item.image || (matchedCatalog && CATEGORY_IMAGES[matchedCatalog.category]) || "";
    const thumbHtml = thumbSrc
      ? `<img src="${thumbSrc}" alt="${item.name}" />`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>`;

    const li = document.createElement("li");
    li.className = "quote-item";
    li.innerHTML = `
      <div class="quote-item__thumb">${thumbHtml}</div>
      <div class="quote-item__main">
        <div class="quote-item__top">
          <div class="quote-item__info">
            <strong>${item.name}</strong>
            <span>${item.unit}</span>
          </div>
          <button type="button" class="quote-item__remove" aria-label="Eliminar ${item.name}" title="Eliminar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
        <div class="quote-item__controls">
          <div class="qty-stepper">
            <button type="button" class="drawer-dec" aria-label="Disminuir">−</button>
            <input type="number" class="drawer-qty" min="1" max="9999" value="${item.qty}" aria-label="Cantidad" />
            <button type="button" class="drawer-inc" aria-label="Aumentar">+</button>
          </div>
        </div>
      </div>
    `;

    li.querySelector(".drawer-dec").addEventListener("click", () => updateQuoteItemQty(index, -1));
    li.querySelector(".drawer-inc").addEventListener("click", () => updateQuoteItemQty(index, 1));
    li.querySelector(".drawer-qty").addEventListener("change", (e) =>
      updateQuoteItemQty(index, e.target.value, true)
    );
    li.querySelector(".quote-item__remove").addEventListener("click", () => removeQuoteItem(index));

    quoteItemsList.appendChild(li);
  });
}

// Drawer controls
function openDrawer() {
  drawerBackdrop.hidden = false;
  quoteDrawer.classList.add("is-open");
  quoteDrawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  updateQuoteUI();
}

function closeDrawer() {
  quoteDrawer.classList.remove("is-open");
  quoteDrawer.setAttribute("aria-hidden", "true");
  drawerBackdrop.hidden = true;
  document.body.style.overflow = "";
}

// Event Listeners
document.getElementById("openQuoteDrawerBtn").addEventListener("click", openDrawer);
document.getElementById("viewListFromCatalogBtn").addEventListener("click", openDrawer);
document.getElementById("heroQuickQuoteBtn").addEventListener("click", openDrawer);
document.getElementById("mobileOpenDrawerBtn").addEventListener("click", openDrawer);
document.getElementById("closeQuoteDrawerBtn").addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && quoteDrawer.classList.contains("is-open")) {
    closeDrawer();
  }
});

// Mobile menu
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");
mobileMenuBtn.addEventListener("click", () => {
  const isHidden = mobileNav.hidden;
  mobileNav.hidden = !isHidden;
  mobileMenuBtn.setAttribute("aria-expanded", String(isHidden));
});
mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.hidden = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

// Category tabs & Search
categoryTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    categoryTabs.forEach((t) => {
      t.classList.remove("is-active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");
    state.activeCategory = tab.dataset.category;
    state.showAllCatalog = false;
    renderCatalog();
  });
});

toggleShowAllCatalogBtn.addEventListener("click", () => {
  state.showAllCatalog = !state.showAllCatalog;
  renderCatalog();
});

catalogSearch.addEventListener("input", () => {
  state.searchQuery = catalogSearch.value;
  clearSearchBtn.hidden = state.searchQuery.trim().length === 0;
  renderCatalog();
});

clearSearchBtn.addEventListener("click", () => {
  catalogSearch.value = "";
  state.searchQuery = "";
  clearSearchBtn.hidden = true;
  renderCatalog();
  catalogSearch.focus();
});

resetFiltersBtn.addEventListener("click", () => {
  catalogSearch.value = "";
  state.searchQuery = "";
  clearSearchBtn.hidden = true;
  state.activeCategory = "todos";
  categoryTabs.forEach((t) => {
    const active = t.dataset.category === "todos";
    t.classList.toggle("is-active", active);
    t.setAttribute("aria-selected", String(active));
  });
  renderCatalog();
});

openCustomItemBtn.addEventListener("click", () => {
  openDrawer();
  setTimeout(() => customItemInput.focus(), 220);
});

// Starter Kits
document.querySelectorAll(".starter-kit").forEach((btn) => {
  btn.addEventListener("click", () => {
    const kitKey = btn.dataset.kit;
    const kitItems = STARTER_KITS[kitKey] || [];
    kitItems.forEach((entry) => {
      const product = CATALOG_ITEMS.find((p) => p.id === entry.id);
      if (product) {
        addItemToQuote(
          {
            id: product.id,
            category: product.category,
            image: CATEGORY_IMAGES[product.category],
            name: product.name,
            unit: product.unit,
            qty: entry.qty,
          },
          true
        );
      }
    });
    openDrawer();
    showToast("Kit base agregado a tu carrito");
  });
});

// Custom item in drawer
function handleAddCustomItem() {
  const text = customItemInput.value.trim();
  if (!text) return;
  addItemToQuote({
    id: `SOL-${Date.now().toString().slice(-4)}`,
    name: text,
    unit: "Según solicitud",
    qty: 1,
  });
  customItemInput.value = "";
}

addCustomItemBtn.addEventListener("click", handleAddCustomItem);
customItemInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    handleAddCustomItem();
  }
});

sendWaQuoteBtn.addEventListener("click", () => {
  if (state.quoteItems.length === 0 && !drawerExtraNote.value.trim()) {
    showToast("Agrega al menos un producto al carrito antes de enviar");
    return;
  }
  const msg = buildWhatsAppMessage();
  openWhatsAppWithText(msg);
  showToast("Abriendo WhatsApp con tu pedido...");
});

clearQuoteBtn.addEventListener("click", clearQuote);

// Project / Builder form
projectQuoteForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("projName").value.trim();
  const zone = document.getElementById("projZone").value;
  const type = document.getElementById("projType").value;
  const phone = document.getElementById("projPhone").value.trim();
  const notes = document.getElementById("projNotes").value.trim();

  const lines = [
    `Hola *${STORE_CONFIG.storeName}*, necesito presupuesto para un proyecto en Zona Norte:`,
    "",
    `*Nombre / Cuadrilla:* ${name}`,
    `*Sector:* ${zone}`,
    `*Tipo de trabajo:* ${type}`,
  ];
  if (phone) lines.push(`*Teléfono de contacto:* ${phone}`);
  lines.push("", `*Detalle de materiales / alcance:*`, notes);
  lines.push("", `Ref: Solicitud de obra desde web · Tel. tienda: ${STORE_CONFIG.landline}`);

  openWhatsAppWithText(lines.join("\n"));
  showToast("Generando solicitud de presupuesto por WhatsApp...");
});

// Copy phone
document.getElementById("copyPhoneBtn").addEventListener("click", () => {
  copyText(STORE_CONFIG.landline, `Teléfono ${STORE_CONFIG.landline} copiado`);
});

window.addEventListener("resize", () => {
  mobileQuoteBar.hidden = state.quoteItems.length === 0 || window.innerWidth > 768;
});

// Init
renderCatalog();
updateQuoteUI();

