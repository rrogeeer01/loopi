const STORAGE_PRODUCTS_KEY = "loopi_products_v1";
const STORAGE_HERO_KEY = "loopi_hero_v1";
const STORAGE_CART_KEY = "loopi_cart_v1";
const STORAGE_RETURNS_KEY = "loopi_returns_v1";
const STORAGE_LAST_RETURN_ID_KEY = "loopi_last_return_id_v1";
const STORAGE_DISCOUNT_KEY = "loopi_discount_v1";
const SESSION_ADMIN_KEY = "loopi_admin_auth";
const ADMIN_PASSWORD = "1234";
const FREE_SHIPPING_THRESHOLD = 50;
const CIRCULAR_PROMO_CODE = "LOOPI20";

const DEFAULT_HERO = {
  image: "assets/prod-peto.jpg",
  captionLeft: "Lino y algodón orgánico",
  captionRight: "Hecho para jugar",
  quote: "«Menos armario, más vida cotidiana.»",
};

const DEFAULT_PRODUCTS = [
  {
    id: "loopi-camiseta-crudo",
    name: "Camiseta básica algodón orgánico",
    category: "Camisetas y tops",
    material: "100 % Algodón orgánico peinado",
    price: 18.0,
    description:
      "Camiseta unisex de tacto muy suave y cuello elástico para vestir sin tirones. Pensada para el juego diario y lavados frecuentes.",
    sizes: ["6-12m", "1-2a", "2-3a", "4-5a", "6-7a"],
    image: "assets/prod-camiseta.jpg",
    isCustom: false,
  },
  {
    id: "loopi-peto-lino",
    name: "Peto cómodo de lino natural",
    category: "Petos y conjuntos",
    material: "70 % Lino natural · 30 % Algodón orgánico",
    price: 34.0,
    description:
      "Peto amplio y transpirable en verde salvia con tirantes regulables en dos alturas para acompañar su crecimiento durante más tiempo.",
    sizes: ["6-12m", "1-2a", "2-3a", "4-5a"],
    image: "assets/prod-peto.jpg",
    isCustom: false,
  },
  {
    id: "loopi-chaqueta-punto",
    name: "Chaqueta de punto suave",
    category: "Punto y abrigo",
    material: "100 % Algodón orgánico de punto",
    price: 32.0,
    description:
      "Cárdigan ligero en tono terracota pastel con botones de madera natural. Abriga sin agobiar en mañanas frescas.",
    sizes: ["1-2a", "2-3a", "4-5a", "6-7a", "8-9a"],
    image: "assets/prod-chaqueta.jpg",
    isCustom: false,
  },
  {
    id: "loopi-pantalon-jogger",
    name: "Pantalón jogger cotidiano",
    category: "Pantalones",
    material: "100 % Algodón orgánico felpa ligera",
    price: 24.0,
    description:
      "Pantalón azul pizarra con cintura elástica blandita que no aprieta la tripa y rodillas pensadas para gatear, correr y explorar.",
    sizes: ["6-12m", "1-2a", "2-3a", "4-5a", "6-7a"],
    image: "assets/prod-pantalon.jpg",
    isCustom: false,
  },
];

// Estado de la aplicación
let products = loadProductsSync();
let heroConfig = loadHeroSync();
let cart = loadCart();
let returnsList = loadReturnsSync();
let lastReturnId = localStorage.getItem(STORAGE_LAST_RETURN_ID_KEY) || "";
let returnImageDataUrl = "";
let hasCircularDiscount = localStorage.getItem(STORAGE_DISCOUNT_KEY) === "true";
let isAdmin = sessionStorage.getItem(SESSION_ADMIN_KEY) === "true";
let activeCategory = "Todas";
let searchQuery = "";
let selectedSizesByProduct = {};
let uploadedImageDataUrl = "";
let heroUploadedImageUrl = "";
let activeModalProductId = null;

// Elementos DOM
const productGrid = document.getElementById("productGrid");
const categoryFilters = document.getElementById("categoryFilters");
const searchInput = document.getElementById("searchInput");

const uploadForm = document.getElementById("uploadForm");
const dropzone = document.getElementById("dropzone");
const imageInput = document.getElementById("imageInput");
const dropzoneEmpty = document.getElementById("dropzoneEmpty");
const dropzonePreview = document.getElementById("dropzonePreview");
const previewImg = document.getElementById("previewImg");
const removeImgBtn = document.getElementById("removeImgBtn");
const uploadSizeOptions = document.getElementById("uploadSizeOptions");
const customSizeInput = document.getElementById("customSizeInput");
const addCustomSizeBtn = document.getElementById("addCustomSizeBtn");

const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItemsEl = document.getElementById("cartItems");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const cartCountBadge = document.getElementById("cartCountBadge");
const shippingText = document.getElementById("shippingText");
const shippingFill = document.getElementById("shippingFill");
const checkoutBtn = document.getElementById("checkoutBtn");

