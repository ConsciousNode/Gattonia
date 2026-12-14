const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:800,height:600}});
 const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
 await p.goto('file:///home/claude/gattonia/index.html'); await p.waitForTimeout(1200);
 const res=await p.evaluate(()=>{
  const M=GATCore.MAP, out=[];
  for(const rm of M.rooms){
    const re=rm.exits[1], le=rm.exits[0];
    const rec={id:rm.id,zone:rm.zone,arch:rm.archetype,size:rm.sizeClass,cols:rm.cols,rows:rm.rows,boss:!!rm.bossId,nEn:rm.enemies.length};
    if(!re){rec.res='no-right-exit';out.push(rec);continue;}
    const g=new GATCore.Game({seed:1337});g.upgrades=GATCore.DATA.upgrades.map(u=>u.id);g.rescues={jimmy:true,bri:true,sal:true};
    g.room=rm.id; 
    if(!g.canTraverse(re.req)){rec.res='gated:'+re.req.join('+');out.push(rec);continue;}
    const rows=rm.rows||14, cols=rm.cols||16;
    g._enterRoom(rm.id,2800,(rows-1)*1600-2400);
    const grid=GATCore.getRoomTiles(rm.id);
    let stuck=0,lastX=g.x,startDeaths=g.deaths,t=0,hurt=0,lastHp=g.hp;
    for(;t<5400;t++){
      if(g.room!==rm.id){rec.res=(g.room===re.to)?'passed':'other:'+g.room;break;}
      const tx=Math.floor(g.x/1600), ty=Math.floor((g.y)/1600);
      const feet=Math.floor((g.y+2400)/1600);
      const solid=(c,r)=>r>=0&&r<rows&&c>=0&&c<cols&&grid[r][c]===1;
      const wallAhead=solid(tx+1,ty)||solid(tx+1,ty+1);
      const floorAhead=solid(tx+1,feet)||solid(tx+2,feet);
      let jump=false;
      if(g.grounded&&(wallAhead||!floorAhead)) jump=true;
      if(t%45===0) jump=true;
      if(Math.abs(g.x-lastX)<20) stuck++; else stuck=0; lastX=g.x;
      const hold=stuck>10 || (!g.grounded&&g.vy<0&&t%2===0);
      let atk=false;
      for(const e of g.activeEnemies||[]){ if(e&&Math.abs((e.x||0)-g.x)<5500&&Math.abs((e.y||0)-g.y)<3500) atk=true; }
      if(t%25===0) atk=true;
      g.input({right:true,jump:jump||hold,attack:atk});
      g.step();
      if(g.hp<lastHp){hurt++;} lastHp=g.hp;
      if(g.deaths>startDeaths){rec.res='died';break;}
    }
    if(!rec.res) rec.res='timeout@x'+Math.round(g.x/100);
    rec.ticks=t; rec.hurt=hurt; out.push(rec);
  }
  return out;});
 const sum={};
 for(const r of res){const k=r.zone+':'+r.res.split(':')[0].split('@')[0]; sum[k]=(sum[k]||0)+1}
 console.log(JSON.stringify(sum));
 require('fs').writeFileSync('botres2.json',JSON.stringify(res));
 console.log('errs',errs.length,errs.slice(0,3));
 await b.close();
})();
