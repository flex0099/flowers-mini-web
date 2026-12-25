"use strict";

/* ==========================================================================
   Flowers Mini Web — Asosiy JavaScript (Katalog, Savat, Validatsiya, Telegram)
   ========================================================================== */

/* Telegram buyurtmalari yuboriladigan username */
const TELEGRAM_USERNAME = "abidjanovv";

const CART_STORAGE_KEY = "flowers_mini_cart_v1";
const THEME_STORAGE_KEY = "flowers_mini_theme_v1";
const PLACEHOLDER_IMAGE = "assets/flower-placeholder.svg";

/* Offline yoki file:// rejimda ochilganda zaxira mahsulotlar ro'yxati */
const FALLBACK_FLOWERS = [
  {
    id: 1,
    name: "Qizil qirolicha atirgullari",
    category: "Atirgul",
    price: 240000,
    badge: "Xit savdo",
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=800&q=80",
    description: "15 dona sara qizil Ekvador atirgullaridan yig'ilgan klassik va ehtirosli buket. Sevgi va hurmat izhori uchun eng yaxshi tanlov.",
    details: "15 dona atirgul • Balandligi 60 sm • Sovg'a o'rami"
  },
  {
    id: 2,
    name: "Bahor nafasi lolalari",
    category: "Lola",
    price: 145000,
    badge: "Yangi",
    image: "https://images.unsplash.com/photo-1520763185298-1b434c919f64?auto=format&fit=crop&w=800&q=80",
    description: "Yorqin pushti va qirmizi rangdagi 15 dona yangi golland lolalaridan tayyorlangan yengil bahoriy guldasta.",
    details: "15 dona lola • Balandligi 40 sm • Kraft qog'oz"
  },
  {
    id: 3,
    name: "Pushti orzu buketi",
    category: "Buket",
    price: 320000,
    badge: "Mashhur",
    image: "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=800&q=80",
    description: "Nafis pushti atirgullar, pionlar va evkalipt barglaridan uyg'unlikda tuzilgan mualliflik guldastasi.",
    details: "Mualliflik tarkibi • 21 dona gul • Atlas lenta"
  },
  {
    id: 4,
    name: "Monstera Deliciosa",
    category: "Xonaki o'simliklar",
    price: 185000,
    badge: "Parvarishi oson",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80",
    description: "Uy va ofis interyeriga tropik ko'rk bag'ishlovchi, havoni tozalaydigan yashil xonaki o'simlik.",
    details: "Keramik tuvakda • Balandligi 55 sm • Parvarish yo'riqnomasi"
  },
  {
    id: 5,
    name: "Mayin pushti atirgul",
    category: "Atirgul",
    price: 210000,
    badge: "Nafis",
    image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=800&q=80",
    description: "Mayin och pushti rangdagi xushbo'y atirgullardan yig'ilgan romantik guldasta. Tug'ilgan kun va uchrashuvlar uchun juda mos.",
    details: "13 dona atirgul • Balandligi 55 sm • Nafis lenta"
  },
  {
    id: 6,
    name: "Quyoshli lolalar to'plami",
    category: "Lola",
    price: 120000,
    badge: "Qulay narx",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=80",
    description: "Sariq, pushti va oq lolalarning yorqin uyg'unligi. Har qanday kunga iliq kayfiyat va tabassum ulashadi.",
    details: "11 dona aralash lola • Balandligi 40 sm • Shaffof o'ram"
  },
  {
    id: 7,
    name: "Bog' ifori premium buketi",
    category: "Buket",
    price: 450000,
    badge: "Premium",
    image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=800&q=80",
    description: "Mavsumiy bog' gullari, gortenziya va shoxli atirgullardan yaratilgan hashamatli va hajmli bayram buketi.",
    details: "25+ gul • Maxsus quti va karta • Bepul tabriknoma"
  },
  {
    id: 8,
    name: "Oq Phalaenopsis orxideya",
    category: "Xonaki o'simliklar",
    price: 290000,
    badge: "Eksklyuziv",
    image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=800&q=80",
    description: "Uzoq vaqt gullab turadigan oppoq orxideya. Zamonaviy minimalist tuvagi bilan sovg'a qilishga tayyor.",
    details: "2 shoxli • Dekorativ tuvak • Uzoq gullash davri"
  },
  {
    id: 9,
    name: "Oppoq atirgul klassikasi",
    category: "Atirgul",
    price: 265000,
    badge: "Klassika",
    image: "https://images.unsplash.com/photo-1455659817273-f96807779a8a?auto=format&fit=crop&w=800&q=80",
    description: "19 dona beg'ubor oq atirgullardan iborat nafis buket. Samimiy tilaklar va tantanali marosimlar uchun.",
    details: "19 dona oq atirgul • Balandligi 60 sm • Minimalist o'ram"
  },
  {
    id: 10,
    name: "Oq-pushti lola buketi",
    category: "Lola",
    price: 175000,
    badge: "Mavsumiy",
    image: "https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=800&q=80",
    description: "Oq va nozik pushti lolalar uyg'unligidagi sokin, zamonaviy guldasta. Onalar va ustozlar uchun ajoyib tuhfa.",
    details: "17 dona lola • Balandligi 42 sm • Mat o'ram"
  },
  {
    id: 11,
    name: "Shafaq nuri buketi",
    category: "Buket",
    price: 360000,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1567696153798-9111f9cd3d0d?auto=format&fit=crop&w=800&q=80",
    description: "Shaftoli, qaymoqrang va olovrang gullardan yig'ilgan iliq kayfiyat beruvchi mualliflik kompozitsiyasi.",
    details: "19 dona sara gul • Tabiiy ko'katlar • Ipak lenta"
  },
  {
    id: 12,
    name: "Mini sukkulentlar to'plami",
    category: "Xonaki o'simliklar",
    price: 125000,
    badge: "Ish stoli uchun",
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=800&q=80",
    description: "Kam sug'orishni talab qiluvchi 3 xil chiroyli sukkulent o'simliklari to'plami. Ish stoli va tokcha uchun ideal.",
    details: "3 dona tuvakda • Kam parvarish • Yorug'sevar"
  }
];