const productModalBackdrop = document.getElementById("productModalBackdrop");
const closeProductModal = document.getElementById("closeProductModal");
const modalImg = document.getElementById("modalImg");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const modalMaterial = document.getElementById("modalMaterial");
const modalDesc = document.getElementById("modalDesc");
const modalSizes = document.getElementById("modalSizes");
const modalAddToCartBtn = document.getElementById("modalAddToCartBtn");
const modalDeleteBtn = document.getElementById("modalDeleteBtn");

const resetDemoBtn = document.getElementById("resetDemoBtn");
const toastEl = document.getElementById("toast");

const adminAuthBtn = document.getElementById("adminAuthBtn");
const logoutAdminBtn = document.getElementById("logoutAdminBtn");
const adminModalBackdrop = document.getElementById("adminModalBackdrop");
const closeAdminModal = document.getElementById("closeAdminModal");
const adminLoginForm = document.getElementById("adminLoginForm");
const adminPasswordInput = document.getElementById("adminPasswordInput");
const adminLoginError = document.getElementById("adminLoginError");
const adminProductList = document.getElementById("adminProductList");

const heroImg = document.getElementById("heroImg");
const heroCaptionLeft = document.getElementById("heroCaptionLeft");
const heroCaptionRight = document.getElementById("heroCaptionRight");
const heroQuote = document.getElementById("heroQuote");
const heroEditForm = document.getElementById("heroEditForm");
const heroDropzone = document.getElementById("heroDropzone");
const heroImageInput = document.getElementById("heroImageInput");
const heroPreviewImg = document.getElementById("heroPreviewImg");
const heroCaptionLeftInput = document.getElementById("heroCaptionLeftInput");
const heroCaptionRightInput = document.getElementById("heroCaptionRightInput");
const heroQuoteInput = document.getElementById("heroQuoteInput");
const resetHeroBtn = document.getElementById("resetHeroBtn");

const returnForm = document.getElementById("returnForm");
const returnDropzone = document.getElementById("returnDropzone");
const returnImageInput = document.getElementById("returnImageInput");
const returnDropzoneEmpty = document.getElementById("returnDropzoneEmpty");
const returnDropzonePreview = document.getElementById("returnDropzonePreview");
const returnPreviewImg = document.getElementById("returnPreviewImg");
const returnRemoveImgBtn = document.getElementById("returnRemoveImgBtn");
const returnFormError = document.getElementById("returnFormError");

const returnSuccessBox = document.getElementById("returnSuccessBox");
const returnStatusBadge = document.getElementById("returnStatusBadge");
const returnStatusTitle = document.getElementById("returnStatusTitle");
const returnStatusDesc = document.getElementById("returnStatusDesc");
const returnPromoBox = document.getElementById("returnPromoBox");
const applyReturnDiscountBtn = document.getElementById("applyReturnDiscountBtn");
const newReturnBtn = document.getElementById("newReturnBtn");
const adminReturnsList = document.getElementById("adminReturnsList");

const cartPromoInput = document.getElementById("cartPromoInput");
const applyPromoBtn = document.getElementById("applyPromoBtn");
const removePromoBtn = document.getElementById("removePromoBtn");
const cartDiscountRow = document.getElementById("cartDiscountRow");
const cartDiscountLabel = document.getElementById("cartDiscountLabel");
const cartDiscountAmount = document.getElementById("cartDiscountAmount");

// Inicialización
renderHero();
syncAdminUI();
renderProducts();
renderCart();
renderReturnStatusBox();
bindEvents();
hydrateFromIndexedDB();

// Persistencia robusta: IndexedDB (gran capacidad para fotos) + localStorage de respaldo
function openLoopiDB() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error("IndexedDB no disponible"));
      return;
    }
    const req = indexedDB.open("loopi_store_db", 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains("kv")) {
        db.createObjectStore("kv");
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbGet(key) {
  try {
    const db = await openLoopiDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction("kv", "readonly");
      const req = tx.objectStore("kv").get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return undefined;
  }
}

async function idbSet(key, value) {
  try {
    const db = await openLoopiDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction("kv", "readwrite");
      tx.objectStore("kv").put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Silencioso: localStorage sigue actuando como respaldo si cabe
  }
}

async function hydrateFromIndexedDB() {
  const [savedProducts, savedHero, savedReturns] = await Promise.all([
    idbGet(STORAGE_PRODUCTS_KEY),
    idbGet(STORAGE_HERO_KEY),
    idbGet(STORAGE_RETURNS_KEY),
  ]);
  if (Array.isArray(savedProducts)) {
    products = savedProducts;
    renderProducts();
    if (isAdmin) renderAdminProductList();
  }
  if (savedHero && typeof savedHero === "object") {
    heroConfig = { ...DEFAULT_HERO, ...savedHero };
    renderHero();
    syncHeroFormFields();
  }
  if (Array.isArray(savedReturns)) {
    returnsList = savedReturns;
    renderReturnStatusBox();
    if (isAdmin) renderAdminReturnsList();
  }
}

function loadProductsSync() {
  try {
    const raw = localStorage.getItem(STORAGE_PRODUCTS_KEY);
    if (!raw) return [...DEFAULT_PRODUCTS];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...DEFAULT_PRODUCTS];
  } catch {
    return [...DEFAULT_PRODUCTS];
  }
}

