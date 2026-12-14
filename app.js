// ============================================================================
// INTERACTIVE CONTROLLER — Carousels, Quick-Add, Wholesale Bag, SPA Navigation
// ============================================================================

(() => {
  const state = {
    heroIndex: 0,
    uniqueIndex: 0,
    cart: [], // { productId, qty, color, size }
    cardQuantities: {}, // productId -> number of seri/units
    cardColors: {},     // productId -> selected color name
    cardSizes: {},      // productId -> selected size
    currentView: 'home',
    currentSubFilter: 'All',
    modalProductId: null,
    modalColor: '',
    modalSize: '',
    modalQty: 1,
    modalPhotoMode: 'front'
  };

  // DOM refs
  const navbar = document.getElementById('navbar');
  const homeView = document.getElementById('homeView');
  const subpageView = document.getElementById('subpageView');
  const navLinks = document.querySelectorAll('.nav-link');

  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const searchWrap = document.getElementById('navSearchWrap');
  const searchToggleBtn = document.getElementById('searchToggleBtn');
  const searchInput = document.getElementById('navSearchInput');

  const cartBadge = document.getElementById('cartBadge');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartItemsEl = document.getElementById('cartItems');
  const cartTotalSummary = document.getElementById('cartTotalSummary');

  const waFabBtn = document.getElementById('waFabBtn');
  const waPanel = document.getElementById('waPanel');
  const waCloseBtn = document.getElementById('waCloseBtn');
  const waNextBtn = document.getElementById('waNextBtn');

  const toastEl = document.getElementById('toast');
  const productModalBackdrop = document.getElementById('productModalBackdrop');
  const productModal = document.getElementById('productModal');
  const productModalContent = document.getElementById('productModalContent');
  let toastTimer = null;

  // ==========================================================================
  // Helpers
  // ==========================================================================
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2500);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function updateNavbarAppearance() {
    if (state.currentView !== 'home' || window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  // ==========================================================================
  // 1. Hero Carousel (5 Slides)
  // ==========================================================================
  const heroSlides = Array.from(document.querySelectorAll('#heroSlides .hero-slide'));
  const heroDotsWrap = document.getElementById('heroDots');
  let heroTimer = null;

  function renderHeroDots() {
    heroDotsWrap.innerHTML = heroSlides
      .map((_, i) => `<button type="button" class="hero-dot ${i === state.heroIndex ? 'active' : ''}" aria-label="Slide ${i + 1}" data-hero-dot="${i}"></button>`)
      .join('');
    heroDotsWrap.querySelectorAll('[data-hero-dot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        goToHero(Number(btn.dataset.heroDot));
        restartHeroAuto();
      });
    });
  }

  function goToHero(idx) {
    state.heroIndex = (idx + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((s, i) => s.classList.toggle('active', i === state.heroIndex));
    renderHeroDots();
  }

  function restartHeroAuto() {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => goToHero(state.heroIndex + 1), 5500);
  }

  document.getElementById('heroPrevBtn').addEventListener('click', () => {
    goToHero(state.heroIndex - 1);
    restartHeroAuto();
  });
  document.getElementById('heroNextBtn').addEventListener('click', () => {
    goToHero(state.heroIndex + 1);
    restartHeroAuto();
  });
  renderHeroDots();
  restartHeroAuto();

  // ==========================================================================
  // 2. Storytelling 7-Slide Carousel ("Unique Carousel")
  // ==========================================================================
  const uniqueSlides = Array.from(document.querySelectorAll('#uniqueSlides .unique-slide'));
  const uniquePrevBtn = document.getElementById('uniquePrevBtn');
  const uniqueNextBtn = document.getElementById('uniqueNextBtn');
  const uniqueProgress = document.getElementById('uniqueProgress');

  function updateUniqueCarousel(idx) {
    state.uniqueIndex = Math.max(0, Math.min(uniqueSlides.length - 1, idx));
    uniqueSlides.forEach((s, i) => s.classList.toggle('active', i === state.uniqueIndex));
    uniquePrevBtn.classList.toggle('hidden', state.uniqueIndex === 0);
    uniqueNextBtn.querySelector('.unique-nav-label').textContent =
      state.uniqueIndex === uniqueSlides.length - 1 ? 'Start Over' : 'Read More';

    uniqueProgress.innerHTML = uniqueSlides
      .map((_, i) => `<button type="button" class="unique-dot ${i === state.uniqueIndex ? 'active' : ''}" aria-label="Story slide ${i + 1}" data-unique-dot="${i}"></button>`)
      .join('');
    uniqueProgress.querySelectorAll('[data-unique-dot]').forEach((btn) => {
      btn.addEventListener('click', () => updateUniqueCarousel(Number(btn.dataset.uniqueDot)));
    });
  }

  uniquePrevBtn.addEventListener('click', () => updateUniqueCarousel(state.uniqueIndex - 1));
  uniqueNextBtn.addEventListener('click', () => {
    const next = state.uniqueIndex === uniqueSlides.length - 1 ? 0 : state.uniqueIndex + 1;
    updateUniqueCarousel(next);
  });
  updateUniqueCarousel(0);

  // ==========================================================================
  // 3. Product Card Renderer
  // ==========================================================================
  function formatRupiah(num) {
    return 'Rp ' + Number(num).toLocaleString('id-ID');
  }

  function buildProductCardHtml(product) {
    const qty = state.cardQuantities[product.id] || 1;
    const hasColors = product.colors && product.colors.length > 0;
    const selectedColor = state.cardColors[product.id] || (hasColors ? product.colors[0].name : '');
    const selectedColorObj = hasColors ? product.colors.find((c) => c.name === selectedColor) || product.colors[0] : null;
    const activeFrontPhoto = (selectedColorObj && selectedColorObj.photo) ? selectedColorObj.photo : product.photoFront;

    const hasRealSinglePhoto = Boolean(activeFrontPhoto && !product.photoHover);
    const mediaClass = hasRealSinglePhoto ? 'product-media--single' : 'product-media--swap';

    const frontMedia = activeFrontPhoto
      ? `<img src="${escapeHtml(activeFrontPhoto)}" alt="${escapeHtml(product.name)}${selectedColor ? ` - ${escapeHtml(selectedColor)}` : ''}" style="width:100%;height:100%;object-fit:cover;" />`
      : `<div class="photo-placeholder">
           <div class="placeholder-label">Foto Produk<br/>4:5</div>
           <div class="placeholder-sub">#${escapeHtml(product.sku)}</div>
         </div>`;

    const hoverMedia = product.photoHover
      ? `<img src="${escapeHtml(product.photoHover)}" alt="${escapeHtml(product.name)} detail" style="width:100%;height:100%;object-fit:cover;" />`
      : hasRealSinglePhoto
        ? ''
        : `<div class="photo-placeholder photo-placeholder--hover">
           <div class="placeholder-label">Foto Detail / Belakang<br/>(Saat Hover)</div>
         </div>`;

    const swatchesHtml = hasColors
      ? `<div class="product-swatches">
           ${product.colors
        .map(
          (c) => `<button type="button"
                 class="swatch-dot ${selectedColor === c.name ? 'selected' : ''}"
                 style="background-color:${c.hex}"
                 title="${escapeHtml(c.name)}"
                 data-swatch-prod="${product.id}"
                 data-swatch-name="${escapeHtml(c.name)}"></button>`
        )
        .join('')}
           <span style="font-size:11px;color:var(--text-muted);margin-left:4px;">${escapeHtml(selectedColor)}</span>
         </div>`
      : '';

    const priceHtml = product.price
      ? `<div class="product-price-cta">${formatRupiah(product.price)}</div>`
      : `<button type="button" class="product-price-cta" data-wa-product="${product.id}" style="text-align:left">
           Tanya Harga via WhatsApp
         </button>`;

    const quickAddLabel = product.soldOut ? 'SOLD OUT' : 'ADD TO BAG &rarr;';

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-media ${mediaClass}" data-open-product="${product.id}">
          <div class="product-img-primary">${frontMedia}</div>
          ${hoverMedia ? `<div class="product-img-secondary">${hoverMedia}</div>` : ''}

          <span class="product-seri-badge">${escapeHtml(product.badgeLabel || 'Ready Stock')}</span>
          ${product.soldOut ? '<div class="product-soldout-overlay">Sold Out</div>' : ''}

          <div class="quick-add-box">
            <div class="quick-add-controls">
              <div class="quick-add-size">
                <span class="qa-label">SIZE</span>
                <span class="qa-val">${escapeHtml(product.sizeLabel)}</span>
              </div>
              <div class="quick-add-qty">
                <button type="button" class="qty-circle-btn" data-qty-delta="-1" data-prod="${product.id}" aria-label="Decrease quantity">&minus;</button>
                <div style="text-align:center">
                  <span class="qa-label">QTY</span>
                  <span class="qa-val" data-qty-display="${product.id}">${qty} pcs</span>
                </div>
                <button type="button" class="qty-circle-btn" data-qty-delta="1" data-prod="${product.id}" aria-label="Increase quantity">+</button>
              </div>
            </div>
            <button type="button" class="quick-add-submit" data-quick-add="${product.id}" ${product.soldOut ? 'disabled' : ''}>
              ${quickAddLabel}
            </button>
          </div>

          <button type="button" class="mobile-card-cart" data-mobile-add="${product.id}" aria-label="Add to bag" ${product.soldOut ? 'disabled' : ''}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M6 7h12l-1 13H7L6 7z"></path>
              <path d="M9 7a3 3 0 0 1 6 0"></path>
            </svg>
          </button>
        </div>

        <div class="product-info">
          <div class="product-name" data-open-product="${product.id}">${escapeHtml(product.name)}</div>
          <div class="product-sku">${escapeHtml(product.sizeLabel)}${product.material ? ` &bull; ${escapeHtml(product.material)}` : ''}</div>
          ${priceHtml}
          ${swatchesHtml}
          <button type="button" class="product-detail-trigger" data-open-product="${product.id}">
            Lihat Detail &amp; Pilih Warna &rarr;
          </button>
        </div>
      </article>
    `;
  }

  function renderCarousel(trackId, list) {
    const track = document.getElementById(trackId);
    if (!track) return;
    track.innerHTML = list.map((p) => `<div class="carousel-item">${buildProductCardHtml(p)}</div>`).join('');
  }

  function refreshAllProductViews() {
    renderCarousel('topsTrack', PRODUCTS);
    renderCarousel('trousersTrack', PRODUCTS.filter((p) => p.section === 'knitwear'));
    if (state.currentView !== 'home' && ['product', 'search'].includes(state.currentView)) {
      renderCatalogSubpage(state.currentView, state.currentSubFilter, searchInput.value.trim());
    }
  }

  // ==========================================================================
  // 3b. Product Detail Modal (Pilih Warna & Detail Produk)
  // ==========================================================================
  function renderProductModal() {
    const prod = PRODUCTS.find((p) => p.id === state.modalProductId);
    if (!prod) return;

    const colors = prod.colors || [];
    const selectedColorObj = colors.find((c) => c.name === state.modalColor) || colors[0] || null;
    const selectedColorName = selectedColorObj ? selectedColorObj.name : '';
    const hasCollectionPhoto = Boolean(prod.photoCollection);
    const colorPhoto = (selectedColorObj && selectedColorObj.photo) ? selectedColorObj.photo : prod.photoFront;

    let mainImageSrc = colorPhoto;
    if (state.modalPhotoMode === 'collection' && hasCollectionPhoto) {
      mainImageSrc = prod.photoCollection;
    }

    const colorNoteText = selectedColorObj && selectedColorObj.photo
      ? `Menampilkan model warna <strong>${escapeHtml(selectedColorName)}</strong>.`
      : `Warna dipilih: <strong>${escapeHtml(selectedColorName)}</strong> &bull; Foto model khusus warna ini menyusul.`;

    const thumbsHtml = hasCollectionPhoto
      ? `<div class="product-modal-thumbs">
           <button type="button" class="product-modal-thumb ${state.modalPhotoMode !== 'collection' ? 'active' : ''}" data-modal-photo="front">
             <img src="${escapeHtml(colorPhoto)}" alt="${escapeHtml(prod.name)}" />
             <span class="product-modal-thumb-label">${selectedColorObj && selectedColorObj.photo ? `Model: ${escapeHtml(selectedColorName)}` : 'Foto Produk'}</span>
           </button>
           <button type="button" class="product-modal-thumb ${state.modalPhotoMode === 'collection' ? 'active' : ''}" data-modal-photo="collection">
             <img src="${escapeHtml(prod.photoCollection)}" alt="${escapeHtml(prod.name)} Semua Warna" />
             <span class="product-modal-thumb-label">Foto Koleksi Warna</span>
           </button>
         </div>`
      : '';

    const colorButtonsHtml = colors.length > 0
      ? colors.map(
        (c) => `<button type="button"
                    class="color-option-btn ${selectedColorName === c.name ? 'selected' : ''}"
                    data-modal-color="${escapeHtml(c.name)}">
                    <span class="color-option-dot" style="background-color:${c.hex}"></span>
                    <span>${escapeHtml(c.name)}</span>
                  </button>`
      ).join('')
      : '<p style="font-size:13px;color:var(--text-muted);">Satu varian warna standar.</p>';

    const sizes = prod.sizes || [];
    const selectedSize = sizes.length > 0 ? (sizes.includes(state.modalSize) ? state.modalSize : sizes[0]) : '';
    const sizeSelectorHtml = sizes.length > 0
      ? `<div class="product-modal-section-label">
           Pilih Ukuran: <span>${escapeHtml(selectedSize)}</span>
         </div>
         <div class="product-modal-colors" style="margin-bottom:18px;">
           ${sizes.map(
        (sz) => `<button type="button"
                       class="color-option-btn ${selectedSize === sz ? 'selected' : ''}"
                       data-modal-size="${escapeHtml(sz)}">
                       <span>${escapeHtml(sz)}</span>
                     </button>`
      ).join('')}
         </div>`
      : '';

    const priceDisplay = prod.price ? formatRupiah(prod.price) : 'Hubungi Admin via WhatsApp';

    productModalContent.innerHTML = `
      <button type="button" class="product-modal-close" id="closeProductModalBtn" aria-label="Tutup detail produk">&times;</button>
      <div class="product-modal-grid">
        <div class="product-modal-gallery">
          <div class="product-modal-main-img">
            <img src="${escapeHtml(mainImageSrc)}" alt="${escapeHtml(prod.name)}" />
            ${selectedColorObj ? `
              <div class="product-modal-color-banner">
                <span class="product-modal-color-chip" style="background-color:${selectedColorObj.hex}"></span>
                <span>${colorNoteText}</span>
              </div>
            ` : ''}
          </div>
          ${thumbsHtml}
        </div>

        <div class="product-modal-info">
          <div class="product-modal-meta-top">
            <span class="product-modal-sku">#${escapeHtml(prod.sku)}</span>
            <span class="product-modal-badge">${escapeHtml(prod.badgeLabel || 'Ready Stock')}</span>
          </div>
          <h2 id="productModalTitle" class="product-modal-title">${escapeHtml(prod.name)}</h2>
          <div class="product-modal-price">${priceDisplay}</div>

          <div class="product-modal-specs">
            <span class="product-modal-spec-pill">${escapeHtml(prod.sizeLabel)}</span>
            ${prod.material ? `<span class="product-modal-spec-pill">Bahan: ${escapeHtml(prod.material)}</span>` : ''}
            <span class="product-modal-spec-pill">${escapeHtml(prod.subCategory)}</span>
          </div>

          ${prod.description ? `<p class="product-modal-desc">${escapeHtml(prod.description)}</p>` : ''}

          ${sizeSelectorHtml}

          <div class="product-modal-section-label">
            Pilih Warna: <span>${escapeHtml(selectedColorName || '-')}</span>
          </div>
          <div class="product-modal-colors" style="margin-bottom:18px;">
            ${colorButtonsHtml}
          </div>
          ${selectedColorObj && !selectedColorObj.photo ? `
            <div class="color-pending-note">
              Foto model khusus warna <strong>${escapeHtml(selectedColorName)}</strong> akan segera menyusul.${hasCollectionPhoto ? ' Anda dapat melihat referensi warna ini pada tab <strong>Foto Koleksi Warna</strong>.' : ''}
            </div>
          ` : ''}

          <div class="product-modal-qty-row">
            <span class="product-modal-section-label" style="margin-bottom:0;">Jumlah:</span>
            <div class="product-modal-qty-box">
              <button type="button" class="qty-circle-btn" data-modal-qty="-1" aria-label="Kurangi jumlah">&minus;</button>
              <strong style="font-size:14px;min-width:48px;text-align:center;">${state.modalQty} pcs</strong>
              <button type="button" class="qty-circle-btn" data-modal-qty="1" aria-label="Tambah jumlah">+</button>
            </div>
          </div>

          <div class="product-modal-actions">
            <button type="button" class="modal-btn-primary" id="modalAddToBagBtn" ${prod.soldOut ? 'disabled' : ''}>
              ${prod.soldOut ? 'Sold Out' : 'Add To Bag'}
            </button>
            <button type="button" class="modal-btn-outline" id="modalWaOrderBtn">
              Order via WhatsApp
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function openProductModal(productId) {
    const prod = PRODUCTS.find((p) => p.id === productId);
    if (!prod) return;

    state.modalProductId = prod.id;
    state.modalColor = state.cardColors[prod.id] || (prod.colors && prod.colors[0] ? prod.colors[0].name : '');
    state.modalSize = state.cardSizes[prod.id] || (prod.sizes && prod.sizes[0] ? prod.sizes[0] : '');
    state.modalQty = state.cardQuantities[prod.id] || 1;
    state.modalPhotoMode = 'front';

    renderProductModal();
    productModalBackdrop.classList.add('open');
    productModal.classList.add('open');
    productModalBackdrop.setAttribute('aria-hidden', 'false');
    productModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProductModal() {
    productModalBackdrop.classList.remove('open');
    productModal.classList.remove('open');
    productModalBackdrop.setAttribute('aria-hidden', 'true');
    productModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  productModalBackdrop.addEventListener('click', closeProductModal);
  productModal.addEventListener('click', (e) => {
    if (e.target === productModal) {
      closeProductModal();
      return;
    }
    if (e.target.closest('#closeProductModalBtn')) {
      closeProductModal();
      return;
    }
    const colorBtn = e.target.closest('[data-modal-color]');
    if (colorBtn) {
      state.modalColor = colorBtn.dataset.modalColor;
      state.modalPhotoMode = 'front';
      if (state.modalProductId) {
        state.cardColors[state.modalProductId] = state.modalColor;
        refreshAllProductViews();
      }
      renderProductModal();
      return;
    }
    const sizeBtn = e.target.closest('[data-modal-size]');
    if (sizeBtn) {
      state.modalSize = sizeBtn.dataset.modalSize;
      if (state.modalProductId) {
        state.cardSizes[state.modalProductId] = state.modalSize;
      }
      renderProductModal();
      return;
    }
    const photoBtn = e.target.closest('[data-modal-photo]');
    if (photoBtn) {
      state.modalPhotoMode = photoBtn.dataset.modalPhoto;
      renderProductModal();
      return;
    }
    const qtyBtn = e.target.closest('[data-modal-qty]');
    if (qtyBtn) {
      state.modalQty = Math.max(1, state.modalQty + Number(qtyBtn.dataset.modalQty));
      if (state.modalProductId) {
        state.cardQuantities[state.modalProductId] = state.modalQty;
        refreshAllProductViews();
      }
      renderProductModal();
      return;
    }
    if (e.target.closest('#modalAddToBagBtn')) {
      const prod = PRODUCTS.find((p) => p.id === state.modalProductId);
      if (!prod || prod.soldOut) return;
      addToCart(prod, state.modalQty, state.modalColor || null, state.modalSize || null);
      closeProductModal();
      return;
    }
    if (e.target.closest('#modalWaOrderBtn')) {
      const prod = PRODUCTS.find((p) => p.id === state.modalProductId);
      if (!prod) return;
      const colorText = state.modalColor ? `, Warna: ${state.modalColor}` : '';
      const sizeText = state.modalSize ? `Size: ${state.modalSize}` : prod.sizeLabel;
      const msg = encodeURIComponent(
        `Halo admin ${BRAND_CONFIG.brandName}, saya tertarik dengan produk ${prod.name} (${sizeText}${colorText}, Jumlah: ${state.modalQty} pcs). Apakah stoknya tersedia?`
      );
      window.open(`https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${msg}`, '_blank');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && productModal.classList.contains('open')) {
      closeProductModal();
    }
  });

  // Horizontal carousel arrow scrolling
  document.querySelectorAll('[data-carousel-prev], [data-carousel-next]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const trackId = btn.dataset.carouselPrev || btn.dataset.carouselNext;
      const track = document.getElementById(trackId);
      const viewport = track.parentElement;
      const dir = btn.dataset.carouselPrev ? -1 : 1;
      viewport.scrollBy({ left: dir * Math.max(viewport.clientWidth * 0.75, 280), behavior: 'smooth' });
    });
  });

  // Delegated product card events (Quantity, Swatch, Quick Add, WA Price Inquiry)
  document.addEventListener('click', (e) => {
    const deltaBtn = e.target.closest('[data-qty-delta]');
    if (deltaBtn) {
      const id = deltaBtn.dataset.prod;
      const delta = Number(deltaBtn.dataset.qtyDelta);
      const curr = state.cardQuantities[id] || 1;
      state.cardQuantities[id] = Math.max(1, curr + delta);
      refreshAllProductViews();
      return;
    }

    const swatchBtn = e.target.closest('[data-swatch-prod]');
    if (swatchBtn) {
      const id = swatchBtn.dataset.swatchProd;
      state.cardColors[id] = swatchBtn.dataset.swatchName;
      refreshAllProductViews();
      return;
    }

    const addBtn = e.target.closest('[data-quick-add], [data-mobile-add]');
    if (addBtn) {
      const id = addBtn.dataset.quickAdd || addBtn.dataset.mobileAdd;
      const prod = PRODUCTS.find((p) => p.id === id);
      if (!prod || prod.soldOut) return;
      if (prod.colors.length > 0 && !state.cardColors[id]) {
        state.cardColors[id] = prod.colors[0].name;
      }
      const qty = state.cardQuantities[id] || 1;
      const color = state.cardColors[id] || null;
      const size = prod.sizes && prod.sizes.length > 0 ? (state.cardSizes[id] || prod.sizes[0]) : null;
      addToCart(prod, qty, color, size);
      return;
    }

    const waProdBtn = e.target.closest('[data-wa-product]');
    if (waProdBtn) {
      const prod = PRODUCTS.find((p) => p.id === waProdBtn.dataset.waProduct);
      if (prod) {
        const msg = encodeURIComponent(`Halo admin ${BRAND_CONFIG.brandName}, saya ingin tanya harga & stok untuk produk ${prod.name} (${prod.sizeLabel}).`);
        window.open(`https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${msg}`, '_blank');
      }
      return;
    }

    const openProdBtn = e.target.closest('[data-open-product]');
    if (openProdBtn) {
      e.preventDefault();
      openProductModal(openProdBtn.dataset.openProduct);
    }
  });

  // ==========================================================================
  // 4. Shopping Bag / Cart Drawer (E-Commerce Retail)
  // ==========================================================================
  function addToCart(product, qty, color, size = null) {
    const existing = state.cart.find(
      (item) => item.productId === product.id && item.color === color && (item.size || null) === size
    );
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ productId: product.id, qty, color, size });
    }
    renderCart();
    showToast(`${product.name} (${qty} pcs) masuk ke Shopping Bag`);
  }

  function renderCart() {
    let totalPcs = 0;
    let totalPrice = 0;
    let hasUnpriced = false;

    if (state.cart.length === 0) {
      cartItemsEl.innerHTML = `
        <div style="text-align:center;padding:48px 12px;color:var(--text-muted);">
          <p style="font-family:var(--font-serif);font-size:20px;margin-bottom:8px;">Shopping Bag Kosong</p>
          <p style="font-size:13px;">Pilih warna pada produk lalu klik <strong>ADD TO BAG</strong> untuk mulai berbelanja.</p>
        </div>
      `;
    } else {
      cartItemsEl.innerHTML = state.cart
        .map((item, idx) => {
          const p = PRODUCTS.find((x) => x.id === item.productId);
          if (!p) return '';
          totalPcs += item.qty;
          if (p.price) totalPrice += p.price * item.qty;
          else hasUnpriced = true;
          const linePrice = p.price ? formatRupiah(p.price * item.qty) : 'Konfirmasi harga via WA';
          const colorMatch = (p.colors || []).find((c) => c.name === item.color);
          const thumbSrc = (colorMatch && colorMatch.photo) ? colorMatch.photo : p.photoFront;
          return `
            <div class="cart-row">
              <div class="cart-thumb">
                ${thumbSrc
              ? `<img src="${escapeHtml(thumbSrc)}" alt="${escapeHtml(p.name)}" style="width:100%;height:100%;object-fit:cover;" />`
              : `<div class="photo-placeholder" style="padding:4px">
                         <div class="placeholder-label" style="font-size:9px">#${escapeHtml(p.sku)}</div>
                       </div>`
            }
              </div>
              <div style="flex:1">
                <div style="font-weight:700;font-size:14px">${escapeHtml(p.name)}</div>
                <div style="font-size:12px;color:var(--text-muted)">
                  ${escapeHtml(item.size ? `Size: ${item.size}` : p.sizeLabel)}${item.color ? ` &bull; Warna: ${escapeHtml(item.color)}` : ''}
                </div>
                <div style="font-size:12px;font-weight:700;color:var(--brown-primary);margin-top:2px;">${linePrice}</div>
                <div style="display:flex;align-items:center;gap:10px;margin-top:8px">
                  <button type="button" class="qty-circle-btn" data-cart-delta="-1" data-cart-idx="${idx}">&minus;</button>
                  <span style="font-size:12px;font-weight:700">${item.qty} pcs</span>
                  <button type="button" class="qty-circle-btn" data-cart-delta="1" data-cart-idx="${idx}">+</button>
                  <button type="button" data-cart-remove="${idx}" style="margin-left:auto;font-size:12px;color:var(--brown-primary);text-decoration:underline">Hapus</button>
                </div>
              </div>
            </div>
          `;
        })
        .join('');
    }

    cartBadge.textContent = String(totalPcs);
    cartBadge.setAttribute('data-count', String(totalPcs));
    const priceLabel = totalPrice > 0 ? `${formatRupiah(totalPrice)}${hasUnpriced ? ' +' : ''}` : `${totalPcs} Pcs`;
    cartTotalSummary.textContent = totalPcs === 0 ? '0 Pcs' : `${totalPcs} Pcs • ${priceLabel}`;
  }

  cartItemsEl.addEventListener('click', (e) => {
    const deltaBtn = e.target.closest('[data-cart-delta]');
    if (deltaBtn) {
      const idx = Number(deltaBtn.dataset.cartIdx);
      const nextQty = state.cart[idx].qty + Number(deltaBtn.dataset.cartDelta);
      if (nextQty <= 0) state.cart.splice(idx, 1);
      else state.cart[idx].qty = nextQty;
      renderCart();
      return;
    }
    const remBtn = e.target.closest('[data-cart-remove]');
    if (remBtn) {
      state.cart.splice(Number(remBtn.dataset.cartRemove), 1);
      renderCart();
    }
  });

  function openCart() {
    cartBackdrop.classList.add('open');
    cartDrawer.classList.add('open');
  }

  function closeCart() {
    cartBackdrop.classList.remove('open');
    cartDrawer.classList.remove('open');
  }

  document.getElementById('openCartBtn').addEventListener('click', openCart);
  document.getElementById('mobileCartBtn').addEventListener('click', () => {
    closeMobileDrawer();
    openCart();
  });
  document.getElementById('closeCartBtn').addEventListener('click', closeCart);
  cartBackdrop.addEventListener('click', closeCart);

  document.getElementById('cartWhatsappBtn').addEventListener('click', () => {
    if (state.cart.length === 0) {
      showToast('Tambahkan minimal 1 produk ke Shopping Bag terlebih dahulu.');
      return;
    }
    let grandTotal = 0;
    const lines = state.cart.map((item) => {
      const p = PRODUCTS.find((x) => x.id === item.productId);
      const subtotal = p.price ? formatRupiah(p.price * item.qty) : 'Konfirmasi harga';
      if (p.price) grandTotal += p.price * item.qty;
      const details = [item.size ? `Size ${item.size}` : null, item.color || null].filter(Boolean).join(', ');
      return `- ${p.name}${details ? ` (${details})` : ''}: ${item.qty} pcs — ${subtotal}`;
    });
    const totalLine = grandTotal > 0 ? `\n\nTotal: ${formatRupiah(grandTotal)}` : '';
    const text = encodeURIComponent(`Halo admin ${BRAND_CONFIG.brandName}, saya ingin order:\n${lines.join('\n')}${totalLine}`);
    window.open(`https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${text}`, '_blank');
  });

  // ==========================================================================
  // 5. Render Stores List
  // ==========================================================================
  document.getElementById('storesList').innerHTML = STORES.map(
    (st) => `
      <article class="store-card">
        <div class="store-card-top">
          <h3 class="store-name">${escapeHtml(st.name)}</h3>
          <a href="${escapeHtml(st.mapsUrl)}" target="_blank" rel="noopener noreferrer" class="store-visit-link">VISIT &#8599;</a>
        </div>
        <div class="store-address">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="flex-shrink:0;margin-top:2px;color:var(--brown-primary)">
            <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z"></path>
            <circle cx="12" cy="11" r="2.2"></circle>
          </svg>
          <span>${escapeHtml(st.address)}</span>
        </div>
        <a href="${escapeHtml(st.mapsUrl)}" target="_blank" rel="noopener noreferrer" class="store-directions">GET DIRECTIONS</a>
      </article>
    `
  ).join('');

  // ==========================================================================
  // 6. Navigation & Subpages (Product / About / Articles / Search)
  // ==========================================================================
  function renderCatalogSubpage(view, subFilter = 'All', query = '') {
    let filtered = PRODUCTS;
    let title = 'OUR';
    let accent = 'PRODUCTS';
    let pills = ['All', 'Shirts', 'Knitwear'];

    if (view === 'search') {
      const q = query.toLowerCase();
      filtered = PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.subCategory.toLowerCase().includes(q) ||
          (p.material && p.material.toLowerCase().includes(q))
      );
      title = 'SEARCH';
      accent = `"${escapeHtml(query || 'ALL')}"`;
      pills = ['All'];
    }

    if (subFilter !== 'All') {
      filtered = filtered.filter((p) => p.subCategory.toLowerCase() === subFilter.toLowerCase());
    }

    const pillsHtml =
      pills.length > 1
        ? `<div class="filter-bar">
             ${pills
          .map(
            (pill) => `<button type="button" class="filter-pill ${pill === subFilter ? 'active' : ''}" data-subfilter="${pill}">${pill}</button>`
          )
          .join('')}
           </div>`
        : '';

    const gridHtml =
      filtered.length > 0
        ? `<div class="catalog-grid">${filtered.map(buildProductCardHtml).join('')}</div>`
        : `<p style="text-align:center;color:var(--text-muted);padding:48px 0;">Tidak ada produk yang cocok untuk filter ini.</p>`;

    subpageView.innerHTML = `
      <h1 class="section-heading">${title} <strong>${accent}</strong></h1>
      <p style="text-align:center;color:var(--text-muted);max-width:560px;margin:-24px auto 32px;font-size:14px;">
        Klik produk untuk melihat detail lengkap dan memilih varian warna yang tersedia.
      </p>
      ${pillsHtml}
      ${gridHtml}
    `;

    subpageView.querySelectorAll('[data-subfilter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.currentSubFilter = btn.dataset.subfilter;
        renderCatalogSubpage(view, state.currentSubFilter, query);
      });
    });
  }

  function renderAboutSubpage() {
    const galleryItems = [
      {
        productId: 'prod-101',
        title: 'Cesya Stripe Embroidery Shirt',
        meta: 'Cotton Embroidery • 3 Warna',
        photo: 'assets/collections/CESYA STRIPE EMBROIDERY SHIRT COTTON.jpeg',
        wide: false
      },
      {
        productId: 'prod-104',
        title: 'Aluna Cardigan Knit',
        meta: 'Embellished Knit • 4 Warna',
        photo: 'assets/collections/Aluna Cardigan Knit.jpeg',
        wide: false
      },
      {
        productId: 'prod-102',
        title: 'Sheva Stripe Shirt Cotton',
        meta: 'Soft Cotton Stripe • 4 Warna',
        photo: 'assets/collections/SHEVA STRIPE SHIRT COTTON.jpeg',
        wide: false
      },
      {
        productId: 'prod-103',
        title: 'Asha Stripe O Neck Top Knit',
        meta: 'Premium Knit • 3 Warna',
        photo: 'assets/collections/ASHA STRIPE O NECK TOP KNIT.jpeg',
        wide: false
      },
      {
        productId: 'prod-105',
        title: 'Hyve Polka Peplum Knit',
        meta: 'Soft Knit • 3 Warna',
        photo: 'assets/collections/Hyve Polka Peplum.jpeg',
        wide: false
      },
      {
        productId: 'prod-106',
        title: 'Publix Leather Collar "Shirt"',
        meta: 'M, L, XL • 2 Warna',
        photo: 'assets/collections/publix leather collar.png',
        wide: false
      }
    ];

    subpageView.innerHTML = `
      <h1 class="section-heading">ABOUT <strong>SHOP.AT.AKARA</strong></h1>

      <div class="about-hero">
        <div class="about-collage">
          <div class="about-collage-main">
            <img src="assets/collections/Aluna Cardigan Knit.jpeg" alt="Shop.at.akara Signature Knitwear" />
          </div>
          <div class="about-collage-float">
            <img src="assets/collections/CESYA STRIPE EMBROIDERY SHIRT COTTON.jpeg" alt="Shop.at.akara Cotton Embroidery Shirt" />
          </div>
        </div>

        <div>
          <span class="about-eyebrow">Curated Boutique &bull; 6 Signature Pieces</span>
          <h2 class="about-title">
            Fashion Harian yang Nyaman, Rapi, &amp; Mudah Dipadupadankan
          </h2>
          <p style="color:var(--text-body);margin-bottom:14px;font-size:16px;line-height:1.7;">
            <strong>Shop.at.akara</strong> berfokus pada kurasi terbatas hanya <strong>6 produk signature terbaik</strong>—mulai dari kemeja katun bordir, workwear shirt, hingga rajut lembut yang dirancang agar mudah dipadupadankan untuk kerja, kuliah, maupun hangout santai.
          </p>
          <p style="color:var(--text-muted);font-size:15px;line-height:1.65;">
            Kami memilih bahan yang adem dan nyaman di kulit, dengan detail ukuran serta pilihan warna yang jelas sehingga Anda bisa berbelanja dengan tenang langsung dari website maupun via WhatsApp.
          </p>

          <div class="about-stats-row">
            <div>
              <div class="about-stat-val">6</div>
              <div class="about-stat-label">Produk Terkurasi</div>
            </div>
            <div>
              <div class="about-stat-val">19</div>
              <div class="about-stat-label">Pilihan Warna</div>
            </div>
            <div>
              <div class="about-stat-val">100%</div>
              <div class="about-stat-label">Quality Checked</div>
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:12px;">
            <a href="#product" class="hero-btn" data-nav="product" style="opacity:1;transform:none;margin-top:0;background:var(--brown-primary);color:var(--bg-cream-alt);">
              LIHAT 6 PRODUK KAMI
            </a>
            <button type="button" class="modal-btn-outline" id="aboutPartnerBtn">
              CHAT ADMIN
            </button>
          </div>
        </div>
      </div>

      <div class="about-values-grid">
        <article class="about-value-card">
          <div class="about-value-num">01</div>
          <h3 class="about-value-title">Curated Six Philosophy</h3>
          <p class="about-value-desc">
            Daripada ratusan model acak, kami menghadirkan 6 siluet andalan yang sudah teruji nyaman, rapi, dan timeless.
          </p>
        </article>
        <article class="about-value-card">
          <div class="about-value-num">02</div>
          <h3 class="about-value-title">Adem &amp; Nyaman Seharian</h3>
          <p class="about-value-desc">
            Setiap helai menggunakan katun pilihan dan rajut halus yang ringan, stretchy, dan tidak gatal saat dipakai.
          </p>
        </article>
        <article class="about-value-card">
          <div class="about-value-num">03</div>
          <h3 class="about-value-title">Detail Ukuran Transparan</h3>
          <p class="about-value-desc">
            Informasi Lingkar Dada (LD), panjang baju, serta varian warna tertera jelas agar pas sesuai gaya Anda.
          </p>
        </article>
      </div>

      <section class="about-gallery-section" aria-label="Collection Lookbook">
        <div class="about-gallery-head">
          <h2>Our Collection <span>in Frame</span></h2>
          <p>
            Potret lengkap koleksi warna Shop.at.akara. Klik foto koleksi untuk langsung memilih warna dan detail produknya.
          </p>
        </div>

        <div class="about-gallery-grid">
          ${galleryItems.map((item) => `
            <article class="about-gallery-card ${item.wide ? 'about-gallery-card--wide' : ''}" data-open-product="${item.productId}">
              <div class="about-gallery-img">
                <img src="${escapeHtml(item.photo)}" alt="${escapeHtml(item.title)}" />
              </div>
              <div class="about-gallery-caption">
                <div>
                  <strong>${escapeHtml(item.title)}</strong>
                  <span>${escapeHtml(item.meta)}</span>
                </div>
                <span class="about-gallery-pill">Pilih Warna &rarr;</span>
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      <div class="about-cta-banner">
        <div>
          <h3>Temukan Warna Favoritmu Sekarang</h3>
          <p>
            Bingung memilih ukuran atau padu padan? Tim Shop.at.akara siap membantu rekomendasi model dan warna yang paling cocok untukmu.
          </p>
        </div>
        <div class="about-cta-actions">
          <a href="#product" class="about-cta-btn-light" data-nav="product">Belanja Sekarang</a>
          <button type="button" class="about-cta-btn-ghost" id="aboutWaBannerBtn">Tanya via WhatsApp</button>
        </div>
      </div>
    `;

    document.getElementById('aboutPartnerBtn').addEventListener('click', () => {
      waPanel.classList.add('open');
    });
    document.getElementById('aboutWaBannerBtn').addEventListener('click', () => {
      waPanel.classList.add('open');
    });
  }

  function renderArticlesSubpage() {
    subpageView.innerHTML = `
      <h1 class="section-heading">FASHION <strong>ARTICLES</strong></h1>
      <div class="articles-grid">
        ${ARTICLES.map(
      (art) => `
            <article class="article-card" ${art.productId ? `data-open-product="${art.productId}" style="cursor:pointer;"` : ''}>
              <div class="article-img">
                <img src="${escapeHtml(art.photo)}" alt="${escapeHtml(art.title)}" style="width:100%;height:100%;object-fit:cover;" />
              </div>
              <div class="article-body">
                <span class="article-tag">${escapeHtml(art.tag || 'STYLE GUIDE')}</span>
                <h2 class="article-title">${escapeHtml(art.title)}</h2>
                <p style="font-size:14px;color:var(--text-muted)">${escapeHtml(art.excerpt)}</p>
              </div>
            </article>
          `
    ).join('')}
      </div>
    `;
  }

  function navigateTo(view, subFilter = 'All') {
    state.currentView = view;
    state.currentSubFilter = subFilter;

    navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === view));

    if (view === 'home') {
      homeView.hidden = false;
      subpageView.hidden = true;
    } else {
      homeView.hidden = true;
      subpageView.hidden = false;
      if (view === 'about') renderAboutSubpage();
      else if (view === 'articles') renderArticlesSubpage();
      else renderCatalogSubpage(view, subFilter, searchInput.value.trim());
    }

    updateNavbarAppearance();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.addEventListener('click', (e) => {
    const navTarget = e.target.closest('[data-nav]');
    if (navTarget) {
      const href = navTarget.getAttribute('href');
      if (href === '#storesSection') {
        if (state.currentView !== 'home') navigateTo('home');
        setTimeout(() => document.getElementById('storesSection')?.scrollIntoView({ behavior: 'smooth' }), 60);
        return;
      }
      e.preventDefault();
      closeMobileDrawer();
      navigateTo(navTarget.dataset.nav, navTarget.dataset.sub || 'All');
    }
  });

  // ==========================================================================
  // 7. Mobile Menu, Search, Newsletter, WhatsApp Widget
  // ==========================================================================
  function closeMobileDrawer() {
    hamburgerBtn.classList.remove('active');
    mobileDrawer.classList.remove('open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  }

  hamburgerBtn.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    hamburgerBtn.classList.toggle('active', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
  });

  searchToggleBtn.addEventListener('click', () => {
    searchWrap.classList.toggle('open');
    if (searchWrap.classList.contains('open')) searchInput.focus();
  });

  document.getElementById('mobileSearchBtn').addEventListener('click', () => {
    closeMobileDrawer();
    searchWrap.classList.add('open');
    searchInput.focus();
  });

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim();
    if (q.length > 0) {
      navigateTo('search', 'All');
    } else if (state.currentView === 'search') {
      navigateTo('home');
    }
  });

  // Newsletter validation
  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value.trim();
    const agreed = document.getElementById('newsletterCheck').checked;
    const fb = document.getElementById('newsletterFeedback');

    if (!email || !email.includes('@')) {
      fb.textContent = 'Mohon masukkan alamat email yang valid.';
      return;
    }
    if (!agreed) {
      fb.textContent = 'Centang persetujuan privacy policy & terms of use terlebih dahulu.';
      return;
    }
    fb.textContent = 'Terima kasih! Email Anda terdaftar untuk update katalog terbaru.';
    e.target.reset();
  });

  // WhatsApp Assistant
  waFabBtn.addEventListener('click', () => waPanel.classList.toggle('open'));
  waCloseBtn.addEventListener('click', () => waPanel.classList.remove('open'));
  waNextBtn.addEventListener('click', () => {
    const chosen = document.querySelector('input[name="waTopic"]:checked')?.value || 'Halo Admin';
    const msg = encodeURIComponent(`Halo admin ${BRAND_CONFIG.brandName}, ${chosen}`);
    window.open(`https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${msg}`, '_blank');
  });

  // Initial render
  window.addEventListener('scroll', updateNavbarAppearance, { passive: true });
  document.getElementById('yearNow').textContent = String(new Date().getFullYear());
  refreshAllProductViews();
  renderCart();
  updateNavbarAppearance();
})();