/* Ilova holati */
const state = {
  flowers: [],
  cart: loadCart(),
  activeCategory: "all",
  searchQuery: "",
  sortBy: "default",
  modalProductId: null,
  modalQuantity: 1,
  lastFocusedElement: null
};

let toastTimer = null;

/* Qisqa DOM selektorlari */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

/* Narxni "120 000 so'm" ko'rinishida formatlash */
function formatPrice(amount) {
  const formatted = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `${formatted} so'm`;
}

/* HTML xavfsizligi uchun oddiy escape */
function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* localStorage bilan xavfsiz ishlash */
function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
  } catch {
    showToast("Savatni qurilmada saqlab bo'lmadi.");
  }
}

/* Bildirishnoma (Toast) */
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

/* Rasm yuklanmasa placeholder qo'yish */
function attachImageFallbacks(container = document) {
  $$("img", container).forEach((img) => {
    if (img.dataset.fallbackReady) return;
    img.dataset.fallbackReady = "true";
    img.addEventListener("error", () => {
      if (!img.src.endsWith(PLACEHOLDER_IMAGE)) {
        img.src = PLACEHOLDER_IMAGE;
      }
    });
  });
}

/* Qorong'i rejim (Dark mode) */
function initTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");
  applyTheme(initialTheme);
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.setAttribute("data-theme", theme);
  const toggleBtn = $("#theme-toggle");
  if (toggleBtn) {
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    toggleBtn.setAttribute("aria-label", isDark ? "Yorug' rejimni yoqish" : "Qorong'i rejimni yoqish");
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  const next = current === "dark" ? "light" : "dark";
  applyTheme(next);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    /* localStorage yopiq bo'lsa e'tiborsiz qoldirish */
  }
}

/* Mahsulotlarni JSON fayldan yuklash */
async function loadFlowers() {
  try {
    const response = await fetch("data/flowers.json");
    if (!response.ok) throw new Error("JSON yuklanmadi");
    const data = await response.json();
    state.flowers = Array.isArray(data) && data.length ? data : FALLBACK_FLOWERS;
  } catch {
    state.flowers = FALLBACK_FLOWERS;
  }
}

/* Katalogni filtrlash va saralash */
function getFilteredFlowers() {
  const query = state.searchQuery.trim().toLocaleLowerCase("uz");
  let list = state.flowers.filter((item) => {
    const matchesCategory = state.activeCategory === "all" || item.category === state.activeCategory;
    const matchesQuery =
      !query ||
      item.name.toLocaleLowerCase("uz").includes(query) ||
      item.category.toLocaleLowerCase("uz").includes(query);
    return matchesCategory && matchesQuery;
  });

  if (state.sortBy === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sortBy === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  }

  return list;
}