function saveProducts() {
  idbSet(STORAGE_PRODUCTS_KEY, products);
  try {
    localStorage.setItem(STORAGE_PRODUCTS_KEY, JSON.stringify(products));
  } catch {
    // Si las imágenes superan 5 MB en localStorage, IndexedDB igualmente las guarda
  }
}

function loadHeroSync() {
  try {
    const raw = localStorage.getItem(STORAGE_HERO_KEY);
    if (!raw) return { ...DEFAULT_HERO };
    return { ...DEFAULT_HERO, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_HERO };
  }
}

function saveHero() {
  idbSet(STORAGE_HERO_KEY, heroConfig);
  try {
    localStorage.setItem(STORAGE_HERO_KEY, JSON.stringify(heroConfig));
  } catch {
    // Guardado en IndexedDB
  }
}

function renderHero() {
  heroImg.src = heroConfig.image;
  heroCaptionLeft.textContent = heroConfig.captionLeft;
  heroCaptionRight.textContent = heroConfig.captionRight;
  heroQuote.textContent = heroConfig.quote;
}

function syncHeroFormFields() {
  if (!heroPreviewImg) return;
  heroUploadedImageUrl = heroConfig.image;
  heroPreviewImg.src = heroConfig.image;
  heroCaptionLeftInput.value = heroConfig.captionLeft;
  heroCaptionRightInput.value = heroConfig.captionRight;
  heroQuoteInput.value = heroConfig.quote;
}

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
}

