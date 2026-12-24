// Conteúdo da home da Prumo7. Para publicar um produto novo, acrescente um item em PRODUCTS.
// Só entra o que tem link público funcionando, vídeo ou tela com dados fictícios.
export const WHATSAPP = "5594981183574";
export const INSTAGRAM = "https://www.instagram.com/prumo7.software/";

export function whatsappLink(subject) {
  const text = subject
    ? `Olá! Vi "${subject}" no site da Prumo7 e quero um orçamento.`
    : "Olá! Vim pelo site da Prumo7 e quero um orçamento.";
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
}

// Cliente principal: um ecossistema inteiro, por isso tem seção própria.
export const LEAD_CASE = {
  name: "Inovare Vistorias",
  place: "Vistorias de imóveis, Campinas (SP)",
  summary: "Do site que traz o cliente ao boleto pago, a operação da Inovare roda em software feito pela Prumo7. Imobiliária, vistoriador e administração usam o mesmo sistema, cada um com a sua visão.",
  site: "https://www.inovarevistorias.com.br/",
  // Mesma descrição publicada em laudiff.com.br
  related: {
    text: "A experiência de campo da Inovare também colabora com o Laudiff, app de vistoria desenvolvido pela Prumo7.",
    site: "https://laudiff.com.br",
  },
  videos: [
    { name: "Inovare: o sistema", label: "O sistema", video: "inovare.mp4", poster: "inovare.webp" },
    { name: "Inovare: o financeiro", label: "O financeiro", video: "inovare-financeiro.mp4", poster: "inovare-financeiro.webp" },
  ],
  modules: [
    { name: "Site", detail: "Apresenta os serviços, simula planos e leva ao agendamento." },
    { name: "Agenda", detail: "Bloqueia conflito de horário, permite encaixe e aplica a taxa de cancelamento." },
    { name: "Financeiro", detail: "Emite boletos, dá baixa automática no pagamento e controla contas e notas fiscais." },
    { name: "Portal da imobiliária", detail: "O cliente agenda, acompanha, baixa a fatura e contesta um valor sem ligar." },
    { name: "Painel do vistoriador", detail: "Agenda do dia, laudos e ganhos no celular." },
    { name: "Brasil 360", detail: "Leva a operação a outras cidades, com cadastro, conferência de documentos e contrato digital." },
    { name: "Academia", detail: "Treina o vistoriador com trilha, prova e certificado verificável." },
    { name: "Indicadores", detail: "Faturamento por dia, previsão do mês e registro de quem fez o quê." },
  ],
};

export const CASES = [
  {
    id: "infinity",
    name: "Infinity Celulares",
    place: "Loja e assistência técnica, Ibirama (SC)",
    problem: "Vendas, orçamentos e consertos corriam todos pelo WhatsApp da loja.",
    result: "Vitrine com estoque e carrinho, painel da loja e acompanhamento do conserto do recebimento à entrega.",
    facts: ["Protótipo em 4 dias", "Loja no ar em 18 dias"],
    poster: "infinity.webp",
    video: "infinity.mp4",
  },
];

export const FILTERS = [
  { id: "all", label: "Todos" },
  { id: "sales", label: "Vendas" },
  { id: "realestate", label: "Imobiliário" },
  { id: "management", label: "Gestão" },
  { id: "education", label: "Educação" },
];

