// State data produk dari database MariaDB via PHP API
let products = [];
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
const checkoutBtn = document.getElementById("checkoutBtn");

// Format angka ke mata uang Rupiah
function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(angka);
}

// 1. Ambil daftar produk dari backend PHP API
async function loadProducts() {
  try {
    const response = await fetch("./api/products.php");
    const data = await response.json();

    if (!response.ok || !data.ok) {
      throw new Error(data.error || "Gagal memuat produk dari server.");
    }

    products = data.products;
    applyFilters();
  } catch (error) {
    productCounter.textContent = "Gagal terhubung ke API";
    productGrid.innerHTML = `
      <div class="col-span-full border border-line bg-surface p-8 text-center">
        <p class="font-mono text-xs text-accent uppercase mb-2">Koneksi API Gagal</p>
        <p class="text-sm text-muted">${error.message}</p>
        <p class="font-mono text-xs text-muted mt-2">Pastikan halaman dibuka lewat web server PHP (EnvKit / Laragon / php -S) dan database ecommerce_db sudah berjalan.</p>
      </div>
    `;
  }
}

// 2. Render daftar produk ke halaman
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
    const outOfStock = product.stok <= 0;
    const card = document.createElement("article");
    card.className =
      "group bg-surface border border-line flex flex-col transition-[border-color,box-shadow,transform] duration-200 hover:border-accent hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[6px_6px_0_#d4ff00]";

    card.innerHTML = `
      <div class="relative overflow-hidden border-b border-line bg-bg cursor-pointer" data-detail-id="${product.id}">
        <span class="absolute top-3 left-3 z-10 bg-accent text-bg font-mono text-[11px] font-bold uppercase px-2.5 py-1">
          ${product.kategori}
        </span>
        <span class="absolute top-3 right-3 z-10 bg-bg/90 border border-line text-ink font-mono text-[11px] uppercase px-2 py-1">
          ${outOfStock ? "Habis" : `Stok: ${product.stok}`}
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
            ${outOfStock ? "disabled" : ""}
            class="flex-1 font-mono text-xs font-bold uppercase tracking-wider py-2.5 transition-colors ${
              outOfStock
                ? "bg-line text-muted cursor-not-allowed"
                : "bg-accent text-bg hover:bg-ink"
            }"
          >
            ${outOfStock ? "Stok Habis" : "+ Cart"}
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

categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.category;
    updateCategoryButtons();
    applyFilters();
  });
});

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

// Tampilkan toast singkat
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add("hidden"), 2500);
}

// Tambah & render keranjang belanja (cek batas stok dari database)
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  if (product.stok <= 0) {
    showToast(`Stok ${product.nama} habis!`);
    return;
  }

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    if (existing.qty >= product.stok) {
      showToast(`Maksimal stok ${product.nama} (${product.stok}) tercapai!`);
      return;
    }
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
    document.getElementById("detailStock").textContent =
      product.stok > 0 ? `Stok: ${product.stok}` : "Stok Habis";
    document.getElementById("detailDesc").textContent = product.deskripsi;

    const detailBtn = document.getElementById("detailAddCartBtn");
    detailBtn.disabled = product.stok <= 0;
    detailBtn.classList.toggle("opacity-50", product.stok <= 0);
    detailBtn.classList.toggle("cursor-not-allowed", product.stok <= 0);

    openModal("detailModal");
  }
});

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

// Checkout ke database via PHP API
checkoutBtn.addEventListener("click", async () => {
  if (cart.length === 0) {
    showToast("Keranjang masih kosong!");
    return;
  }

  checkoutBtn.disabled = true;
  checkoutBtn.textContent = "Memproses...";

  try {
    const response = await fetch("./api/checkout.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: cart.map((item) => ({ id: item.id, qty: item.qty }))
      })
    });

    const data = await response.json();
    if (!response.ok || !data.ok) {
      throw new Error(data.error || "Checkout gagal.");
    }

    cart = [];
    renderCart();
    closeModal("cartModal");
    showToast(data.message);
    await loadProducts();
  } catch (error) {
    showToast(error.message);
  } finally {
    checkoutBtn.disabled = false;
    checkoutBtn.textContent = "Checkout Sekarang";
  }
});

// Muat produk dari database saat halaman dibuka
loadProducts();
renderCart();
