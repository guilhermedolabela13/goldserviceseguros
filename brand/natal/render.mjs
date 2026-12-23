import { createRequire } from 'module'; const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright');
import fs from 'fs';
const tpl = fs.readFileSync('card.html','utf8');
const sp = (arr)=>arr.map(([x,y,s,o])=>`<div class="spark" style="left:${x}px;top:${y}px;--s:${s}px;--o:${o}"></div>`).join('');
const v = {
 feed:{cls:'',w:1080,h:1350,th:70,ty:470,sb:96,sparks:sp([[230,170,34,.9],[820,120,26,.7],[880,330,40,.95],[170,360,22,.6],[760,250,16,.5],[300,90,14,.5]])},
 story:{cls:'story',w:1080,h:1920,th:220,ty:720,sb:240,sparks:sp([[220,300,36,.9],[830,260,28,.7],[880,520,42,.95],[160,560,22,.6],[760,400,16,.5],[300,200,14,.5]])},
};
const b = await chromium.launch(); 
for (const [k,o] of Object.entries(v)){
 const html = tpl.replace('__CLS__',o.cls).replace('__TH__',o.th).replace('__TY__',o.ty).replace('__SB__',o.sb).replace('__SPARKS__',o.sparks);
 fs.writeFileSync(`_${k}.html`,html);
 const p = await b.newPage({viewport:{width:o.w,height:o.h},deviceScaleFactor:1});
 await p.goto('file://'+process.cwd()+`/_${k}.html`); await p.waitForTimeout(400);
 await p.screenshot({path:`natal-${k}.png`});
}
await b.close();
