/* ============================================
   FAQ - Lógica do FAQ
   ============================================ */

import { faqData as faqDataList } from './data.js';

export function faqData() {
  return {
    currentPage: 'faq',
    faqs: faqDataList,
    searchTerm: '',
    filter: 'all',
    
    get categorias() {
      return [...new Set(this.faqs.map(faq => faq.categoria))];
    },
    
    get filteredFAQs() {
      let filtered = this.faqs;
      
      // Filtro por categoria
      if (this.filter !== 'all') {
        filtered = filtered.filter(faq => faq.categoria === this.filter);
      }
      
      // Filtro por busca
      if (this.searchTerm) {
        const term = this.searchTerm.toLowerCase();
        filtered = filtered.filter(faq => 
          faq.pergunta.toLowerCase().includes(term) ||
          faq.resposta.toLowerCase().includes(term)
        );
      }
      
      return filtered;
    },
    
    filterFAQs() {
      // Reativo através do computed filteredFAQs
    },
    
    init() {
      console.log('FAQ inicializado');
    }
  };
}

