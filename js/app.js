/**
 * PreçoFácil Marketplace - Módulo Principal (app.js)
 * Inicialização dos carrosséis, renderização de cards, busca preditiva, cabeçalho e footer dinâmicos
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initHeroSlider();
  initBackToTop();
  cartManager.updateCounters();
});

/* ========================================================
   CABEÇALHO, BUSCA PREDITIVA E HISTÓRICO
   ======================================================== */
function initHeader() {
  const searchInput = document.getElementById('search-input');
  const searchSuggestions = document.getElementById('search-suggestions');
  const btnSearch = document.getElementById('btn-search');

  if (searchInput && searchSuggestions) {
    // Abrir sugestões ao focar
    searchInput.addEventListener('focus', () => {
      renderSearchSuggestions(searchInput.value);
    });

    // Filtro instantâneo ao digitar
    searchInput.addEventListener('input', (e) => {
      renderSearchSuggestions(e.target.value);
    });

    // Pressionar ENTER para pesquisar
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        executeSearch(searchInput.value);
      }
    });

    if (btnSearch) {
      btnSearch.addEventListener('click', () => {
        executeSearch(searchInput.value);
      });
    }

    // Fechar sugestões ao clicar fora
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-wrapper')) {
        searchSuggestions.style.display = 'none';
      }
    });
  }
}

function renderSearchSuggestions(term) {
  const container = document.getElementById('search-suggestions');
  if (!container) return;

  const query = term.trim().toLowerCase();
  let html = '';

  if (!query) {
    // Mostra histórico de pesquisas
    const history = filterManager.getHistory();
    if (history.length > 0) {
      html += `<div class="suggestion-group-title">Pesquisas Recentes</div>`;
      history.forEach(item => {
        html += `
          <div class="suggestion-item" onclick="executeSearch('${item}')">
            <i class="fa-solid fa-clock-rotate-left"></i>
            <span>${item}</span>
          </div>
        `;
      });
    }
  } else {
    // Sugestão de produtos correspondentes
    const matches = PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(query) || 
      p.brand.toLowerCase().includes(query)
    ).slice(0, 5);

    if (matches.length > 0) {
      html += `<div class="suggestion-group-title">Produtos sugeridos</div>`;
      matches.forEach(p => {
        html += `
          <div class="suggestion-item" onclick="window.location.href='product.html?id=${p.id}'">
            <img src="${p.image}" class="suggestion-thumb" alt="${p.shortName}">
            <div>
              <div style="font-weight: 600;">${p.shortName || p.name}</div>
              <div style="font-size: 11px; color: var(--primary-blue); font-weight: 700;">${formatCurrency(p.currentPrice)}</div>
            </div>
          </div>
        `;
      });
    } else {
      html += `
        <div style="padding: 16px; text-align: center; color: var(--text-muted); font-size: 13px;">
          Nenhum produto encontrado com "<strong>${term}</strong>"
        </div>
      `;
    }
  }

  container.innerHTML = html;
  container.style.display = html ? 'block' : 'none';
}

function executeSearch(query) {
  if (!query.trim()) return;
  filterManager.setSearch(query);
  
  // Se estiver na página inicial, rola para catálogo e renderiza
  if (window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/marketplace/') || window.location.pathname.endsWith('/marketplace')) {
    const catalogSection = document.getElementById('catalog-section');
    if (catalogSection) {
      catalogSection.scrollIntoView({ behavior: 'smooth' });
    }
    if (typeof renderCatalog === 'function') {
      renderCatalog();
    }
  } else {
    // Redireciona para o index com o parâmetro de busca
    window.location.href = `index.html?search=${encodeURIComponent(query)}`;
  }
}

/* ========================================================
   RENDERIZADOR DE CARDS DE PRODUTO REUTILIZÁVEL
   ======================================================== */
function createProductCardHTML(product) {
  const isFav = cartManager.isFavorite(product.id);
  const lowestStore = product.stores ? product.stores.reduce((min, s) => s.price < min.price ? s : min, product.stores[0]) : null;
  const storeData = lowestStore ? getStoreById(lowestStore.storeId) : null;

  return `
    <div class="product-card">
      <div class="card-top">
        <span class="card-badge-discount">-${product.discount}%</span>
        <button class="btn-card-fav ${isFav ? 'active' : ''}" data-id="${product.id}" onclick="event.stopPropagation(); cartManager.toggleFavorite(${product.id})" title="Favoritar">
          <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
        </button>
        <a href="product.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}" class="product-card-img" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&auto=format&fit=crop&q=80'">
        </a>
      </div>
      <div class="card-body">
        <div class="product-brand">${product.brand}</div>
        <a href="product.html?id=${product.id}" class="product-name" title="${product.name}">
          ${product.name}
        </a>
        <div class="rating-box">
          <div class="stars">
            <i class="fa-solid fa-star"></i>
            <strong>${product.rating.toFixed(1)}</strong>
          </div>
          <span class="reviews-qty">(${product.reviewsCount})</span>
        </div>
        <div class="price-section">
          <div class="price-original">${formatCurrency(product.originalPrice)}</div>
          <div class="price-row">
            <span class="price-current">${formatCurrency(product.currentPrice)}</span>
          </div>
          <div class="stores-count-info">
            <i class="fa-solid fa-tags"></i> Menor preço em ${storeData ? storeData.name : 'Várias lojas'}
          </div>
          <div class="shipping-info">
            <i class="fa-solid fa-truck-fast"></i> ${product.shippingFee === 0 ? 'Frete Grátis' : `Frete: ${formatCurrency(product.shippingFee)}`}
          </div>
        </div>
        <div class="card-actions">
          <a href="product.html?id=${product.id}" class="btn-view-deal">
            <i class="fa-solid fa-chart-simple"></i> Ver ofertas
          </a>
          <button class="btn-quick-cart" onclick="cartManager.addItem(${product.id})" title="Adicionar ao Carrinho">
            <i class="fa-solid fa-cart-plus"></i>
          </button>
        </div>
      </div>
    </div>
  `;
}

/* ========================================================
   CARROSSEL DE BANNERS COM TRANSIÇÃO AUTOMÁTICA
   ======================================================== */
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.slider-dot');
  const prevBtn = document.querySelector('.slider-arrow.prev');
  const nextBtn = document.querySelector('.slider-arrow.next');

  if (slides.length === 0) return;

  let currentSlide = 0;
  let timer = null;

  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    if (dots[currentSlide]) dots[currentSlide].classList.remove('active');

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add('active');
    if (dots[currentSlide]) dots[currentSlide].classList.add('active');
  }

  function startAutoPlay() {
    stopAutoPlay();
    timer = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, 5000);
  }

  function stopAutoPlay() {
    if (timer) clearInterval(timer);
  }

  if (nextBtn) nextBtn.addEventListener('click', () => { goToSlide(currentSlide + 1); startAutoPlay(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { goToSlide(currentSlide - 1); startAutoPlay(); });

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      goToSlide(idx);
      startAutoPlay();
    });
  });

  const container = document.querySelector('.hero-slider-container');
  if (container) {
    container.addEventListener('mouseenter', stopAutoPlay);
    container.addEventListener('mouseleave', startAutoPlay);
  }

  startAutoPlay();
}

/* ========================================================
   BOTÃO VOLTAR AO TOPO
   ======================================================== */
function initBackToTop() {
  const btn = document.getElementById('btn-back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