export const PRODUCTS = [
  {
    id: "ciranda",
    name: "Ciranda",
    audience: "Creches e prefeituras",
    category: "education",
    status: "Demo aberta",
    pitch: "Avisa a coordenação na hora quando uma sala fica com menos adultos do que deveria ou o portão fica aberto além do combinado.",
    hint: "Na demo, você controla o tablet da sala e o celular da coordenação lado a lado. Leva 2 minutos.",
    cover: "ciranda.webp",
    demo: "https://ciranda-demo.vercel.app/demo",
    site: "https://ciranda-demo.vercel.app",
    featured: true,
    video: "demo-ciranda.mp4",
    wide: true,
  },
  {
    id: "alpendre",
    name: "Alpendre",
    audience: "Imobiliárias",
    category: "realestate",
    status: "Demo aberta",
    pitch: "A locação inteira em uma linha do tempo: proposta, contrato, vistoria, cobrança, repasse e chamados.",
    hint: "Na tela de entrada, escolha um perfil de demonstração, sem cadastro.",
    cover: "alpendre.webp",
    demo: "https://alpendre.imobsaas-api.workers.dev/login",
    site: "https://alpendre.imobsaas-api.workers.dev/",
    video: "demo-alpendre.mp4",
    wide: true,
  },
  {
    id: "aurea",
    name: "Áurea Moda",
    audience: "Lojas de roupa de luxo",
    category: "sales",
    status: "Protótipo navegável",
    pitch: "Vitrine com cara de editorial, provador com hora marcada, aplicativo da cliente e da vendedora e painel da loja.",
    hint: "Use a barra no topo da demo para trocar entre loja, aplicativos e painel.",
    cover: "aurea.webp",
    demo: "/demos/aurea/",
    video: "demo-aurea.mp4",
    wide: true,
  },
  {
    id: "laudiff",
    name: "Laudiff",
    audience: "Vistoriadores e imobiliárias",
    category: "realestate",
    status: "Lista de espera",
    pitch: "O vistoriador fala enquanto anda pelo imóvel e a inteligência artificial monta o rascunho do laudo. Na saída, o app mostra o que mudou desde a entrada. Funciona sem internet.",
    cover: "laudiff.webp",
    video: "laudiff.mp4",
    site: "https://laudiff.com.br",
  },
  {
    id: "leadflow",
    name: "LeadFlow",
    audience: "Equipes de vendas e imobiliárias",
    category: "sales",
    status: "Primeira versão",
    pitch: "Recebe os contatos do WhatsApp e distribui entre os vendedores, um por vez, sem planilha.",
    cover: "leadflow.webp",
    site: "https://lead-flow-five-gamma.vercel.app",
    video: "demo-leadflow.mp4",
    wide: true,
  },
  {
    id: "faixa-cheia",
    name: "Faixa Cheia",
    audience: "Clubes de desbravadores",
    category: "education",
    status: "No ar",
    pitch: "Plataforma de cursos em que o aluno compra, estuda, faz a prova e acompanha as conquistas.",
    cover: "faixa-cheia.webp",
    video: "faixa-cheia.mp4",
    site: "https://www.faixacheia.com",
  },
  {
    id: "agendaqui",
    name: "AgendAqui Esportes",
    audience: "Quadras e arenas",
    category: "management",
    status: "Primeira versão",
    pitch: "Agenda online para a arena receber reservas sem ficar respondendo mensagem.",
    cover: "agendaqui.webp",
    site: "https://agendaaqui-esportes-web.vercel.app",
    video: "demo-agendaqui.mp4",
    wide: true,
  },
  {
    id: "edenicos",
    name: "Edênicos Academy",
    audience: "Escolas e famílias",
    category: "education",
    status: "Demo aberta",
    pitch: "Ensino em forma de jogo: o aluno avança de fase, ganha moedas e os pais acompanham.",
    cover: "edenicos.webp",
    demo: "https://edenico-system.vercel.app/comunidade",
    site: "https://edenico-system.vercel.app",
    video: "demo-edenicos.mp4",
    wide: true,
  },
  {
    id: "inthegrar",
    name: "Inthegrar",
    audience: "Faculdades e cursos",
    category: "education",
    status: "Demo aberta",
    pitch: "Plataforma de ensino com a marca da instituição, do cadastro do aluno à gestão dos cursos.",
    hint: "O acesso de demonstração aparece na própria tela de login.",
    cover: "inthegrar.webp",
    demo: "https://inthegrar-frontend-omega.vercel.app/login",
    site: "https://inthegrar-frontend-omega.vercel.app",
    video: "demo-inthegrar.mp4",
    wide: true,
  },
  {
    id: "solar",
    name: "Portal Solar",
    audience: "Empresas de energia solar",
    category: "management",
    status: "Protótipo navegável",
    pitch: "O cliente acompanha a geração e a economia. A equipe acompanha instalações e chamados.",
    cover: "solar.webp",
    demo: "https://prototype-solar.vercel.app",
    video: "demo-solar.mp4",
    wide: true,
  },
  {
    id: "hiper",
    name: "Hiper Vistorias",
    audience: "Empresa de vistorias",
    category: "realestate",
    status: "No ar",
    pitch: "Site que explica os serviços e leva o pedido de orçamento direto para o WhatsApp.",
    cover: "hiper.webp",
    site: "https://hiper-vistorias.vercel.app",
    video: "demo-hiper.mp4",
    wide: true,
  },
  {
    id: "rca",
    name: "RCA Agent Lab",
    audience: "Equipes de software",
    category: "management",
    status: "Código aberto",
    pitch: "Recebe a planilha de bugs e devolve um relatório com indicadores, causas prováveis e o que fazer para não repetir.",
    cover: "rca.webp",
    site: "https://github.com/Mr-Lucasz/rca-agent-lab",
    siteLabel: "Ver no GitHub",
    video: "demo-rca.mp4",
    wide: true,
  },
  {
    id: "palavra",
    name: "Palavra",
    audience: "Leitura e estudo bíblico",
    category: "education",
    status: "Aplicativo próprio",
    pitch: "Bíblia para ler, anotar e ouvir no celular, com planos de leitura. Funciona sem internet.",
    cover: "palavra.webp",
    video: "demo-palavra.mp4",
    wide: true,
  },
];

export const SERVICES = [
  { name: "Sistema sob medida", detail: "Painel, cadastro, agenda e portal do cliente no lugar da planilha e do controle manual." },
  { name: "Site e loja virtual", detail: "Página rápida, boa no celular e com caminho curto até o contato ou a compra." },
  { name: "Aplicativo", detail: "App para Android e iOS, inclusive com uso sem internet." },
  { name: "Automação de WhatsApp", detail: "Receber, organizar e distribuir contatos, com avisos automáticos para a equipe." },
  { name: "Inteligência artificial", detail: "Agentes que leem dados, geram relatórios e se conectam às ferramentas que você já usa." },
  { name: "Testes e qualidade", detail: "Automação de testes e análise de causa raiz para quem já tem um produto no ar." },
];

export const STEPS = [
  { name: "Conversa", detail: "Você conta o problema e recebe um orçamento sem custo." },
  { name: "Primeira versão em 7 dias", detail: "Você clica nas telas e pede ajustes antes de o resto ser construído." },
  { name: "Construção em partes", detail: "Cada entrega vem com um link para testar." },
  { name: "Testes e publicação", detail: "O sistema passa pelos testes antes de ir ao ar, e o suporte fica combinado." },
];
