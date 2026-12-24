/* ============================================
   Data - Dados Mockados
   ============================================ */

// Dados de geração simulados (últimos 7 dias)
export const generationData = [
  { date: '2026-01-01', value: 45.2 },
  { date: '2026-01-02', value: 48.5 },
  { date: '2026-01-03', value: 42.8 },
  { date: '2026-01-04', value: 50.1 },
  { date: '2026-01-05', value: 47.3 },
  { date: '2026-01-06', value: 46.9 },
  { date: '2026-01-07', value: 49.5 }
];

// Dados de geração em tempo real (últimas 24 horas)
export const realTimeGeneration = [
  { hour: '00:00', value: 0 },
  { hour: '01:00', value: 0 },
  { hour: '02:00', value: 0 },
  { hour: '03:00', value: 0 },
  { hour: '04:00', value: 0 },
  { hour: '05:00', value: 0 },
  { hour: '06:00', value: 0.5 },
  { hour: '07:00', value: 2.3 },
  { hour: '08:00', value: 5.8 },
  { hour: '09:00', value: 8.2 },
  { hour: '10:00', value: 10.5 },
  { hour: '11:00', value: 12.8 },
  { hour: '12:00', value: 14.2 },
  { hour: '13:00', value: 13.5 },
  { hour: '14:00', value: 11.8 },
  { hour: '15:00', value: 9.2 },
  { hour: '16:00', value: 6.5 },
  { hour: '17:00', value: 3.2 },
  { hour: '18:00', value: 0.8 },
  { hour: '19:00', value: 0 },
  { hour: '20:00', value: 0 },
  { hour: '21:00', value: 0 },
  { hour: '22:00', value: 0 },
  { hour: '23:00', value: 0 }
];

// Status da timeline de instalação
export const timelineSteps = [
  {
    id: 1,
    title: 'Vistoria Técnica',
    description: 'Vistoria realizada para análise do local de instalação',
    date: '2025-12-15',
    status: 'completed',
    documents: []
  },
  {
    id: 2,
    title: 'Projeto de Engenharia',
    description: 'Projeto elétrico desenvolvido e aprovado',
    date: '2025-12-20',
    status: 'completed',
    documents: [
      { name: 'Projeto Elétrico.pdf', url: '#' }
    ]
  },
  {
    id: 3,
    title: 'Aprovação da concessionária',
    description: 'Aguardando análise e aprovação pela concessionária',
    date: '2025-12-22',
    status: 'active',
    documents: [],
    alert: 'Prazo estimado: 15 dias úteis'
  },
  {
    id: 4,
    title: 'Instalação',
    description: 'Instalação dos equipamentos no local',
    date: null,
    status: 'pending',
    documents: []
  },
  {
    id: 5,
    title: 'Vistoria Final',
    description: 'Vistoria final para liberação do sistema',
    date: null,
    status: 'pending',
    documents: []
  },
  {
    id: 6,
    title: 'Troca de Medidor',
    description: 'Troca do medidor pela concessionária para início da geração',
    date: null,
    status: 'pending',
    documents: []
  }
];

// Documentos disponíveis
export const documentos = [
  {
    id: 1,
    title: 'Contrato de Prestação de Serviços',
    type: 'contrato',
    date: '2025-12-10',
    size: '245 KB',
    url: '#',
    icon: '📄'
  },
  {
    id: 2,
    title: 'Projeto Elétrico Aprovado',
    type: 'projeto',
    date: '2025-12-20',
    size: '1.2 MB',
    url: '#',
    icon: '📐'
  },
  {
    id: 3,
    title: 'Nota Fiscal - Inversor',
    type: 'nota',
    date: '2025-12-18',
    size: '156 KB',
    url: '#',
    icon: '🧾'
  },
  {
    id: 4,
    title: 'Nota Fiscal - Módulos FV',
    type: 'nota',
    date: '2025-12-18',
    size: '189 KB',
    url: '#',
    icon: '🧾'
  },
  {
    id: 5,
    title: 'Termo de Garantia - Inversor',
    type: 'garantia',
    date: '2025-12-18',
    size: '98 KB',
    url: '#',
    icon: '🛡️'
  },
  {
    id: 6,
    title: 'Termo de Garantia - Módulos',
    type: 'garantia',
    date: '2025-12-18',
    size: '112 KB',
    url: '#',
    icon: '🛡️'
  },
  {
    id: 7,
    title: 'Fatura de Energia - Dezembro/2025',
    type: 'fatura',
    date: '2026-01-05',
    size: '234 KB',
    url: '#',
    icon: '⚡'
  }
];