function loadReturnsSync() {
  try {
    const raw = localStorage.getItem(STORAGE_RETURNS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveReturns() {
  idbSet(STORAGE_RETURNS_KEY, returnsList);
  try {
    localStorage.setItem(STORAGE_RETURNS_KEY, JSON.stringify(returnsList));
  } catch {
    // Guardado en IndexedDB
  }
}

function formatPrice(value) {
  return `${Number(value).toFixed(2).replace(".", ",")} €`;
}

function bindEvents() {
  categoryFilters.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    document.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderProducts();
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderProducts();
  });

  // Dropzone: clic, arrastrar y pegar
  dropzone.addEventListener("click", (e) => {
    if (e.target === removeImgBtn) return;
    imageInput.click();
  });

  dropzone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      imageInput.click();
    }
  });

  imageInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) handleImageFile(file);
  });

  dropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzone.classList.add("dragover");
  });

  dropzone.addEventListener("dragleave", () => {
    dropzone.classList.remove("dragover");
  });

  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.classList.remove("dragover");
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      handleImageFile(file);
    }
  });

  document.addEventListener("paste", (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of items) {
      if (item.type.startsWith("image/")) {
        const file = item.getAsFile();
        if (file) {
          handleImageFile(file);
          showToast("Imagen pegada correctamente en el formulario");
        }
        break;
      }
    }
  });

  removeImgBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    clearUploadedImage();
  });

  // Tallas en formulario de subida
  uploadSizeOptions.addEventListener("click", (e) => {
    const btn = e.target.closest(".size-toggle");
    if (!btn) return;
    btn.classList.toggle("active");
  });

  addCustomSizeBtn.addEventListener("click", () => {
    const val = customSizeInput.value.trim();
    if (!val) return;
    const existing = [...uploadSizeOptions.querySelectorAll(".size-toggle")].find(
      (b) => b.dataset.size.toLowerCase() === val.toLowerCase()
    );
    if (existing) {
      existing.classList.add("active");
    } else {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "size-toggle active";
      btn.dataset.size = val;
      btn.textContent = val;
      uploadSizeOptions.appendChild(btn);
    }
    customSizeInput.value = "";
  });

  // Publicar prenda nueva
  uploadForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!uploadedImageDataUrl) {
      showToast("Por favor, sube o pega una fotografía de la prenda.");
      dropzone.focus();
      return;
    }

    const activeSizes = [...uploadSizeOptions.querySelectorAll(".size-toggle.active")].map(
      (b) => b.dataset.size
    );
    if (activeSizes.length === 0) {
      showToast("Selecciona al menos una talla disponible.");
      return;
    }

    const newProduct = {
      id: `loopi-custom-${Date.now()}`,
      name: document.getElementById("prodName").value.trim(),
      price: parseFloat(document.getElementById("prodPrice").value),
      category: document.getElementById("prodCategory").value,
      material: document.getElementById("prodMaterial").value.trim() || "Tejido natural",
      description: document.getElementById("prodDescription").value.trim(),
      sizes: activeSizes,
      image: uploadedImageDataUrl,
      isCustom: true,
    };

    products.unshift(newProduct);
    saveProducts();
    renderAdminProductList();

    // Resetear formulario y mostrar colección
    uploadForm.reset();
    clearUploadedImage();
    activeCategory = "Todas";
    document.querySelectorAll(".filter-pill").forEach((b) => {
      b.classList.toggle("active", b.dataset.category === "Todas");
    });
    renderProducts();
    showToast(`«${newProduct.name}» publicada en el catálogo`);
    document.getElementById("coleccion").scrollIntoView({ behavior: "smooth" });
  });

  // Carrito
  openCartBtn.addEventListener("click", openCart);
  closeCartBtn.addEventListener("click", closeCart);
  cartBackdrop.addEventListener("click", closeCart);

  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) return;
    cart = [];
    saveCart();
    renderCart();
    closeCart();
    showToast("¡Pedido simulado con éxito! Gracias por confiar en LOOPI.");
  });

  // Modal detalle
  closeProductModal.addEventListener("click", closeModal);
  productModalBackdrop.addEventListener("click", (e) => {
    if (e.target === productModalBackdrop) closeModal();
  });

  modalAddToCartBtn.addEventListener("click", () => {
    if (!activeModalProductId) return;
    const chosenSize = selectedSizesByProduct[activeModalProductId];
    addToCart(activeModalProductId, chosenSize);
    closeModal();
  });

  modalDeleteBtn.addEventListener("click", () => {
    if (!activeModalProductId || !isAdmin) return;
    deleteProductById(activeModalProductId);
    closeModal();
  });

  // Acceso Admin
  adminAuthBtn.addEventListener("click", () => {
    if (isAdmin) {
      document.getElementById("subir-prenda").scrollIntoView({ behavior: "smooth" });
    } else {
      adminLoginError.hidden = true;
      adminPasswordInput.value = "";
      adminModalBackdrop.hidden = false;
      adminPasswordInput.focus();
    }
  });

  closeAdminModal.addEventListener("click", () => {
    adminModalBackdrop.hidden = true;
  });

  adminModalBackdrop.addEventListener("click", (e) => {
    if (e.target === adminModalBackdrop) adminModalBackdrop.hidden = true;
  });

  adminLoginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (adminPasswordInput.value === ADMIN_PASSWORD) {
      isAdmin = true;
      sessionStorage.setItem(SESSION_ADMIN_KEY, "true");
      adminModalBackdrop.hidden = true;
      adminLoginError.hidden = true;
      syncAdminUI();
      showToast("Sesión de administración iniciada");
      document.getElementById("subir-prenda").scrollIntoView({ behavior: "smooth" });
    } else {
      adminLoginError.hidden = false;
      adminPasswordInput.select();
    }
  });

  logoutAdminBtn.addEventListener("click", () => {
    isAdmin = false;
    sessionStorage.removeItem(SESSION_ADMIN_KEY);
    if (activeCategory === "Subidas") {
      activeCategory = "Todas";
      document.querySelectorAll(".filter-pill").forEach((b) => {
        b.classList.toggle("active", b.dataset.category === "Todas");
      });
    }
    syncAdminUI();
    renderProducts();
    showToast("Sesión de administración cerrada");
  });

  // Restablecer demo
  resetDemoBtn.addEventListener("click", () => {
    if (!isAdmin) return;
    products = [...DEFAULT_PRODUCTS];
    saveProducts();
    renderProducts();
    renderAdminProductList();
    showToast("Catálogo inicial restablecido");
  });

  // Editar tarjeta destacada de portada (Hero)
  heroDropzone.addEventListener("click", () => heroImageInput.click());
  heroDropzone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      heroImageInput.click();
    }
  });

  heroImageInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    compressImageFile(file, (dataUrl) => {
      heroUploadedImageUrl = dataUrl;
      heroPreviewImg.src = dataUrl;
    });
  });

  heroEditForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isAdmin) return;
    heroConfig = {
      image: heroUploadedImageUrl || heroConfig.image,
      captionLeft: heroCaptionLeftInput.value.trim() || DEFAULT_HERO.captionLeft,
      captionRight: heroCaptionRightInput.value.trim() || DEFAULT_HERO.captionRight,
      quote: heroQuoteInput.value.trim() || DEFAULT_HERO.quote,
    };
    saveHero();
    renderHero();
    showToast("Portada actualizada y guardada");
  });

  resetHeroBtn.addEventListener("click", () => {
    if (!isAdmin) return;
    heroConfig = { ...DEFAULT_HERO };
    saveHero();
    renderHero();
    syncHeroFormFields();
    showToast("Portada restablecida");
  });

  // Segunda Vida / Devolución circular (-20%) con foto, nombre completo, validación y aprobación admin
  returnDropzone.addEventListener("click", (e) => {
    if (e.target === returnRemoveImgBtn) return;
    returnImageInput.click();
  });

  returnDropzone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      returnImageInput.click();
    }
  });

  returnImageInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    compressImageFile(file, (dataUrl) => {
      returnImageDataUrl = dataUrl;
      returnPreviewImg.src = dataUrl;
      returnDropzoneEmpty.hidden = true;
      returnDropzonePreview.hidden = false;
    });
  });

  returnDropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    returnDropzone.classList.add("dragover");
  });

  returnDropzone.addEventListener("dragleave", () => {
    returnDropzone.classList.remove("dragover");
  });

  returnDropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    returnDropzone.classList.remove("dragover");
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      compressImageFile(file, (dataUrl) => {
        returnImageDataUrl = dataUrl;
        returnPreviewImg.src = dataUrl;
        returnDropzoneEmpty.hidden = true;
        returnDropzonePreview.hidden = false;
      });
    }
  });

  returnRemoveImgBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    clearReturnImage();
  });

  returnForm.addEventListener("submit", (e) => {
    e.preventDefault();
    returnFormError.hidden = true;

    const fullName = document.getElementById("returnFullName").value.trim();
    const itemName = document.getElementById("returnItemName").value.trim();
    const size = document.getElementById("returnItemSize").value;
    const condition = document.getElementById("returnCondition").value;
    const notes = document.getElementById("returnNotes").value.trim();
    const contact = document.getElementById("returnContact").value.trim();

    if (!/\S+\s+\S+/.test(fullName)) {
      showReturnError("Introduce tu nombre y apellidos completos.");
      return;
    }

    if (!itemName) {
      showReturnError("Indica qué prenda LOOPI quieres devolver.");
      return;
    }

    if (!returnImageDataUrl) {
      showReturnError("Sube una foto del estado actual de la prenda.");
      return;
    }

    if (!isValidEmailOrPhone(contact)) {
      showReturnError("Introduce un correo válido (ej. nombre@correo.com) o un teléfono válido (9 a 15 dígitos).");
      return;
    }

    const item = {
      id: `ret-${Date.now()}`,
      fullName,
      name: itemName,
      size,
      condition,
      notes,
      contact,
      image: returnImageDataUrl,
      status: "pendiente",
      date: new Date().toLocaleDateString("es-ES"),
    };

    returnsList.unshift(item);
    lastReturnId = item.id;
    localStorage.setItem(STORAGE_LAST_RETURN_ID_KEY, lastReturnId);
    saveReturns();

    if (isAdmin) renderAdminReturnsList();
    renderReturnStatusBox();
    showToast("Solicitud enviada · Pendiente de revisión");
  });

  applyReturnDiscountBtn.addEventListener("click", () => {
    activateCircularDiscount();
    openCart();
  });

  newReturnBtn.addEventListener("click", () => {
    returnForm.reset();
    clearReturnImage();
    returnFormError.hidden = true;
    lastReturnId = "";
    localStorage.removeItem(STORAGE_LAST_RETURN_ID_KEY);
    returnSuccessBox.hidden = true;
    returnForm.hidden = false;
  });

  applyPromoBtn.addEventListener("click", () => {
    const code = cartPromoInput.value.trim().toUpperCase();
    const hasApprovedReturn = returnsList.some((r) => r.status === "aprobada");
    if (code === CIRCULAR_PROMO_CODE && hasApprovedReturn) {
      activateCircularDiscount();
      cartPromoInput.value = "";
    } else if (code === CIRCULAR_PROMO_CODE) {
      showToast("Tu solicitud de Segunda Vida aún debe ser aprobada por administración.");
    } else {
      showToast("Código no válido. Registra tu prenda en Segunda Vida.");
    }
  });

  removePromoBtn.addEventListener("click", () => {
    hasCircularDiscount = false;
    localStorage.removeItem(STORAGE_DISCOUNT_KEY);
    renderCart();
    showToast("Descuento retirado");
  });
}