/* Mahsulot kartalarini chizish */
function renderCatalog() {
  const grid = $("#product-grid");
  const emptyState = $("#empty-state");
  const countEl = $("#results-count");
  const items = getFilteredFlowers();

  countEl.textContent = `${items.length} ta mahsulot topildi`;
  emptyState.hidden = items.length > 0;

  grid.innerHTML = items
    .map(
      (item) => `
      <article class="product-card" data-product-id="${item.id}">
        <div class="product-media" data-open-modal="${item.id}" role="button" tabindex="0" aria-label="${escapeHTML(item.name)} haqida batafsil">
          <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)} — ${escapeHTML(item.category)}" loading="lazy" decoding="async">
          <span class="product-badge">${escapeHTML(item.badge)}</span>
        </div>
        <div class="product-body">
          <p class="product-category">${escapeHTML(item.category)}</p>
          <h3 class="product-title">
            <button class="product-title-btn" type="button" data-open-modal="${item.id}">
              ${escapeHTML(item.name)}
            </button>
          </h3>
          <div class="product-footer">
            <span class="product-price">${formatPrice(item.price)}</span>
            <button class="add-to-cart-btn" type="button" data-add-cart="${item.id}" aria-label="${escapeHTML(item.name)}ni savatga qo'shish">
              + Savatga
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  attachImageFallbacks(grid);
}

/* Savat bilan ishlash */
function addToCart(productId, qty = 1, triggerBtn = null) {
  const product = state.flowers.find((f) => f.id === Number(productId));
  if (!product) return;

  const existing = state.cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += qty;
  } else {
    state.cart.push({ id: product.id, quantity: qty });
  }

  saveCart();
  renderCart();

  /* Kichik tugma va savat animatsiyasi */
  const badge = $("#cart-count");
  badge.classList.remove("bump");
  void badge.offsetWidth;
  badge.classList.add("bump");

  if (triggerBtn) {
    triggerBtn.classList.add("is-added");
    const prevText = triggerBtn.textContent;
    triggerBtn.textContent = "✓ Qo'shildi";
    setTimeout(() => {
      triggerBtn.classList.remove("is-added");
      triggerBtn.textContent = prevText;
    }, 1200);
  }

  showToast(`"${product.name}" savatga qo'shildi`);
}

function updateCartQuantity(productId, delta) {
  const id = Number(productId);
  const item = state.cart.find((entry) => entry.id === id);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    state.cart = state.cart.filter((entry) => entry.id !== id);
  }
  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  const id = Number(productId);
  state.cart = state.cart.filter((entry) => entry.id !== id);
  saveCart();
  renderCart();
}

function clearCart() {
  state.cart = [];
  saveCart();
  renderCart();
  showToast("Savat tozalandi");
}

function getCartDetails() {
  return state.cart
    .map((entry) => {
      const product = state.flowers.find((f) => f.id === entry.id);
      if (!product) return null;
      return {
        ...product,
        quantity: entry.quantity,
        lineTotal: product.price * entry.quantity
      };
    })
    .filter(Boolean);
}

function renderCart() {
  const details = getCartDetails();
  /* Mavjud bo'lmagan mahsulotlarni tozalash */
  if (details.length !== state.cart.length && state.flowers.length > 0) {
    state.cart = details.map((d) => ({ id: d.id, quantity: d.quantity }));
    saveCart();
  }

  const totalCount = details.reduce((sum, item) => sum + item.quantity, 0);
  const totalSum = details.reduce((sum, item) => sum + item.lineTotal, 0);

  $("#cart-count").textContent = totalCount;
  $("#cart-toggle").setAttribute("aria-label", `Savatni ochish (${totalCount} ta mahsulot)`);

  const hasItems = details.length > 0;
  $("#cart-empty").hidden = hasItems;
  $("#cart-footer").hidden = !hasItems;
  $("#cart-total-price").textContent = formatPrice(totalSum);

  const itemsContainer = $("#cart-items-container");
  itemsContainer.innerHTML = details
    .map(
      (item) => `
      <article class="cart-item">
        <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" loading="lazy">
        <div class="cart-item-info">
          <h3>${escapeHTML(item.name)}</h3>
          <p class="cart-item-price">${formatPrice(item.lineTotal)}</p>
          <div class="qty-control">
            <button type="button" data-cart-qty="-1" data-id="${item.id}" aria-label="Miqdorni kamaytirish">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-cart-qty="1" data-id="${item.id}" aria-label="Miqdorni oshirish">+</button>
          </div>
        </div>
        <button class="remove-item-btn" type="button" data-cart-remove="${item.id}" aria-label="${escapeHTML(item.name)}ni o'chirish">✕</button>
      </article>
    `
    )
    .join("");

  attachImageFallbacks(itemsContainer);
  renderOrderSummary(details, totalSum);
}

