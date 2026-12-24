/* ============================================
   Chamados - Lógica de Chamados
   ============================================ */

import { chamados } from './data.js';
import { formatDateTime, showToast } from './utils.js';

export function chamadosData() {
  return {
    currentPage: 'chamados',
    currentView: 'completa',
    chamados: chamados,
    showForm: false,
    formSuccess: false,
    newChamadoId: null,
    form: {
      tipo: '',
      titulo: '',
      descricao: '',
      fotos: [],
      checklist: {
        disjuntor: false,
        inversor: false,
        placas: false,
        wifi: false
      }
    },
    
    formatDateTime,
    
    getStatusText(status) {
      const statusMap = {
        'aberto': 'Aberto',
        'em-andamento': 'Em Andamento',
        'resolvido': 'Resolvido',
        'fechado': 'Fechado'
      };
      return statusMap[status] || status;
    },
    
    handleFileUpload(event) {
      const files = Array.from(event.target.files);
      files.forEach(file => {
        this.form.fotos.push({
          name: file.name,
          size: file.size,
          file: file
        });
      });
    },
    
    removeFile(index) {
      this.form.fotos.splice(index, 1);
    },
    
    submitChamado() {
      // Validação
      if (!this.form.tipo || !this.form.titulo || !this.form.descricao) {
        showToast('Preencha todos os campos obrigatórios', 'error');
        return;
      }
      
      // Cria novo chamado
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
      
      // Adiciona à lista
      this.chamados.unshift(novoChamado);
      this.newChamadoId = novoChamado.id;
      this.formSuccess = true;
      
      // Reset form
      this.form = {
        tipo: '',
        titulo: '',
        descricao: '',
        fotos: [],
        checklist: {
          disjuntor: false,
          inversor: false,
          placas: false,
          wifi: false
        }
      };
      
      showToast('Chamado criado com sucesso!', 'success');
      
      // Esconde formulário após 3 segundos
      setTimeout(() => {
        this.showForm = false;
        this.formSuccess = false;
      }, 3000);
    },
    
    cancelForm() {
      this.showForm = false;
      this.formSuccess = false;
      this.form = {
        tipo: '',
        titulo: '',
        descricao: '',
        fotos: [],
        checklist: {
          disjuntor: false,
          inversor: false,
          placas: false,
          wifi: false
        }
      };
    },
    
    init() {
      console.log('Chamados inicializado');
    }
  };
}

