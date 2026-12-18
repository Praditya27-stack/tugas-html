// 1. Array data produk (nama, kategori, harga, deskripsi, gambar)
const products = [
  {
    id: 1,
    nama: "Mechanical Keyboard 75% Pro",
    kategori: "Peripheral",
    harga: 1250000,
    deskripsi: "Keyboard mechanical layout 75% hot-swappable dengan rotary knob aluminium, gasket mount, dan keycaps PBT double-shot.",
    gambar: "./assets/prod-keyboard.svg"
  },
  {
    id: 2,
    nama: "Studio ANC-01 Headphones",
    kategori: "Audio",
    harga: 1850000,
    deskripsi: "Headphone wireless dengan Active Noise Cancelling, baterai tahan hingga 40 jam, dan profil suara jernih untuk fokus ngoding.",
    gambar: "./assets/prod-headphones.svg"
  },
  {
    id: 3,
    nama: "BYANDEV Heavyweight Hoodie",
    kategori: "Apparel",
    harga: 425000,
    deskripsi: "Hoodie boxy fit berbahan cotton fleece 380gsm warna hitam pekat dengan sablon grafis minimalis khas BYANDEV.",
    gambar: "./assets/prod-hoodie.svg"
  },
  {
    id: 4,
    nama: "Air-Pro Wireless Mouse",
    kategori: "Peripheral",
    harga: 690000,
    deskripsi: "Mouse ergonomis super ringan 58 gram dengan sensor optik 26.000 DPI, koneksi dual-mode 2.4GHz & Bluetooth.",
    gambar: "./assets/prod-mouse.svg"
  },
  {
    id: 5,
    nama: "Brutal-Mat XL Deskmat",
    kategori: "Peripheral",
    harga: 245000,
    deskripsi: "Deskmat berukuran 900x400mm dengan permukaan micro-weave halus, jahitan pinggir rapi, dan alas karet anti-slip.",
    gambar: "./assets/prod-deskmat.svg"
  },
  {
    id: 6,
    nama: "Brutalist UI Kit Pro V2",
    kategori: "Digital",
    harga: 199000,
    deskripsi: "Koleksi 50+ komponen landing page & dashboard siap pakai dalam format Figma dan Tailwind CSS untuk developer.",
    gambar: "./assets/prod-uikit.svg"
  }
];

// State filter, pencarian, urutan, dan keranjang
let activeCategory = "Semua";
let searchKeyword = "";
let sortOrder = "default";
let cart = [];
let selectedProductId = null;

// Ambil elemen DOM
const productGrid = document.getElementById("productGrid");
const productCounter = document.getElementById("productCounter");
const activeCategoryLabel = document.getElementById("activeCategoryLabel");
const emptyState = document.getElementById("emptyState");
const categoryButtons = document.querySelectorAll(".category-btn");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const resetFilterBtn = document.getElementById("resetFilterBtn");

// Format angka ke mata uang Rupiah
function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(angka);
}

// 2. Render daftar produk ke halaman menggunakan looping (forEach)
function renderProducts(list) {
  productGrid.innerHTML = "";
  productCounter.textContent = `Menampilkan ${list.length} dari ${products.length} produk`;
  activeCategoryLabel.textContent = `Kategori: ${activeCategory}`;

  if (list.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  list.forEach((product) => {
    const card = document.createElement("article");
    card.className =
      "group bg-surface border border-line flex flex-col transition-[border-color,box-shadow,transform] duration-200 hover:border-accent hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[6px_6px_0_#d4ff00]";

    card.innerHTML = `
      <div class="relative overflow-hidden border-b border-line bg-bg cursor-pointer" data-detail-id="${product.id}">
        <span class="absolute top-3 left-3 z-10 bg-accent text-bg font-mono text-[11px] font-bold uppercase px-2.5 py-1">
          ${product.kategori}
        </span>
        <img
          src="${product.gambar}"
          alt="${product.nama}"
          width="600"
          height="400"
          class="w-full aspect-[3/2] object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div class="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 class="font-display font-bold text-lg text-ink mb-1.5 cursor-pointer hover:text-accent transition-colors" data-detail-id="${product.id}">
            ${product.nama}
          </h3>
          <p class="font-mono text-base font-bold text-accent mb-3">
            ${formatRupiah(product.harga)}
          </p>
          <p class="text-sm text-muted leading-relaxed mb-5">
            ${product.deskripsi}
          </p>
        </div>

        <div class="flex gap-2 pt-3 border-t border-line">
          <button
            type="button"
            data-detail-id="${product.id}"
            class="flex-1 font-mono text-xs uppercase tracking-wider border border-line text-ink py-2.5 hover:border-ink hover:bg-ink hover:text-bg transition-colors"
          >
            Detail
          </button>
          <button
            type="button"
            data-add-id="${product.id}"
            class="flex-1 font-mono text-xs font-bold uppercase tracking-wider bg-accent text-bg py-2.5 hover:bg-ink transition-colors"
          >
            + Cart
          </button>
        </div>
      </div>
    `;

    productGrid.appendChild(card);
  });
}

// 3. Filter produk berdasarkan kategori, pencarian, dan urutan harga
function applyFilters() {
  let filtered = products.filter((item) => {
    const matchCategory = activeCategory === "Semua" || item.kategori === activeCategory;
    const matchSearch =
      item.nama.toLowerCase().includes(searchKeyword) ||
      item.deskripsi.toLowerCase().includes(searchKeyword);
    return matchCategory && matchSearch;
  });

  if (sortOrder === "termurah") {
    filtered = [...filtered].sort((a, b) => a.harga - b.harga);
  } else if (sortOrder === "termahal") {
    filtered = [...filtered].sort((a, b) => b.harga - a.harga);
  }

  renderProducts(filtered);
}

// Update tampilan tombol kategori yang aktif
function updateCategoryButtons() {
  categoryButtons.forEach((btn) => {
    const isActive = btn.dataset.category === activeCategory;
    btn.classList.toggle("bg-accent", isActive);
    btn.classList.toggle("border-accent", isActive);
    btn.classList.toggle("text-bg", isActive);
    btn.classList.toggle("font-bold", isActive);
    btn.classList.toggle("border-line", !isActive);
    btn.classList.toggle("text-muted", !isActive);
  });
}

// Event klik tombol filter kategori
categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.category;
    updateCategoryButtons();
    applyFilters();
  });
});

