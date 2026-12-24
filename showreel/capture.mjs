// Fotografa as telas usadas nos vídeos curtos. Usa o Chrome instalado e só páginas públicas ou perfis de demonstração.
// Uso: node capture.mjs [id ...]
import { createServer } from "node:http";
import { mkdirSync, readFileSync } from "node:fs";
import { chromium } from "playwright-core";

const OUT = new URL("./captures/", import.meta.url).pathname.replace(/^\/([A-Z]:)/i, "$1");
const AUREA = "http://localhost:4330/demos/aurea/";
const SOLAR = "http://localhost:4330/demos/solar/";
const demo = (id, wait = 2000) => go(`http://localhost:4330/demos/${id}/`, wait);
const press = (selector, wait = 900) => async (page) => {
  await page.locator(selector).first().click();
  await page.waitForTimeout(wait);
};
const all = (...runs) => async (page) => { for (const run of runs) await run(page); };
const scrollTop = (selector) => async (page) => {
  await page.locator(selector).evaluate((node) => scrollTo({ top: node.getBoundingClientRect().top + scrollY - 20, behavior: "instant" }));
  await page.waitForTimeout(500);
};
const ALPENDRE = "https://alpendre.imobsaas-api.workers.dev/";
const EDENICOS = "https://edenico-system.vercel.app/comunidade";
const go = (url, wait = 3000) => async (page) => {
  await page.goto(url, { waitUntil: "load" });
  await page.waitForTimeout(wait);
};
const click = (name, wait = 2000) => async (page) => {
  await page.getByText(name, { exact: true }).first().click();
  await page.waitForTimeout(wait);
};

