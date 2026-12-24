/* global Chart */
/* ============================================
   Dashboard - Lógica e Integração Chart.js
   ============================================ */

import { systemData, impactData, realTimeGeneration } from './data.js';
import { formatCurrency, formatEnergy, formatDateTime } from './utils.js';

let generationChart = null;

export function dashboardData() {
  return {
    currentPage: 'dashboard',
    currentView: 'completa',
    data: systemData,
    impact: impactData,
    systemStatus: systemData.status,
    
    formatCurrency,
    formatEnergy,
    formatDateTime,
    
    formatCO2(value) {
      return value.toFixed(2) + ' kg';
    },
    
    init() {
      // Aguarda um pouco para garantir que o DOM está pronto
      this.$nextTick(() => {
        this.initCharts();
      });
    },
    
    initCharts() {
      this.initGenerationChart();
      this.initComparisonChart();
    },
    
    initGenerationChart() {
      const ctx = document.getElementById('generationChart');
      if (!ctx) return;
      
      // Verifica se Chart.js está disponível
      if (typeof Chart === 'undefined') {
        console.warn('Chart.js não está disponível');
        return;
      }
      
      const labels = realTimeGeneration.map(item => item.hour);
      const data = realTimeGeneration.map(item => item.value);
      
      generationChart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: labels,
          datasets: [{
            label: 'Geração (kWh)',
            data: data,
            borderColor: '#C2571A',
            backgroundColor: 'rgba(255, 107, 53, 0.1)',
            borderWidth: 2,
            fill: true,
            tension: 0.4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: true,
          plugins: {
            legend: {
              display: false
            },
            tooltip: {
              callbacks: {
                label: function(context) {
                  return formatEnergy(context.parsed.y);
                }
              }
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                callback: function(value) {
                  return value + ' kWh';
                }
              }
            }
          }
        }
      });
    },
    
    initComparisonChart() {
      const ctx = document.getElementById('comparisonChart');
      if (!ctx) return;
      
      // Verifica se Chart.js está disponível
      if (typeof Chart === 'undefined') {
        console.warn('Chart.js não está disponível');
        return;
      }
      
      // Dados simulados para comparação
      const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
      const comSolar = [150, 180, 200, 190, 220, 210];
      const semSolar = [450, 480, 500, 490, 520, 510];
      
      new Chart(ctx, {
        type: 'bar',
        data: {
          labels: meses,
          datasets: [
            {
              label: 'Com Solar',
              data: comSolar,
              backgroundColor: '#27AE60',
              borderRadius: 8
            },
            {
              label: 'Sem Solar',
              data: semSolar,
              backgroundColor: '#E74C3C',
              borderRadius: 8
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: true,
          plugins: {
            legend: {
              position: 'top',
            },
            tooltip: {
              callbacks: {
                label: function(context) {
                  return context.dataset.label + ': ' + formatCurrency(context.parsed.y);
                }
              }
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                callback: function(value) {
                  return formatCurrency(value);
                }
              }
            }
          }
        }
      });
    }
  };
}

// Função para atualizar dados em tempo real (simulação)
export function updateDashboardData() {
  // Simula atualização de dados
  if (generationChart) {
    const newData = realTimeGeneration.map(item => item.value + (Math.random() * 2 - 1));
    generationChart.data.datasets[0].data = newData;
    generationChart.update('none');
  }
}

// Atualiza a cada 30 segundos (simulação)
setInterval(updateDashboardData, 30000);

