const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:1280,height:800}});
 const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
 await p.goto('file:///home/claude/gattonia/index.html');await p.waitForTimeout(1500);
 await p.keyboard.press('Enter');await p.waitForTimeout(800);
 const zones=await p.evaluate(()=>GATCore.MAP.zones.map(z=>({s:z.startRoom,c:z.count,n:z.name})));
 for(let i=0;i<zones.length;i++){
  const z=zones[i];
  for(const [tag,rid] of [['a',z.s+2],['b',z.s+Math.floor(z.c/2)+1]]){
   await p.evaluate(r=>__GAT_PERF__.setRoom(r),rid);await p.waitForTimeout(500);
   await p.keyboard.down('ArrowRight');await p.waitForTimeout(350);await p.keyboard.up('ArrowRight');await p.waitForTimeout(250);
   await p.screenshot({path:`gz/z${i}${tag}.png`,clip:{x:256,y:64,width:768,height:672}});
  }
 }
 console.log(JSON.stringify(await p.evaluate(()=>__GAT_PERF__.getStats())));
 console.log('errs',errs.length,errs.slice(0,4));
 await b.close()})();
