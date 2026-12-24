/* ============================================
   Documentos - Lógica de Documentos
   ============================================ */

import { documentos } from './data.js';
import { formatDate, showToast } from './utils.js';

export function documentosData() {
  return {
    currentPage: 'documentos',
    currentView: 'completa',
    documentos: documentos,
    filter: 'all',
    selectedDocument: null,
    
    formatDate,
    
    get filteredDocuments() {
      if (this.filter === 'all') {
        return this.documentos;
      }
      return this.documentos.filter(doc => doc.type === this.filter);
    },
    
    viewDocument(doc) {
      this.selectedDocument = doc;
      // Em produção, aqui carregaria o PDF real
      showToast('Visualizando documento: ' + doc.title, 'info');
    },
    
    downloadDocument(doc) {
      // Em produção, aqui faria o download real
      showToast('Download iniciado: ' + doc.title, 'success');
      // Simulação de download
      const link = document.createElement('a');
      link.href = doc.url || '#';
      link.download = doc.title;
      link.click();
    },
    
    init() {
      console.log('Documentos inicializado');
    }
  };
}

