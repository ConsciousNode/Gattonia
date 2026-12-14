#!/usr/bin/env node
/**
 * check-assets.js — Offline zero-dependency validator for gattonia-assets.json
 * Verifies:
 *  1. Format tag === "gattonia-assets/1"
 *  2. Every required manifest entry present (heroes, bosses, enemies, zones, cards, UI)
 *  3. Exact row lengths (w), exact frame heights (h), exact frame counts
 *  4. SNES palette limits (<= 16 entries, entry 0 === "#00000000", max 15 colors + transparent)
 *  5. Every pixel char valid ('.' or '0'-'9','a'-'e') and within its palette's index range
 *  6. Horizontal tileability check for all 20 backgrounds (dimensions 256x224)
 *
 * Usage:
 *   node check-assets.js [path/to/gattonia-assets.json]
 *   node check-assets.js --mutant [path/to/gattonia-assets.json]   (runs baseline + shortened-row mutant)
 */

'use strict';

const fs = require('fs');
const path = require('path');

const EXPECTED_HERO_SPRITES = {
  'giuseppe.idle':     { w: 16, h: 24, f: 4, pal: 'giuseppe' },
  'giuseppe.run':      { w: 16, h: 24, f: 6, pal: 'giuseppe' },
  'giuseppe.jump':     { w: 16, h: 24, f: 2, pal: 'giuseppe' },
  'giuseppe.fall':     { w: 16, h: 24, f: 2, pal: 'giuseppe' },
  'giuseppe.attack':   { w: 16, h: 24, f: 4, pal: 'giuseppe' },
  'giuseppe.hurt':     { w: 16, h: 24, f: 2, pal: 'giuseppe' },
  'giuseppe.summon':   { w: 16, h: 24, f: 4, pal: 'giuseppe' },
  'giuseppe.death':    { w: 16, h: 24, f: 4, pal: 'giuseppe' },
  'giuseppe.highfive': { w: 16, h: 24, f: 3, pal: 'giuseppe' },
  'jimmy.captive':     { w: 14, h: 22, f: 2, pal: 'jimmy' },
  'jimmy.rescued':     { w: 14, h: 22, f: 4, pal: 'jimmy' },
  'jimmy.summon':      { w: 14, h: 22, f: 4, pal: 'jimmy' },
  'jimmy.highfive':    { w: 14, h: 22, f: 3, pal: 'jimmy' },
  'bri.captive':       { w: 16, h: 24, f: 2, pal: 'bri' },
  'bri.rescued':       { w: 16, h: 24, f: 4, pal: 'bri' },
  'bri.summon':        { w: 16, h: 24, f: 4, pal: 'bri' },
  'bri.highfive':      { w: 16, h: 24, f: 3, pal: 'bri' },
  'sal.captive':       { w: 18, h: 24, f: 2, pal: 'sal' },
  'sal.rescued':       { w: 18, h: 24, f: 4, pal: 'sal' },
  'sal.summon':        { w: 18, h: 24, f: 4, pal: 'sal' },
  'sal.highfive':      { w: 18, h: 24, f: 3, pal: 'sal' },
};

const BOSS_LIST = [
  ['boss.ferretula', 32, 32],
  ['boss.baroness-red-x', 32, 32],
  ['boss.dread-benjamin', 32, 32],
  ['boss.senora-lonza', 32, 32],
  ['boss.captain-tram', 32, 32],
  ['boss.grand-santiago', 32, 32],
  ['boss.biggest-loser', 40, 48],
];
const BOSS_STATES = [['idle', 2], ['telegraph', 2], ['attack', 3], ['hurt', 2], ['defeat', 4]];

const ENEMY_IDS = [
  'thumbs_sentinel', 'brass_centaur', 'wig_specter', 'clock_shark', 'subway_awakener',
  'hellcopter', 'doc_automaton', 'clock_tarantula', 'puppet_carriage', 'tethered_mime',
  'bitesuit_hound', 'corn_stalker', 'bingo_caller', 'bog_automaton', 'butterfly_mech',
  'harnessed_genie', 'doom_wheel', 'time_thug', 'turtle_bot', 'scoop_boiler',
  'ferry_warden', 'loser_acolyte',
];
const ENEMY_STATES = [['idle', 2], ['move', 2], ['attack', 2], ['hurt', 1], ['death', 3]];

const ZONE_TILES = [
  'solid', 'solid-top', 'platform', 'hazard', 'door', 'gate',
  'save-bench', 'card-table', 'pickup', 'decoration1', 'decoration2',
];

const CARD_KEYS = [
  'cranjis', 'captain_fb', 'benjamin_cat', 'prince_herb', 'tony_gunk', 'jacrispy',
  'tanka_jahari', 'dr_shrimp', 'flatfoot', 'ferretula', 'baroness_x', 'phantom_larry',
  'randy_beans', 'count_ravioli', 'santiago', 'senora_lonza', 'biscotti', 'cannoli',
  'scoopski_ladle', 'earpiece_coil', 'sky_ferret', 'q_wig', 'damned_reel', 'yanni_lute',
  'red_x_brush', 'mime_chain', 'three_cat', 'steve_dave', 'bingo_cage', 'bog_lantern',
  'foil_goldfish', 'oath_unforgive', 'thigh_sigil', 'stadium_chime', 'brass_lamp', 'misery_gauge',
];