// Cada passo vira um arquivo <id>-<n>.jpg. `fixed` fotografa só o que cabe na tela.
const SHOTS = {
  alpendre: [
    { run: go(ALPENDRE) },
    { run: async (page) => { await go(`${ALPENDRE}login`)(page); await click("Administrador", 5000)(page); } },
    { run: go(`${ALPENDRE}locacao`) },
    { run: go(`${ALPENDRE}financeiro`) },
  ],
  aurea: [
    { run: go(AUREA) },
    { fixed: true, run: async (page) => { await page.locator(".look").nth(1).click(); await page.waitForTimeout(1500); } },
    { fixed: true, run: async (page) => { await page.keyboard.press("Escape"); await page.locator("#provador").scrollIntoViewIfNeeded(); await page.waitForTimeout(1200); } },
    { fixed: true, run: go(`${AUREA}sistema/#painel`, 5000) },
  ],
  ciranda: [
    { run: go("https://ciranda-demo.vercel.app") },
    { fixed: true, run: async (page) => { await go("https://ciranda-demo.vercel.app/demo")(page); await click("Começar a demonstração", 5000)(page); } },
    { fixed: true, run: click("Abrir portão", 4000) },
  ],
  leadflow: [{ run: go("https://lead-flow-five-gamma.vercel.app") }],
  agendaqui: [{ run: go("https://agendaaqui-esportes-web.vercel.app") }],
  solar: [
    { fixed: true, run: go(SOLAR, 5000) },
    { fixed: true, run: click("App do cliente") },
    { fixed: true, run: click("App da equipe") },
  ],
  edenicos: [{ run: go(EDENICOS) }, { run: go(`${EDENICOS}/personagens`) }, { run: go(`${EDENICOS}/classificacoes`) }],
  inthegrar: [{ run: go("https://inthegrar-frontend-omega.vercel.app") }],
  entrega: [
    { fixed: true, run: demo("entrega") },
    { fixed: true, run: scrollTop(".list") },
    { fixed: true, run: press("[data-view=loja]") },
    { fixed: true, run: all(press("[data-load='1']"), press("[data-load='1']", 4000), press("[data-view=cliente]", 1500)) },
  ],
  oficina: [
    { fixed: true, run: demo("oficina") },
    { fixed: true, run: press("#approve", 4000) },
    { fixed: true, run: press("[data-view=oficina]") },
  ],
  garagem: [
    { run: demo("garagem") },
    { fixed: true, run: press(".car:nth-child(1)") },
  ],
  "moto-eletrica": [
    { fixed: true, run: demo("moto-eletrica") },
    { fixed: true, run: scrollTop(".calc") },
    { fixed: true, run: all(press("#swap button:nth-child(3)"), scrollTop(".stage")) },
  ],
  estetica: [
    { fixed: true, run: demo("estetica") },
    { fixed: true, run: all(press("#hours button:not(:disabled)"), scrollTop("#form")) },
    { fixed: true, run: all(press("#form .go", 4000), scrollTop("header")) },
  ],
  veterinaria: [
    { fixed: true, run: demo("veterinaria") },
    { fixed: true, run: scrollTop(".cols") },
    { fixed: true, run: all(press("#pets button:nth-child(2)"), scrollTop("header")) },
  ],
  agro: [
    { fixed: true, run: demo("agro") },
    { fixed: true, run: all(press("#net", 4000), press("[data-k=\"4\"]", 100), press("[data-k=\"5\"]", 100), press("[data-k=\"0\"]")) },
    { fixed: true, run: all(press("#form .go", 4000), scrollTop(".main")) },
  ],
  portal: [
    { fixed: true, run: demo("portal") },
    { fixed: true, run: all(press("#pay"), press("#pix [value=paid]", 4000)) },
    { fixed: true, run: press("[data-view=empresa]") },
    { fixed: true, run: all(press("[data-view=cliente]"), press("[data-kind=coleta]", 1500)) },
  ],
  obra: [
    { fixed: true, run: demo("obra") },
    { fixed: true, run: press("#go") },
    { fixed: true, run: all(press("[data-does=asfalto]"), press("[data-amount='1']"), press("[data-amount='1']"), press("#day .dock .btn", 4500)) },
    { fixed: true, run: press("[data-view=medicao]") },
  ],
  clinica: [
    { fixed: true, run: demo("clinica") },
    { fixed: true, run: press("[data-view=recepcao]") },
    { fixed: true, run: press("[data-view=tv]") },
    { fixed: true, run: press("[data-view=agenda]") },
  ],
  hiper: [{ run: go("https://hiper-vistorias.vercel.app") }],
};

const types = { html: "text/html; charset=utf-8", js: "text/javascript", css: "text/css", svg: "image/svg+xml" };
const server = createServer((request, response) => {
  const path = request.url.split("?")[0].replace(/\/$/, "/index.html");
  try {
    response.setHeader("content-type", types[path.split(".").pop()] ?? "application/octet-stream");
    response.end(readFileSync(new URL(`../public${path}`, import.meta.url)));
  } catch {
    response.writeHead(404).end();
  }
}).listen(4330);

mkdirSync(OUT, { recursive: true });
const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(SHOTS);
const browser = await chromium.launch({ channel: "chrome" });
await Promise.all(ids.map(async (id) => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 700 } });
  page.setDefaultTimeout(20000);
  for (const [index, shot] of SHOTS[id].entries()) {
    try {
      await shot.run(page);
      const height = shot.fixed ? 700 : await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < Math.min(height, 5200) && height > 700; y += 500) {
        await page.evaluate((top) => scrollTo({ top, behavior: "instant" }), y);
        await page.waitForTimeout(200);
      }
      if (height > 700) await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await page.waitForTimeout(500);
      await page.screenshot({
        path: `${OUT}${id}-${index}.jpg`, type: "jpeg", quality: 88,
        ...(height > 700 && { fullPage: true, clip: { x: 0, y: 0, width: 1280, height: Math.min(height, 5200) } }),
      });
      console.log("ok", id, index, height);
    } catch (error) {
      console.log("FALHOU", id, index, error.message.split("\n")[0]);
    }
  }
}));
await browser.close();
server.close();
