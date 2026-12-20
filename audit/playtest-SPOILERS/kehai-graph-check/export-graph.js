// Provenance: Kehai Interim, 2026-12-19, MIT. Reads GATCore.MAP from a running Gattonia page (Chrome DevTools port 9900)
// and writes it in the World Dependency Graph format of Neon's Metroidvania & SNES design kit. Read-only.
// Two-way doors come out as paired one-way edges; merge pairs with equal requirements before validating.
// Export Gattonia's room graph (read-only) into the design kit's World Dependency Graph JSON format.
const fs=require('fs');(async()=>{const l=await (await fetch('http://127.0.0.1:9900/json')).json();const ws=new WebSocket(l.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
ws.onmessage=m=>{fs.writeFileSync(process.argv[2],JSON.parse(m.data).result.result.value);console.log('written');ws.close()};
ws.send(JSON.stringify({id:1,method:'Runtime.evaluate',params:{returnByValue:true,expression:`JSON.stringify((()=>{const M=GATCore.MAP;const R=Array.isArray(M)?M:(M.ROOMS||M.rooms||Object.values(M).find(v=>v&&v[5]&&v[5].name));
const resc={};(Array.isArray(GATCore.DATA.bosses)?GATCore.DATA.bosses:Object.values(GATCore.DATA.bosses)).forEach(b=>{if(b.rescues)resc[b.id]='rescue_'+b.rescues});
const rooms=R.map(r=>({id:'r'+r.id,name:r.name,biome:'zone'+r.zone,is_save_room:!!r.save,is_fast_travel:!!r.fastTravel,grants:[].concat(r.upgradeId?[r.upgradeId]:[],r.bossId?['boss_'+r.bossId]:[],r.bossId&&resc[r.bossId]?[resc[r.bossId]]:[],r.bossId==='biggest_loser'?['game_clear']:[])}));
const edges=[];R.forEach(r=>{(r.exits||[]).forEach(e=>edges.push({from:'r'+r.id,to:'r'+e.to,requires:e.req||[],bidirectional:false,note:'side'}));['up','down'].forEach(d=>{const v=r.vertExits&&r.vertExits[d];if(v)edges.push({from:'r'+r.id,to:'r'+v.to,requires:v.req||[],bidirectional:false,note:d})})});
return {project_name:'Gattonia shot 10 (exported from GATCore.MAP)',methodology:'directed exits per room; grants = upgrades, boss flags, rescues',start_room:'r0',goal_room:'r159',rooms,edges}})(),null,1)`}}))})();