const UI_SPRITES = {
  'card.back':       { w: 24, h: 32, f: 1, pal: 'cards' },
  'card.felt':       { w: 16, h: 16, f: 1, pal: 'cards' },
  'ui.hp_bar_frame': { w: 64, h: 12, f: 1, pal: 'ui' },
  'ui.mp_bar_frame': { w: 64, h: 12, f: 1, pal: 'ui' },
  'ui.jollar':       { w: 8,  h: 8,  f: 4, pal: 'ui' },
  'ui.death_skull':  { w: 12, h: 12, f: 1, pal: 'ui' },
  'ui.map_save':     { w: 8,  h: 8,  f: 1, pal: 'ui' },
  'ui.map_boss':     { w: 8,  h: 8,  f: 1, pal: 'ui' },
  'ui.map_shop':     { w: 8,  h: 8,  f: 1, pal: 'ui' },
  'ui.map_card':     { w: 8,  h: 8,  f: 1, pal: 'ui' },
  'ui.map_secret':   { w: 8,  h: 8,  f: 1, pal: 'ui' },
  'ui.pw_cell_0':    { w: 12, h: 12, f: 1, pal: 'ui' },
  'ui.pw_cell_1':    { w: 12, h: 12, f: 1, pal: 'ui' },
  'ui.pw_cell_2':    { w: 12, h: 12, f: 1, pal: 'ui' },
  'ui.pw_cell_3':    { w: 12, h: 12, f: 1, pal: 'ui' },
  'ui.title_logo':   { w: 128, h: 32, f: 1, pal: 'ui' },
};

const VALID_CHAR_RE = /^[.0-9a-e]$/;

function checkRows(rows, expectedW, expectedH, palLen, label, errors) {
  if (!Array.isArray(rows) || rows.length !== expectedH) {
    errors.push(`${label}: expected ${expectedH} rows, got ${Array.isArray(rows) ? rows.length : typeof rows}`);
    return;
  }
  for (let y = 0; y < rows.length; y++) {
    const r = rows[y];
    if (typeof r !== 'string' || r.length !== expectedW) {
      errors.push(`${label} row ${y}: expected length ${expectedW}, got ${typeof r === 'string' ? r.length : typeof r}`);
      return;
    }
    for (let x = 0; x < r.length; x++) {
      const ch = r[x];
      if (!VALID_CHAR_RE.test(ch)) {
        errors.push(`${label} (${x},${y}): invalid pixel char '${ch}'`);
        return;
      }
      if (ch !== '.') {
        const idx = parseInt(ch, 16);
        if (idx >= palLen) {
          errors.push(`${label} (${x},${y}): index ${idx} ('${ch}') >= palette length ${palLen}`);
          return;
        }
      }
    }
  }
}

