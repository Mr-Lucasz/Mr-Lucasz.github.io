// Gera ../public/showcase/demo-<id>.mp4, três por vez. Uso: node render-demos.mjs [id ...]
import { spawn } from "node:child_process";
import { DEMOS } from "./src/demos.js";

const queue = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(DEMOS);
const chrome = process.env.CHROME_PATH ? [`--browser-executable=${process.env.CHROME_PATH}`, "--chrome-mode=chrome-for-testing"] : [];

const render = (id) => new Promise((resolve) => {
  const child = spawn(process.execPath, [
    "node_modules/@remotion/cli/remotion-cli.js", "render", "src/index.jsx", `demo-${id}`,
    `../public/showcase/demo-${id}.mp4`, "--public-dir=captures", "--crf=27", "--muted", "--concurrency=3", ...chrome,
  ], { cwd: import.meta.dirname });
  let log = "";
  child.stdout.on("data", (chunk) => { log += chunk; });
  child.stderr.on("data", (chunk) => { log += chunk; });
  child.on("close", (code) => {
    console.log(code ? `FALHOU ${id}\n${log.slice(-600)}` : `ok ${id}`);
    if (code) process.exitCode = 1;
    resolve();
  });
});

await Promise.all([1, 2, 3].map(async () => {
  while (queue.length) await render(queue.shift());
}));
