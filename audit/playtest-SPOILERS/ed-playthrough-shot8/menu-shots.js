const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:1280,height:800}});
 const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
 await p.goto('file:///home/claude/gattonia/index.html');await p.waitForTimeout(1200);
 console.log(await p.evaluate(()=>{const R=GATCore.MAP.rooms,Z=GATCore.MAP.zones;return JSON.stringify({longRooms:R.filter(r=>r.name.length>21).length,of:R.length,longZones:Z.filter(z=>z.name.length>21).map(z=>z.name),sample:R.filter(r=>r.name.length>21).slice(0,6).map(r=>r.name)})}));
 await p.keyboard.press('Enter');await p.waitForTimeout(800);
 await p.keyboard.press('Escape');await p.waitForTimeout(500);
 await p.screenshot({path:'m1.png',clip:{x:256,y:64,width:768,height:672}});
 console.log(JSON.stringify(await p.evaluate(()=>__GAT_MENU__.getState())));
 for(let i=0;i<5;i++){await p.keyboard.press('Enter');await p.waitForTimeout(500);
  const s=await p.evaluate(()=>__GAT_MENU__.getState().screen);await p.screenshot({path:`m_${i}_${s}.png`,clip:{x:256,y:64,width:768,height:672}});
  await p.keyboard.press('Escape');await p.waitForTimeout(300);
  if(!(await p.evaluate(()=>__GAT_MENU__.getState().open))) await p.keyboard.press('Escape');
  await p.keyboard.press('ArrowDown');await p.waitForTimeout(200);}
 console.log('errs',errs.length,errs);
 await b.close()})();
