/* ============================================
   Timeline - Lógica da Timeline Interativa
   ============================================ */

import { timelineSteps } from './data.js';
import { formatDate } from './utils.js';

export function timelineData() {
  return {
    currentPage: 'timeline',
    currentView: 'completa',
    steps: timelineSteps,
    
    formatDate,
    
    getStatusText(status) {
      const statusMap = {
        'completed': 'Concluído',
        'active': 'Em Andamento',
        'pending': 'Pendente'
      };
      return statusMap[status] || status;
    },
    
    init() {
      // Pode adicionar lógica de inicialização aqui
      console.log('Timeline inicializada');
    }
  };
}

