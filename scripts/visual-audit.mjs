// Browser verification with Chromium's debugging protocol; no test dependency.
// Start an isolated headless browser on port 9230 before running this script.
import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import { get } from "node:http";
import { join } from "node:path";
import { tmpdir } from "node:os";

const previewUrl = process.env.VEXLOR_PREVIEW_URL || "http://127.0.0.1:5173/";
const pages = await new Promise((resolve, reject) => {
  const request = get("http://127.0.0.1:9230/json", response => {
    let body = "";
    response.setEncoding("utf8");
    response.on("data", chunk => { body += chunk; });
    response.on("end", () => {
      try { resolve(JSON.parse(body)); } catch (error) { reject(error); }
    });
    response.on("error", reject);
  });
  request.setTimeout(15000, () => request.destroy(new Error("Browser discovery timed out")));
  request.on("error", reject);
});
const page = pages.find(item => item.type === "page");
assert.ok(page, "A browser page is available");
const socket = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});
let sequence = 0;
const pending = new Map();
const errors = [];
const heldLogoRequests = [];
socket.addEventListener("message", event => {
  const message = JSON.parse(event.data);
  if (message.method === "Runtime.exceptionThrown") errors.push(message.params.exceptionDetails.text);
  if (message.method === "Fetch.requestPaused") heldLogoRequests.push(message.params.requestId);
  if (pending.has(message.id)) {
    const { resolve, reject, timer } = pending.get(message.id);
    clearTimeout(timer);
    pending.delete(message.id);
    if (message.error) reject(new Error(JSON.stringify(message.error)));
    else resolve(message.result);
  }
});
function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++sequence;
    const timer = setTimeout(() => { pending.delete(id); reject(new Error(`${method} timed out`)); }, 30000);
    pending.set(id, { resolve, reject, timer });
    socket.send(JSON.stringify({ id, method, params }));
  });
}
async function evaluate(expression) {
  const response = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  if (response.exceptionDetails) throw new Error(response.exceptionDetails.exception?.description || response.exceptionDetails.text);
  return response.result.value;
}
const settle = () => new Promise(resolve => setTimeout(resolve, 1400));
async function waitFor(expression) {
  for (let attempt = 0; attempt < 30; attempt++) {
    if (await evaluate(expression)) return;
    await new Promise(resolve => setTimeout(resolve, 350));
  }
  throw new Error(`Page readiness check failed: ${expression}`);
}
async function capture(name, fullPage = false) {
  const params = { format: "png", captureBeyondViewport: fullPage };
  if (fullPage) {
    const { cssContentSize } = await send("Page.getLayoutMetrics");
    params.clip = { x: 0, y: 0, width: cssContentSize.width, height: cssContentSize.height, scale: 1 };
  }
  const shot = await send("Page.captureScreenshot", params);
  const path = join(tmpdir(), `${name}.png`);
  await writeFile(path, Buffer.from(shot.data, "base64"));
  console.log(`Screenshot: ${path}`);
}

