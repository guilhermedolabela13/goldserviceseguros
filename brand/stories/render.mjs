// Renderiza stories/saida/**.html em PNG 1080x1920. Uso (de brand/): node stories/render.mjs
import {readdirSync} from 'node:fs';import path from 'node:path';import {pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';const {chromium}=createRequire(import.meta.url)('playwright');
const OUT=path.resolve('stories/saida');const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const d of readdirSync(OUT).filter(x=>/^\d\d-/.test(x)))for(const f of readdirSync(path.join(OUT,d)).filter(x=>x.endsWith('.html'))){
  await p.goto(pathToFileURL(path.join(OUT,d,f)).href);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(100);
  await p.screenshot({path:path.join(OUT,d,f.replace('.html','.png'))});}
await b.close();console.log('ok');
