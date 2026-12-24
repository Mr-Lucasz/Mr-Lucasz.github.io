/* ============================================
   App Cliente - Lógica do App Mobile
   ============================================ */

import { systemData, timelineSteps, documentos, chamados, faqData as faqDataList } from './data.js';
import { formatCurrency, formatEnergy, formatDate, formatDateTime, showToast, copyToClipboard } from './utils.js';

export function appClienteData() {
  return {
    currentPage: 'dashboard',
    currentView: 'app-cliente',
    showMenu: false,
    showForm: false,
    formSuccess: false,
    data: systemData,
    steps: timelineSteps,
    documentos: documentos,
    chamados: chamados,
    faqs: faqDataList,
    linkIndicacao: 'https://telhadoclaro.example/indicacao/USER123',
    indicacoes: [
      { id: 1, nome: 'João Silva', email: 'joao@email.com', data: '2025-12-15', status: 'em-negociacao' },
      { id: 2, nome: 'Maria Santos', email: 'maria@email.com', data: '2025-11-20', status: 'vendido' }
    ],
    form: {
      tipo: '',
      titulo: '',
      descricao: '',
      fotos: []
    },
    
    formatCurrency,
    formatEnergy,
    formatDate,
    formatDateTime,
    
    get indicacoesConvertidas() {
      return this.indicacoes.filter(i => i.status === 'vendido').length;
    },
    
    getStatusText(status) {
      const statusMap = {
        'completed': 'Concluído',
        'active': 'Em Andamento',
        'pending': 'Pendente',
        'aberto': 'Aberto',
        'em-andamento': 'Em Andamento',
        'resolvido': 'Resolvido',
        'fechado': 'Fechado'
      };
      return statusMap[status] || status;
    },
    
    viewDocument(doc) {
      showToast('Visualizando: ' + doc.title, 'info');
      // Em produção, abriria o PDF
    },
    
    async copiarLink() {
      await copyToClipboard(this.linkIndicacao);
    },
    
    submitChamado() {
      if (!this.form.tipo || !this.form.titulo || !this.form.descricao) {
        showToast('Preencha todos os campos', 'error');
        return;
      }
      
      const novoChamado = {
        id: 'CH-2026-' + String(this.chamados.length + 1).padStart(3, '0'),
        titulo: this.form.titulo,
        descricao: this.form.descricao,
        tipo: this.form.tipo,
        status: 'aberto',
        dataAbertura: new Date().toISOString(),
        dataAtualizacao: new Date().toISOString(),
        fotos: this.form.fotos
      };
      
      this.chamados.unshift(novoChamado);
      this.formSuccess = true;
      this.form = { tipo: '', titulo: '', descricao: '', fotos: [] };
      
      showToast('Chamado criado com sucesso!', 'success');
      
      setTimeout(() => {
        this.showForm = false;
        this.formSuccess = false;
      }, 2000);
    },
    
    navigateTo(page) {
      console.log('App Cliente - Navegando para:', page);
      
      // Atualiza estado local primeiro
      this.currentPage = page;
      this.showMenu = false;
      
      // Atualiza estado global APENAS a página, não a visão
      if (window.appState) {
        window.appState.currentPage = page;
        // Garante que a visão permaneça como app-cliente
        if (window.appState.currentView !== 'app-cliente') {
          window.appState.currentView = 'app-cliente';
        }
      }
      
      // Atualiza outros componentes Alpine APENAS a página
      if (window.Alpine) {
        document.querySelectorAll('[x-data]').forEach(el => {
          if (el._x_dataStack && el._x_dataStack[0]) {
            // Atualiza currentPage se existir
            if (el._x_dataStack[0].currentPage !== undefined) {
              el._x_dataStack[0].currentPage = page;
            }
            // Garante que currentView permaneça como app-cliente
            if (el._x_dataStack[0].currentView !== undefined && el._x_dataStack[0].currentView !== 'app-cliente') {
              el._x_dataStack[0].currentView = 'app-cliente';
            }
          }
        });
      }
      
      // Scroll para topo após atualização
      this.$nextTick(() => {
        const content = document.querySelector('.mobile-content');
        if (content) {
          content.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    },
    
    init() {
      // Sincroniza com appState
      if (window.appState) {
        this.currentPage = window.appState.currentPage || 'dashboard';
      }
      
      // Garante que showMenu começa como false
      this.showMenu = false;
    }
  };
}

