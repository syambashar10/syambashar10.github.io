import test from 'node:test'
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {simulate,forecast} from './engine.mjs'
const sum=a=>a.reduce((x,y)=>x+y)
test('staff and spectators conserved on every tick',()=>{
 for(let staff=8;staff<=16;staff++)for(let scenario=0;scenario<4;scenario++){
   const frames=simulate({staff,scenario})
   for(const [t,f] of frames.entries()){
     assert.equal(sum(f.team),staff)
     assert.ok(f.team.every(n=>n>=1&&n<=6))
     assert.equal(f.total,f.served+sum(f.queue))
     assert.ok(f.queue.every(n=>n>=0))
     if(t)assert.ok(f.moves-frames[t-1].moves<=(t%5?0:2))
   }
 }
})
test('matched counterfactual and deterministic replay',()=>{
 const data=simulate()
 assert.deepEqual(data,simulate())
 assert.deepEqual(data.map(f=>f.arrivals),simulate({mode:'fixed'}).map(f=>f.arrivals))
})
test('no current tick in forecast',()=>{
 const data=simulate()
 for(let t=5;t<data.length;t++)assert.equal(data[t].rates[0],forecast(data.slice(t-5,t).map(f=>f.arrivals[0])))
})
test('moving staff miss their first minute',()=>{
 const data=simulate()
 assert.ok(data.at(-1).moves>0)
 for(let t=1;t<data.length;t++)for(let i=0;i<4;i++){
   const f=data[t],p=data[t-1]
   assert.equal(f.queue[i],Math.max(0,p.queue[i]+f.arrivals[i]-Math.min(f.team[i],p.team[i])*f.capacity[i]))
 }
})
test('invalid options',()=>{
 for(const o of [{staff:17},{seed:0},{scenario:-1},{mode:'bad'}])assert.throws(()=>simulate(o))
})
test('HTTP replay, UI assets and counters',async t=>{
 const child=spawn(process.execPath,['api.mjs'],{env:{...process.env,PORT:'18089'}})
 t.after(()=>child.kill())
 const get=s=>fetch('http://127.0.0.1:18089'+s)
 for(let n=0;n<60;n++){try{if((await get('/health')).ok)break}catch{} await new Promise(r=>setTimeout(r,50))}
 for(const p of ['/','/engine.mjs','/model.mjs','/ui.mjs'])assert.ok((await get(p)).ok)
 assert.deepEqual(await (await get('/api/replay?seed=52')).json(),simulate({seed:52}))
 for(const q of ['staff=1','staff=9&staff=10','bad=2'])assert.equal((await get('/api/replay?'+q)).status,400)
 assert.match(await (await get('/metrics')).text(),/replays_total 1\ninvalid_requests_total 3/)
})