/* Buyurtma bo'limidagi qisqa ro'yxat */
function renderOrderSummary(details, totalSum) {
  const listEl = $("#order-summary-list");
  $("#order-total-price").textContent = formatPrice(totalSum);

  if (!details.length) {
    listEl.innerHTML = `<p class="summary-empty">Hozircha savatda gul yo'q. <a href="#katalog" class="text-btn">Katalogdan tanlang →</a></p>`;
    return;
  }

  listEl.innerHTML = details
    .map(
      (item) => `
      <div class="summary-item">
        <span>${escapeHTML(item.name)} × ${item.quantity}</span>
        <strong>${formatPrice(item.lineTotal)}</strong>
      </div>
    `
    )
    .join("");
}

/* Savat yon panelini ochish/yopish */
function openCart() {
  state.lastFocusedElement = document.activeElement;
  const drawer = $("#cart-drawer");
  const overlay = $("#cart-overlay");
  drawer.hidden = false;
  overlay.hidden = false;
  requestAnimationFrame(() => {
    drawer.classList.add("open");
  });
  drawer.setAttribute("aria-hidden", "false");
  $("#cart-toggle").setAttribute("aria-expanded", "true");
  document.body.classList.add("no-scroll");
  $("#cart-close").focus();
}

function closeCart() {
  const drawer = $("#cart-drawer");
  const overlay = $("#cart-overlay");
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  $("#cart-toggle").setAttribute("aria-expanded", "false");
  overlay.hidden = true;
  document.body.classList.remove("no-scroll");
  setTimeout(() => {
    if (!drawer.classList.contains("open")) {
      drawer.hidden = true;
    }
  }, 260);
  state.lastFocusedElement?.focus();
}

/* Mahsulot tafsilotlari modal oynasi */
function openProductModal(productId) {
  const product = state.flowers.find((f) => f.id === Number(productId));
  if (!product) return;

  state.lastFocusedElement = document.activeElement;
  state.modalProductId = product.id;
  state.modalQuantity = 1;

  const modal = $("#product-modal");
  const img = $("#modal-image");
  img.src = product.image;
  img.alt = product.name;

  $("#modal-badge").textContent = product.badge;
  $("#modal-category").textContent = product.category;
  $("#modal-title").textContent = product.name;
  $("#modal-price").textContent = formatPrice(product.price);
  $("#modal-description").textContent = product.description;
  $("#modal-details").textContent = product.details;
  $("#modal-qty-value").textContent = "1";

  modal.hidden = false;
  document.body.classList.add("no-scroll");
  attachImageFallbacks(modal);
  $("#modal-close").focus();
}

function closeProductModal() {
  const modal = $("#product-modal");
  if (modal.hidden) return;
  modal.hidden = true;
  state.modalProductId = null;
  document.body.classList.remove("no-scroll");
  state.lastFocusedElement?.focus();
}

/* Telefon raqamini "+998 XX XXX XX XX" formatiga keltirish */
function formatUzPhone(rawValue) {
  let digits = rawValue.replace(/\D/g, "");
  if (digits.startsWith("998")) {
    digits = digits.slice(3);
  }
  digits = digits.slice(0, 9);

  if (!digits.length) return "+998 ";
  let formatted = "+998";
  if (digits.length > 0) formatted += " " + digits.slice(0, 2);
  if (digits.length > 2) formatted += " " + digits.slice(2, 5);
  if (digits.length > 5) formatted += " " + digits.slice(5, 7);
  if (digits.length > 7) formatted += " " + digits.slice(7, 9);
  return formatted;
}

/* Validatsiya yordamchilari */
function setFieldError(name, message) {
  const input = $(`#order-form [name="${name}"]`);
  const errorEl = $(`#error-${name}`);
  if (errorEl) errorEl.textContent = message;
  if (input) {
    input.classList.toggle("invalid", Boolean(message));
    if (message) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  }
}

