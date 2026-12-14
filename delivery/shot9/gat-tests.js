#!/usr/bin/env node
/* GATTONIA Node Verification Suite (T1-T28 + Mutants)
 * ConsciousNode SoftWorks ("Xinu") — MIT License.
 * Zero npm packages. Loads <script id="gat-core"> via vm.runInNewContext(source, { globalThis: {} }).
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const outDir = __dirname;
const htmlPath = path.join(outDir, 'gattonia.html');
const resultsPath = path.join(outDir, 'results.jsonl');
const spoilerZipPath = path.join(outDir, 'SPOILERS.zip');

function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function extractScriptById(html, id) {
  const re = new RegExp('<script\\s+id="' + id + '"[^>]*>([\\s\\S]*?)<\\/script>', 'i');
  const m = html.match(re);
  if (!m) throw new Error('Missing <script id="' + id + '"> in ' + htmlPath);
  return m[1];
}

function loadCoreInVm(coreSource) {
  const ctx = { globalThis: {} };
  vm.runInNewContext(coreSource, ctx, { filename: 'gat-core.js' });
  if (!ctx.globalThis.GATCore) throw new Error('GATCore not exposed on globalThis');
  return ctx.globalThis.GATCore;
}

function loadAssetsInVm(assetsSource) {
  const ctx = { globalThis: {} };
  vm.runInNewContext(assetsSource, ctx, { filename: 'gat-assets.js' });
  if (!ctx.globalThis.GATAssets) throw new Error('GATAssets not exposed on globalThis');
  return ctx.globalThis.GATAssets;
}

function loadAudioInVm(audioSource) {
  const ctx = { globalThis: {} };
  vm.runInNewContext(audioSource, ctx, { filename: 'gat-audio.js' });
  if (!ctx.globalThis.GATAudio) throw new Error('GATAudio not exposed on globalThis');
  return ctx.globalThis.GATAudio;
}

function loadSpoilerTokens() {
  if (!fs.existsSync(spoilerZipPath)) return [];
  try {
    const txt = execFileSync('python3', [
      '-c',
      'import zipfile, sys; z=zipfile.ZipFile(sys.argv[1]); print(z.read("SPOILERS.md").decode("utf-8"))',
      spoilerZipPath
    ], { encoding: 'utf8' });
    const tokens = [];
    const lines = txt.split('\n');
    for (const ln of lines) {
      const m = ln.match(/SPOILER_LOC_TOKEN:\s*([^\s|]+)/);
      if (m) tokens.push(m[1].trim());
    }
    return tokens;
  } catch (e) {
    return [];
  }
}

function main() {
  const htmlBuf = fs.readFileSync(htmlPath);
  const htmlSource = htmlBuf.toString('utf8');
  const htmlSha = sha256(htmlBuf);

  const coreSource = extractScriptById(htmlSource, 'gat-core');
  const assetsSource = extractScriptById(htmlSource, 'gat-assets');
  const audioSource = extractScriptById(htmlSource, 'gat-audio');
  const testsSource = extractScriptById(htmlSource, 'gat-tests-inline');

  const GATCore = loadCoreInVm(coreSource);
  const GATAssets = loadAssetsInVm(assetsSource);
  const GATAudio = loadAudioInVm(audioSource);
  const testCtx = { globalThis: {} };
  vm.runInNewContext(testsSource, testCtx, { filename: 'gat-tests-inline.js' });
  const runSuite = testCtx.globalThis.runGattoniaSuite;

  const spoilerTokens = loadSpoilerTokens();
  const inputsSha = sha256(Buffer.from(JSON.stringify({ spoilerTokensCount: spoilerTokens.length, coreLen: coreSource.length, assetsLen: assetsSource.length })));

  const fixturesPath = path.join(outDir, 'shot1-password-fixtures.json');
  const shot1Fixtures = fs.existsSync(fixturesPath) ? JSON.parse(fs.readFileSync(fixturesPath, 'utf8')) : [];
  const catPath = path.join(outDir, 'REFERENCE-CATALOGUE.md');
  const catalogueIds = {};
  if (fs.existsSync(catPath)) {
    const catTxt = fs.readFileSync(catPath, 'utf8');
    const re = /^\|\s*(IJ-\d{3})\s*\|/gm;
    let cm;
    while ((cm = re.exec(catTxt)) !== null) catalogueIds[cm[1]] = true;
  }

  const results = runSuite({
    GATCore: GATCore,
    GATAssets: GATAssets,
    GATAudio: GATAudio,
    coreSource: coreSource,
    htmlSource: htmlSource,
    loadCore: loadCoreInVm,
    sha256: sha256,
    spoilerTokens: spoilerTokens,
    shot1Fixtures: shot1Fixtures,
    catalogueIds: Object.keys(catalogueIds).length > 0 ? catalogueIds : null,
    isBrowser: false
  });

  // Additionally verify no spoiler token leaked into non-zip repo files
  const nonZipFiles = ['gat-tests.js', 'REFERENCE-CATALOGUE.md', 'LIFTS.md', 'REPORT.md', 'MANIFEST.md'];
  let leakFound = null;
  for (const f of nonZipFiles) {
    const p = path.join(outDir, f);
    if (!fs.existsSync(p)) continue;
    const txt = fs.readFileSync(p, 'utf8');
    for (const tok of spoilerTokens) {
      if (txt.includes(tok)) { leakFound = f + ':' + tok; break; }
    }
    if (leakFound) break;
  }
  const t12 = results.find(r => r.id === 'T12');
  if (t12 && leakFound) {
    t12.baseline = 'FAIL';
    t12.detail = 'spoiler_leak=' + leakFound;
  }

  const nowIso = new Date().toISOString();
  const lines = [];
  let allPass = true;

  console.log('=== GATTONIA VERIFICATION SUITE (Node ' + process.version + ') ===');
  console.log('HTML SHA-256:', htmlSha, '(' + htmlBuf.length + ' bytes)');
  console.log('');
  console.log('ID  | Test                         | Baseline | Mutant   | Detail');
  console.log('----+------------------------------+----------+----------+--------------------------------------------');
  for (const r of results) {
    if (r.baseline !== 'PASS' || r.mutant !== 'KILLED') allPass = false;
    console.log(
      r.id.padEnd(3) + ' | ' +
      r.name.padEnd(28) + ' | ' +
      r.baseline.padEnd(8) + ' | ' +
      r.mutant.padEnd(8) + ' | ' +
      r.detail
    );
    lines.push(JSON.stringify({
      kind: 'test',
      timestamp: nowIso,
      runner: 'node-' + process.version,
      htmlSha256: htmlSha,
      inputsSha256: inputsSha,
      id: r.id,
      name: r.name,
      baseline: r.baseline,
      mutantName: r.mutantName,
      mutant: r.mutant,
      detail: r.detail,
      metrics: r.metrics || {}
    }));
  }

  const append = process.argv.includes('--append');
  if (append && fs.existsSync(resultsPath)) {
    fs.appendFileSync(resultsPath, lines.join('\n') + '\n', 'utf8');
  } else {
    fs.writeFileSync(resultsPath, lines.join('\n') + '\n', 'utf8');
  }

  console.log('\nWrote', lines.length, 'records to', resultsPath);
  process.exit(allPass ? 0 : 1);
}

main();
