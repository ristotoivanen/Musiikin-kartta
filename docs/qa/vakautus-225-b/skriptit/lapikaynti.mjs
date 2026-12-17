// Läpikäynti: kaikki sivut, 320/360/390 px, pysty ja vaaka, 100/200 % teksti. Ylivuodot, leikkautuminen, pienet kohteet, virheet,
// puuttuvat nimet, ARIA-viitteet ja otsikot. Ajo repon juuresta: node docs/qa/vakautus-225-b/skriptit/lapikaynti.mjs chromium . 8765
import { chromium, webkit, devices } from '@playwright/test';
import { readdirSync } from 'node:fs';
const [,, kind, root, port] = process.argv;
const dirs=['','book','oppi',...readdirSync(root+'/oppi',{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>'oppi/'+d.name)];
const files=dirs.flatMap(d=>readdirSync(root+'/'+d).filter(f=>f.endsWith('.html')).map(f=>(d?d+'/':'')+f)).concat('pelit/ensikeikka/index.html','riffikaiku.html?tila=peli','riffikaiku.html?tila=harjoitus','kitaraharjoittelija.html?polku=otelauta','kitaraharjoittelija.html?polku=asteikot','kitaraharjoittelija.html?polku=kappaleet','kitaraharjoittelija.html?polku=soinnut','pelit/ensikeikka/index.html#keikkalista','pelit/ensikeikka/index.html#kappale-1','otelautaopas-beta.html#asteikot','otelautaopas-beta.html#oktaavit','otelautaharjoittelija.html#soinnut','savelverkko.html#etsi');
const b=await ({chromium,webkit}[kind]).launch(kind==='chromium'?{args:['--mute-audio']}:{});
const sizes=[[320,640,1],[360,740,1],[390,844,1],[320,640,2],[360,740,2],[390,844,2],[568,320,1],[844,390,1],[568,320,2]];
const out=[];
const q=[...files]; 
await Promise.all(Array.from({length:4},async()=>{
 const ctx=await b.newContext({...(()=>{const {defaultBrowserType,...d}=devices['iPhone 13'];return d})()}); 
 while(q.length){ const f=q.shift(); const p=await ctx.newPage(); const errs=[];
  p.on('pageerror',e=>errs.push('pageerror '+e.message)); p.on('console',m=>{if(m.type()==='error')errs.push('console '+m.text())}); p.on('response',r=>{if(r.status()>=400)errs.push(r.status()+' '+r.url())});
  try{ await p.goto('http://127.0.0.1:'+port+'/'+f); await p.waitForTimeout(250);
   const a=await p.evaluate(()=>{ document.querySelectorAll('details').forEach(d=>{d.open=true}); const o=[]; const ids={}; document.querySelectorAll('[id]').forEach(e=>{ids[e.id]=(ids[e.id]||0)+1}); for(const[k,n]of Object.entries(ids))if(n>1)o.push('tupla-id '+k);
    for(const at of ['aria-controls','aria-labelledby','aria-describedby','for']) document.querySelectorAll('['+at+']').forEach(e=>e.getAttribute(at).split(/\s+/).forEach(i=>{if(i&&!document.getElementById(i))o.push(at+' puuttuva '+i)}));
    const name=e=>(e.getAttribute('aria-label')||e.getAttribute('aria-labelledby')||e.textContent||e.title||[...(e.labels||[])].map(l=>l.textContent).join('')||[...e.querySelectorAll('img')].map(i=>i.alt).join('')||'').trim();
    document.querySelectorAll('button,a[href],summary,select,input:not([type=hidden]),[role=button],textarea').forEach(e=>{if(e.checkVisibility()&&!name(e))o.push('nimetön '+e.outerHTML.slice(0,100))});
    document.querySelectorAll('img:not([alt])').forEach(e=>o.push('img ilman alt '+e.src));
    document.querySelectorAll('audio').forEach(e=>{if(!e.getAttribute('aria-label')&&!e.closest('figure')&&!e.getAttribute('aria-labelledby'))o.push('audio nimetön '+(e.currentSrc||e.querySelector('source')?.src))});
    const h1=[...document.querySelectorAll('h1')].filter(e=>e.checkVisibility()).length; if(h1!==1)o.push('h1 x'+h1); if(document.documentElement.lang!=='fi')o.push('lang '+document.documentElement.lang); if(!document.title)o.push('ei titleä');
    document.querySelectorAll('[tabindex]').forEach(e=>{if(+e.getAttribute('tabindex')>0)o.push('tabindex>0')});
    document.querySelectorAll('[aria-hidden=true]').forEach(e=>{if([...e.querySelectorAll('a[href],button,input,select')].some(x=>x.checkVisibility()&&x.tabIndex>=0))o.push('fokusoitava aria-hiddenissä')});
    return [...new Set(o)]});
   a.forEach(x=>out.push([f,'a11y',x]));
   for(const [w,h,z] of sizes){ await p.setViewportSize({width:w,height:h}); await p.evaluate(z=>{let s=document.getElementById('__z'); if(!s){s=document.createElement('style');s.id='__z';document.head.append(s)} s.textContent=z===2?'html{font-size:200%!important}':''; },z); await p.waitForTimeout(60);
    const r=await p.evaluate(()=>{const cw=document.documentElement.clientWidth, sw=document.documentElement.scrollWidth; const bad=[]; 
     if(sw>cw+1){ for(const e of document.body.querySelectorAll('*')){ const r=e.getBoundingClientRect(); if(r.width&&r.right>cw+1&&e.checkVisibility()){ let s=e.parentElement,clip=false; while(s&&s!==document.body){const o=getComputedStyle(s).overflowX; if(o!=='visible'){clip=true;break} s=s.parentElement} if(!clip) bad.push(e.tagName.toLowerCase()+'.'+e.className+' '+Math.round(r.right)); } } }
     const clip=[...document.body.querySelectorAll('button,summary,label,a,h1,h2,h3,p,li,td,th,span')].filter(e=>e.checkVisibility()&&e.childNodes.length&&['hidden','clip'].includes(getComputedStyle(e).overflowX)&&e.scrollWidth>e.clientWidth+1&&e.clientWidth>4).map(e=>e.tagName.toLowerCase()+'.'+String(e.className).slice(0,30)+':'+e.textContent.trim().slice(0,20));
     const small=[...document.querySelectorAll('button,summary,select,input:not([type=hidden])')].filter(e=>{const r=e.getBoundingClientRect();return e.checkVisibility()&&r.width>0&&(r.height<24||r.width<24)&&!(e.tagName==='INPUT'&&e.closest('label')&&e.closest('label').getBoundingClientRect().height>=24)}).map(e=>e.tagName.toLowerCase()+'.'+String(e.className).slice(0,30)+':'+(e.textContent||e.id).trim().slice(0,20)+' '+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height));
     return {sw,cw,bad:bad.slice(0,4),clip:[...new Set(clip)].slice(0,4),small:[...new Set(small)].slice(0,4)}});
    if(r.sw>r.cw+1) out.push([f,`vaaka ${w}x${h}@${z}`,r.sw+' > '+r.cw+' '+r.bad.join(' | ')]); if(r.clip.length) out.push([f,`leikkaus ${w}x${h}@${z}`,r.clip.join(' | ')]); if(r.small.length) out.push([f,`pieni ${w}x${h}@${z}`,r.small.join(' | ')]); }
  }catch(e){out.push([f,'VIRHE',e.message.split('\n')[0]])}
  [...new Set(errs)].forEach(e=>out.push([f,'virhe',e])); await p.close(); } await ctx.close(); }));
await b.close(); console.log(files.length,'sivua'); out.sort(); for(const r of out) console.log(r.join(' :: '));
