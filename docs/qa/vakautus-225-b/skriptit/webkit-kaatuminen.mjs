// WebKitin kaatuminen ilman sovelluskoodia: push, push, back, push, reload.
import { webkit } from '@playwright/test';
const base='http://127.0.0.1:8765/docs/qa/vakautus-225-b/skriptit/mini/a.html';
const b=await webkit.launch(); console.log(b.version());
const runs={
 'hash,reload':['#a','reload'],
 'hash,hash,back,reload':['#a','#b','back','reload'],
 'hash,hash,back,hash,reload':['#a','#b','back','#c','reload'],
 'hash,push,push,back,hash,reload':['#a','push:b','push:c','back','#d','reload'],
 'push,push,back,hash,reload':['push:b','push:c','back','#d','reload'],
 'push,push,back,push,reload':['push:b','push:c','back','push:d','reload'],
 'push,back,hash,reload':['push:b','back','#d','reload'],
 'push,back,push,reload':['push:b','back','push:d','reload'],
 'push,back,reload':['push:b','back','reload'],
 'hash,back,hash,reload':['#b','back','#d','reload'],
 'reload,hash,back,hash,reload':['reload','#b','back','#d','reload'],
 'hash,reload,hash,back,hash,reload':['#a','reload','#b','back','#d','reload'],
 'hash,reload,push,back,hash,reload':['#a','reload','push:b','back','#d','reload'],
 'hash,reload,push,back,push,reload':['#a','reload','push:b','back','push:d','reload'],
 'hash,reload,push,reload':['#a','reload','push:b','reload'],
 'hash,reload,hash,reload':['#a','reload','#b','reload'],
 'hash,reload,push,push,back,push,reload':['#a','reload','push:b','push:c','back','push:d','reload'],
};
for (const [name,steps] of Object.entries(runs)) {
  const ctx=await b.newContext(); const p=await ctx.newPage(); let crashed=false; p.on('crash',()=>crashed=true);
  let at='';
  try { await p.goto(base); for (const s of steps){ at=s; if(s[0]==='#') await p.goto(base+s); else if(s==='reload') await p.reload(); else if(s==='back') await p.goBack(); else if(s.startsWith('push:')) await p.evaluate(h=>history.pushState(null,'','#'+h),s.slice(5)); }
    console.log('ok   ',name); } catch(e){ console.log('FAIL ',name,'@',at,crashed,e.message.split('\n')[0]); }
  await ctx.close().catch(()=>{});
}
await b.close();
