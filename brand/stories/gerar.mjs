// Stories 9:16 e capas de destaque da Gold (design system v3: navy + dourado, sem sombras, sem degradê sobre imagem).
// Uso (de brand/): node stories/gerar.mjs && node stories/render.mjs
import {readFileSync,writeFileSync,mkdirSync,rmSync} from 'node:fs';
const C=JSON.parse(readFileSync('stories/conteudo.json','utf8'));
const OUT='stories/saida';rmSync(OUT,{recursive:true,force:true});
const css=`@font-face{font-family:"Fraunces";src:url("../../../fonts/Fraunces-Italic.woff2") format("woff2");font-weight:300 700;font-style:italic}
:root{--navy:#061C37;--navy8:#0A2A4A;--ivory:#FAF6E8;--slate:#5A6573;--g9:#8C6A28;--g5:#D7B05A;--g1:#F8D077;--m:88px}
*{box-sizing:border-box}html,body{margin:0;overflow:hidden}
body{width:1080px;height:1920px;position:relative;font-family:Inter,sans-serif;-webkit-font-smoothing:antialiased;background:var(--ivory);color:var(--navy);
 --tx:var(--navy);--sv:var(--slate);--em:var(--g9);--card:#fff;--fio:rgba(6,28,55,.14);--bola:var(--navy);--bolat:var(--g1)}
body.navy{background:var(--navy);--tx:var(--ivory);--sv:#DCE3ECcc;--em:var(--g1);--card:var(--navy8);--fio:rgba(248,208,119,.28);--bola:var(--g5);--bolat:var(--navy)}
body.foto{background-repeat:no-repeat;background-size:auto 2040px;background-position:center top}
h1,h2,h3,p{margin:0}
em{font-family:Fraunces,Georgia,serif;font-style:italic;font-weight:500;color:var(--em);letter-spacing:-.01em}
.topo{position:absolute;left:var(--m);right:var(--m);top:236px;display:flex;align-items:center;justify-content:space-between}
.topo .eb{font-size:24px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:var(--em)}
.topo img{width:54px;height:54px}
.miolo{position:absolute;left:var(--m);right:var(--m);top:340px;bottom:520px;display:flex;flex-direction:column;justify-content:center;gap:44px}
.foto .miolo{justify-content:flex-start;bottom:auto}
.titulo{font-size:98px;line-height:1.04;font-weight:600;letter-spacing:-.035em;color:var(--tx)}
.titulo em{font-size:1.05em}.titulo.m{font-size:84px}
.apoio{font-size:40px;line-height:1.38;color:var(--sv)}
.nota{font-size:30px;line-height:1.4;color:var(--sv)}
.fio{width:130px;height:3px;background:var(--g5)}
.card{background:var(--card);padding:40px 48px;clip-path:polygon(0 0,calc(100% - 44px) 0,100% 44px,100% 100%,0 100%)}
.card h3{margin:0 0 8px;font-size:42px;font-weight:600;letter-spacing:-.02em;color:var(--tx)}
.card p{font-size:33px;line-height:1.36;color:var(--sv)}
.fala{font-size:50px!important;line-height:1.3!important;letter-spacing:-.01em;color:var(--tx)!important}
.num{font-family:Fraunces,Georgia,serif;font-style:italic;font-weight:500;font-size:300px;line-height:.85;color:var(--em);letter-spacing:-.02em}
.num small{font-size:110px}
.pilha{display:flex;flex-direction:column;gap:18px}
.pilha.d4 .card{padding:30px 44px}.pilha.d4 .card h3{font-size:38px}.pilha.d4 .card p{font-size:30px}
.linha{display:grid;grid-template-columns:78px 1fr;gap:30px;align-items:start}
.bola{width:78px;height:78px;background:var(--bola);color:var(--bolat);display:grid;place-items:center;font-size:34px;font-weight:700;clip-path:polygon(0 0,calc(100% - 20px) 0,100% 20px,100% 100%,0 100%)}
.check{display:grid;grid-template-columns:58px 1fr;gap:28px;align-items:center;font-size:42px;line-height:1.25;padding:26px 0;border-bottom:2px solid var(--fio);color:var(--tx)}
.check:last-child{border-bottom:0}
.check i{width:58px;height:58px;background:var(--g5);display:grid;place-items:center;font-style:normal;font-size:28px;color:var(--navy);font-weight:700;clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,0 100%)}
.grade{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.grade .card{padding:44px 40px;--x:0}.grade .card h3{font-size:46px;margin:0}
.grade .card span{display:block;width:44px;height:4px;background:var(--g5);margin-bottom:26px}
.selo{align-self:flex-start;font-size:24px;font-weight:600;letter-spacing:.24em;padding:16px 26px;background:var(--navy);color:var(--g1);text-transform:uppercase}
.navy .selo{background:var(--g5);color:var(--navy)}
.rodape{position:absolute;left:var(--m);right:var(--m);top:1440px;display:flex;align-items:center;gap:22px;font-size:30px;font-weight:600;color:var(--tx)}
.rodape b{color:var(--em);font-weight:600}
.rodape .seta{width:56px;height:56px;background:var(--g5);color:var(--navy);display:grid;place-items:center;font-size:30px;clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,0 100%)}
/* CTA: zona livre para o sticker de link entre 1250 e 1450 */
.cta .miolo{top:420px;bottom:auto;justify-content:flex-start}
.alvo{position:absolute;left:0;right:0;top:1180px;display:flex;flex-direction:column;align-items:center;gap:18px}
.alvo .eti{font-size:28px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--g1)}
.alvo .seta2{font-size:64px;line-height:1;color:var(--g5)}
.url{position:absolute;left:0;right:0;top:1520px;text-align:center;font-size:30px;color:var(--sv)}
.url b{color:var(--tx);font-weight:600}
.wordmark{position:absolute;left:50%;transform:translateX(-50%);top:1610px;width:250px;color:var(--g5)}.wordmark svg{width:100%;height:auto;display:block}
`;
const md=s=>(s||'').replace(/\*([^*]+)\*/g,'<em>$1</em>');
const WM=readFileSync('assets/wordmark.svg','utf8').replace(/<\?xml[^>]*>/,'');
const head=t=>`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${t}</title><style>${css}</style></head>\n`;
const NAVY_FUNDOS=new Set(['01','03','05','07','09','11','13','15','17','19']);
const manifesto=[];
for(const d of C.destaques){
  const pasta=`${String(d.ordem).padStart(2,'0')}-${d.id}`;
  const dir=`${OUT}/${pasta}`;mkdirSync(dir,{recursive:true});
  d.stories.forEach((s,i)=>{
    const foto=s.fundo?`../../../carrosseis-v3/assets/fundos/${s.fundo}.jpg`:null;
    let cls=s.layout==='cta'?'navy':foto?(NAVY_FUNDOS.has(s.fundo)?'navy':'claro'):s.cor;
    const t=(x,c='')=>`<h1 class="titulo ${c}">${md(x)}</h1>`;
    let body='';
    switch(s.layout){
      case 'capa':body=`${t(s.titulo,s.titulo.length>60?'m':'')}<div class="fio"></div><p class="apoio">${md(s.subtitulo)}</p>`;break;
      case 'faq':body=`<span class="selo">Pergunta</span>${t(s.pergunta)}<div class="card"><p class="fala">${md(s.resposta)}</p></div>`;break;
      case 'passos':body=`${t(s.titulo,'m')}${s.nota?`<p class="nota" style="margin-top:-20px">${md(s.nota)}</p>`:''}<div class="pilha ${s.itens.length>3?'d4':''}">${s.itens.map((p,k)=>`<div class="card linha"><span class="bola">${k+1}</span><div><h3>${md(p.titulo)}</h3><p>${md(p.texto)}</p></div></div>`).join('')}</div>`;break;
      case 'checklist':body=`${t(s.titulo,'m')}<div class="card">${s.itens.map(x=>`<div class="check"><i>✓</i><span>${md(x)}</span></div>`).join('')}</div>`;break;
      case 'grade':body=`${t(s.titulo,'m')}<div class="grade">${s.itens.map(x=>`<div class="card"><span></span><h3>${x}</h3></div>`).join('')}</div>${s.nota?`<p class="nota">${s.nota}</p>`:''}`;break;
      case 'dado':body=`<span class="num">${s.numero}${s.unidade?`<small> ${s.unidade}</small>`:''}</span>${t(s.titulo,'m')}${s.corpo?`<div class="fio"></div><p class="apoio">${md(s.corpo)}</p>`:''}`;break;
      case 'texto':body=`${t(s.titulo)}<div class="fio"></div><p class="apoio">${md(s.corpo)}</p>`;break;
      case 'cta':body=`${t(s.titulo)}<div class="fio"></div><p class="apoio">${md(s.corpo)}</p>`;break;
    }
    const logo=cls==='navy'?'monograma.svg':'monograma-navy.svg';
    let extra='';
    if(s.layout==='cta')extra=`<div class="alvo"><span class="eti">Toque no link</span><span class="seta2">↓</span></div>
<p class="url">ou acesse <b>${C.link}</b></p>
<div class="wordmark">${WM}</div>`;
    else if(!foto)extra=`<div class="rodape"><span class="seta">↓</span><span>Quer ser parceiro? <b>Cadastro no link.</b></span></div>`;
    const nome=`${String(i+1).padStart(2,'0')}`;
    const html=`${head(d.nome+' '+nome)}<body class="${cls}${foto?' foto':''}${s.layout==='cta'?' cta':''}"${foto?` style="background-image:url('${foto}')"`:''}>
<div class="topo"><span class="eb">${d.nome}</span><img src="../../../carrosseis-v3/assets/${logo}" alt=""></div>
<div class="miolo">${body}</div>
${extra}
</body></html>`;
    writeFileSync(`${dir}/${nome}.html`,html);
    manifesto.push({pasta,arquivo:nome+'.png',layout:s.layout});
  });
  // capa do destaque
  writeFileSync(`${dir}/00-capa-destaque.html`,capa(d));
}
function capa(d){
  const st='fill="none" stroke="#D7B05A" stroke-width="14" stroke-linecap="square" stroke-linejoin="miter"';
  const ic={
    parceiro:`<svg viewBox="0 0 200 200" width="380"><circle cx="82" cy="66" r="34" ${st}/><path d="M22 176v-14c0-30 26-50 60-50s60 20 60 50v14" ${st}/><path d="M160 58v64M128 90h64" ${st}/></svg>`,
    monograma:`<img src="../../../carrosseis-v3/assets/monograma.svg" width="330">`,
    escudo:`<svg viewBox="0 0 200 200" width="380"><path d="M100 18l66 24v54c0 44-28 72-66 86-38-14-66-42-66-86V42z" ${st}/><path d="M68 102l24 24 42-46" ${st}/></svg>`,
    carro:`<svg viewBox="0 0 200 200" width="400"><path d="M24 128v-28l22-42h108l22 42v28z" ${st}/><path d="M40 100h120" ${st}/><circle cx="58" cy="140" r="16" fill="#061C37" ${st.replace('fill="none"','')}/><circle cx="142" cy="140" r="16" fill="#061C37" ${st.replace('fill="none"','')}/></svg>`,
    pasta:`<svg viewBox="0 0 200 200" width="400"><path d="M24 64h152v110H24z" ${st}/><path d="M72 64V36h56v28" ${st}/><path d="M24 108h152" ${st}/><path d="M88 100v18h24v-18" ${st}/></svg>`,
    duvida:`<span style="font-family:Fraunces,Georgia,serif;font-style:italic;font-weight:500;font-size:480px;line-height:1;color:#D7B05A">?</span>`
  }[d.icone];
  return `${head('Capa '+d.nome)}<body class="navy" style="display:grid;place-items:center">
<div style="width:640px;height:640px;display:grid;place-items:center">${ic}</div>
</body></html>`;
}
writeFileSync(`${OUT}/manifesto.json`,JSON.stringify(manifesto,null,1));
console.log(manifesto.length,'stories');
