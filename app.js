/**
 * VALEN Contemporary Fashion Storefront
 * Interactive Architecture & State Management
 */

// ==========================================
// 1. PRODUCT CATALOG DATA
// ==========================================
const PRODUCTS = [
  {
    id: 'valen-01',
    name: 'Heavyweight Washed Charcoal Tee',
    category: 'men',
    subCategory: 'Tops & Tees',
    price: 1499,
    originalPrice: 1999,
    badge: 'Best Seller',
    image: 'assets/cat_men_portrait_1787527769314.jpg',
    secondaryImage: 'assets/new_vibes_banner_1787527915440.jpg',
    description: 'Constructed from 280 GSM luxury organic combed cotton with a bespoke vintage wash and boxy dropped-shoulder silhouette. Features ribbed neckline and subtle raw edge detailing.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['#2b2b2b', '#111111', '#e5e5e5'],
    isBestOf: true,
    rating: 4.9,
    reviewsCount: 128
  },
  {
    id: 'valen-02',
    name: 'Washed Graphic Heritage Tee',
    category: 'men',
    subCategory: 'Tops & Tees',
    price: 1699,
    originalPrice: 2199,
    badge: 'Trending',
    image: 'assets/hero-model.jpg',
    secondaryImage: 'assets/category-men.jpg',
    description: 'Archival tone-on-tone screen print on heavyweight distressed vintage cotton. Relaxed streetwear fit engineered for comfortable drape.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#595b5c', '#222222'],
    isBestOf: true,
    rating: 4.8,
    reviewsCount: 94
  },
  {
    id: 'valen-03',
    name: 'Pitch Black Essential Boxy Tee',
    category: 'men',
    subCategory: 'Tops & Tees',
    price: 1299,
    originalPrice: 1599,
    badge: 'Essential',
    image: 'assets/cat_men_portrait_1787527769314.jpg',
    secondaryImage: 'assets/category-men.jpg',
    description: 'Ultra-refined jet black compact jersey. Pre-shrunk for an enduring boxy structure that maintains its silhouette wash after wash.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['#0a0a0a', '#1e1e1e'],
    isBestOf: true,
    rating: 5.0,
    reviewsCount: 210
  },
  {
    id: 'valen-04',
    name: 'Raw Cotton Clean Studio Tee',
    category: 'men',
    subCategory: 'Tops & Tees',
    price: 1399,
    originalPrice: 1799,
    badge: 'New In',
    image: 'assets/category-kids.jpg',
    secondaryImage: 'assets/cat_women_portrait_1787527801948.jpg',
    description: 'Natural unbleached off-white jersey with an architectural wide collar and reinforced side seam stitching.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#f2f0eb', '#e2dfd7'],
    isBestOf: true,
    rating: 4.7,
    reviewsCount: 63
  },
  {
    id: 'valen-05',
    name: 'Oversized Wool Blend Trench Coat',
    category: 'men',
    subCategory: 'Outerwear',
    price: 6499,
    originalPrice: 7999,
    badge: 'Hero Piece',
    image: 'assets/hero-model.jpg',
    secondaryImage: 'assets/new-vibes-banner.jpg',
    description: 'The runway statement piece. Cut in an expansive silhouette with double-breasted button closures, storms flaps, and deep welt pockets.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#44474a', '#1a1a1a'],
    isBestOf: true,
    rating: 5.0,
    reviewsCount: 82
  },
  {
    id: 'valen-06',
    name: 'Minimalist Ivory Half-Zip Cardigan',
    category: 'women',
    subCategory: 'Knitwear',
    price: 3299,
    originalPrice: 4299,
    badge: 'Editorial Pick',
    image: 'assets/category-women.jpg',
    secondaryImage: 'assets/category-women.jpg',
    description: 'Spun from plush merino wool and organic cotton. Finished with custom brushed silver hardware and relaxed ribbed cuffs.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['#f7f4ed', '#4b3f36'],
    isBestOf: true,
    rating: 4.9,
    reviewsCount: 145
  },
  {
    id: 'valen-07',
    name: 'Contemporary Colorblock Crew Knit',
    category: 'kids',
    subCategory: 'Knitwear',
    price: 1899,
    originalPrice: 2499,
    badge: 'Junior Cool',
    image: 'assets/category-kids.jpg',
    secondaryImage: 'assets/category-kids.jpg',
    description: 'Designed for effortless mobility. Soft-touch hypoallergenic dual-tone knit sweater with relaxed dropped shoulders.',
    sizes: ['8-9Y', '10-11Y', '12-13Y', '14-15Y'],
    colors: ['#e4dfd5', '#2a2a2a'],
    isBestOf: true,
    rating: 4.8,
    reviewsCount: 52
  },
  {
    id: 'valen-08',
    name: 'Japanese Canvas Workwear Overshirt',
    category: 'men',
    subCategory: 'Outerwear',
    price: 3499,
    originalPrice: 4599,
    badge: 'New Season',
    image: 'assets/new-vibes-banner.jpg',
    secondaryImage: 'assets/category-men.jpg',
    description: 'Structured 12oz Japanese duck canvas overshirt with dual chest utility pockets and tonal matte buttons.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['#1c1c1e', '#3f423d'],
    isBestOf: true,
    rating: 4.9,
    reviewsCount: 77
  }
];

