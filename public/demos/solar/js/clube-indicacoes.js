/* ============================================
   Clube de Indicações - Lógica
   ============================================ */

import { formatDate, copyToClipboard } from './utils.js';

export function clubeData() {
  return {
    currentPage: 'clube-indicacoes',
    linkIndicacao: 'https://telhadoclaro.example/indicacao/USER123',
    indicacoes: [
      {
        id: 1,
        nome: 'João Silva',
        email: 'joao@email.com',
        data: '2025-12-15',
        status: 'em-negociacao'
      },
      {
        id: 2,
        nome: 'Maria Santos',
        email: 'maria@email.com',
        data: '2025-11-20',
        status: 'vendido'
      }
    ],
    
    formatDate,
    
    get indicacoesConvertidas() {
      return this.indicacoes.filter(i => i.status === 'vendido').length;
    },
    
    get beneficiosGanhos() {
      return this.indicacoesConvertidas * 1; // 1 benefício por conversão
    },
    
    getStatusText(status) {
      const statusMap = {
        'em-negociacao': 'Em Negociação',
        'vendido': 'Vendido'
      };
      return statusMap[status] || status;
    },
    
    async copiarLink() {
      const input = document.getElementById('linkIndicacao');
      if (input) {
        input.select();
        await copyToClipboard(this.linkIndicacao);
      }
    },
    
    init() {
      console.log('Clube de indicações inicializado');
    }
  };
}

