/**
 * PreçoFácil Marketplace - Módulo de Carrinho e Favoritos (cart.js)
 * Gerencia persistência em localStorage, cálculo de subtotal, frete e renderização
 */

const STORAGE_KEY_CART = 'precofacil_cart';
const STORAGE_KEY_FAVS = 'precofacil_favorites';

class CartManager {
  constructor() {
    this.cart = this.loadCart();
    this.favorites = this.loadFavorites();
  }

  loadCart() {
    try {
      const data = localStorage.getItem(STORAGE_KEY_CART);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Erro ao ler carrinho do localStorage:', e);
      return [];
    }
  }

  saveCart() {
    localStorage.setItem(STORAGE_KEY_CART, JSON.stringify(this.cart));
    this.updateCounters();
    this.renderCartDrawer();
  }

  loadFavorites() {
    try {
      const data = localStorage.getItem(STORAGE_KEY_FAVS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Erro ao ler favoritos do localStorage:', e);
      return [];
    }
  }

  saveFavorites() {
    localStorage.setItem(STORAGE_KEY_FAVS, JSON.stringify(this.favorites));
    this.updateCounters();
  }

  addItem(productId, quantity = 1) {
    const product = getProductById(productId);
    if (!product) return;

    const existingIndex = this.cart.findIndex(item => item.id === product.id);
    if (existingIndex > -1) {
      this.cart[existingIndex].quantity += quantity;
    } else {
      this.cart.push({
        id: product.id,
        name: product.shortName || product.name,
        price: product.currentPrice,
        image: product.image,
        quantity: quantity,
        shippingFee: product.shippingFee
      });
    }

    this.saveCart();
    showToast(`"${product.shortName || product.name}" adicionado ao carrinho!`);
    this.openDrawer();
  }

  removeItem(productId) {
    this.cart = this.cart.filter(item => item.id !== productId);
    this.saveCart();
    showToast('Produto removido do carrinho.', 'info');
  }

  updateQuantity(productId, delta) {
    const item = this.cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
      this.removeItem(productId);
    } else {
      this.saveCart();
    }
  }

  toggleFavorite(productId) {
    const index = this.favorites.indexOf(productId);
    const product = getProductById(productId);
    const isNowFavorite = index === -1;

    if (isNowFavorite) {
      this.favorites.push(productId);
      showToast(`"${product.shortName || product.name}" salvo nos favoritos! ❤️`);
    } else {
      this.favorites.splice(index, 1);
      showToast('Produto removido dos favoritos.', 'info');
    }

    this.saveFavorites();

    // Atualiza ícones nos cards visíveis
    document.querySelectorAll(`.btn-card-fav[data-id="${productId}"]`).forEach(btn => {
      btn.classList.toggle('active', isNowFavorite);
      const icon = btn.querySelector('i');
      if (icon) {
        icon.className = isNowFavorite ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
      }
    });

    return isNowFavorite;
  }

  isFavorite(productId) {
    return this.favorites.includes(productId);
  }

  getSubtotal() {
    return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  getTotalShipping() {
    // Se o subtotal for acima de R$ 500, frete cortesia total
    const subtotal = this.getSubtotal();
    if (subtotal >= 500) return 0;
    return this.cart.reduce((sum, item) => sum + item.shippingFee, 0);
  }

  getTotal() {
    return this.getSubtotal() + this.getTotalShipping();
  }

  getItemsCount() {
    return this.cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  updateCounters() {
    const cartBadges = document.querySelectorAll('#cart-count-badge');
    const favBadges = document.querySelectorAll('#fav-count-badge');
    const count = this.getItemsCount();

    cartBadges.forEach(b => {
      b.textContent = count;
      b.style.display = count > 0 ? 'inline-block' : 'none';
    });

    favBadges.forEach(b => {
      b.textContent = this.favorites.length;
      b.style.display = this.favorites.length > 0 ? 'inline-block' : 'none';
    });
  }

  renderCartDrawer() {
    const container = document.getElementById('cart-items-container');
    const subtotalEl = document.getElementById('cart-subtotal');
    const shippingEl = document.getElementById('cart-shipping');
    const totalEl = document.getElementById('cart-total');

    if (!container) return;

    if (this.cart.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 40px 10px; color: var(--text-muted);">
          <i class="fa-solid fa-cart-shopping" style="font-size: 44px; margin-bottom: 12px; opacity: 0.5;"></i>
          <p style="font-weight: 600; font-size: 14px;">Seu carrinho está vazio</p>
          <p style="font-size: 12px;">Descubra as melhores ofertas e adicione produtos!</p>
        </div>
      `;
      if (subtotalEl) subtotalEl.textContent = formatCurrency(0);
      if (shippingEl) shippingEl.textContent = formatCurrency(0);
      if (totalEl) totalEl.textContent = formatCurrency(0);
      return;
    }

    container.innerHTML = this.cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-thumb">
        <div class="cart-item-info">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-price">${formatCurrency(item.price)}</div>
          <div class="cart-qty-ctrls">
            <button class="qty-btn" onclick="cartManager.updateQuantity(${item.id}, -1)">-</button>
            <span class="qty-val">${item.quantity}</span>
            <button class="qty-btn" onclick="cartManager.updateQuantity(${item.id}, 1)">+</button>
            <button class="btn-del-item" onclick="cartManager.removeItem(${item.id})" title="Remover item">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </div>
      </div>
    `).join('');

    const shipping = this.getTotalShipping();
    if (subtotalEl) subtotalEl.textContent = formatCurrency(this.getSubtotal());
    if (shippingEl) shippingEl.textContent = shipping === 0 ? 'GRÁTIS' : formatCurrency(shipping);
    if (totalEl) totalEl.textContent = formatCurrency(this.getTotal());
  }

  openDrawer() {
    const overlay = document.getElementById('cart-drawer-overlay');
    if (overlay) overlay.classList.add('open');
    this.renderCartDrawer();
  }

  closeDrawer() {
    const overlay = document.getElementById('cart-drawer-overlay');
    if (overlay) overlay.classList.remove('open');
  }
}

// Instância global
const cartManager = new CartManager();

// Notificações Toast
function showToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  const icon = type === 'success' ? 'fa-circle-check' : 'fa-circle-info';
  toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}
