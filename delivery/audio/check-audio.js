#!/usr/bin/env node
'use strict';

/**
 * check-audio.js — Zero-dependency Node validator & mutation tester for gattonia-audio.json.
 * ConsciousNode SoftWorks (Xinu rules).
 *
 * Usage:
 *   node check-audio.js [path/to/gattonia-audio.json]
 *   node check-audio.js --no-mutants [path/to/gattonia-audio.json]
 */

const fs = require('fs');
const path = require('path');

const REQUIRED_SONGS = [
  'title',
  'zone0', 'zone1', 'zone2', 'zone3', 'zone4',
  'zone5', 'zone6', 'zone7', 'zone8', 'zone9',
  'boss', 'boss-final',
  'card-table', 'shop',
  'rescue',
  'ending', 'ending-secret',
  'gameover',
];

const REQUIRED_SFX = [
  'jump', 'double-jump', 'glide', 'land',
  'cane-swing', 'cane-hit', 'tool', 'hurt', 'death',
  'pickup-jollar', 'pickup-card', 'door', 'gate-unlock', 'save',
  'card-place', 'card-flip', 'card-win', 'card-lose',
  'boss-hit', 'boss-telegraph', 'boss-defeat',
  'summon-cast', 'dinner-party',
  'menu-move', 'menu-confirm', 'menu-cancel',
  'password-accept', 'password-reject',
];

const VALID_WAVES = new Set(['square', 'triangle', 'sawtooth', 'sine', 'noise']);
const NOTE_SEMITONES = {
  C: 0, 'C#': 1, Db: 1,
  D: 2, 'D#': 3, Eb: 3,
  E: 4,
  F: 5, 'F#': 6, Gb: 6,
  G: 7, 'G#': 8, Ab: 8,
  A: 9, 'A#': 10, Bb: 10,
  B: 11,
};

