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

// Liga botões [data-view] às seções de mesmo id.
export function views(onChange = () => {}) {
  const buttons = $$("[data-view]");
  const show = (id) => {
    buttons.forEach((button) => button.setAttribute("aria-pressed", button.dataset.view === id));
    buttons.forEach((button) => { document.getElementById(button.dataset.view).hidden = button.dataset.view !== id; });
    onChange(id);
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
