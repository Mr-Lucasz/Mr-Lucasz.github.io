/* ============================================
   Calculadora - Lógica da Calculadora
   ============================================ */

import { calculatorData } from './data.js';
import { formatCurrency, formatEnergy } from './utils.js';

export function calculadoraData() {
  return {
    currentPage: 'calculadora',
    currentView: 'completa',
    resultados: null,
    form: {
      valorFatura: '',
      cidade: '',
      tipoLigacao: ''
    },
    
    formatCurrency,
    formatEnergy,
    
    calcular() {
      const valorFatura = parseFloat(this.form.valorFatura);
      const tipoLigacao = this.form.tipoLigacao;
      
      if (!valorFatura || !tipoLigacao) {
        return;
      }
      
      // Tarifa baseada no tipo de ligação
      const tarifa = calculatorData.tarifas[tipoLigacao] || 0.70;
      
      // Consumo mensal estimado (baseado na fatura)
      const consumoMensal = valorFatura / tarifa;
      
      // Irradiação solar de Porto Claro
      const irradiacao = calculatorData.irradiacaoPortoClaro; // kWh/m²/dia
      
      // Geração mensal estimada (considerando eficiência)
      const diasNoMes = 30;
      const eficiencia = calculatorData.eficienciaSistema;
      
      // Potência necessária para gerar o consumo
      const potenciaNecessaria = consumoMensal / (irradiacao * diasNoMes * eficiencia);
      
      // Arredonda para cima para garantir geração suficiente
      const potenciaSistema = Math.ceil(potenciaNecessaria * 10) / 10; // kWp
      
      // Geração mensal estimada
      const geracaoMensal = potenciaSistema * irradiacao * diasNoMes * eficiencia;
      
      // Módulos necessários (considerando módulos de 550W)
      const potenciaModulo = 0.55; // kW por módulo
      const modulosNecessarios = Math.ceil(potenciaSistema / potenciaModulo);
      
      // Economia mensal
      const economiaMensal = geracaoMensal * tarifa;
      
      // Investimento estimado
      const precoPorWatt = calculatorData.precoPorWatt;
      const investimento = potenciaSistema * 1000 * precoPorWatt; // Converte kW para W
      
      // Payback (anos)
      const economiaAnual = economiaMensal * 12;
      const payback = (investimento / economiaAnual).toFixed(1);
      
      this.resultados = {
        consumoMensal: consumoMensal,
        geracaoEstimada: geracaoMensal,
        economiaMensal: economiaMensal,
        economiaAnual: economiaAnual,
        modulosNecessarios: modulosNecessarios,
        potenciaSistema: potenciaSistema,
        investimento: investimento,
        payback: payback,
        tarifa: tarifa,
        irradiacao: irradiacao
      };
      
      // Scroll para resultados
      this.$nextTick(() => {
        const resultsElement = document.querySelector('.calculadora-results');
        if (resultsElement) {
          resultsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    },
    
    init() {
      console.log('Calculadora inicializada');
    }
  };
}

