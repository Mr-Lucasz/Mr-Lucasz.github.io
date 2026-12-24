/* ============================================
   Main - Orquestrador Principal
   ============================================ */

import { loadComponent } from './utils.js';
import { dashboardData } from './dashboard.js';
import { timelineData } from './timeline.js';
import { documentosData } from './documentos.js';
import { chamadosData } from './chamados.js';
import { calculadoraData } from './calculadora.js';
import { clubeData } from './clube-indicacoes.js';
import { faqData } from './faq.js';
import { appClienteData } from './app-cliente.js';
import { appVendedorData } from './app-vendedor.js';

// Estado global da aplicação
export const appState = {
  currentPage: 'dashboard',
  currentView: 'completa', // completa, app-cliente, app-vendedor
  components: {},
  data: {}
};

// No portal, só a página atual aparece
function showCurrentPage() {
  if (appState.currentView !== 'completa') return;
  document.querySelectorAll('section[data-view]').forEach(section => {
    if (section.id.startsWith('app-')) return;
    section.style.display = section.id === appState.currentPage ? '' : 'none';
  });
}

// Função para navegar entre páginas
export function navigateTo(page) {
  appState.currentPage = page;
  
  // Atualiza todos os componentes Alpine
  if (window.Alpine) {
    document.querySelectorAll('[x-data]').forEach(el => {
      if (el._x_dataStack && el._x_dataStack[0]) {
        el._x_dataStack[0].currentPage = page;
      }
    });
  }
  
  setTimeout(showCurrentPage, 0);
  
  // Scroll para o topo
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Função para mudar de visão
export function changeView(viewName) {
  renderView(viewName);
  navigateTo('dashboard');
}

// Registra componentes Alpine
function registerAlpineComponents() {
  if (window.Alpine) {
    window.Alpine.data('dashboardData', dashboardData);
    window.Alpine.data('timelineData', timelineData);
    window.Alpine.data('documentosData', documentosData);
    window.Alpine.data('chamadosData', chamadosData);
    window.Alpine.data('calculadoraData', calculadoraData);
    window.Alpine.data('clubeData', clubeData);
    window.Alpine.data('faqData', faqData);
    window.Alpine.data('appClienteData', appClienteData);
    window.Alpine.data('appVendedorData', appVendedorData);
  }
}

// Carrega todos os componentes
export async function loadComponents() {
  const container = document.getElementById('app');
  if (!container) return;
  
  // IMPORTANTE: Registra componentes Alpine ANTES de carregar HTML
  // Isso garante que quando o Alpine processar o HTML, os componentes já estarão disponíveis
  registerAlpineComponents();
  
  // Limpa container
  container.innerHTML = '';
  
  // Carrega componentes principais (sem header/footer - serão renderizados conforme a visão)
  const components = [
    'nav-completa',
    'dashboard',
    'timeline',
    'documentos',
    'chamados',
    'calculadora',
    'clube-indicacoes',
    'faq',
    'app-cliente',
    'app-vendedor'
  ];
  
  // Carrega HTML de todos os componentes
  for (const component of components) {
    try {
      // Verifica se o componente já existe antes de carregar (evita duplicação)
      let existingElement = null;
      if (component === 'nav-completa') {
        existingElement = container.querySelector('nav.nav-completa, nav[data-view*="minimalista"], nav[data-view*="tecnica"], nav[data-view*="completa"]');
      } else {
        // Busca mais específica para evitar duplicação
        existingElement = container.querySelector(`section#${component}, #${component}`);
        // Se não encontrou, busca por qualquer elemento com esse id
        if (!existingElement) {
          existingElement = document.getElementById(component);
          // Se encontrou mas não está no container, remove
          if (existingElement && !container.contains(existingElement)) {
            existingElement.remove();
            existingElement = null;
          }
        }
      }
      
      if (existingElement) {
        console.warn(`Componente ${component} já existe, removendo duplicata...`);
        existingElement.remove();
      }
      
      const html = await loadComponent(`components/${component}.html`);
      // Insere navegação no início, outros componentes no final
      if (component === 'nav-completa') {
        container.insertAdjacentHTML('afterbegin', html);
      } else {
        container.insertAdjacentHTML('beforeend', html);
      }
    } catch (error) {
      console.error(`Erro ao carregar componente ${component}:`, error);
    }
  }
  
  // Aguarda Alpine processar o HTML inserido
  await new Promise(resolve => setTimeout(resolve, 100));
  
  // Remove duplicatas de componentes (segurança extra)
  const allSections = container.querySelectorAll('section[id]');
  const seenIds = new Set();
  allSections.forEach(section => {
    const id = section.getAttribute('id');
    if (id && seenIds.has(id)) {
      console.warn(`Removendo duplicata do componente: ${id}`);
      section.remove();
    } else if (id) {
      seenIds.add(id);
    }
  });
  
  // Renderiza a visão inicial
  renderView('completa');
}

// Renderiza a visão selecionada
export function renderView(viewName) {
  appState.currentView = viewName;
  
  // Atualiza o seletor de visões
  const viewSelector = document.querySelector('.view-selector');
  if (viewSelector && viewSelector._x_dataStack && viewSelector._x_dataStack[0]) {
    viewSelector._x_dataStack[0].currentView = viewName;
  }
  
  // Mantém o seletor de visões sempre visível
  if (viewSelector) {
    viewSelector.style.display = '';
  }
  
  // Atualiza todos os componentes Alpine
  if (window.Alpine) {
    document.querySelectorAll('[x-data]').forEach(el => {
      if (el._x_dataStack && el._x_dataStack[0]) {
        el._x_dataStack[0].currentView = viewName;
      }
    });
  }
  
  // Mostra/esconde componentes conforme a visão (sections e navs)
  const elements = document.querySelectorAll('section[id], nav[data-view]');
  elements.forEach(element => {
    const viewAttr = element.getAttribute('data-view');
    const elementId = element.getAttribute('id');
    
    // Apps mobile (app-cliente e app-vendedor) sempre respeitam sua própria visão
    if (elementId === 'app-cliente') {
      element.style.display = (viewName === 'app-cliente') ? '' : 'none';
      return;
    }
    
    if (elementId === 'app-vendedor') {
      element.style.display = (viewName === 'app-vendedor') ? '' : 'none';
      return;
    }
    
    // Para outras seções, verifica data-view
    if (viewAttr) {
      const views = viewAttr.split(',').map(v => v.trim());
      // Se o elemento tem data-view, mostra apenas se a visão atual está na lista
      // Mas não mostra seções desktop quando estamos em visões de app
      if (views.includes(viewName) && viewName !== 'app-cliente' && viewName !== 'app-vendedor') {
        element.style.display = '';
      } else {
        element.style.display = 'none';
      }
    } else {
      // Elementos sem data-view são sempre visíveis, exceto em visões de app
      if (viewName === 'app-cliente' || viewName === 'app-vendedor') {
        // Em visões de app, esconde seções desktop sem data-view
        if (elementId && !elementId.startsWith('app-')) {
          element.style.display = 'none';
        } else {
          element.style.display = '';
        }
      } else {
        element.style.display = '';
      }
    }
  });
  
  // Ajusta layout conforme a visão
  document.body.className = `view-${viewName}`;
  setTimeout(showCurrentPage, 0);
}

// Inicializa Alpine.js com dados globais
export function initAlpine() {
  // Disponibiliza funções globais ANTES de qualquer coisa
  window.navigateTo = navigateTo;
  window.changeView = changeView;
  window.appState = appState;
  
  // Registra componentes Alpine
  if (window.Alpine) {
    window.Alpine.data('dashboardData', dashboardData);
    window.Alpine.data('timelineData', timelineData);
    window.Alpine.data('documentosData', documentosData);
    window.Alpine.data('chamadosData', chamadosData);
    window.Alpine.data('calculadoraData', calculadoraData);
    window.Alpine.data('clubeData', clubeData);
    window.Alpine.data('faqData', faqData);
    window.Alpine.data('appClienteData', appClienteData);
    window.Alpine.data('appVendedorData', appVendedorData);
  }
}

// Inicialização principal
export async function init() {
  try {
    // Verifica se Alpine está disponível
    if (!window.Alpine) {
      console.warn('Alpine.js não está disponível ainda, aguardando...');
      await new Promise(resolve => {
        const checkAlpine = setInterval(() => {
          if (window.Alpine) {
            clearInterval(checkAlpine);
            resolve();
          }
        }, 50);
        // Timeout de segurança
        setTimeout(() => {
          clearInterval(checkAlpine);
          resolve();
        }, 5000);
      });
    }
    
    if (!window.Alpine) {
      throw new Error('Alpine.js não foi carregado');
    }
    
    // Disponibiliza funções globais primeiro
    window.navigateTo = navigateTo;
    window.changeView = changeView;
    window.appState = appState;
    
    // IMPORTANTE: Registra componentes Alpine ANTES de qualquer coisa
    // Isso garante que quando o HTML for inserido, os componentes já estarão disponíveis
    window.Alpine.data('dashboardData', dashboardData);
    window.Alpine.data('timelineData', timelineData);
    window.Alpine.data('documentosData', documentosData);
    window.Alpine.data('chamadosData', chamadosData);
    window.Alpine.data('calculadoraData', calculadoraData);
    window.Alpine.data('clubeData', clubeData);
    window.Alpine.data('faqData', faqData);
    window.Alpine.data('appClienteData', appClienteData);
    window.Alpine.data('appVendedorData', appVendedorData);
    
    // Inicializa Alpine (registra componentes novamente para garantir)
    initAlpine();
    
    // Carrega componentes
    await loadComponents();
    
    // Aguarda Alpine processar tudo
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Define página inicial
    navigateTo('dashboard');
    
    // Renderiza visão inicial
    renderView('completa');
    
    console.log('Aplicação inicializada com sucesso!');
  } catch (error) {
    console.error('Erro ao inicializar aplicação:', error);
  }
}

// Inicializa quando o DOM estiver pronto
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

