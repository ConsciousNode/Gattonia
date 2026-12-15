const puppeteer = require('puppeteer');
const FILE = 'file:///home/hatch/workspace/cnsw/gattonia/delivery/shot10/gattonia.html';
const OUT = '/home/hatch/workspace/cnsw/gattonia/audit/shots-shot10';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const LAUNCH = { headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=1280,900', '--autoplay-policy=no-user-gesture-required'] };

(async () => {
  const fs = require('fs'); fs.mkdirSync(OUT, { recursive: true });
  const browser = await puppeteer.launch(LAUNCH);
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  const errors = [];
  page.on('pageerror', e => errors.push(String(e).slice(0, 200)));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
  await page.evaluateOnNewDocument(() => {
    window.__audio = { contexts: 0, oscillators: 0 };
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) { const Orig = AC; window.AudioContext = function (...a) { const c = new Orig(...a); window.__audio.contexts++; const co = c.createOscillator.bind(c); c.createOscillator = (...x) => { window.__audio.oscillators++; return co(...x); }; return c; }; }
  });
  await page.goto(FILE, { waitUntil: 'load', timeout: 60000 });
  await sleep(2500);
  console.log('AUDIO_BEFORE_INPUT', JSON.stringify(await page.evaluate(() => window.__audio)));
  console.log('TITLE_TEXT', await page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 800)));
  await page.screenshot({ path: OUT + '/01-title.png' });

  // Start game: press Enter / click canvas
  await page.keyboard.press('Enter'); await sleep(1200);
  await page.screenshot({ path: OUT + '/02-start.png' });
  console.log('AFTER_ENTER', await page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 500)));

  // Move right, jump, attack (try common keys)
  await page.keyboard.down('ArrowRight'); await sleep(1800); await page.keyboard.up('ArrowRight');
  await page.keyboard.press('z'); await sleep(400);
  await page.keyboard.press('x'); await sleep(400);
  await page.keyboard.down('ArrowRight'); await sleep(1500); await page.keyboard.up('ArrowRight');
  await page.screenshot({ path: OUT + '/03-playing.png' });
  console.log('AUDIO_AFTER_PLAY', JSON.stringify(await page.evaluate(() => window.__audio)));

  // Map, cards, password, controls modals
  for (const [id, name] of [['#btn-map', '04-map'], ['#btn-cards', '05-cards'], ['#btn-pw', '06-password'], ['#btn-ctrl', '07-controls'], ['#btn-pause', '08-pause']]) {
    if (await page.$(id)) {
      await page.evaluate((sel) => document.querySelector(sel).click(), id); await sleep(900);
      await page.screenshot({ path: `${OUT}/${name}.png` });
      console.log(name.toUpperCase(), await page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 600)));
      await page.evaluate(() => { const c = document.getElementById('gat-modal-close'); if (c) c.click(); });
      await sleep(400);
      await page.keyboard.press('Escape'); await sleep(300);
    }
  }

  // Verify button
  if (await page.$('#btn-verify')) {
    await page.evaluate(() => document.getElementById('btn-verify').click()); await sleep(3000);
    await page.screenshot({ path: OUT + '/09-verify.png' });
    console.log('VERIFY_TEXT', await page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 1000)));
  }
  console.log('ERRORS', JSON.stringify(errors));
  await browser.close();
})().catch(e => { console.error('FATAL', e); process.exit(1); });
