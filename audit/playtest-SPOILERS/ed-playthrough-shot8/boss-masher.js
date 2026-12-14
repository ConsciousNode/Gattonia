const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
 await p.goto('file:///home/claude/gattonia/index.html'); await p.waitForTimeout(800);
 const r=await p.evaluate(()=>{const out=[];
  for(const rm of GATCore.MAP.rooms){ if(!rm.bossId) continue;
   const rows=rm.rows||14;
   for(const hp of [999,60]){
    const g=new GATCore.Game({seed:1337});g.upgrades=GATCore.DATA.upgrades.map(u=>u.id);g.rescues={jimmy:true,bri:true,sal:true};
    g.maxHp=hp;g.hp=hp; g._enterRoom(rm.id,2800,(rows-1)*1600-2400);
    let res='timeout',t=0,seen=false,minBoss=null,taken=0,lastHp=g.hp,room0=rm.id;
    for(;t<9000;t++){
      const bs=g.activeBoss; if(bs){seen=true; if(bs.hp!==undefined) minBoss=bs.hp;}
      const dx=bs?(bs.x-g.x):0;
      const inp={attack:t%12===0,jump:t%50<6};
      if(bs){ if(Math.abs(dx)>3000){inp.right=dx>0;inp.left=dx<0;} else {inp.right=dx>0;inp.left=dx<0;} } else inp.right=true;
      g.input(inp); g.step();
      if(g.hp<lastHp)taken+=lastHp-g.hp; lastHp=g.hp;
      if(g.bossesDefeated&&g.bossesDefeated.length&&g.bossesDefeated.indexOf(rm.bossId)>=0){res='defeated';break;}
      if(g.deaths>0){res='died';break;}
    }
    out.push(rm.id+' '+rm.bossId+' hp'+hp+' '+res+' t'+t+' seen'+seen+' bossHpLeft'+minBoss+' dmgTaken'+taken);
   }}
  return out;});
 console.log(r.join('\n')); await b.close()})();