// ==========================================
// 2. STATE STORES
// ==========================================
const FREE_SHIPPING_THRESHOLD = 999;

let cart = JSON.parse(localStorage.getItem('valen_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('valen_wishlist') || '[]');
let currentCurrency = 'INR';
const currencyRates = {
  INR: { symbol: '₹', rate: 1 },
  USD: { symbol: '$', rate: 0.012 },
  EUR: { symbol: '€', rate: 0.011 },
  GBP: { symbol: '£', rate: 0.0095 }
};

// ==========================================
// 3. CURRENCY FORMATTER
// ==========================================
function formatPrice(amountInINR) {
  const current = currencyRates[currentCurrency] || currencyRates.INR;
  const converted = Math.round(amountInINR * current.rate);
  return `${current.symbol}${converted.toLocaleString()}`;
}

// ==========================================
// 4. CART OPERATIONS
// ==========================================
function saveCart() {
  localStorage.setItem('valen_cart', JSON.stringify(cart));
  updateCartUI();
}

function addToCart(productId, size = null, color = null) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const chosenSize = size || product.sizes[0];
  const chosenColor = color || product.colors[0];

  const existingItemIndex = cart.findIndex(
    item => item.id === productId && item.size === chosenSize && item.color === chosenColor
  );

  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: chosenSize,
      color: chosenColor,
      quantity: 1
    });
  }

  saveCart();
  showToast(`Added "${product.name}" to Bag`);
  openCartDrawer();
}

function updateCartQuantity(index, delta) {
  if (!cart[index]) return;
  cart[index].quantity += delta;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
    showToast('Item removed from Bag');
  }
  saveCart();
}

function removeCartItem(index) {
  if (!cart[index]) return;
  cart.splice(index, 1);
  saveCart();
  showToast('Item removed from Bag');
}

