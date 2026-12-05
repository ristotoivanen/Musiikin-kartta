// Sointuhaaste #48: selainriippumaton, testattava pelitila. Aika annetaan millisekunteina.
(() => {
  'use strict';
  const times=[30,60,120,180], penaltySeconds=4;
  function cohorts(levels) {
    const seen=new Set();
    return levels.map(level=>{
      const names=[...new Set(level.rounds.flatMap(round=>round.targets))].filter(name=>!seen.has(name));
      names.forEach(name=>seen.add(name));
      return {id:level.id,title:level.title,names};
    });
  }
  function poolFor(groups,ids){
    return [...new Set(groups.filter(g=>ids.includes(g.id)).flatMap(g=>g.names))];
  }
  function createGame({pool,duration,penalty,now,orderFor,random=Math.random}){
    const names=[...new Set(pool)];
    if(names.length<2||!times.includes(duration)||penalty!==penaltySeconds||!Number.isFinite(now))throw new Error('Virheelliset peliasetukset');
    const deadline=now+duration*1000;
    let deck=[],current=null,lockedUntil=now,score=0,firstTry=0,errors=0,penaltyMs=0;
    let wrong=new Set(),missed={},lastNow=now;
    function next(){
      if(!deck.length)deck=orderFor({targets:names,repeats:1},random,current);
      current=deck.shift();wrong=new Set();
    }
    function state(now){
      if(!Number.isFinite(now))throw new Error('Virheellinen aika');
      lastNow=Math.max(lastNow,now);
      const remainingMs=Math.max(0,deadline-lastNow);
      const lockMs=Math.min(remainingMs,Math.max(0,lockedUntil-lastNow));
      return {phase:remainingMs===0?'finished':lockMs>0?'locked':'playing',remainingMs,lockMs,current,score,firstTry,errors,penaltyMs,wrong:[...wrong],missed:{...missed}};
    }
    function submit(name,now){
      const before=state(now);
      if(before.phase!=='playing'||!names.includes(name)||wrong.has(name))return {accepted:false,state:before};
      if(name===current){
        score++;if(!wrong.size)firstTry++;
        next();
        return {accepted:true,correct:true,state:state(now)};
      }
      errors++;wrong.add(name);missed[current]=(missed[current]||0)+1;
      lockedUntil=Math.min(deadline,lastNow+penalty*1000);
      penaltyMs+=lockedUntil-lastNow;
      return {accepted:true,correct:false,state:state(now)};
    }
    next();
    return {state,submit};
  }
  function recordKey(ids,duration,penalty){
    return 'musiikin-kartta:sointuhaaste:v1:'+JSON.stringify([[...new Set(ids)].sort(),duration,penalty]);
  }
  function numericRecord(storage,key){
    const raw=storage.getItem(key);
    if(raw===null)return null;
    try{
      const value=JSON.parse(raw);
      return Number.isSafeInteger(value)&&value>=0?value:null;
    }catch{return null;}
  }
  function scoreKeys(storage,prefix){
    const scores=[];
    for(let i=0;i<storage.length;i++){
      const entry=storage.key(i);
      if(!entry?.startsWith(prefix))continue;
      const suffix=entry.slice(prefix.length),score=Number(suffix);
      if(Number.isSafeInteger(score)&&score>=0&&String(score)===suffix)scores.push([entry,score]);
    }
    return scores;
  }
  function readRecord(storage,key){
    if(!storage)return null;
    try{
      let best=numericRecord(storage,key);
      for(const [,score] of scoreKeys(storage,key+':pisteet:'))if(best===null||score>best)best=score;
      return best;
    }catch{return null;}
  }
  function saveRecord(storage,key,score){
    const previous=readRecord(storage,key);
    const best=Math.max(previous??0,score),newRecord=previous===null||score>previous;
    const prefix=key+':pisteet:';
    try{
      // Eri pistemäärät eivät kirjoita samaa avainta. Vanha kopio palvelee historiallista lukijaa.
      storage.setItem(prefix+best,'1');
    }catch{return {best,previous,saved:false,newRecord:false};}
    try{
      const current=readRecord(storage,key)??best;
      if(numericRecord(storage,key)!==current)storage.setItem(key,JSON.stringify(current));
      // Poista vain omalla onnistuneella kirjoituksella varmasti ohitetut arvot.
      for(const [entry,saved] of scoreKeys(storage,prefix))if(saved<best)storage.removeItem(entry);
    }catch{/* Pisteluku on jo tallessa, vaikka vanhan kopion päivitys ei onnistu. */}
    return {best:readRecord(storage,key)??best,previous,saved:true,newRecord};
  }
  globalThis.SointipajaChallenge={times,penaltySeconds,cohorts,poolFor,createGame,recordKey,readRecord,saveRecord};
})();
