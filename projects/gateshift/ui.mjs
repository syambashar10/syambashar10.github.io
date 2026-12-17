import {simulate,gates,scenarios} from './engine.mjs'
const el=id=>document.getElementById(id)
let run,base,timer,seed=42
scenarios.forEach((s,i)=>el('scenario').add(new Option(s,i)))
for(let i=8;i<=16;i++)el('staff').add(new Option(i,i))
el('staff').value=12
el('scenario').value=1
function reset(){
  const options={seed,staff:+el('staff').value,scenario:+el('scenario').value}
  run=simulate({...options,mode:el('mode').value})
  base=simulate({...options,mode:'fixed'})
  render()
}
function render(){
  const t=+el('time').value, f=run[t], b=base[t]
  const sum=f=>f.queue.reduce((a,b)=>a+b)
  const max=Math.max(1,...run.map(sum),...base.map(sum))
  const line=(data,color)=>'<polyline fill="none" stroke="'+color+'" stroke-width="3" points="'+data.map((x,i)=>[10*i+5,130-120*sum(x)/max].join(',')).join(' ')+'"/>'
  el('plot').innerHTML=line(base,'#b66b38')+line(run,'#14685d')+'<path stroke="#173131" stroke-dasharray="4 3" d="M'+(10*t+5)+' 0v135"/>'
  el('minute').textContent='Minute '+(t+1)+' / 90'
  el('total').textContent=f.total.toLocaleString()
  el('fixed').textContent=b.delay.toLocaleString()
  el('adaptive').textContent=f.delay.toLocaleString()
  el('gain').textContent=b.delay?((1-f.delay/b.delay)*100).toFixed(1)+'%':'—'
  el('body').innerHTML=gates.map((g,i)=>'<tr><td>'+g+'</td><td>'+f.arrivals[i]+'</td><td>'+(t<5?'—':f.rates[i].toFixed(1))+'</td><td>'+f.team[i]+'</td><td>'+b.queue[i]+'</td><td><i style="width:'+65*f.queue[i]/max+'%"></i>'+f.queue[i]+'</td></tr>').join('')
  el('note').textContent='Crowd '+seed+' · '+f.moves+' staff moves · '+f.served+' admitted · '+sum(f)+' waiting'
}
for(const id of ['staff','scenario','mode'])el(id).onchange=reset
el('time').oninput=render
el('seed').onclick=()=>{seed=seed%100000+1;reset()}
function stop(){clearInterval(timer);timer=null;el('play').textContent='Play'}
el('play').onclick=()=>{
  if(timer)return stop()
  if(+el('time').value===89)el('time').value=0
  el('play').textContent='Pause'
  timer=setInterval(()=>{el('time').value++;render();if(+el('time').value===89)stop()},280)
}
el('export').onclick=()=>{
  const rows=run.flatMap((f,t)=>gates.map((gate,i)=>[seed,el('scenario').value,el('mode').value,t+1,gate,f.arrivals[i],f.team[i],f.queue[i],base[t].queue[i]].join(',')))
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob(['seed,scenario,mode,minute,gate,arrivals,staff,queue,fixed_queue\n'+rows.join('\n')],{type:'text/csv'}))
  a.download='gateshift.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
reset()
