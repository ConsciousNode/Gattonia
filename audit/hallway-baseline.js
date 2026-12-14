#!/usr/bin/env node
/* Gattonia hallway baseline: geometry/topology metrics from the DOM-free core.
 * Usage: node audit/hallway-baseline.js [path-to-gattonia.html]
 * Default: delivery/shot6/gattonia.html. Written 2026-12-14, before the
 * shot 7 delivery exists, so the shot 7 audit compares against numbers
 * measured in advance, not definitions chosen after seeing the build. */
'use strict';
const fs = require('fs'), vm = require('vm'), path = require('path');
const htmlPath = process.argv[2] || path.join(__dirname, '..', 'delivery', 'shot6', 'gattonia.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const m = html.match(/<script\s+id="gat-core"[^>]*>([\s\S]*?)<\/script>/i);
if (!m) throw new Error('gat-core script not found in ' + htmlPath);
const ctx = { globalThis: {} };
vm.runInNewContext(m[1], ctx);
const C = ctx.globalThis.GATCore, rooms = C.MAP.rooms;
const grids = rooms.map(r => C.getRoomTiles(r.id));
// Shape = solid/platform geometry only (save benches, hazards, doors' tile
// codes normalised away; door openings remain as missing border solids).
const norm = g => g.map(r => r.map(t => t === 2 ? 2 : (t === 1 ? 1 : 0)).join('')).join('/');
const counts = a => { const o = {}; a.forEach(k => o[k] = (o[k] || 0) + 1); return o; };
const shape = counts(grids.map(norm));
const edges = new Set();
rooms.forEach(r => r.exits.forEach(e => edges.add([Math.min(r.id, e.to), Math.max(r.id, e.to)].join('-'))));
const E = [...edges].map(s => s.split('-').map(Number));
const deg = rooms.map(r => new Set(r.exits.map(e => e.to)).size);
let adjSame = 0;
E.forEach(([a, b]) => { if (norm(grids[a]) === norm(grids[b])) adjSame++; });
let flatFloor = 0, flatCeil = 0, topDoor = 0, bottomDoor = 0, hallway = 0;
const platTiles = [], solidInterior = [];
grids.forEach(g => {
  const ff = g[g.length - 1].every(t => t === 1), fc = g[0].every(t => t === 1);
  if (ff) flatFloor++;
  if (fc) flatCeil++;
  if (g[0].some(t => t === 0)) topDoor++;
  if (g[g.length - 1].some(t => t === 0)) bottomDoor++;
  const interiorSolid = g.slice(1, -1).flatMap(r => r.slice(1, -1)).filter(t => t === 1).length;
  solidInterior.push(interiorSolid);
  platTiles.push(g.flat().filter(t => t === 2).length);
  // Hallway-pattern, operationally: flat floor, flat ceiling, no vertical
  // door, zero interior solid geometry. Platform sprinkles do not rescue it.
  if (ff && fc && interiorSolid === 0) hallway++;
});
let diam = 0, pair = null;
rooms.forEach(s => {
  const d = Array(rooms.length).fill(-1); d[s.id] = 0; const q = [s.id];
  while (q.length) { const u = q.shift(); rooms[u].exits.forEach(e => { if (d[e.to] < 0) { d[e.to] = d[u] + 1; q.push(e.to); } }); }
  d.forEach((v, i) => { if (v > diam) { diam = v; pair = [s.id, i]; } });
});
console.log(JSON.stringify({
  file: htmlPath, rooms: rooms.length,
  distinctShapes: Object.keys(shape).length,
  shapeCensus: Object.values(shape).sort((a, b) => b - a),
  hallwayPatternRooms: hallway,
  flatFloor, flatCeil, topDoor, bottomDoor,
  interiorSolidCensus: counts(solidInterior),
  platformTilesCensus: counts(platTiles),
  edges: E.length, avgDegree: +(deg.reduce((a, b) => a + b, 0) / deg.length).toFixed(3),
  degreeCensus: counts(deg), cycles: E.length - rooms.length + 1,
  deadEnds: deg.filter(d => d === 1).length, branchRooms: deg.filter(d => d >= 3).length,
  adjacentIdenticalShape: adjSame + '/' + E.length,
  diameterRoomsApartGatesIgnored: diam, diameterPair: pair
}, null, 2));
