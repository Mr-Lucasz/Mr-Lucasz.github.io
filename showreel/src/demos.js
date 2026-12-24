// Roteiro dos vídeos curtos. `file` vem de ../captures e `to` é até onde a página rola, em pixels.
export const DEMOS = {
  alpendre: { name: "Alpendre", steps: [
    { file: "alpendre-0.jpg", line: "A locação do contrato ao chamado", to: 2100 },
    { file: "alpendre-1.jpg", line: "Painel com a carteira inteira", to: 340 },
    { file: "alpendre-2.jpg", line: "Cada locação em uma linha do tempo", to: 300 },
    { file: "alpendre-3.jpg", line: "Cobranças e repasses do mês", to: 300 },
  ] },
  aurea: { name: "Áurea Moda", steps: [
    { file: "aurea-0.jpg", line: "Verão e festa na mesma vitrine", to: 3000 },
    { file: "aurea-1.jpg", line: "Tamanho, sacola ou prova na loja" },
    { file: "aurea-2.jpg", line: "Provador com hora marcada" },
    { file: "aurea-3.jpg", line: "Vendas e estoque no painel" },
  ] },
  ciranda: { name: "Ciranda", steps: [
    { file: "ciranda-0.jpg", line: "Segurança em tempo real para creches", to: 1300 },
    { file: "ciranda-1.jpg", line: "Tablet da sala e celular da coordenação" },
    { file: "ciranda-2.jpg", line: "O portão abre e o sistema registra" },
  ] },
  leadflow: { name: "LeadFlow", steps: [
    { file: "leadflow-0.jpg", line: "Contatos do WhatsApp em um só lugar" },
    { file: "leadflow-0.jpg", line: "Um contato por vez para cada vendedor", from: 700, to: 2000 },
  ] },
  agendaqui: { name: "AgendAqui Esportes", steps: [
    { file: "agendaqui-0.jpg", line: "Reserva de quadra sem troca de mensagem" },
    { file: "agendaqui-0.jpg", line: "O que a arena ganha", from: 950, to: 2250 },
  ] },
  solar: { name: "Telhado Claro", steps: [
    { file: "solar-0.jpg", line: "Geração e economia do cliente" },
    { file: "solar-1.jpg", line: "Visão do cliente no aplicativo" },
    { file: "solar-2.jpg", line: "Visão do vendedor e do gestor" },
  ] },
  edenicos: { name: "Edênicos Academy", steps: [
    { file: "edenicos-0.jpg", line: "Estudar vira um jogo", to: 600 },
    { file: "edenicos-1.jpg", line: "O aluno escolhe o personagem" },
    { file: "edenicos-2.jpg", line: "Classificação da turma", to: 400 },
  ] },
  inthegrar: { name: "Inthegrar", steps: [
    { file: "inthegrar-0.jpg", line: "Ensino com a marca da instituição" },
    { file: "inthegrar-0.jpg", line: "Módulos para cada área", from: 700, to: 2700 },
  ] },
  entrega: { name: "Falta Pouco", steps: [
    { file: "entrega-0.jpg", line: "O cliente sabe o que falta e quando chega" },
    { file: "entrega-1.jpg", line: "Cada item do pedido, sem ligar para a loja" },
    { file: "entrega-2.jpg", line: "A loja organiza as cargas do dia" },
    { file: "entrega-3.jpg", line: "Entregou, o pedido atualiza sozinho" },
  ] },
  oficina: { name: "Oficina Ponto Morto", steps: [
    { file: "oficina-0.jpg", line: "O cliente aprova o orçamento no celular" },
    { file: "oficina-1.jpg", line: "O conserto anda e ele acompanha" },
    { file: "oficina-2.jpg", line: "O quadro mostra cada carro" },
  ] },
  garagem: { name: "Garagem Pátio Sabiá", steps: [
    { file: "garagem-0.jpg", line: "Carros e motos em uma vitrine só", to: 560 },
    { file: "garagem-1.jpg", line: "Avaliação da troca e parcela na hora" },
  ] },
  "moto-eletrica": { name: "Zunido Elétricas", steps: [
    { file: "moto-eletrica-0.jpg", line: "Cada modelo com preço e autonomia" },
    { file: "moto-eletrica-1.jpg", line: "O cliente calcula a economia" },
    { file: "moto-eletrica-2.jpg", line: "E agenda o teste" },
  ] },
  estetica: { name: "Casa Nácar", steps: [
    { file: "estetica-0.jpg", line: "Estética com agenda online" },
    { file: "estetica-1.jpg", line: "Cuidado, profissional e horário" },
    { file: "estetica-2.jpg", line: "O horário cai na agenda da equipe" },
  ] },
  veterinaria: { name: "Bicho Miúdo", steps: [
    { file: "veterinaria-0.jpg", line: "A carteirinha de cada bicho" },
    { file: "veterinaria-1.jpg", line: "Vacina atrasada vira consulta" },
    { file: "veterinaria-2.jpg", line: "Vários bichos no mesmo cadastro" },
  ] },
  agro: { name: "Lida Mansa", steps: [
    { file: "agro-0.jpg", line: "O rebanho anotado no curral" },
    { file: "agro-1.jpg", line: "Pesagem mesmo sem internet" },
    { file: "agro-2.jpg", line: "E o ganho de cada animal na lista" },
  ] },
  portal: { name: "Pode Deixar", steps: [
    { file: "portal-0.jpg", line: "O cliente vê a conta e paga pelo celular" },
    { file: "portal-1.jpg", line: "Pagou, a baixa aparece na hora" },
    { file: "portal-2.jpg", line: "A empresa responde em um lugar só" },
    { file: "portal-3.jpg", line: "O mesmo portal, com a cara do seu ramo" },
  ] },
  obra: { name: "Chão Batido", steps: [
    { file: "obra-0.jpg", line: "Quanto da obra já está pronto" },
    { file: "obra-1.jpg", line: "O campo registra o dia pelo celular" },
    { file: "obra-2.jpg", line: "Fechou o dia, a obra atualiza" },
    { file: "obra-3.jpg", line: "E a medição já sai calculada" },
  ] },
  clinica: { name: "Já Te Chamo", steps: [
    { file: "clinica-0.jpg", line: "O paciente acompanha a fila no celular" },
    { file: "clinica-1.jpg", line: "A recepção chama e prioriza" },
    { file: "clinica-2.jpg", line: "A TV da sala mostra a senha" },
    { file: "clinica-3.jpg", line: "Agenda da semana" },
  ] },
  hiper: { name: "Hiper Vistorias", steps: [
    { file: "hiper-0.jpg", line: "Site que leva ao pedido de orçamento" },
    { file: "hiper-0.jpg", line: "Serviços e passo a passo", from: 1000, to: 2500 },
  ] },
  rca: { name: "RCA Agent Lab", steps: [
    { file: "rca-0.jpg", line: "A planilha de bugs vira relatório" },
    { file: "rca-0.jpg", line: "Indicadores e causa de cada grupo", from: 700, to: 2600 },
  ] },
  palavra: { name: "Palavra", phone: true, steps: [
    { file: "palavra-0.jpg", line: "O dia começa com uma leitura" },
    { file: "palavra-1.jpg", line: "Ler, anotar e ouvir" },
    { file: "palavra-2.jpg", line: "Planos no seu ritmo" },
  ] },
};