function validateOrderForm() {
  const form = $("#order-form");
  const name = form.elements.name.value.trim();
  const phone = form.elements.phone.value.trim();
  const address = form.elements.address.value.trim();
  const deliveryDate = form.elements.deliveryDate.value;

  let isValid = true;

  if (name.length < 2) {
    setFieldError("name", "Iltimos, ismingizni kiriting (kamida 2 belgi).");
    isValid = false;
  } else {
    setFieldError("name", "");
  }

  const phoneRegex = /^\+998 \d{2} \d{3} \d{2} \d{2}$/;
  if (!phoneRegex.test(phone)) {
    setFieldError("phone", "Telefon formati: +998 XX XXX XX XX bo'lishi kerak.");
    isValid = false;
  } else {
    setFieldError("phone", "");
  }

  if (address.length < 5) {
    setFieldError("address", "Yetkazish manzilini to'liqroq kiriting.");
    isValid = false;
  } else {
    setFieldError("address", "");
  }

  const today = new Date().toISOString().split("T")[0];
  if (!deliveryDate) {
    setFieldError("deliveryDate", "Yetkazish sanasini tanlang.");
    isValid = false;
  } else if (deliveryDate < today) {
    setFieldError("deliveryDate", "O'tgan sanani tanlab bo'lmaydi.");
    isValid = false;
  } else {
    setFieldError("deliveryDate", "");
  }

  return isValid;
}

/* Buyurtmani Telegramga yuborish */
function handleOrderSubmit(event) {
  event.preventDefault();

  const details = getCartDetails();
  if (!details.length) {
    showToast("Avval katalogdan kamida bitta gul tanlang.");
    $("#katalog").scrollIntoView({ behavior: "smooth" });
    return;
  }

  if (!validateOrderForm()) {
    const firstInvalid = $("#order-form .invalid");
    firstInvalid?.focus();
    return;
  }

  const form = $("#order-form");
  const name = form.elements.name.value.trim();
  const phone = form.elements.phone.value.trim();
  const address = form.elements.address.value.trim();
  const deliveryDate = form.elements.deliveryDate.value;
  const note = form.elements.note.value.trim();

  const totalSum = details.reduce((sum, item) => sum + item.lineTotal, 0);
  const itemsText = details
    .map((item, idx) => `${idx + 1}. ${item.name} × ${item.quantity} — ${formatPrice(item.lineTotal)}`)
    .join("\n");

  const messageLines = [
    "Assalomu alaykum! Flowers Mini Web orqali yangi buyurtma:",
    "",
    "Mahsulotlar:",
    itemsText,
    "",
    `Umumiy summa: ${formatPrice(totalSum)}`,
    "",
    `Mijoz: ${name}`,
    `Telefon: ${phone}`,
    `Manzil: ${address}`,
    `Yetkazish sanasi: ${deliveryDate}`,
    `Izoh: ${note || "Yo'q"}`
  ];

  const telegramURL = `https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(messageLines.join("\n"))}`;
  const tg = window.Telegram?.WebApp;
  if (tg && tg.platform && tg.platform !== "unknown" && typeof tg.openTelegramLink === "function") {
    tg.openTelegramLink(telegramURL);
  } else {
    window.open(telegramURL, "_blank", "noopener,noreferrer");
  }

  showToast("Buyurtma matni Telegram uchun tayyorlandi!");
  form.reset();
  setDefaultDeliveryDate();
  clearCart();
}

/* Yetkazish sanasining minimal va standart qiymatini belgilash */
function setDefaultDeliveryDate() {
  const dateInput = $("#delivery-date");
  if (!dateInput) return;
  const today = new Date().toISOString().split("T")[0];
  dateInput.min = today;
  if (!dateInput.value) dateInput.value = today;
}

