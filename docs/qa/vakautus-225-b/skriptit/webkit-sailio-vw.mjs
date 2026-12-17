// WebKitin media query -jumi pienoissivulla: container-type-säiliö ja vw-mitta sen ulkopuolella.
import { webkit } from '@playwright/test';
const b=await webkit.launch();
const test=async(label,css,body='<div class=nav></div><div class=a><div class=c><p>x</p></div></div>')=>{ const p=await b.newPage({viewport:{width:390,height:844}}); await p.setContent(`<style>body{margin:0}.nav{height:57px}@media(max-width:640px){.nav{height:149px}}${css}</style>${body}`); await p.waitForTimeout(150); const h=()=>p.evaluate(()=>document.querySelector('.nav').offsetHeight); const r=[await h()]; for(const w of [844,390,1280]){ await p.setViewportSize({width:w,height:600}); await p.waitForTimeout(200); r.push(await h()); } console.log(r.join()==='149,57,149,57'?'OK  ':'VIKA',label,r.join(' ')); await p.close(); };
const C='.c{container-type:inline-size}', Q='@container (max-width:11rem){.c p{color:red}}';
await test('vw säiliön paddingissa, ei kyselyä',C+'.c{padding:0 5vw}');
await test('vw säiliön paddingissa + kysely',C+Q+'.c{padding:0 5vw}');
await test('vw säiliön esi-isässä + kysely',C+Q+'.a{padding:0 5vw}');
await test('vw säiliön jälkeläisessä + kysely',C+Q+'.c p{padding:0 5vw}');
await test('vw vain @container-säännössä',C+'@container (max-width:11rem){.c p{padding:0 5vw}}');
await test('vw @container-säännössä, ehto tosi',C+'@container (max-width:200rem){.c p{padding:0 5vw}}');
await test('vw muualla sivulla + kysely',C+Q+'.x{padding:0 5vw}','<div class=nav></div><div class=x></div><div class=c><p>x</p></div>');
await test('% säiliön paddingissa + kysely',C+Q+'.c{padding:0 5%}');
await test('cqi jälkeläisessä',C+'.c p{padding:0 5cqi}');
await test('cqi jälkeläisessä + vw esi-isässä',C+'.c p{padding:0 5cqi}.a{padding:0 5vw}');
await b.close();