function parseToken(token) {
  if (typeof token !== 'string') {
    return { ok: false, error: `Token is not a string: ${JSON.stringify(token)}` };
  }
  const restMatch = /^R:(-?\d+)$/.exec(token);
  if (restMatch) {
    const ticks = parseInt(restMatch[1], 10);
    if (!Number.isInteger(ticks) || ticks <= 0) {
      return { ok: false, error: `Non-positive rest ticks in "${token}"` };
    }
    return { ok: true, isRest: true, ticks };
  }
  const noteMatch = /^([A-G][#b]?)(\d+):(-?\d+)$/.exec(token);
  if (!noteMatch) {
    return { ok: false, error: `Invalid note token syntax: "${token}"` };
  }
  const pitchName = noteMatch[1];
  const octave = parseInt(noteMatch[2], 10);
  const ticks = parseInt(noteMatch[3], 10);
  if (!Object.prototype.hasOwnProperty.call(NOTE_SEMITONES, pitchName)) {
    return { ok: false, error: `Invalid or non-canonical pitch name "${pitchName}" in "${token}"` };
  }
  if (!Number.isInteger(ticks) || ticks <= 0) {
    return { ok: false, error: `Non-positive note ticks in "${token}"` };
  }
  const midi = (octave + 1) * 12 + NOTE_SEMITONES[pitchName];
  // A0 = MIDI 21, C8 = MIDI 108
  if (midi < 21 || midi > 108) {
    return { ok: false, error: `Note out of A0–C8 range: "${token}" (MIDI ${midi})` };
  }
  return { ok: true, isRest: false, midi, ticks };
}

function validateAudioData(data) {
  const errors = [];
  const stats = {
    instrumentCount: 0,
    songCount: 0,
    sfxCount: 0,
    songs: {},
    sfx: {},
  };

  if (!data || typeof data !== 'object') {
    return { ok: false, errors: ['Root JSON is not an object'], stats };
  }
  if (data.format !== 'gattonia-audio/1') {
    errors.push(`Invalid format: expected "gattonia-audio/1", got ${JSON.stringify(data.format)}`);
  }

  // 1. Instruments
  if (!data.instruments || typeof data.instruments !== 'object') {
    errors.push('Missing "instruments" object');
  } else {
    const instEntries = Object.entries(data.instruments);
    stats.instrumentCount = instEntries.length;
    for (const [name, inst] of instEntries) {
      if (!inst || typeof inst !== 'object') {
        errors.push(`Instrument "${name}" is not an object`);
        continue;
      }
      if (!VALID_WAVES.has(inst.wave)) {
        errors.push(`Instrument "${name}": invalid wave ${JSON.stringify(inst.wave)}`);
      }
      if (inst.duty !== undefined) {
        if (inst.wave !== 'square') {
          errors.push(`Instrument "${name}": "duty" is only allowed for square wave (got wave="${inst.wave}")`);
        } else if (typeof inst.duty !== 'number' || inst.duty <= 0 || inst.duty >= 1) {
          errors.push(`Instrument "${name}": invalid duty ${inst.duty} (must be 0 < duty < 1)`);
        }
      }
      if (!Array.isArray(inst.adsr) || inst.adsr.length !== 4 || inst.adsr.some((v) => typeof v !== 'number' || v < 0)) {
        errors.push(`Instrument "${name}": adsr must be 4 non-negative numbers`);
      } else if (inst.adsr[2] > 1) {
        errors.push(`Instrument "${name}": adsr sustain level must be <= 1 (got ${inst.adsr[2]})`);
      }
      if (typeof inst.gain !== 'number' || inst.gain <= 0 || inst.gain > 1) {
        errors.push(`Instrument "${name}": gain must be in (0, 1] (got ${inst.gain})`);
      }
      if (inst.vibrato !== undefined) {
        if (!Array.isArray(inst.vibrato) || inst.vibrato.length !== 2 ||
            typeof inst.vibrato[0] !== 'number' || inst.vibrato[0] <= 0 ||
            typeof inst.vibrato[1] !== 'number' || inst.vibrato[1] < 0) {
          errors.push(`Instrument "${name}": vibrato must be [rateHz > 0, depthCents >= 0]`);
        }
      }
      if (inst.pitchSlide !== undefined && typeof inst.pitchSlide !== 'number') {
        errors.push(`Instrument "${name}": pitchSlide must be a number`);
      }
    }
  }

  // 2. Songs
  if (!data.songs || typeof data.songs !== 'object') {
    errors.push('Missing "songs" object');
  } else {
    for (const req of REQUIRED_SONGS) {
      if (!Object.prototype.hasOwnProperty.call(data.songs, req)) {
        errors.push(`Missing required manifest song: "${req}"`);
      }
    }
    const songEntries = Object.entries(data.songs);
    stats.songCount = songEntries.length;

    for (const [id, song] of songEntries) {
      if (!song || typeof song !== 'object') {
        errors.push(`Song "${id}" is not an object`);
        continue;
      }
      if (typeof song.title !== 'string' || !song.title.trim()) {
        errors.push(`Song "${id}": missing title`);
      }
      if (typeof song.bpm !== 'number' || song.bpm <= 0) {
        errors.push(`Song "${id}": invalid bpm ${song.bpm}`);
      }
      if (typeof song.loop !== 'boolean') {
        errors.push(`Song "${id}": loop must be boolean`);
      }
      const ticksPerBar = song.ticksPerBar !== undefined ? song.ticksPerBar : 16;
      if (!Number.isInteger(ticksPerBar) || ticksPerBar <= 0) {
        errors.push(`Song "${id}": invalid ticksPerBar ${ticksPerBar}`);
      }
      if (!Array.isArray(song.channels) || song.channels.length === 0) {
        errors.push(`Song "${id}": channels must be a non-empty array`);
        continue;
      }
      if (song.channels.length > 8) {
        errors.push(`Song "${id}": exceeds 8-channel limit (${song.channels.length} channels)`);
      }

      const usedInstruments = new Set();
      let expectedTicks = null;

      song.channels.forEach((ch, idx) => {
        if (!ch || typeof ch !== 'object') {
          errors.push(`Song "${id}" ch[${idx}]: not an object`);
          return;
        }
        if (!data.instruments || !Object.prototype.hasOwnProperty.call(data.instruments, ch.instrument)) {
          errors.push(`Song "${id}" ch[${idx}]: unknown instrument "${ch.instrument}"`);
        } else {
          usedInstruments.add(ch.instrument);
        }
        if (!Array.isArray(ch.pattern) || ch.pattern.length === 0) {
          errors.push(`Song "${id}" ch[${idx}]: empty or missing pattern`);
          return;
        }
        let sum = 0;
        for (let i = 0; i < ch.pattern.length; i++) {
          const parsed = parseToken(ch.pattern[i]);
          if (!parsed.ok) {
            errors.push(`Song "${id}" ch[${idx}] token[${i}]: ${parsed.error}`);
          } else {
            sum += parsed.ticks;
          }
        }
        if (expectedTicks === null) {
          expectedTicks = sum;
        } else if (sum !== expectedTicks) {
          errors.push(`Song "${id}" ch[${idx}] (${ch.instrument}): tick sum ${sum} !== ch[0] tick sum ${expectedTicks}`);
        }
      });

      if (usedInstruments.size > 8) {
        errors.push(`Song "${id}": uses ${usedInstruments.size} distinct instruments (> 8 limit)`);
      }
      if (song.loopStart !== undefined) {
        if (!Number.isInteger(song.loopStart) || song.loopStart < 0 || (expectedTicks !== null && song.loopStart >= expectedTicks)) {
          errors.push(`Song "${id}": invalid loopStart ${song.loopStart} (totalTicks=${expectedTicks})`);
        }
      }

      const bars = expectedTicks !== null ? expectedTicks / ticksPerBar : 0;
      stats.songs[id] = {
        title: song.title,
        bpm: song.bpm,
        channels: song.channels.length,
        instruments: usedInstruments.size,
        ticks: expectedTicks || 0,
        ticksPerBar,
        bars,
        loop: song.loop,
        loopStart: song.loopStart || 0,
      };
    }
  }

  // 3. SFX
  if (!data.sfx || typeof data.sfx !== 'object') {
    errors.push('Missing "sfx" object');
  } else {
    for (const req of REQUIRED_SFX) {
      if (!Object.prototype.hasOwnProperty.call(data.sfx, req)) {
        errors.push(`Missing required manifest SFX: "${req}"`);
      }
    }
    const sfxEntries = Object.entries(data.sfx);
    stats.sfxCount = sfxEntries.length;

    for (const [id, fx] of sfxEntries) {
      if (!fx || typeof fx !== 'object') {
        errors.push(`SFX "${id}" is not an object`);
        continue;
      }
      if (!data.instruments || !Object.prototype.hasOwnProperty.call(data.instruments, fx.instrument)) {
        errors.push(`SFX "${id}": unknown instrument "${fx.instrument}"`);
      }
      const bpm = fx.bpm !== undefined ? fx.bpm : 120;
      if (typeof bpm !== 'number' || bpm <= 0) {
        errors.push(`SFX "${id}": invalid bpm ${bpm}`);
      }
      if (!Array.isArray(fx.pattern) || fx.pattern.length === 0) {
        errors.push(`SFX "${id}": empty or missing pattern`);
        continue;
      }
      let sum = 0;
      for (let i = 0; i < fx.pattern.length; i++) {
        const parsed = parseToken(fx.pattern[i]);
        if (!parsed.ok) {
          errors.push(`SFX "${id}" token[${i}]: ${parsed.error}`);
        } else {
          sum += parsed.ticks;
        }
      }
      const durSec = sum * (60 / (bpm * 4));
      if (durSec > 2.0 + 1e-9) {
        errors.push(`SFX "${id}": duration ${durSec.toFixed(3)}s exceeds 2.0s limit (${sum} ticks @ ${bpm} BPM)`);
      }
      stats.sfx[id] = {
        instrument: fx.instrument,
        bpm,
        ticks: sum,
        durationSec: Number(durSec.toFixed(3)),
      };
    }
  }

  return { ok: errors.length === 0, errors, stats };
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function runMutants(baseData) {
  const mutants = [
    {
      name: 'M1: Shorten one channel pattern by 1 tick',
      mutate(d) {
        const pat = d.songs.zone0.channels[0].pattern;
        // Change first token's ticks from N to N-1 (e.g. G4:2 -> G4:1)
        const parts = pat[0].split(':');
        pat[0] = `${parts[0]}:${Math.max(1, parseInt(parts[1], 10) - 1)}`;
        // If it was already 1, remove a 1-tick token instead
        if (pat[0] === baseData.songs.zone0.channels[0].pattern[0]) pat.pop();
      },
    },
    {
      name: 'M2: Insert one invalid note name (H5:2)',
      mutate(d) {
        d.songs.title.channels[0].pattern[0] = 'H5:2';
      },
    },
    {
      name: 'M3: Note out of A0–C8 range (C9:2)',
      mutate(d) {
        d.songs.title.channels[0].pattern[0] = 'C9:2';
      },
    },
    {
      name: 'M4: Zero ticks in pattern (C5:0)',
      mutate(d) {
        d.sfx.jump.pattern[0] = 'C5:0';
      },
    },
    {
      name: 'M5: duty property on non-square instrument',
      mutate(d) {
        d.instruments['bass-tri'].duty = 0.5;
      },
    },
    {
      name: 'M6: Missing required manifest entry (delete zone4)',
      mutate(d) {
        delete d.songs.zone4;
      },
    },
    {
      name: 'M7: Exceed 8-channel limit (9 channels on boss)',
      mutate(d) {
        while (d.songs.boss.channels.length < 9) {
          d.songs.boss.channels.push(deepClone(d.songs.boss.channels[0]));
        }
      },
    },
  ];

  const results = [];
  for (const m of mutants) {
    const copy = deepClone(baseData);
    m.mutate(copy);
    const res = validateAudioData(copy);
    const killed = !res.ok;
    results.push({
      name: m.name,
      killed,
      sampleError: res.errors[0] || '(none — SURVIVED!)',
    });
  }
  return results;
}

function main() {
  const args = process.argv.slice(2);
  const skipMutants = args.includes('--no-mutants');
  const fileArg = args.find((a) => !a.startsWith('--')) || path.join(__dirname, 'gattonia-audio.json');

  if (!fs.existsSync(fileArg)) {
    console.error(`ERROR: File not found: ${fileArg}`);
    process.exit(1);
  }

  let data;
  try {
    data = JSON.parse(fs.readFileSync(fileArg, 'utf8'));
  } catch (err) {
    console.error(`ERROR: Failed to parse JSON: ${err.message}`);
    process.exit(1);
  }

  const res = validateAudioData(data);
  console.log(`=== GATTONIA Audio Check: ${path.basename(fileArg)} ===`);
  console.log(`Format:      ${data.format}`);
  console.log(`Instruments: ${res.stats.instrumentCount}`);
  console.log(`Songs:       ${res.stats.songCount} (required: ${REQUIRED_SONGS.length})`);
  console.log(`SFX:         ${res.stats.sfxCount} (required: ${REQUIRED_SFX.length})`);
  console.log(`Baseline:    ${res.ok ? 'PASS' : 'FAIL'}`);

  if (!res.ok) {
    console.error('\nValidation errors:');
    for (const e of res.errors) console.error(`  - ${e}`);
    process.exit(1);
  }

  if (!skipMutants) {
    console.log('\n=== Mutation Tests ===');
    const mres = runMutants(data);
    let allKilled = true;
    for (const r of mres) {
      console.log(`  [${r.killed ? 'KILLED' : 'SURVIVED'}] ${r.name} -> ${r.sampleError}`);
      if (!r.killed) allKilled = false;
    }
    if (!allKilled) {
      console.error('\nERROR: One or more mutants survived!');
      process.exit(1);
    }
    console.log(`\nAll ${mres.length}/${mres.length} mutants KILLED.`);
  }
  process.exit(0);
}

if (require.main === module) {
  main();
}

module.exports = { validateAudioData, parseToken, REQUIRED_SONGS, REQUIRED_SFX };