try {
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Network.enable");

  if (process.argv.includes("--text-size") || process.argv.includes("--text-size-320")) {
    const textWidth = process.argv.includes("--text-size-320") ? 320 : 390;
    await send("Emulation.setDeviceMetricsOverride", { width: textWidth, height: 1000, deviceScaleFactor: 1, mobile: false });
    await send("Emulation.setEmulatedMedia", { features: [{name:'prefers-reduced-motion',value:'reduce'}] });
    await send("Page.navigate", { url: previewUrl });
    await waitFor("Boolean(document.getElementById('prices'))");
    await evaluate("document.documentElement.style.fontSize='200%'");
    await settle();
    const textSizeResult = JSON.parse(await evaluate(`JSON.stringify({width:innerWidth,clientWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('main *,header *,footer *')].filter(e=>{const r=e.getBoundingClientRect(); return !e.closest('.hero__chart') && r.width>0 && r.right>innerWidth+1 && getComputedStyle(e).position!=='absolute'}).map(e=>({tag:e.tagName,cls:e.className,right:e.getBoundingClientRect().right})).slice(0,30)})`));
    console.log(JSON.stringify(textSizeResult));
    assert.ok(textSizeResult.scrollWidth <= textSizeResult.width, "Enlarged text does not cause horizontal scrolling");
    assert.deepEqual(textSizeResult.overflow, [], "Enlarged text is not clipped by the viewport");
    await capture(`vexlor-text-size-${textWidth}`);
    await evaluate("document.documentElement.style.fontSize=''");
  } else if (process.argv.includes("--contrast")) {
    await send("Page.navigate", { url: previewUrl });
    await waitFor("Boolean(document.querySelector('.pricing-card--featured'))");
    for (const theme of ["light", "dark"]) {
      await evaluate(`document.documentElement.dataset.theme = '${theme}'`);
      const ratios = await evaluate(`(() => {
        const probe = document.createElement('div');
        document.body.appendChild(probe);
        const parse = value => {
          if (value.startsWith('color(')) {
            const ctx = document.createElement('canvas').getContext('2d');
            ctx.fillStyle = value;
            ctx.fillRect(0,0,1,1);
            const [r,g,b,a] = ctx.getImageData(0,0,1,1).data;
            return { rgb: [r,g,b], alpha: a/255 };
          }
          const parts = value.match(/[\\d.]+/g).map(Number);
          return { rgb: parts.slice(0, 3), alpha: parts[3] ?? 1 };
        };
        const value = (role, property) => {
          if (role === 'button') return parse(getComputedStyle(document.querySelector('.button--primary')).backgroundColor);
          probe.style[property] = 'var(--color-' + role + ')';
          return parse(getComputedStyle(probe)[property]);
        };
        const blend = (top, bottom) => top.rgb.map((channel, index) => channel * top.alpha + bottom[index] * (1 - top.alpha));
        const luminance = rgb => {
          const channels = rgb.map(channel => channel / 255).map(channel => channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4);
          return channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722;
        };
        const canvas = value('canvas', 'backgroundColor').rgb;
        const pairs = ['canvas','surface','surface-muted','accent-soft'].flatMap(background => ['text','text-secondary'].map(foreground => [foreground, background]));
        pairs.push(['link','canvas'],['on-accent','button'],['link','accent-soft']);
        const result = pairs.map(([foreground, background]) => {
          const backgroundRgb = blend(value(background, 'backgroundColor'), canvas);
          const foregroundRgb = blend(value(foreground, 'color'), backgroundRgb);
          const a = luminance(foregroundRgb), b = luminance(backgroundRgb);
          return { foreground, background, ratio: Number(((Math.max(a, b) + .05) / (Math.min(a, b) + .05)).toFixed(2)) };
        });
        probe.remove();
        return result;
      })()`);
      console.log(JSON.stringify({ theme, ratios }));
      assert.ok(ratios.every(pair => pair.ratio >= 4.5), 'All text pairs reach 4.5:1');
    }
  } else if (process.argv.includes("--reference")) {
    const url = process.argv[process.argv.indexOf("--reference") + 1];
    await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
    await send("Page.navigate", { url });
    await new Promise(resolve => setTimeout(resolve, 8000));
    await evaluate("document.querySelectorAll('[data-w-id]').forEach(e=>{if(getComputedStyle(e).opacity==='0'){e.style.setProperty('opacity','1','important');e.style.setProperty('transform','none','important')}})");
    console.log(await evaluate("JSON.stringify({title:document.title,url:location.href,text:document.body.innerText.slice(0,6000),motion:[...document.getAnimations()].slice(0,20).map(a=>({target:a.effect.target.className,keyframes:a.effect.getKeyframes(),timing:a.effect.getTiming()}))})"));
    await capture("vexlor-glass-reference");
  } else if (process.argv.includes("--references")) {
    const references = [
      ["core", "https://coretemplate.webflow.io/technology"],
      ["desinspiration", "https://desinspirationtemplate.webflow.io/designs/blockchain-x"],
      ["blockchain", "https://blockchaintemplate.webflow.io/home"],
      ["canvas", "https://canvas-live.webflow.io/pricing-plans"],
    ];
    await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
    for (const [name, url] of references) {
      await send("Page.navigate", { url });
      await settle();
      console.log(JSON.stringify({ reference: name, title: await evaluate("document.title") }));
      await capture(`vexlor-reference-${name}`);
    }
  } else {
    await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });
    const auditUrl = process.argv[2] || previewUrl;
    // Install before navigation so even the first animation frames are observed.
    await send("Page.addScriptToEvaluateOnNewDocument", { source: `(() => {
      const stats = window.__logoAudit = { starts: 0, ends: 0, decoded: false, min: 0, max: 0, duration: 0 };
      document.addEventListener('animationstart', event => {
        if (event.animationName !== 'ribbon-swivel') return;
        const mark = event.target;
        stats.starts++;
        stats.decoded = mark.querySelector('img').complete && mark.querySelector('img').naturalWidth > 0;
        stats.duration = parseFloat(getComputedStyle(mark).animationDuration) * 1000;
        const sample = () => {
          if (mark.dataset.logoMotion !== 'playing') return;
          const matrix = new DOMMatrixReadOnly(getComputedStyle(mark).transform);
          stats.min = Math.min(stats.min, matrix.m13);
          stats.max = Math.max(stats.max, matrix.m13);
          requestAnimationFrame(sample);
        };
        sample();
      }, true);
      document.addEventListener('animationend', event => {
        if (event.animationName === 'ribbon-swivel') stats.ends++;
      }, true);
    })()` });
    const checkRotation = async width => {
      await waitFor("document.querySelector('.hero__mark')?.dataset.logoMotion === 'finished' && window.__logoAudit?.ends === 1");
      const report = await evaluate("window.__logoAudit");
      console.log(JSON.stringify({ width, rotation: report }));
      assert.equal(report.starts, 1, "Only one rotation starts");
      assert.equal(report.ends, 1);
      assert.equal(report.decoded, true, "Image loaded before animation");
      assert.equal(report.duration, width <= 820 || await evaluate("matchMedia('(pointer: coarse)').matches") ? 1400 : 1800);
      assert.ok(report.min < -.2 && report.max > .2, "Both sides of the 3D rotation were rendered");
      assert.equal(await evaluate("getComputedStyle(document.querySelector('.hero__mark')).transform"), "none");
      assert.equal(await evaluate("document.querySelector('.hero__mark').getAnimations().length"), 0);
    };
    await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
    await send("Page.navigate", { url: auditUrl });
    await checkRotation(1440);

    // Hold the actual SVG request longer than the mobile rotation would normally
    // take. The hero must not start while its image is still pending.
    await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 1000, deviceScaleFactor: 1, mobile: true });
    await send("Network.setCacheDisabled", { cacheDisabled: true });
    await send("Fetch.enable", { patterns: [{ urlPattern: "*/vexlor-mark.svg", requestStage: "Request" }] });
    try {
      await send("Page.navigate", { url: auditUrl });
      await waitFor("Boolean(document.querySelector('.hero__mark img'))");
      await new Promise(resolve => setTimeout(resolve, 1600));
      assert.ok(heldLogoRequests.length > 0, "SVG request was intercepted");
      const pendingLogo = await evaluate("({ loaded: document.querySelector('.hero__mark img').naturalWidth > 0, starts: window.__logoAudit.starts })");
      assert.deepEqual(pendingLogo, { loaded: false, starts: 0 });
      for (const requestId of heldLogoRequests.splice(0)) await send("Fetch.continueRequest", { requestId });
    } finally {
      await send("Fetch.disable");
      heldLogoRequests.length = 0;
      await send("Network.setCacheDisabled", { cacheDisabled: false });
    }
    await checkRotation(390);
    await waitFor("Boolean(document.getElementById('tools') && document.querySelector('.hero__art'))");
    await settle();
    for (const [width, theme] of [[1440, "dark"], [1440, "light"], [768, "dark"], [390, "dark"], [320, "light"]]) {
      await send("Emulation.setDeviceMetricsOverride", { width, height: 1000, deviceScaleFactor: 1, mobile: width < 768 });
      await evaluate(`document.documentElement.dataset.theme = '${theme}'; window.scrollTo(0,0)`);
      await settle();
      const result = await evaluate(`(() => {
        const controls = [...document.querySelectorAll('button, input, summary')].filter(element => element.getBoundingClientRect().width > 0);
        return { width: innerWidth, documentWidth: document.documentElement.scrollWidth, theme: document.documentElement.dataset.theme, h1: document.querySelector('h1').textContent.trim(), smallControls: controls.filter(element => element.getBoundingClientRect().height < 43).map(element => element.tagName + ':' + (element.getAttribute('aria-label') || element.textContent.trim()).slice(0,60)) };
      })()`);
      console.log(JSON.stringify(result));
      assert.ok(result.documentWidth <= result.width, `No overflow at ${width}px`);
      assert.equal(result.smallControls.length, 0, "Visible controls meet the touch target height");
      const motion = await evaluate(`(() => {
        const css = selector => getComputedStyle(document.querySelector(selector));
        return { headerBlur: css('.header').backdropFilter, galleryBlur: css('.project-card').backdropFilter, heroAnimation: css('.hero__visual').animationName, pill: css('.nav__pill').transitionProperty };
      })()`);
      assert.equal(motion.galleryBlur, "blur(22px) saturate(1.35)", "Project cards retain the premium frosted-glass blur");
      const logo = await evaluate(`(() => {
        const mark = document.querySelector('.hero__mark');
        const css = getComputedStyle(mark);
        return { name: css.animationName, duration: css.animationDuration, iterations: css.animationIterationCount, settled: css.transform === 'none', active: mark.getAnimations().length };
      })()`);
      assert.equal(logo.name, "none");
      assert.ok(logo.settled && logo.active === 0, "Logo remains at rest after resizing");
      assert.equal(await evaluate("window.__logoAudit.starts"), 1, "Resizing or theme changes do not replay the logo");
      if (width <= 820) {
        assert.equal(motion.headerBlur, "none", "Mobile header has no backdrop blur");
        assert.equal(motion.heroAnimation, "none", "Mobile hero is immediately visible");
      }
      assert.ok(!/width|height/.test(motion.pill) || motion.pill === "all", "Pill does not animate layout dimensions");
      if (width === 1440 || width === 390) await capture(`vexlor-${width}-${theme}`);
    }

    const interactions = await evaluate(`(() => {
      const nativeSetter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      const input = document.getElementById('example-balance');
      nativeSetter.call(input, '2000'); input.dispatchEvent(new Event('input', { bubbles: true }));
      document.querySelector('.question summary').click();
      if (document.querySelector('.motion-toggle')) throw new Error('Removed hero motion control is still rendered');
      document.querySelector('.burger').click();
      return true;
    })()`);
    assert.ok(interactions);
    await settle();
    const state = await evaluate(`({ risk: document.querySelector('output').textContent, faq: document.querySelector('.question').open, motionControl: document.querySelector('.motion-toggle'), menu: document.querySelector('.burger').getAttribute('aria-expanded'), focusInMenu: document.querySelector('#main-navigation').contains(document.activeElement) })`);
    console.log(JSON.stringify(state));
    assert.equal(state.risk, "$20.00");
    await evaluate("document.querySelectorAll('.risk-demo__actions button')[2].click()");
    await waitFor("document.querySelector('output').textContent === '$40.00'");
    await evaluate("document.querySelector('.risk-demo__reset').click()");
    await waitFor("document.querySelector('output').textContent === '$10.00'");
    assert.equal(state.faq, true);
    assert.equal(state.motionControl, null);
    assert.equal(state.menu, "true");
    assert.equal(state.focusInMenu, true);
    assert.equal(await evaluate("getComputedStyle(document.querySelector('.nav')).backdropFilter"), "none");
    await capture("vexlor-mobile-menu");
    const menuAt320 = await evaluate(`(() => {
      const menu = document.querySelector('#main-navigation');
      const rect = menu.getBoundingClientRect();
      return { bottom: rect.bottom, viewport: innerHeight, backdrop: getComputedStyle(menu).backdropFilter };
    })()`);
    assert.ok(menuAt320.bottom <= menuAt320.viewport + 1, "Mobile menu stays inside the viewport");
    const brand = await evaluate(`({ text: document.querySelector('.header .brand__text').textContent, count: document.querySelectorAll('.hero__mark img').length, loaded: document.querySelector('.hero__mark img').complete && document.querySelector('.hero__mark img').naturalWidth > 0, opacity: getComputedStyle(document.querySelector('.hero__mark img')).opacity })`);
    assert.deepEqual(brand, { text: "Vexlor", count: 1, loaded: true, opacity: "1" });
    await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape" });
    await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape" });
    await settle();
    assert.equal(await evaluate("document.querySelector('.burger').getAttribute('aria-expanded')"), "false");
    for (const [id, invalid, valid] of [["example-balance", "0.5", "2000"], ["example-risk", "0.01", "1"]]) {
      const setInput = async value => evaluate(`(() => {
        const el = document.getElementById('${id}');
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, ${JSON.stringify(value)});
        el.dispatchEvent(new Event('input', { bubbles: true }));
      })()`);
      await setInput(invalid);
      await settle();
      assert.equal(await evaluate(`document.getElementById('${id}').getAttribute('aria-invalid')`), "true");
      assert.equal(await evaluate("document.querySelector('output').textContent"), "—");
      await setInput(valid);
      await settle();
      assert.equal(await evaluate(`document.getElementById('${id}').getAttribute('aria-invalid')`), "false");
    }

    await send("Emulation.setDeviceMetricsOverride", { width: 667, height: 375, deviceScaleFactor: 1, mobile: true });
    await evaluate("document.documentElement.style.fontSize='200%'; window.scrollTo({top:0,behavior:'instant'}); document.querySelector('.burger').click()");
    await settle();
    const landscapeMenu = await evaluate(`(() => {
      const menu = document.querySelector('#main-navigation');
      const rect = menu.getBoundingClientRect();
      return { bottom: rect.bottom, viewport: innerHeight, clientHeight: menu.clientHeight, scrollHeight: menu.scrollHeight };
    })()`);
    console.log(JSON.stringify({ landscapeMenu }));
    assert.ok(landscapeMenu.bottom <= landscapeMenu.viewport + 1, "Landscape menu stays inside the viewport");
    assert.ok(landscapeMenu.scrollHeight > landscapeMenu.clientHeight, "Landscape menu remains scrollable");
    await capture("vexlor-landscape-menu");
    await evaluate("document.querySelector('.burger').click(); document.documentElement.style.fontSize=''");

    for (const [width, theme] of [[1440, "dark"], [1440, "light"], [390, "dark"]]) {
      await send("Emulation.setDeviceMetricsOverride", { width, height: 1000, deviceScaleFactor: 1, mobile: width < 768 });
      await evaluate(`document.documentElement.dataset.theme='${theme}'; document.getElementById('prices').scrollIntoView({behavior:'instant'})`);
      await settle();
      await capture(`vexlor-pricing-${width}-${theme}`);
      const purchaseLinks = await evaluate(`Array.from(document.querySelectorAll('.pricing-card')).map(card => ({ price: card.querySelector('.pricing-card__price .pricing-sr-only').textContent.replace('Sale price: ', ''), message: new URL(card.querySelector('.pricing-card__cta').href).searchParams.get('text') }))`);
      assert.equal(purchaseLinks.length, 4);
      assert.ok(purchaseLinks.every(link => link.message.includes(link.price)), 'Every purchase inquiry matches the visible price');
    }
    await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 1000, deviceScaleFactor: 1, mobile: false });
    await evaluate("document.documentElement.style.fontSize='200%'; window.scrollTo({top:0,behavior:'instant'})");
    await settle();
    const enlarged = await evaluate("({width:innerWidth,documentWidth:document.documentElement.scrollWidth})");
    console.log(JSON.stringify({ enlarged }));
    assert.ok(enlarged.documentWidth <= enlarged.width, 'No page overflow with 200% text');
    await evaluate("document.documentElement.style.fontSize=''");

    await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }, { name: "prefers-reduced-transparency", value: "reduce" }] });
    const reduced = await evaluate(`({ animation: getComputedStyle(document.querySelector('.hero__mark')).animationName, backdrop: getComputedStyle(document.querySelector('.header')).backdropFilter, control: document.querySelector('.motion-toggle') })`);
    console.log(JSON.stringify({ reduced }));
    assert.equal(reduced.animation, "none");
    assert.equal(await evaluate("getComputedStyle(document.querySelector('.hero__mark'), '::after').animationName"), "none");
    assert.equal(reduced.backdrop, "none");
    assert.equal(reduced.control, null);
    assert.equal(await evaluate("getComputedStyle(document.querySelector('.header .brand__text')).animationName"), 'none');
    assert.equal(await evaluate("getComputedStyle(document.querySelector('.hero__visual')).animationName"), 'none');
    await evaluate("window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})");
    await settle();
    assert.equal(await evaluate("document.querySelector('.nav__link[aria-current=location]').getAttribute('href')"), "#prices", "Cached scroll navigation reaches final section");

    await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-contrast", value: "more" }] });
    assert.equal(await evaluate("getComputedStyle(document.querySelector('.header')).backdropFilter"), "none");
    await send("Emulation.setEmulatedMedia", { features: [] });

    await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
    await evaluate("document.documentElement.dataset.theme='dark'; window.scrollTo(0,0)");
    await capture("vexlor-desktop-full", true);
    await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 1000, deviceScaleFactor: 1, mobile: true });
    await capture("vexlor-mobile-full", true);
    await evaluate("localStorage.setItem('vexlor-theme', 'dark')");
    await send("Page.navigate", { url: new URL("privacy.html", auditUrl).href });
    await waitFor("Boolean(document.querySelector('.legal-main'))");
    await waitFor("getComputedStyle(document.body).backgroundColor !== 'rgba(0, 0, 0, 0)'");
    const privacyTheme = await evaluate("({ theme: document.documentElement.dataset.theme, chrome: document.querySelector('meta[name=theme-color]').content, background: getComputedStyle(document.body).backgroundColor })");
    assert.deepEqual(privacyTheme, { theme: "dark", chrome: "#1E2433", background: "rgb(30, 36, 51)" });
    assert.deepEqual(errors, [], "No browser runtime exceptions");
    console.log("PASS: responsive layout, risk example, FAQ, motion control, menu, reduced motion/transparency, and browser runtime.");
  }
} catch (error) {
  await capture("vexlor-audit-failure").catch(() => {});
  throw error;
} finally {
  socket.close();
}