function showReturnError(msg) {
  returnFormError.textContent = msg;
  returnFormError.hidden = false;
}

function clearReturnImage() {
  returnImageDataUrl = "";
  returnImageInput.value = "";
  returnPreviewImg.src = "";
  returnDropzoneEmpty.hidden = false;
  returnDropzonePreview.hidden = true;
}

function isValidEmailOrPhone(value) {
  if (!value) return false;
  if (value.includes("@")) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  }
  const formatOk = /^[+]?[\d\s\-().]{9,18}$/.test(value);
  const digits = value.replace(/\D/g, "");
  return formatOk && digits.length >= 9 && digits.length <= 15;
}

function renderReturnStatusBox() {
  if (!lastReturnId) return;
  const req = returnsList.find((r) => r.id === lastReturnId);
  if (!req) return;

  returnForm.hidden = true;
  returnSuccessBox.hidden = false;
  returnStatusBadge.className = "status-badge";

  if (req.status === "aprobada") {
    returnStatusBadge.classList.add("status-approved");
    returnStatusBadge.textContent = "Solicitud aprobada";
    returnStatusTitle.textContent = "¡Tu 20 % de descuento está listo!";
    returnStatusDesc.textContent = `Hemos aprobado la devolución de «${req.name}». Usa este código en tu próxima compra:`;
    returnPromoBox.hidden = false;
  } else if (req.status === "rechazada") {
    returnStatusBadge.classList.add("status-rejected");
    returnStatusBadge.textContent = "Solicitud rechazada";
    returnStatusTitle.textContent = "No hemos podido aprobar esta devolución";
    returnStatusDesc.textContent = `La solicitud de «${req.name}» no cumple los requisitos en este momento.`;
    returnPromoBox.hidden = true;
  } else {
    returnStatusBadge.classList.add("status-pending");
    returnStatusBadge.textContent = "Pendiente de revisión";
    returnStatusTitle.textContent = "Solicitud recibida";
    returnStatusDesc.textContent = `Estamos revisando «${req.name}». Cuando administración la apruebe, aparecerá aquí tu código del 20 %.`;
    returnPromoBox.hidden = true;
  }
}

