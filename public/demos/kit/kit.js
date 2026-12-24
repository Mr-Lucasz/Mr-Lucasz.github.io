// Barra de demonstração e utilidades comuns às demos com marca fictícia.
export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
export const money = (value, digits = 2) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: digits, maximumFractionDigits: digits });

let timer;
export function toast(text) {
  let box = $(".demo-toast");
  if (!box) {
    box = document.createElement("div");
    box.className = "demo-toast";
    box.setAttribute("role", "status");
    document.body.append(box);
  }
  box.textContent = text;
  requestAnimationFrame(() => box.classList.add("on"));
  clearTimeout(timer);
  timer = setTimeout(() => box.classList.remove("on"), 3200);
}

// Próximos dias de atendimento, sem domingo, Natal e Ano-Novo.
export function nextDays(count) {
  const days = [];
  const day = new Date();
  while (days.length < count) {
    day.setDate(day.getDate() + 1);
    if (day.getDay() && !["25/12", "01/01"].includes(day.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }))) days.push(new Date(day));
  }
  return days;
}
export const shortDay = (date) => date.toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "2-digit" }).replace(".", "");

// Botões de dia em faixa: <small>sáb</small><b>26</b>.
export const dayLabel = (date) => `<small>${date.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "")}</small><b>${date.getDate()}</b>`;

// Pinta a parte percorrida dos controles deslizantes.
export const paintRanges = () => $$("input[type=range]").forEach((input) => input.style.setProperty("--p", `${((input.value - input.min) / (input.max - input.min)) * 100}%`));
document.addEventListener("input", paintRanges);

const ICONS = {
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  board: '<path d="M4 4h4v16H4zM10 4h4v10h-4zM16 4h4v13h-4z"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 2.5V7M16 2.5V7"/>',
  people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 5a3.500 3.500 0 0 1 0 6.500M18 14.500c2.200.8 3.500 2.700 3.500 5.500"/>',
  truck: '<path d="M2 5h12v12H2zM14 9h4l4 4v4h-8"/><circle cx="7" cy="18.5" r="2"/><circle cx="17.5" cy="18.5" r="2"/>',
  box: '<path d="M12 2.500l8.500 4.500v10L12 21.500 3.500 17V7zM3.500 7l8.500 4.500L20.500 7M12 11.500v10"/>',
  doc: '<path d="M5 2.500h10l4 4v15H5zM8.500 10h7M8.500 14h7M8.500 18h4"/>',
  tv: '<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M8 21h8"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4"/>',
};
$$("[data-icon]").forEach((button) => button.insertAdjacentHTML("afterbegin", `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[button.dataset.icon]}</svg>`));

// Liga botões [data-view] às seções de mesmo id.
export function views(onChange = () => {}) {
  const buttons = $$("[data-view]");
  const show = (id) => {
    buttons.forEach((button) => button.setAttribute("aria-pressed", button.dataset.view === id));
    buttons.forEach((button) => { document.getElementById(button.dataset.view).hidden = button.dataset.view !== id; });
    onChange(id);
    scrollTo({ top: 0, behavior: "instant" });
  };
  buttons.forEach((button) => button.addEventListener("click", () => show(button.dataset.view)));
  const first = location.hash.slice(1);
  show(buttons.some((button) => button.dataset.view === first) ? first : buttons[0].dataset.view);
  return show;
}

const bar = document.createElement("aside");
bar.className = "demo-bar";
bar.setAttribute("aria-label", "Sobre esta demonstração");
const text = encodeURIComponent(`Olá! Vi a demo "${document.body.dataset.demo}" da Prumo7 e quero uma assim.`);
bar.innerHTML = `<a href="/">Prumo7</a><span>Demonstração. Marca, pessoas e valores fictícios.</span><a href="https://wa.me/5594981183574?text=${text}" target="_blank" rel="noreferrer">Quero um assim</a>`;
document.body.prepend(bar);
paintRanges();
