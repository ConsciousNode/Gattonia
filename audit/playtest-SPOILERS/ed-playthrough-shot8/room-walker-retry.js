const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
 await p.goto('file:///home/claude/gattonia/index.html'); await p.waitForTimeout(800);
 const ids=[6,17,23,29,33,37,67,81,96,120,127,134,19,121,88,34,104,53,71];
 const r=await p.evaluate((ids)=>{const out=[];
  for(const id of ids){const rm=GATCore.MAP.rooms[id];const rows=rm.rows||14,cols=rm.cols||16;
   const grid=GATCore.getRoomTiles(id);
   let best=null;
   for(const mode of [0,1,2,3]){
    const g=new GATCore.Game({seed:1337});g.upgrades=GATCore.DATA.upgrades.map(u=>u.id);g.rescues={jimmy:true,bri:true,sal:true};
    g.maxHp=999;g.hp=999;
    g._enterRoom(id,2800,(rows-1)*1600-2400);let res='timeout',maxx=0,t=0;
    for(;t<6000;t++){ if(g.room!==id){res='passed';break;}
      maxx=Math.max(maxx,g.x);
      const inp={right:true,attack:t%20===0};
      if(mode===0){inp.jump=(t%10<5);}
      if(mode===1){inp.jump=(t%14<7);inp.up=true;}
      if(mode===2){inp.jump=(t%30<20);inp.up=(t%60<30);inp.right=(t%90<75);}
      if(mode===3){inp.jump=(t%8<4);inp.up=(t%100<50);inp.right=true;inp.down=(t%200>190);}
      g.input(inp);g.step();}
    if(res==='passed'){best='passed(mode'+mode+')';break;} best=(best||'')+' m'+mode+'@'+Math.round(maxx/1600);
   }
   out.push(id+' '+rm.archetype+' '+best);}
  return out;},ids);
 console.log(r.join('\n')); await b.close()})();