function updateCartUI() {
  const cartCountEl = document.getElementById('cart-count-badge');
  const cartIconBadge = document.getElementById('cart-icon-badge');
  const cartDrawerItems = document.getElementById('cart-items-container');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartTotalEl = document.getElementById('cart-total');
  const shippingProgressBar = document.getElementById('shipping-progress');
  const shippingThresholdText = document.getElementById('shipping-threshold-text');

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalINR = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cartCountEl) cartCountEl.textContent = `CART (${totalItems})`;
  
  if (cartIconBadge) {
    cartIconBadge.textContent = totalItems;
    cartIconBadge.style.display = totalItems > 0 ? 'flex' : 'none';
  }

  // Shipping progress
  if (shippingProgressBar && shippingThresholdText) {
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotalINR);
    const progressPercent = Math.min(100, Math.round((subtotalINR / FREE_SHIPPING_THRESHOLD) * 100));
    shippingProgressBar.style.width = `${progressPercent}%`;

    if (remaining === 0) {
      shippingThresholdText.innerHTML = `🎉 You unlocked <strong>FREE Express Delivery</strong>!`;
    } else {
      shippingThresholdText.innerHTML = `Add <strong>${formatPrice(remaining)}</strong> more to unlock <strong>FREE Express Delivery</strong>!`;
    }
  }

  // Subtotal & Total
  if (cartSubtotalEl) cartSubtotalEl.textContent = formatPrice(subtotalINR);
  if (cartTotalEl) cartTotalEl.textContent = formatPrice(subtotalINR);

  // Render items
  if (!cartDrawerItems) return;

  if (cart.length === 0) {
    cartDrawerItems.innerHTML = `
      <div class="empty-cart-message">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        <p style="font-weight: 700; font-family: var(--font-brand); text-transform: uppercase; margin-bottom: 0.4rem;">Your Bag is Empty</p>
        <p style="font-size: 0.8rem;">Explore our curated collection to start building your look.</p>
      </div>
    `;
    return;
  }

  cartDrawerItems.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <div class="cart-item-img">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="cart-item-info">
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-meta">Size: <strong>${item.size}</strong></div>
        <div class="cart-item-price">${formatPrice(item.price * item.quantity)}</div>
        <div class="cart-quantity-controls">
          <button class="qty-btn" onclick="updateCartQuantity(${index}, -1)" aria-label="Decrease quantity">−</button>
          <span class="qty-value">${item.quantity}</span>
          <button class="qty-btn" onclick="updateCartQuantity(${index}, 1)" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <button class="btn-remove-item" onclick="removeCartItem(${index})" aria-label="Remove item">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="3 6 5 6 21 6"></polyline>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        </svg>
      </button>
    </div>
  `).join('');
}

// ==========================================
// 5. WISHLIST OPERATIONS
// ==========================================
function saveWishlist() {
  localStorage.setItem('valen_wishlist', JSON.stringify(wishlist));
  updateWishlistUI();
}

function toggleWishlist(productId) {
  const index = wishlist.indexOf(productId);
  const product = PRODUCTS.find(p => p.id === productId);

  if (index > -1) {
    wishlist.splice(index, 1);
    showToast(`Removed from Wishlist`);
  } else {
    wishlist.push(productId);
    showToast(`Saved "${product ? product.name : 'Item'}" to Wishlist`);
  }

  saveWishlist();
  renderProducts();
}

function updateWishlistUI() {
  const wishlistCountEl = document.getElementById('wishlist-count-badge');
  const wishlistDotBadge = document.getElementById('wishlist-dot-badge');
  if (wishlistCountEl) {
    wishlistCountEl.textContent = `WISHLIST (${wishlist.length})`;
  }
  if (wishlistDotBadge) {
    wishlistDotBadge.textContent = wishlist.length;
    wishlistDotBadge.style.display = wishlist.length > 0 ? 'flex' : 'none';
  }
}

// ==========================================
// 6. PRODUCT GRID RENDERING & FILTERING
// ==========================================
let activeFilter = 'all';

function setFilter(category, buttonEl) {
  activeFilter = category;
  document.querySelectorAll('.filter-pill').forEach(btn => btn.classList.remove('active'));
  if (buttonEl && buttonEl.classList) {
    buttonEl.classList.add('active');
  } else {
    const matchingBtn = document.querySelector(`.filter-pill[data-filter="${category}"]`);
    if (matchingBtn) matchingBtn.classList.add('active');
  }
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById('product-grid-container');
  if (!grid) return;

  const filtered = PRODUCTS.filter(product => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'men') return product.category === 'men';
    if (activeFilter === 'women') return product.category === 'women';
    if (activeFilter === 'kids') return product.category === 'kids';
    if (activeFilter === 'tops') return product.subCategory === 'Tops & Tees';
    if (activeFilter === 'outerwear') return product.subCategory === 'Outerwear' || product.subCategory === 'Knitwear';
    return true;
  });

  grid.innerHTML = filtered.map(product => {
    const isWishlisted = wishlist.includes(product.id);
    return `
      <article class="product-card" data-id="${product.id}">
        <div class="product-media" onclick="openQuickView('${product.id}')">
          ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
          <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="event.stopPropagation(); toggleWishlist('${product.id}')" aria-label="Add to wishlist">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          <div class="product-overlay-actions">
            <button class="btn-quick-add" onclick="event.stopPropagation(); addToCart('${product.id}')">Quick Add</button>
            <button class="btn-quick-view" onclick="event.stopPropagation(); openQuickView('${product.id}')" aria-label="Quick View">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            </button>
          </div>
        </div>
        <div class="product-details" onclick="openQuickView('${product.id}')">
          <span class="product-category">${product.subCategory}</span>
          <h3 class="product-name">${product.name}</h3>
          <div class="product-price-row">
            <span class="product-price">${formatPrice(product.price)}</span>
            ${product.originalPrice ? `<span class="product-old-price">${formatPrice(product.originalPrice)}</span>` : ''}
          </div>
          <div class="color-swatches">
            ${product.colors.map(color => `<span class="color-swatch" style="background-color: ${color};"></span>`).join('')}
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// ==========================================
// 7. QUICK VIEW MODAL
// ==========================================
let selectedQuickViewSize = null;