// Chamados técnicos
export const chamados = [
  {
    id: 'CH-2026-001',
    titulo: 'Sistema não está gerando energia',
    descricao: 'Desde ontem o sistema não está gerando energia. O inversor está com luz vermelha.',
    tipo: 'Falha Técnica',
    status: 'em-andamento',
    dataAbertura: '2026-01-06T10:30:00',
    dataAtualizacao: '2026-01-07T14:20:00',
    fotos: []
  },
  {
    id: 'CH-2026-002',
    titulo: 'Solicitação de limpeza das placas',
    descricao: 'Gostaria de agendar uma limpeza das placas solares.',
    tipo: 'Manutenção',
    status: 'aberto',
    dataAbertura: '2026-01-05T15:45:00',
    dataAtualizacao: '2026-01-05T15:45:00',
    fotos: []
  },
  {
    id: 'CH-2025-045',
    titulo: 'Dúvida sobre fatura de energia',
    descricao: 'Não entendi o valor da taxa mínima na minha fatura.',
    tipo: 'Dúvida',
    status: 'resolvido',
    dataAbertura: '2025-12-28T09:15:00',
    dataAtualizacao: '2025-12-28T16:30:00',
    fotos: []
  }
];

// Dados do sistema
export const systemData = {
  potenciaInstalada: 5.0, // kWp
  geracaoHoje: 12.5, // kWh
  geracaoMes: 320.5, // kWh
  geracaoTotal: 1250.8, // kWh
  economiaHoje: 8.75, // R$
  economiaMes: 224.35, // R$
  economiaTotal: 875.56, // R$
  tarifa: 0.70, // R$/kWh (tarifa da concessionária Porto Claro)
  status: 'ativo',
  ultimaAtualizacao: '2026-01-07T14:30:00'
};

// Dados de impacto ambiental
export const impactData = {
  co2Evitado: 125.08, // kg CO2
  arvoresSalvas: 6,
  banhosQuentes: 1250 // equivalente em banhos de 10 min
};

// FAQ - Dúvidas Frequentes
export const faqData = [
  {
    id: 1,
    pergunta: 'O que é a Taxa Mínima na minha fatura?',
    resposta: 'A Taxa Mínima é um valor fixo cobrado pela concessionária mesmo quando você consome menos energia do que o mínimo estabelecido. Ela garante a disponibilidade do serviço de energia elétrica. Com energia solar, você pode reduzir ou eliminar essa taxa dependendo da sua geração.',
    categoria: 'Fatura'
  },
  {
    id: 2,
    pergunta: 'O que é o Fio B?',
    resposta: 'O Fio B é a tarifa de uso do sistema de distribuição (TUSD) aplicada pela concessionária. Mesmo gerando sua própria energia, você ainda paga uma taxa pelo uso da rede elétrica para injetar o excedente e consumir quando não há sol.',
    categoria: 'Fatura'
  },
  {
    id: 3,
    pergunta: 'Por que minha geração está menor que o esperado?',
    resposta: 'Vários fatores podem afetar a geração: clima nublado, sombreamento (folhas, poeira), sujeira nas placas, ou problemas técnicos. Verifique se há sombras nas placas e se estão limpas. Se persistir, abra um chamado técnico.',
    categoria: 'Geração'
  },
  {
    id: 4,
    pergunta: 'Como funciona o sistema de créditos de energia?',
    resposta: 'Quando você gera mais energia do que consome, o excedente vira créditos que podem ser usados em até 60 meses. Esses créditos abatem o consumo da rede elétrica, reduzindo sua conta de luz.',
    categoria: 'Créditos'
  },
  {
    id: 5,
    pergunta: 'Preciso limpar as placas solares?',
    resposta: 'Sim, recomenda-se limpeza a cada 6 meses ou quando houver queda significativa na geração. Placas sujas podem reduzir a eficiência em até 20%. Você pode agendar uma limpeza pelo app.',
    categoria: 'Manutenção'
  },
  {
    id: 6,
    pergunta: 'O que fazer se o inversor estiver com luz vermelha?',
    resposta: 'Luz vermelha indica falha. Primeiro, verifique se o disjuntor está ligado. Se estiver, desligue e ligue novamente. Se persistir, abra um chamado técnico pelo app com foto do inversor.',
    categoria: 'Troubleshooting'
  }
];

// Dados da calculadora - Tarifas da concessionária Porto Claro
export const calculatorData = {
  tarifas: {
    monofasico: 0.70,
    bifasico: 0.70,
    trifasico: 0.70
  },
  irradiacaoPortoClaro: 4.5, // kWh/m²/dia
  eficienciaSistema: 0.75, // 75% de eficiência
  precoPorWatt: 4.50 // R$ por Wp instalado
};

