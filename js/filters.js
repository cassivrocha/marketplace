/**
 * PreçoFácil Marketplace - Módulo de Filtros e Busca Inteligente (filters.js)
 * Filtragem por categoria, marcas, faixa de preço, avaliação, ordenação e histórico de buscas
 */

const STORAGE_KEY_SEARCH_HISTORY = 'precofacil_search_history';

class FilterManager {
  constructor() {
    this.currentCategory = 'todas';
    this.selectedBrands = [];
    this.minPrice = null;
    this.maxPrice = null;
    this.minRating = null;
    this.onlyDeals = false;
    this.searchQuery = '';
    this.sortOption = 'relevance';
  }

  setCategory(catId) {
    this.currentCategory = catId;
    this.selectedBrands = []; // reseta marcas ao trocar de categoria
  }

  setSearch(query) {
    this.searchQuery = query.trim().toLowerCase();
    if (this.searchQuery) {
      this.addToHistory(this.searchQuery);
    }
  }

  addToHistory(term) {
    try {
      let history = this.getHistory();
      history = history.filter(item => item.toLowerCase() !== term);
      history.unshift(term);
      if (history.length > 6) history.pop();
      localStorage.setItem(STORAGE_KEY_SEARCH_HISTORY, JSON.stringify(history));
    } catch (e) {
      console.warn('Erro ao salvar histórico de pesquisa:', e);
    }
  }

  getHistory() {
    try {
      const data = localStorage.getItem(STORAGE_KEY_SEARCH_HISTORY);
      return data ? JSON.parse(data) : ['Samsung Galaxy', 'PlayStation 5', 'Smart TV 4K', 'Air Fryer'];
    } catch (e) {
      return [];
    }
  }

  resetFilters() {
    this.selectedBrands = [];
    this.minPrice = null;
    this.maxPrice = null;
    this.minRating = null;
    this.onlyDeals = false;
    this.searchQuery = '';
    this.sortOption = 'relevance';
  }

  apply(products = PRODUCTS) {
    let result = [...products];

    // 1. Categoria
    if (this.currentCategory && this.currentCategory !== 'todas') {
      result = result.filter(p => p.category === this.currentCategory);
    }

    // 2. Busca por texto (nome, marca, categoria ou descrição)
    if (this.searchQuery) {
      const q = this.searchQuery;
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    // 3. Marcas selecionadas
    if (this.selectedBrands.length > 0) {
      result = result.filter(p => this.selectedBrands.includes(p.brand));
    }

    // 4. Faixa de Preço
    if (this.minPrice !== null && !isNaN(this.minPrice)) {
      result = result.filter(p => p.currentPrice >= this.minPrice);
    }
    if (this.maxPrice !== null && !isNaN(this.maxPrice)) {
      result = result.filter(p => p.currentPrice <= this.maxPrice);
    }

    // 5. Avaliação Mínima
    if (this.minRating !== null) {
      result = result.filter(p => p.rating >= this.minRating);
    }

    // 6. Apenas Ofertas / Desconto Alto
    if (this.onlyDeals) {
      result = result.filter(p => p.discount >= 25 || p.isDealOfTheDay);
    }

    // 7. Ordenação
    switch (this.sortOption) {
      case 'price-asc':
        result.sort((a, b) => a.currentPrice - b.currentPrice);
        break;
      case 'price-desc':
        result.sort((a, b) => b.currentPrice - a.currentPrice);
        break;
      case 'discount-desc':
        result.sort((a, b) => b.discount - a.discount);
        break;
      case 'sales-desc':
        result.sort((a, b) => (b.salesCount || 0) - (a.salesCount || 0));
        break;
      case 'rating-desc':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default: // relevance
        result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
        break;
    }

    return result;
  }

  getAvailableBrands(products = PRODUCTS) {
    let base = [...products];
    if (this.currentCategory && this.currentCategory !== 'todas') {
      base = base.filter(p => p.category === this.currentCategory);
    }
    const brandsSet = new Set(base.map(p => p.brand));
    return Array.from(brandsSet).sort();
  }
}

const filterManager = new FilterManager();