// Event input pencarian & dropdown urutkan
searchInput.addEventListener("input", (e) => {
  searchKeyword = e.target.value.trim().toLowerCase();
  applyFilters();
});

sortSelect.addEventListener("change", (e) => {
  sortOrder = e.target.value;
  applyFilters();
});

resetFilterBtn.addEventListener("click", () => {
  activeCategory = "Semua";
  searchKeyword = "";
  sortOrder = "default";
  searchInput.value = "";
  sortSelect.value = "default";
  updateCategoryButtons();
  applyFilters();
});

// Helper buka & tutup modal
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
});

["detailModal", "cartModal"].forEach((id) => {
  const el = document.getElementById(id);
  el.addEventListener("click", (e) => {
    if (e.target === el) closeModal(id);
  });
});

// Tampilkan toast singkat saat menambah ke keranjang
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add("hidden"), 2000);
}

// Tambah & render keranjang belanja
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  renderCart();
  showToast(`${product.nama} masuk keranjang!`);
}

function renderCart() {
  const cartItemsEl = document.getElementById("cartItems");
  const cartCountEl = document.getElementById("cartCount");
  const cartTotalEl = document.getElementById("cartTotal");

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalHarga = cart.reduce((sum, item) => sum + item.harga * item.qty, 0);

  cartCountEl.textContent = totalQty;
  cartTotalEl.textContent = formatRupiah(totalHarga);

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="text-sm text-muted text-center py-6">Keranjang masih kosong.</p>`;
    return;
  }

  cartItemsEl.innerHTML = "";
  cart.forEach((item) => {
    const row = document.createElement("div");
    row.className = "flex items-center justify-between gap-3 border border-line bg-bg p-3";
    row.innerHTML = `
      <div>
        <p class="font-display font-bold text-sm text-ink">${item.nama}</p>
        <p class="font-mono text-xs text-accent">${formatRupiah(item.harga)} x ${item.qty}</p>
      </div>
      <button type="button" data-remove-id="${item.id}" class="border border-line px-2.5 py-1 text-xs font-mono text-muted hover:border-accent hover:text-accent">
        Hapus
      </button>
    `;
    cartItemsEl.appendChild(row);
  });
}

// Delegasi event klik pada grid produk (Detail & + Cart)
productGrid.addEventListener("click", (e) => {
  const detailTrigger = e.target.closest("[data-detail-id]");
  const addTrigger = e.target.closest("[data-add-id]");

  if (addTrigger) {
    addToCart(Number(addTrigger.dataset.addId));
    return;
  }

  if (detailTrigger) {
    const id = Number(detailTrigger.dataset.detailId);
    const product = products.find((p) => p.id === id);
    if (!product) return;

    selectedProductId = product.id;
    document.getElementById("detailCategory").textContent = product.kategori;
    document.getElementById("detailName").textContent = product.nama;
    document.getElementById("detailImage").src = product.gambar;
    document.getElementById("detailPrice").textContent = formatRupiah(product.harga);
    document.getElementById("detailDesc").textContent = product.deskripsi;
    openModal("detailModal");
  }
});

// Event modal detail, hapus item cart, & checkout
document.getElementById("detailAddCartBtn").addEventListener("click", () => {
  if (selectedProductId) {
    addToCart(selectedProductId);
    closeModal("detailModal");
  }
});

document.getElementById("openCartBtn").addEventListener("click", () => {
  renderCart();
  openModal("cartModal");
});

document.getElementById("cartItems").addEventListener("click", (e) => {
  const removeBtn = e.target.closest("[data-remove-id]");
  if (!removeBtn) return;
  const id = Number(removeBtn.dataset.removeId);
  cart = cart.filter((item) => item.id !== id);
  renderCart();
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Keranjang masih kosong!");
    return;
  }
  cart = [];
  renderCart();
  closeModal("cartModal");
  showToast("Checkout berhasil! Terima kasih.");
});

// Render awal saat halaman dibuka
renderProducts(products);
renderCart();