function openQuickView(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  selectedQuickViewSize = product.sizes[0];

  const modalContainer = document.getElementById('quickview-modal-container');
  if (!modalContainer) return;

  modalContainer.innerHTML = `
    <div class="modal-card">
      <button class="btn-close-modal" onclick="closeQuickView()" aria-label="Close modal">✕</button>
      <div class="modal-media">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="modal-content">
        <span class="modal-tag">${product.badge || product.category}</span>
        <h2 class="modal-title">${product.name}</h2>
        <div class="modal-price">${formatPrice(product.price)}</div>
        <p class="modal-description">${product.description}</p>
        
        <div class="size-selector-wrap">
          <div class="size-selector-title">
            <span>Select Size</span>
            <span style="color: var(--text-muted); cursor: pointer; text-decoration: underline;" onclick="showToast('Oversized aesthetic: standard sizing provides intended relaxed drape')">Size Guide</span>
          </div>
          <div class="size-options">
            ${product.sizes.map((s, idx) => `
              <button class="size-pill ${idx === 0 ? 'active' : ''}" onclick="selectModalSize(this, '${s}')">${s}</button>
            `).join('')}
          </div>
        </div>

        <div class="modal-actions">
          <button class="btn-primary" style="flex: 1;" onclick="addToCart('${product.id}', selectedQuickViewSize); closeQuickView();">
            Add to Bag
          </button>
          <button class="btn-primary" style="background: var(--bg-surface); color: var(--text-main); border: 1px solid var(--border-medium);" onclick="toggleWishlist('${product.id}')">
            Wishlist
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('quickview-backdrop').classList.add('open');
}

function selectModalSize(btnEl, size) {
  selectedQuickViewSize = size;
  document.querySelectorAll('.size-options .size-pill').forEach(b => b.classList.remove('active'));
  btnEl.classList.add('active');
}

function closeQuickView() {
  const backdrop = document.getElementById('quickview-backdrop');
  if (backdrop) backdrop.classList.remove('open');
}

// ==========================================
// 8. DRAWER & MODAL CONTROLLERS
// ==========================================
function openMobileMenu() {
  document.getElementById('mobile-nav-backdrop')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  document.getElementById('mobile-nav-backdrop')?.classList.remove('open');
  document.body.style.overflow = '';
}

function openCartDrawer() {
  document.getElementById('cart-drawer-backdrop')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
  document.getElementById('cart-drawer-backdrop')?.classList.remove('open');
  document.body.style.overflow = '';
}

function openSearchOverlay() {
  document.getElementById('search-overlay')?.classList.add('open');
  setTimeout(() => {
    document.getElementById('search-input-field')?.focus();
  }, 100);
}

function closeSearchOverlay() {
  document.getElementById('search-overlay')?.classList.remove('open');
}

function updateMobileCurr(btn) {
  document.querySelectorAll('.mobile-curr-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
}

function handleSearchInput(e) {
  const query = e.target.value.toLowerCase().trim();
  if (!query) {
    renderSearchResults([]);
    return;
  }
  const results = PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(query) || 
    p.category.toLowerCase().includes(query) || 
    p.subCategory.toLowerCase().includes(query)
  );
  renderSearchResults(results);
}

function renderSearchResults(results) {
  const resultsContainer = document.getElementById('search-results-grid');
  if (!resultsContainer) return;

  if (results.length === 0) {
    resultsContainer.innerHTML = `<p style="color: var(--text-muted); font-size: 0.85rem; padding: 1.5rem 0;">No matching products found. Try "Tee", "Trench", or "Overshirt".</p>`;
    return;
  }

  resultsContainer.innerHTML = results.map(product => `
    <div style="display: flex; gap: 1rem; align-items: center; padding: 0.75rem 0; border-bottom: 1px solid var(--border-light); cursor: pointer;" onclick="closeSearchOverlay(); openQuickView('${product.id}')">
      <img src="${product.image}" style="width: 50px; height: 60px; object-fit: cover; border-radius: 2px;">
      <div>
        <div style="font-family: var(--font-brand); font-weight: 700; font-size: 0.9rem;">${product.name}</div>
        <div style="font-size: 0.8rem; color: var(--text-muted);">${formatPrice(product.price)}</div>
      </div>
    </div>
  `).join('');
}

// ==========================================
// 9. TOAST SYSTEM
// ==========================================
function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Trigger animation
  setTimeout(() => toast.classList.add('show'), 50);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// ==========================================
// 10. NEWSLETTER & INITIALIZATION
// ==========================================
function handleNewsletter(e) {
  e.preventDefault();
  const input = document.getElementById('newsletter-email');
  if (input && input.value) {
    showToast(`Welcome to VALEN. 15% discount code: VALEN15`);
    input.value = '';
  }
}

function handleCurrencyChange(select) {
  currentCurrency = select.value;
  updateCartUI();
  renderProducts();
  showToast(`Currency updated to ${currentCurrency}`);
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// Scroll Handling: Header elevation & Scroll-to-top visibility
window.addEventListener('scroll', () => {
  const header = document.querySelector('.site-header');
  const scrollTopBtn = document.getElementById('scroll-to-top');

  if (header) {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  if (scrollTopBtn) {
    if (window.scrollY > 300) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }
});

// Close with Escape key
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMobileMenu();
    closeCartDrawer();
    closeQuickView();
    closeSearchOverlay();
  }
});

// Initialization
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartUI();
  updateWishlistUI();
});
