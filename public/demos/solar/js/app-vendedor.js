/* ============================================
   App Vendedor/Gestor - Lógica do App Mobile
   ============================================ */

import { chamados } from './data.js';
import { formatCurrency, formatDate, formatDateTime, showToast } from './utils.js';

export function appVendedorData() {
  return {
    currentPage: 'dashboard',
    currentView: 'app-vendedor',
    showMenu: false,
    filterProjetos: 'todos',
    filterChamados: 'todos',
    searchCliente: '',
    
    stats: {
      projetosAtivos: 12,
      totalClientes: 45,
      chamadosAbertos: 5,
      receitaMes: 125000
    },
    
    projetosRecentes: [
      {
        id: 1,
        cliente: 'João Silva',
        endereco: 'Rua das Flores, 123 - Porto Claro',
        potencia: 5.0,
        status: 'em-andamento',
        data: '2026-01-05'
      },
      {
        id: 2,
        cliente: 'Maria Santos',
        endereco: 'Av. Principal, 456 - Vila Nova',
        potencia: 7.5,
        status: 'concluido',
        data: '2025-12-20'
      },
      {
        id: 3,
        cliente: 'Pedro Costa',
        endereco: 'Rua Central, 789 - Serra Alta',
        potencia: 10.0,
        status: 'pendente',
        data: '2026-01-08'
      }
    ],
    
    projetos: [
      {
        id: 1,
        cliente: 'João Silva',
        endereco: 'Rua das Flores, 123 - Porto Claro',
        potencia: 5.0,
        status: 'em-andamento',
        data: '2026-01-05'
      },
      {
        id: 2,
        cliente: 'Maria Santos',
        endereco: 'Av. Principal, 456 - Vila Nova',
        potencia: 7.5,
        status: 'concluido',
        data: '2025-12-20'
      },
      {
        id: 3,
        cliente: 'Pedro Costa',
        endereco: 'Rua Central, 789 - Serra Alta',
        potencia: 10.0,
        status: 'pendente',
        data: '2026-01-08'
      },
      {
        id: 4,
        cliente: 'Ana Oliveira',
        endereco: 'Rua Nova, 321 - Porto Claro',
        potencia: 6.0,
        status: 'em-andamento',
        data: '2026-01-03'
      }
    ],
    
    clientes: [
      {
        id: 1,
        nome: 'João Silva',
        email: 'joao@email.com',
        telefone: '(00) 90000-1111'
      },
      {
        id: 2,
        nome: 'Maria Santos',
        email: 'maria@email.com',
        telefone: '(00) 90000-2222'
      },
      {
        id: 3,
        nome: 'Pedro Costa',
        email: 'pedro@email.com',
        telefone: '(00) 90000-3333'
      },
      {
        id: 4,
        nome: 'Ana Oliveira',
        email: 'ana@email.com',
        telefone: '(00) 90000-4444'
      }
    ],
    
    chamadosGestor: chamados.map(c => ({
      ...c,
      cliente: 'Cliente ' + c.id.split('-')[2]
    })),
    
    equipe: [
      {
        id: 1,
        nome: 'Carlos Instalador',
        cargo: 'Técnico Instalador',
        telefone: '(00) 90000-5555',
        projetosAtivos: 3
      },
      {
        id: 2,
        nome: 'Roberto Vendedor',
        cargo: 'Vendedor',
        telefone: '(00) 90000-6666',
        projetosAtivos: 5
      },
      {
        id: 3,
        nome: 'Fernanda Suporte',
        cargo: 'Atendimento',
        telefone: '(00) 90000-7777',
        projetosAtivos: 2
      }
    ],
    
    formatCurrency,
    formatDate,
    formatDateTime,
    
    get filteredProjetos() {
      if (this.filterProjetos === 'todos') {
        return this.projetos;
      }
      return this.projetos.filter(p => p.status === this.filterProjetos);
    },
    
    get filteredChamados() {
      if (this.filterChamados === 'todos') {
        return this.chamadosGestor;
      }
      return this.chamadosGestor.filter(c => c.status === this.filterChamados);
    },
    
    get filteredClientes() {
      if (!this.searchCliente) {
        return this.clientes;
      }
      const search = this.searchCliente.toLowerCase();
      return this.clientes.filter(c => 
        c.nome.toLowerCase().includes(search) ||
        c.email.toLowerCase().includes(search) ||
        c.telefone.includes(search)
      );
    },
    
    filtrarClientes() {
      // Reativo através do computed
    },
    
    getStatusText(status) {
      const statusMap = {
        'aberto': 'Aberto',
        'em-andamento': 'Em Andamento',
        'resolvido': 'Resolvido',
        'fechado': 'Fechado'
      };
      return statusMap[status] || status;
    },
    
    verProjeto(projeto) {
      showToast('Visualizando projeto: ' + projeto.cliente, 'info');
      // Em produção, abriria detalhes do projeto
    },
    
    verCliente(cliente) {
      showToast('Visualizando cliente: ' + cliente.nome, 'info');
      // Em produção, abriria detalhes do cliente
    },
    
    verChamado(chamado) {
      showToast('Visualizando chamado: ' + chamado.titulo, 'info');
      // Em produção, abriria detalhes do chamado
    },
    
    gerarRelatorio(tipo) {
      showToast('Gerando relatório de ' + tipo + '...', 'info');
      // Em produção, geraria o relatório
    },
    
    navigateTo(page) {
      console.log('App Vendedor - Navegando para:', page);
      
      // Atualiza estado local
      this.currentPage = page;
      this.showMenu = false;
      
      // Atualiza estado global APENAS a página, não a visão
      if (window.appState) {
        window.appState.currentPage = page;
        // Garante que a visão permaneça como app-vendedor
        if (window.appState.currentView !== 'app-vendedor') {
          window.appState.currentView = 'app-vendedor';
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
            // Garante que currentView permaneça como app-vendedor
            if (el._x_dataStack[0].currentView !== undefined && el._x_dataStack[0].currentView !== 'app-vendedor') {
              el._x_dataStack[0].currentView = 'app-vendedor';
            }
          }
        });
      }
      
      // Scroll para topo
      this.$nextTick(() => {
        const content = document.querySelector('.mobile-content');
        if (content) {
          content.scrollTop = 0;
        }
      });
    },
    
    init() {
      if (window.appState) {
        this.currentPage = window.appState.currentPage || 'dashboard';
      }
      
      // Garante que navigateTo está disponível
      if (!this.navigateTo) {
        this.navigateTo = (page) => {
          this.currentPage = page;
          this.showMenu = false;
          if (window.appState) {
            window.appState.currentPage = page;
          }
        };
      }
    }
  };
}