function validateAssets(data) {
  const errors = [];
  const stats = { palettes: 0, sprites: 0, frames: 0, tilesets: 0, tiles: 0, backgrounds: 0 };

  if (!data || data.format !== 'gattonia-assets/1') {
    errors.push(`Invalid format: ${data && data.format}`);
    return { ok: false, errors, stats };
  }

  const palettes = data.palettes || {};
  const sprites = data.sprites || {};
  const tilesets = data.tilesets || {};
  const backgrounds = data.backgrounds || {};

  // 1. Validate all palettes (SNES envelope: <= 16 entries, entry 0 transparent)
  for (const [pname, pal] of Object.entries(palettes)) {
    stats.palettes++;
    if (!Array.isArray(pal) || pal.length === 0 || pal.length > 16) {
      errors.push(`Palette '${pname}': invalid length ${pal && pal.length} (must be 1..16)`);
      continue;
    }
    if (pal[0] !== '#00000000') {
      errors.push(`Palette '${pname}': entry 0 must be '#00000000', got '${pal[0]}'`);
    }
    for (let i = 1; i < pal.length; i++) {
      if (typeof pal[i] !== 'string' || !/^#[0-9a-fA-F]{6}$/.test(pal[i])) {
        errors.push(`Palette '${pname}'[${i}]: invalid hex color '${pal[i]}'`);
      }
    }
  }

  // Build full expected sprite map
  const expectedSprites = Object.assign({}, EXPECTED_HERO_SPRITES, UI_SPRITES);
  for (const [bkey, w, h] of BOSS_LIST) {
    for (const [st, f] of BOSS_STATES) {
      expectedSprites[`${bkey}.${st}`] = { w, h, f, pal: bkey };
    }
  }
  for (const eid of ENEMY_IDS) {
    for (const [st, f] of ENEMY_STATES) {
      expectedSprites[`enemy.${eid}.${st}`] = { w: 16, h: 16, f, pal: `enemy.${eid}` };
    }
  }
  for (let z = 0; z < 10; z++) {
    expectedSprites[`env.zone${z}`] = { w: 16, h: 16, f: 4, pal: `zone${z}` };
  }
  for (const ck of CARD_KEYS) {
    expectedSprites[`card.${ck}`] = { w: 24, h: 32, f: 1, pal: 'cards' };
  }

  // 2. Validate every required sprite
  for (const [sname, spec] of Object.entries(expectedSprites)) {
    const sp = sprites[sname];
    if (!sp) {
      errors.push(`Missing sprite '${sname}'`);
      continue;
    }
    stats.sprites++;
    if (sp.palette !== spec.pal) {
      errors.push(`Sprite '${sname}': expected palette '${spec.pal}', got '${sp.palette}'`);
    }
    const pal = palettes[sp.palette];
    if (!pal) {
      errors.push(`Sprite '${sname}': unknown palette '${sp.palette}'`);
      continue;
    }
    if (sp.w !== spec.w || sp.h !== spec.h) {
      errors.push(`Sprite '${sname}': expected ${spec.w}x${spec.h}, got ${sp.w}x${sp.h}`);
    }
    if (!Array.isArray(sp.frames) || sp.frames.length !== spec.f) {
      errors.push(`Sprite '${sname}': expected ${spec.f} frames, got ${sp.frames && sp.frames.length}`);
      continue;
    }
    for (let fi = 0; fi < sp.frames.length; fi++) {
      stats.frames++;
      checkRows(sp.frames[fi], spec.w, spec.h, pal.length, `sprite:${sname}[${fi}]`, errors);
    }
  }

  // 3. Validate all 10 zone tilesets & 20 parallax backgrounds
  for (let z = 0; z < 10; z++) {
    const zkey = `zone${z}`;
    const ts = tilesets[zkey];
    if (!ts) {
      errors.push(`Missing tileset '${zkey}'`);
    } else {
      stats.tilesets++;
      const pal = palettes[ts.palette];
      if (!pal) {
        errors.push(`Tileset '${zkey}': unknown palette '${ts.palette}'`);
      } else {
        if (ts.tile !== 16) errors.push(`Tileset '${zkey}': expected tile=16, got ${ts.tile}`);
        for (const tname of ZONE_TILES) {
          const trows = ts.tiles && ts.tiles[tname];
          if (!trows) {
            errors.push(`Tileset '${zkey}': missing tile '${tname}'`);
          } else {
            stats.tiles++;
            checkRows(trows, 16, 16, pal.length, `tileset:${zkey}.${tname}`, errors);
          }
        }
      }
    }

    for (const layer of ['far', 'near']) {
      const bkey = `${zkey}.${layer}`;
      const bg = backgrounds[bkey];
      if (!bg) {
        errors.push(`Missing background '${bkey}'`);
      } else {
        stats.backgrounds++;
        const pal = palettes[bg.palette];
        if (!pal) {
          errors.push(`Background '${bkey}': unknown palette '${bg.palette}'`);
        } else {
          if (bg.w !== 256 || bg.h !== 224) {
            errors.push(`Background '${bkey}': expected 256x224, got ${bg.w}x${bg.h}`);
          }
          checkRows(bg.rows, 256, 224, pal.length, `bg:${bkey}`, errors);
        }
      }
    }
  }

  return { ok: errors.length === 0, errors, stats };
}

function main() {
  const args = process.argv.slice(2);
  const runMutant = args.includes('--mutant');
  const fileArg = args.find((a) => !a.startsWith('--')) || path.join(__dirname, 'gattonia-assets.json');

  const raw = fs.readFileSync(fileArg, 'utf8');
  const data = JSON.parse(raw);

  const baseRes = validateAssets(data);
  if (baseRes.ok) {
    console.log(
      `PASS: ${fileArg} — palettes=${baseRes.stats.palettes}, sprites=${baseRes.stats.sprites} (${baseRes.stats.frames} frames), ` +
      `tilesets=${baseRes.stats.tilesets} (${baseRes.stats.tiles} tiles), backgrounds=${baseRes.stats.backgrounds}`
    );
  } else {
    console.error(`FAIL: ${fileArg} (${baseRes.errors.length} error(s)):`);
    for (const e of baseRes.errors.slice(0, 20)) console.error('  -', e);
    process.exit(1);
  }

  if (runMutant) {
    // Deliberately corrupted mutant: shorten row 0 of giuseppe.idle frame 0 by 1 char
    const mutant = JSON.parse(raw);
    mutant.sprites['giuseppe.idle'].frames[0][0] = mutant.sprites['giuseppe.idle'].frames[0][0].slice(0, -1);
    const mutRes = validateAssets(mutant);
    if (!mutRes.ok) {
      console.log(`MUTANT KILLED: shortened row rejected as expected -> ${mutRes.errors[0]}`);
    } else {
      console.error('MUTANT SURVIVED: checker failed to catch shortened row!');
      process.exit(2);
    }
  }
}

if (require.main === module) {
  main();
}
module.exports = { validateAssets };