function activateCircularDiscount() {
  hasCircularDiscount = true;
  localStorage.setItem(STORAGE_DISCOUNT_KEY, "true");
  renderCart();
  showToast("Descuento Segunda Vida (-20 %) aplicado al carrito");
}

function renderAdminReturnsList() {
  if (!adminReturnsList || !isAdmin) return;
  if (returnsList.length === 0) {
    adminReturnsList.innerHTML = `<p class="section-desc">Todavía no hay solicitudes de devolución.</p>`;
    return;
  }
  adminReturnsList.innerHTML = "";
  returnsList.forEach((r) => {
    const status = r.status || "pendiente";
    const statusClass =
      status === "aprobada"
        ? "status-approved"
        : status === "rechazada"
        ? "status-rejected"
        : "status-pending";
    const statusLabel =
      status === "aprobada"
        ? "Aprobada"
        : status === "rechazada"
        ? "Rechazada"
        : "Pendiente";

    const row = document.createElement("div");
    row.className = "admin-product-row";
    row.innerHTML = `
      <div class="admin-product-info">
        ${r.image ? `<img src="${r.image}" alt="${escapeHtml(r.name)}" />` : ""}
        <div>
          <strong>${escapeHtml(r.name)} (Talla ${escapeHtml(r.size)}) <span class="status-badge ${statusClass}">${statusLabel}</span></strong>
          <span>${escapeHtml(r.fullName || "")} · ${escapeHtml(r.contact || r.family || "")} · ${escapeHtml(r.condition)} · ${escapeHtml(r.date)}</span>
          ${r.notes ? `<div style="font-size:0.82rem;color:var(--text);margin-top:0.25rem;">«${escapeHtml(r.notes)}»</div>` : ""}
        </div>
      </div>
      <div class="admin-return-actions">
        <button type="button" class="btn btn-primary btn-sm approve-return-btn">Aprobar</button>
        <button type="button" class="btn btn-ghost btn-sm reject-return-btn">Rechazar</button>
        <button type="button" class="btn btn-ghost btn-sm danger-text delete-return-btn">Borrar</button>
      </div>
    `;

    row.querySelector(".approve-return-btn").addEventListener("click", () => {
      r.status = "aprobada";
      saveReturns();
      renderAdminReturnsList();
      renderReturnStatusBox();
      showToast(`Devolución aprobada (${r.fullName || r.name})`);
    });

    row.querySelector(".reject-return-btn").addEventListener("click", () => {
      r.status = "rechazada";
      saveReturns();
      renderAdminReturnsList();
      renderReturnStatusBox();
      showToast(`Devolución rechazada`);
    });

    row.querySelector(".delete-return-btn").addEventListener("click", () => {
      returnsList = returnsList.filter((item) => item.id !== r.id);
      if (lastReturnId === r.id) {
        lastReturnId = "";
        localStorage.removeItem(STORAGE_LAST_RETURN_ID_KEY);
        returnSuccessBox.hidden = true;
        returnForm.hidden = false;
      }
      saveReturns();
      renderAdminReturnsList();
    });
    adminReturnsList.appendChild(row);
  });
}

