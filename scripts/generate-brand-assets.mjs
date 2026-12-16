// Export the active vector mark into the raster formats required by PWA and social previews.
// Start an isolated Chromium browser with remote debugging on port 9230, then run this script.
import { readFile, writeFile } from "node:fs/promises";

const mark = await readFile(new URL("../public/vexlor-mark.svg", import.meta.url), "utf8");
const tokens = await readFile(new URL("../src/styles/tokens.css", import.meta.url), "utf8");
function paletteColor(name) {
  const value = tokens.match(new RegExp(`--palette-${name}:\\s*(#[0-9A-Fa-f]{6});`))?.[1];
  if (!value) throw new Error(`Missing palette color: ${name}`);
  return value;
}
const primary = paletteColor("primary");
const secondary = paletteColor("secondary");
const paper = paletteColor("paper");
const ink = paletteColor("ink");
const rgb = hex => hex.match(/[0-9A-Fa-f]{2}/g).map(part => parseInt(part, 16)).join(" ");
const markUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(mark)}`;
const pages = await fetch("http://127.0.0.1:9230/json").then(response => response.json());
const page = pages.find(item => item.type === "page");
if (!page) throw new Error("No Chromium page found on debugging port 9230");

const socket = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});

let nextId = 0;
const pending = new Map();
socket.addEventListener("message", event => {
  const message = JSON.parse(event.data);
  const task = pending.get(message.id);
  if (!task) return;
  clearTimeout(task.timer);
  pending.delete(message.id);
  if (message.error) task.reject(new Error(JSON.stringify(message.error)));
  else task.resolve(message.result);
});

function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++nextId;
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new Error(`${method} timed out`));
    }, 30000);
    pending.set(id, { resolve, reject, timer });
    socket.send(JSON.stringify({ id, method, params }));
  });
}

const common = `<meta charset="utf-8"><style>
  *{box-sizing:border-box}html,body{width:100%;height:100%;margin:0}
  body{overflow:hidden;background:${paper};font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
</style>`;

function iconPage() {
  return `<!doctype html><html><head>${common}<style>
    body{display:grid;place-items:center}
    img{display:block;width:88%;height:88%;object-fit:contain}
  </style></head><body><img src="${markUrl}" alt=""></body></html>`;
}

function sharePage() {
  return `<!doctype html><html><head>${common}<style>
    body{position:relative;display:flex;align-items:center;padding:74px 78px;color:${ink}}
    body::before{content:"";position:absolute;inset:0 0 auto;height:10px;background:${secondary}}
    .mark{display:grid;flex:none;width:350px;height:350px;place-items:center;border:1px solid rgb(0 0 0 / .12);border-radius:76px;background:rgb(${rgb(secondary)} / .04)}
    .mark img{display:block;width:83%;height:83%;object-fit:contain}
    .copy{min-width:0;margin-left:72px}
    .eyebrow{margin:0 0 22px;color:${secondary};font-size:22px;font-weight:750;letter-spacing:.16em;text-transform:uppercase}
    h1{margin:0;font-size:88px;font-weight:750;line-height:.94;letter-spacing:-.075em}
    .divider{width:92px;height:8px;margin:36px 0 26px;border-radius:999px;background:${primary}}
    .tagline{margin:0;max-width:580px;font-size:34px;font-weight:600;line-height:1.25;letter-spacing:-.035em}
  </style></head><body><div class="mark"><img src="${markUrl}" alt=""></div><div class="copy"><p class="eyebrow">Digital products · Sri Lanka</p><h1>VEXLOR</h1><div class="divider"></div><p class="tagline">Trading tools. Local services.</p></div></body></html>`;
}

async function exportPng(filename, width, height, html) {
  await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: `data:text/html;charset=utf-8,${encodeURIComponent(html)}` });
  for (let attempt = 0; attempt < 30; attempt++) {
    const result = await send("Runtime.evaluate", {
      expression: "document.readyState === 'complete' && [...document.images].every(image => image.complete && image.naturalWidth > 0)",
      returnByValue: true,
    });
    if (result.result.value) break;
    if (attempt === 29) throw new Error(`Image did not render for ${filename}`);
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  const { data } = await send("Page.captureScreenshot", {
    format: "png",
    clip: { x: 0, y: 0, width, height, scale: 1 },
    captureBeyondViewport: false,
  });
  await writeFile(new URL(`../public/${filename}`, import.meta.url), Buffer.from(data, "base64"));
  console.log(`Updated public/${filename} (${width}×${height})`);
}

try {
  await send("Page.enable");
  await send("Runtime.enable");
  await exportPng("icon-192.png", 192, 192, iconPage());
  await exportPng("icon-512.png", 512, 512, iconPage());
  await exportPng("apple-touch-icon.png", 180, 180, iconPage());
  await exportPng("social-share.png", 1200, 630, sharePage());
} finally {
  socket.close();
}
