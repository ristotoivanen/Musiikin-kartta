// Sointukaaviot ja sointutabulatuurit: sävelet lasketaan kielestä ja nauhasta ja verrataan soinnun nimeen.
import { chromium } from '@playwright/test';
import { readdirSync } from 'node:fs';
const root=process.cwd();
const dirs=['','book',...readdirSync(root+'/oppi',{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>'oppi/'+d.name)];
const files=dirs.flatMap(d=>readdirSync(root+'/'+d).filter(f=>f.endsWith('.html')).map(f=>(d?d+'/':'')+f));
const PC={C:0,'C♯':1,'D♭':1,D:2,'D♯':3,'E♭':3,E:4,F:5,'F♯':6,'G♭':6,G:7,'G♯':8,'A♭':8,A:9,'A♯':10,'B♭':10,B:11,H:11};
const OPEN={'paksu E-kieli':4,'A-kieli':9,'D-kieli':2,'G-kieli':7,'B-kieli':11,'ohut e-kieli':4};
const Q={'':[0,4,7],m:[0,3,7],'7':[0,4,7,10],maj7:[0,4,7,11],m7:[0,3,7,10],sus2:[0,2,7],sus4:[0,5,7],add9:[0,2,4,7],dim:[0,3,6],'°':[0,3,6],'m7♭5':[0,3,6,10]};
const b=await chromium.launch(); const p=await b.newPage(); let n=0,bad=0,unk=new Set();
for(const f of files){ await p.goto('http://127.0.0.1:8765/'+f); const items=await p.evaluate(()=>[...document.querySelectorAll('svg[role=img]')].map(s=>({label:s.getAttribute('aria-label')||'',cap:s.closest('figure')?.querySelector('figcaption')?.textContent?.trim()??'',dots:[...s.querySelectorAll('circle.tone,circle.root,.tone,.root')].length})).filter(x=>/kieli/.test(x.label)));
 for(const it of items){ if(/^Tabulatuuri/.test(it.label)){ // sointutabit: "Nimi: kieli n, ...; Nimi: ..."
   const body=it.label.replace(/^Tabulatuuri:\s*/,''); const segs=body.split(/;\s*/); if(segs.every(x=>/^[A-H][♯♭]?\S*:/.test(x))){ for(const seg of segs){ const mm=seg.match(/^([A-H][♯♭]?)([^:\s]*):\s*(.*)$/); const r=PC[mm[1]],qq=Q[mm[2]]; if(!qq){unk.add(f+' :: '+seg.slice(0,80));continue} const w=new Set(qq.map(i=>(r+i)%12)); n++; let lo=null; for(const part of mm[3].replace(/\.$/,'').split(/,\s*/)){const s=Object.keys(OPEN).find(k=>part.trim().startsWith(k)); const fr=Number((part.match(/(\d+)\D*$/)||[])[1]); if(!s||Number.isNaN(fr))continue; const pc=(OPEN[s]+fr)%12; if(lo===null)lo=pc; if(!w.has(pc)){bad++;console.log(f,'TAB',mm[1]+mm[2],part,'väärä sävel')}} if(lo!==r){console.log(f,'TAB',mm[1]+mm[2],'basso',lo)} } } else unk.add(f+' :: '+it.label.slice(0,220)); continue;}
  const m=it.label.match(/^([A-H][♯♭]?)([^:,\s]*)[^:]*:/); if(!m){unk.add(f+' :: '+it.label.slice(0,90));continue}
  const root=PC[m[1]], q=Q[m[2]]; if(root===undefined||!q){unk.add(f+' :: '+it.label.slice(0,90));continue}
  const want=new Set(q.map(i=>(root+i)%12)); const got=new Set(); let low=null; const probs=[];
  for(const part of it.label.slice(m[0].length).split(/,\s*/)){ const s=Object.keys(OPEN).find(k=>part.trim().startsWith(k)); if(!s)continue; if(/soittamatta|ei soiteta|mykist/.test(part))continue; const fr=/vapaana|vapaa/.test(part)?0:Number((part.match(/(\d+)\. nauha/)||[])[1]); if(Number.isNaN(fr)){probs.push('nauha? '+part);continue} const pc=(OPEN[s]+fr)%12; got.add(pc); if(low===null)low=pc; if(!want.has(pc))probs.push(`${part.trim()} = väärä sävel`); if(/perussävel/.test(part)!==(pc===root)) probs.push(`perussävelmerkintä: ${part.trim()}`); }
  n++; if(low!==null&&low!==root) probs.push('basso ei perussävel'); for(const w of want) if(!got.has(w)&&!(q.length>3&&w===(root+7)%12)) probs.push('puuttuu pc '+w);
  if(it.cap&&!it.cap.startsWith(m[1]+m[2])) probs.push('otsikko '+it.cap); if(probs.length){bad++;console.log(f,m[1]+m[2],it.cap,probs.join(' ; '))} } }
console.log(n,'kaaviota,',bad,'poikkeamaa; tulkitsematta',unk.size); [...unk].slice(0,25).forEach(x=>console.log('  ?',x)); await b.close();