function syncAdminUI() {
  document.querySelectorAll(".admin-only").forEach((el) => {
    el.hidden = !isAdmin;
  });
  if (isAdmin) {
    adminAuthBtn.textContent = "Admin activo";
    adminAuthBtn.classList.add("btn-admin-active");
    renderAdminProductList();
    syncHeroFormFields();
    renderAdminReturnsList();
  } else {
    adminAuthBtn.textContent = "Acceso admin";
    adminAuthBtn.classList.remove("btn-admin-active");
  }
}

function deleteProductById(productId) {
  products = products.filter((p) => p.id !== productId);
  saveProducts();
  renderProducts();
  renderAdminProductList();
  showToast("Prenda eliminada del catálogo");
}

function renderAdminProductList() {
  if (!adminProductList || !isAdmin) return;
  if (products.length === 0) {
    adminProductList.innerHTML = `<p class="section-desc">No hay prendas en el catálogo.</p>`;
    return;
  }
  adminProductList.innerHTML = "";
  products.forEach((p) => {
    const row = document.createElement("div");
    row.className = "admin-product-row";
    row.innerHTML = `
      <div class="admin-product-info">
        <img src="${p.image}" alt="${escapeHtml(p.name)}" />
        <div>
          <strong>${escapeHtml(p.name)}</strong>
          <span>${escapeHtml(p.category)} · ${formatPrice(p.price)} · Tallas: ${escapeHtml(p.sizes.join(", "))}</span>
        </div>
      </div>
      <button type="button" class="btn btn-ghost btn-sm danger-text">Eliminar</button>
    `;
    row.querySelector("button").addEventListener("click", () => deleteProductById(p.id));
    adminProductList.appendChild(row);
  });
}

function handleImageFile(file) {
  compressImageFile(file, (dataUrl) => {
    uploadedImageDataUrl = dataUrl;
    previewImg.src = uploadedImageDataUrl;
    dropzoneEmpty.hidden = true;
    dropzonePreview.hidden = false;
  });
}

function compressImageFile(file, onDone) {
  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 900;
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const scale = Math.min(maxDim / width, maxDim / height);
        width = Math.round(width * scale);
        height = Math.round(height * scale);
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);
      onDone(canvas.toDataURL("image/jpeg", 0.85));
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function clearUploadedImage() {
  uploadedImageDataUrl = "";
  imageInput.value = "";
  previewImg.src = "";
  dropzoneEmpty.hidden = false;
  dropzonePreview.hidden = true;
}

