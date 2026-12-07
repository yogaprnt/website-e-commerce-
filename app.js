// ============================================================================
// INTERACTIVE CONTROLLER — Carousels, Quick-Add, Wholesale Bag, SPA Navigation
// ============================================================================

(() => {
  const state = {
    heroIndex: 0,
    uniqueIndex: 0,
    cart: [], // { productId, qty, color }
    cardQuantities: {}, // productId -> number of seri/units
    cardColors: {},     // productId -> selected color name
    currentView: 'home',
    currentSubFilter: 'All'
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
  // 3. Product Card Renderer (Matches Pinkdose Wholesale Card)
  // ==========================================================================
  function getThemeClass(product) {
    if (product.category === 'men') return 'product-card--men';
    if (product.category === 'kids' && product.subCategory === 'Boys') return 'product-card--boys';
    return '';
  }

  function getPlaceholderVariant(product) {
    if (product.category === 'men') return 'photo-placeholder--navy';
    if (product.category === 'kids' && product.subCategory === 'Boys') return 'photo-placeholder--boys';
    return '';
  }

  function formatRupiah(num) {
    return 'Rp ' + Number(num).toLocaleString('id-ID');
  }

  function buildProductCardHtml(product) {
    const qty = state.cardQuantities[product.id] || 1;
    const hasColors = product.colors && product.colors.length > 0;
    const selectedColor = state.cardColors[product.id] || (hasColors ? product.colors[0].name : '');

    const hasRealSinglePhoto = Boolean(product.photoFront && !product.photoHover);
    const mediaClass = hasRealSinglePhoto ? 'product-media--single' : 'product-media--swap';

    const frontMedia = product.photoFront
      ? `<img src="${escapeHtml(product.photoFront)}" alt="${escapeHtml(product.name)}" style="width:100%;height:100%;object-fit:cover;" />`
      : `<div class="photo-placeholder ${getPlaceholderVariant(product)}">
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
      <article class="product-card ${getThemeClass(product)}" data-product-id="${product.id}">
        <div class="product-media ${mediaClass}">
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
          <div class="product-name">${escapeHtml(product.name)}</div>
          <div class="product-sku">${escapeHtml(product.sizeLabel)}${product.material ? ` &bull; ${escapeHtml(product.material)}` : ''}</div>
          ${priceHtml}
          ${swatchesHtml}
        </div>
      </article>
    `;
  }

  function renderCarousel(trackId, list) {
    const track = document.getElementById(trackId);
    track.innerHTML = list.map((p) => `<div class="carousel-item">${buildProductCardHtml(p)}</div>`).join('');
  }

  function refreshAllProductViews() {
    renderCarousel('topsTrack', PRODUCTS.filter((p) => p.section === 'tops'));
    renderCarousel('trousersTrack', PRODUCTS.filter((p) => p.section === 'trousers'));
    if (state.currentView !== 'home' && ['women', 'men', 'kids', 'search'].includes(state.currentView)) {
      renderCatalogSubpage(state.currentView, state.currentSubFilter, searchInput.value.trim());
    }
  }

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
      addToCart(prod, qty, color);
      return;
    }

    const waProdBtn = e.target.closest('[data-wa-product]');
    if (waProdBtn) {
      const prod = PRODUCTS.find((p) => p.id === waProdBtn.dataset.waProduct);
      if (prod) {
        const msg = encodeURIComponent(`Halo admin ${BRAND_CONFIG.brandName}, saya ingin tanya harga & stok untuk produk ${prod.name} (${prod.sizeLabel}).`);
        window.open(`https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${msg}`, '_blank');
      }
    }
  });

  // ==========================================================================
  // 4. Shopping Bag / Cart Drawer (E-Commerce Retail)
  // ==========================================================================
  function addToCart(product, qty, color) {
    const existing = state.cart.find((item) => item.productId === product.id && item.color === color);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ productId: product.id, qty, color });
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
          return `
            <div class="cart-row">
              <div class="cart-thumb">
                ${
                  p.photoFront
                    ? `<img src="${escapeHtml(p.photoFront)}" alt="${escapeHtml(p.name)}" style="width:100%;height:100%;object-fit:cover;" />`
                    : `<div class="photo-placeholder ${getPlaceholderVariant(p)}" style="padding:4px">
                         <div class="placeholder-label" style="font-size:9px">#${escapeHtml(p.sku)}</div>
                       </div>`
                }
              </div>
              <div style="flex:1">
                <div style="font-weight:700;font-size:14px">${escapeHtml(p.name)}</div>
                <div style="font-size:12px;color:var(--text-muted)">
                  ${escapeHtml(p.sizeLabel)}${item.color ? ` &bull; Warna: ${escapeHtml(item.color)}` : ''}
                </div>
                <div style="font-size:12px;font-weight:700;color:var(--pink-primary);margin-top:2px;">${linePrice}</div>
                <div style="display:flex;align-items:center;gap:10px;margin-top:8px">
                  <button type="button" class="qty-circle-btn" data-cart-delta="-1" data-cart-idx="${idx}">&minus;</button>
                  <span style="font-size:12px;font-weight:700">${item.qty} pcs</span>
                  <button type="button" class="qty-circle-btn" data-cart-delta="1" data-cart-idx="${idx}">+</button>
                  <button type="button" data-cart-remove="${idx}" style="margin-left:auto;font-size:12px;color:var(--pink-primary);text-decoration:underline">Hapus</button>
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
      return `- ${p.name}${item.color ? ` (${item.color})` : ''}: ${item.qty} pcs — ${subtotal}`;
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
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="flex-shrink:0;margin-top:2px;color:var(--pink-primary)">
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
  // 6. Navigation & Subpages (Women / Men / Kids / About / Articles / Search)
  // ==========================================================================
  function renderCatalogSubpage(view, subFilter = 'All', query = '') {
    let filtered = PRODUCTS;
    let title = 'ALL';
    let accent = 'COLLECTION';
    let headingExtra = '';
    let pills = ['All'];

    if (view === 'women') {
      filtered = PRODUCTS.filter((p) => p.category === 'women');
      title = 'WOMEN';
      accent = 'COLLECTION';
      pills = ['All', 'Tops', 'Outers'];
    } else if (view === 'men') {
      filtered = PRODUCTS.filter((p) => p.category === 'men');
      title = 'MEN';
      accent = 'COLLECTION';
      headingExtra = 'section-heading--men';
      pills = ['All', 'Tops', 'Pants'];
    } else if (view === 'kids') {
      filtered = PRODUCTS.filter((p) => p.category === 'kids');
      title = 'KIDS';
      accent = 'COLLECTION';
      headingExtra = 'section-heading--boys';
      pills = ['All', 'Girls', 'Boys'];
    } else if (view === 'search') {
      const q = query.toLowerCase();
      filtered = PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.subCategory.toLowerCase().includes(q)
      );
      title = 'SEARCH';
      accent = `"${escapeHtml(query || 'ALL')}"`;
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
      <h1 class="section-heading ${headingExtra}">${title} <strong>${accent}</strong></h1>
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
    subpageView.innerHTML = `
      <h1 class="section-heading">ABOUT <strong>SHOP.AT.AKARA</strong></h1>
      <div class="about-grid">
        <div style="aspect-ratio:4/5;border-radius:var(--radius-md);overflow:hidden;">
          <img src="assets/products/classic-stripe-shirt.jpg" alt="Shop.at.akara Collection" style="width:100%;height:100%;object-fit:cover;" />
        </div>
        <div>
          <h2 style="font-family:var(--font-serif);font-size:34px;color:var(--pink-primary);margin-bottom:16px;">
            Fashion Harian yang Nyaman, Rapi, &amp; Mudah Dipadupadankan
          </h2>
          <p style="color:var(--text-body);margin-bottom:16px;font-size:16px;">
            <strong>Shop.at.akara</strong> menghadirkan pilihan kemeja katun, knitwear, dan outer bergaya modern yang nyaman dipakai sehari-hari dengan detail ukuran dan warna yang jelas.
          </p>
          <p style="color:var(--text-muted);margin-bottom:24px;font-size:15px;">
            Anda dapat berbelanja satuan langsung melalui website atau mengunjungi toko kami di Super Bazaar Busana Candrabaga.
          </p>
          <button type="button" class="hero-btn" style="opacity:1;transform:none;background:var(--pink-primary);color:var(--bg-cream-alt);" id="aboutPartnerBtn">
            CHAT ADMIN SHOP.AT.AKARA
          </button>
        </div>
      </div>
    `;
    document.getElementById('aboutPartnerBtn').addEventListener('click', () => {
      waPanel.classList.add('open');
    });
  }

  function renderArticlesSubpage() {
    subpageView.innerHTML = `
      <h1 class="section-heading">FASHION <strong>ARTICLES</strong></h1>
      <div class="articles-grid">
        ${ARTICLES.map(
          (art) => `
            <article class="article-card">
              <div class="article-img">
                <img src="${escapeHtml(art.photo)}" alt="${escapeHtml(art.title)}" style="width:100%;height:100%;object-fit:cover;" />
              </div>
              <div class="article-body">
                <span class="article-tag">${escapeHtml(art.tag)}</span>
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