/* Hodisalarni ulash */
function setupEventListeners() {
  /* Mobil menyu */
  const menuToggle = $("#menu-toggle");
  const mainNav = $("#main-nav");
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  $$("#main-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* Qorong'i rejim */
  $("#theme-toggle").addEventListener("click", toggleTheme);

  /* Kategoriya filtrlari */
  $("#category-filters").addEventListener("click", (event) => {
    const btn = event.target.closest("[data-category]");
    if (!btn) return;
    state.activeCategory = btn.dataset.category;
    $$("#category-filters .filter-chip").forEach((chip) => {
      const active = chip === btn;
      chip.classList.toggle("active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    renderCatalog();
  });

  /* Qidiruv va saralash */
  $("#search-input").addEventListener("input", (event) => {
    state.searchQuery = event.target.value;
    renderCatalog();
  });

  $("#sort-select").addEventListener("change", (event) => {
    state.sortBy = event.target.value;
    renderCatalog();
  });

  $("#reset-filters").addEventListener("click", () => {
    state.activeCategory = "all";
    state.searchQuery = "";
    state.sortBy = "default";
    $("#search-input").value = "";
    $("#sort-select").value = "default";
    $$("#category-filters .filter-chip").forEach((chip) => {
      const active = chip.dataset.category === "all";
      chip.classList.toggle("active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    renderCatalog();
  });

  /* Katalog kartalarida Savatga qo'shish va Modal ochish */
  $("#product-grid").addEventListener("click", (event) => {
    const addBtn = event.target.closest("[data-add-cart]");
    if (addBtn) {
      addToCart(addBtn.dataset.addCart, 1, addBtn);
      return;
    }
    const modalTrigger = event.target.closest("[data-open-modal]");
    if (modalTrigger) {
      openProductModal(modalTrigger.dataset.openModal);
    }
  });

  $("#product-grid").addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const modalTrigger = event.target.closest(".product-media[data-open-modal]");
    if (modalTrigger) {
      event.preventDefault();
      openProductModal(modalTrigger.dataset.openModal);
    }
  });

  /* Savat paneli hodisalari */
  $("#cart-toggle").addEventListener("click", openCart);
  $("#cart-close").addEventListener("click", closeCart);
  $("#cart-overlay").addEventListener("click", closeCart);
  $("#clear-cart-btn").addEventListener("click", clearCart);

  $("#browse-catalog-btn").addEventListener("click", () => {
    closeCart();
    $("#katalog").scrollIntoView({ behavior: "smooth" });
  });

  $("#checkout-btn").addEventListener("click", () => {
    closeCart();
    $("#buyurtma").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => $("#customer-name")?.focus(), 350);
  });

  $("#open-cart-from-order").addEventListener("click", openCart);

  $("#cart-items-container").addEventListener("click", (event) => {
    const qtyBtn = event.target.closest("[data-cart-qty]");
    if (qtyBtn) {
      updateCartQuantity(qtyBtn.dataset.id, Number(qtyBtn.dataset.cartQty));
      return;
    }
    const removeBtn = event.target.closest("[data-cart-remove]");
    if (removeBtn) {
      removeFromCart(removeBtn.dataset.cartRemove);
    }
  });

  /* Mahsulot tafsilotlari modal hodisalari */
  $("#modal-close").addEventListener("click", closeProductModal);
  $("#product-modal").addEventListener("click", (event) => {
    if (event.target === $("#product-modal")) closeProductModal();
  });

  $("#modal-qty-minus").addEventListener("click", () => {
    if (state.modalQuantity > 1) {
      state.modalQuantity -= 1;
      $("#modal-qty-value").textContent = String(state.modalQuantity);
    }
  });

  $("#modal-qty-plus").addEventListener("click", () => {
    state.modalQuantity += 1;
    $("#modal-qty-value").textContent = String(state.modalQuantity);
  });

  $("#modal-add-btn").addEventListener("click", () => {
    if (!state.modalProductId) return;
    addToCart(state.modalProductId, state.modalQuantity);
    closeProductModal();
  });

  /* Klaviatura (Escape) bilan yopish */
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (!$("#product-modal").hidden) {
      closeProductModal();
    } else if ($("#cart-drawer").classList.contains("open")) {
      closeCart();
    }
  });

  /* Telefon inputini avtomatik formatlash */
  const phoneInput = $("#customer-phone");
  phoneInput.addEventListener("focus", () => {
    if (!phoneInput.value.trim()) {
      phoneInput.value = "+998 ";
    }
  });
  phoneInput.addEventListener("input", () => {
    phoneInput.value = formatUzPhone(phoneInput.value);
    setFieldError("phone", "");
  });

  /* Boshqa maydonlardagi xatolarni tozalash */
  $("#order-form").addEventListener("input", (event) => {
    const fieldName = event.target.name;
    if (fieldName && fieldName !== "phone") {
      setFieldError(fieldName, "");
    }
  });

  $("#order-form").addEventListener("submit", handleOrderSubmit);
}

/* Ilovani ishga tushirish */
async function init() {
  const tg = window.Telegram?.WebApp;
  if (tg && tg.platform && tg.platform !== "unknown") {
    tg.ready();
    tg.expand();
  }
  initTheme();
  $("#current-year").textContent = String(new Date().getFullYear());
  setDefaultDeliveryDate();
  setupEventListeners();
  await loadFlowers();
  renderCatalog();
  renderCart();
}

init();