function renderProducts() {
  const filtered = products.filter((p) => {
    const matchesCategory =
      activeCategory === "Todas" ||
      (activeCategory === "Subidas" ? p.isCustom : p.category === activeCategory);

    const matchesSearch =
      !searchQuery ||
      p.name.toLowerCase().includes(searchQuery) ||
      p.description.toLowerCase().includes(searchQuery) ||
      p.material.toLowerCase().includes(searchQuery);

    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML = `
      <div class="empty-state">
        <p>No hemos encontrado prendas con ese filtro.</p>
        <p>Prueba otra categoría o <a href="#subir-prenda" style="text-decoration:underline;">sube una prenda nueva</a>.</p>
      </div>
    `;
    return;
  }

  productGrid.innerHTML = "";
  filtered.forEach((product) => {
    if (!selectedSizesByProduct[product.id] || !product.sizes.includes(selectedSizesByProduct[product.id])) {
      selectedSizesByProduct[product.id] = product.sizes[0];
    }
    const activeSize = selectedSizesByProduct[product.id];

    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <button type="button" class="product-img-btn" aria-label="Ver detalles de ${escapeHtml(product.name)}">
        <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" />
        <span class="product-badge ${product.isCustom ? "custom-badge" : ""}">
          ${product.isCustom ? "Subida por ti" : escapeHtml(product.category)}
        </span>
      </button>
      <div class="product-body">
        <div class="product-top">
          <h3 class="product-title">${escapeHtml(product.name)}</h3>
          <span class="product-price">${formatPrice(product.price)}</span>
        </div>
        <span class="product-material">${escapeHtml(product.material)}</span>
        <p class="product-desc">${escapeHtml(product.description)}</p>
        <div>
          <span class="size-label">Talla:</span>
          <div class="size-pills">
            ${product.sizes
              .map(
                (s) =>
                  `<button type="button" class="size-pill ${s === activeSize ? "active" : ""}" data-size="${escapeHtml(s)}">${escapeHtml(s)}</button>`
              )
              .join("")}
          </div>
        </div>
        <div class="product-card-footer">
          <button type="button" class="btn btn-primary btn-full add-to-cart-btn">Añadir al carrito</button>
        </div>
      </div>
    `;

    const imgBtn = card.querySelector(".product-img-btn");
    const titleEl = card.querySelector(".product-title");
    imgBtn.addEventListener("click", () => openProductModal(product.id));
    titleEl.addEventListener("click", () => openProductModal(product.id));

    card.querySelectorAll(".size-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        selectedSizesByProduct[product.id] = pill.dataset.size;
        card.querySelectorAll(".size-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
      });
    });

    card.querySelector(".add-to-cart-btn").addEventListener("click", () => {
      addToCart(product.id, selectedSizesByProduct[product.id]);
    });

    productGrid.appendChild(card);
  });
}

function openProductModal(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;
  activeModalProductId = productId;

  modalImg.src = product.image;
  modalImg.alt = product.name;
  modalCategory.textContent = product.category;
  modalTitle.textContent = product.name;
  modalPrice.textContent = formatPrice(product.price);
  modalMaterial.textContent = product.material;
  modalDesc.textContent = product.description;
  modalDeleteBtn.hidden = !isAdmin;

  const activeSize = selectedSizesByProduct[product.id] || product.sizes[0];
  selectedSizesByProduct[product.id] = activeSize;

  modalSizes.innerHTML = product.sizes
    .map(
      (s) =>
        `<button type="button" class="size-pill ${s === activeSize ? "active" : ""}" data-size="${escapeHtml(s)}">${escapeHtml(s)}</button>`
    )
    .join("");

  modalSizes.querySelectorAll(".size-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      selectedSizesByProduct[product.id] = pill.dataset.size;
      modalSizes.querySelectorAll(".size-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      renderProducts();
    });
  });

  productModalBackdrop.hidden = false;
}

function closeModal() {
  productModalBackdrop.hidden = true;
  activeModalProductId = null;
}

function addToCart(productId, size) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.productId === productId && item.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size,
      qty: 1,
    });
  }

  saveCart();
  renderCart();
  showToast(`Añadido: ${product.name} (Talla ${size})`);
  openCart();
}

function renderCart() {
  const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const rawSubtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const mostExpensiveItem =
    cart.length > 0
      ? cart.reduce((best, item) => (item.price > best.price ? item : best), cart[0])
      : null;
  const discount =
    hasCircularDiscount && mostExpensiveItem ? mostExpensiveItem.price * 0.2 : 0;
  const finalTotal = Math.max(0, rawSubtotal - discount);

  cartCountBadge.textContent = totalCount;
  cartDiscountRow.hidden = !(hasCircularDiscount && mostExpensiveItem);
  if (mostExpensiveItem && cartDiscountLabel) {
    cartDiscountLabel.textContent = `20 % en «${mostExpensiveItem.name}»`;
  }
  cartDiscountAmount.textContent = `-${formatPrice(discount)}`;
  cartSubtotalEl.textContent = formatPrice(finalTotal);

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - finalTotal);
  const pct = Math.min(100, (finalTotal / FREE_SHIPPING_THRESHOLD) * 100);
  shippingFill.style.width = `${pct}%`;

  if (remaining === 0 && finalTotal > 0) {
    shippingText.innerHTML = `¡Genial! Ya tienes <strong>envío gratuito</strong>`;
  } else {
    shippingText.innerHTML = `Te faltan <strong>${formatPrice(remaining)}</strong> para envío gratuito`;
  }

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <p>Tu carrito está vacío.</p>
        <p>Elige una prenda y su talla para empezar.</p>
      </div>
    `;
    checkoutBtn.disabled = true;
    return;
  }

  checkoutBtn.disabled = false;
  cartItemsEl.innerHTML = "";
  cart.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <img src="${item.image}" alt="${escapeHtml(item.name)}" />
      <div class="cart-item-info">
        <h4>${escapeHtml(item.name)}</h4>
        <div class="cart-item-meta">Talla: <strong>${escapeHtml(item.size)}</strong> · ${formatPrice(item.price)}</div>
        <div class="cart-item-controls">
          <div class="qty-box">
            <button type="button" aria-label="Restar cantidad" class="qty-dec">−</button>
            <span>${item.qty}</span>
            <button type="button" aria-label="Sumar cantidad" class="qty-inc">+</button>
          </div>
          <button type="button" class="cart-remove">Quitar</button>
        </div>
      </div>
    `;

    row.querySelector(".qty-dec").addEventListener("click", () => {
      if (item.qty > 1) {
        item.qty -= 1;
      } else {
        cart.splice(index, 1);
      }
      saveCart();
      renderCart();
    });

    row.querySelector(".qty-inc").addEventListener("click", () => {
      item.qty += 1;
      saveCart();
      renderCart();
    });

    row.querySelector(".cart-remove").addEventListener("click", () => {
      cart.splice(index, 1);
      saveCart();
      renderCart();
    });

    cartItemsEl.appendChild(row);
  });
}

function openCart() {
  cartDrawer.hidden = false;
  cartBackdrop.hidden = false;
}

function closeCart() {
  cartDrawer.hidden = true;
  cartBackdrop.hidden = true;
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

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
