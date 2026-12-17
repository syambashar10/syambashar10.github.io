import model from './model.mjs'
export const gates=['Metro','West','South','Parking']
export const scenarios=['Normal arrival','Metro surge','West slowdown','Late coaches']
export const scenariosCount = scenarios.length
export function forecast(row){
  return Math.max(0,model.intercept+row.reduce((v,n,i)=>v+n*model.weights[i],0))
}
function random(seed){
  return ()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
}
export function plan(queue,rates,capacity,previous){
  // Move at most two people each round. Inbound staff spend one minute walking.
  let best=Infinity, choice
  const total=previous.reduce((a,b)=>a+b)
  for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)for(let c=1;c<=6;c++){
    const d=total-a-b-c
    if(d<1||d>6)continue
    const next=[a,b,c,d]
    const inbound=next.map((n,i)=>Math.max(0,n-previous[i]))
    const moves=inbound.reduce((x,y)=>x+y)
    if(moves>2)continue
    let cost=5*moves
    for(let i=0;i<4;i++){
      let q=queue[i]
      for(let t=0;t<5;t++){
        q=Math.max(0,q+rates[i]-capacity[i]*(next[i]-(t===0?inbound[i]:0)))
        cost+=q
      }
    }
    if(cost<best){best=cost;choice=next}
  }
  return choice
}
export function simulate({seed=42,scenario=1,staff=12,mode='model'}={}){
  if(!Number.isInteger(seed)||seed<1||seed>100000||!Number.isInteger(scenario)||scenario<0||scenario>3||
    !Number.isInteger(staff)||staff<8||staff>16||!['model','last','fixed'].includes(mode))throw new RangeError('Invalid scenario parameters')
  const rng=random(seed), history=gates.map(()=>[]),frames=[]
  let team=gates.map((_,i)=>Math.floor(staff/4)+(i<staff%4?1:0)), q=[0,0,0,0], delay=0,moves=0,total=0,served=0,peak=0
  const offset=rng()*10-5
  for(let t=0;t<90;t++){
    const capacity=[8,scenario===2&&t>=30&&t<60?4:8,8,8]
    const rates=history.map(row=>row.length<5?0:mode==='last'?row.at(-1):forecast(row.slice(-5)))
    const previous=team
    if(mode!=='fixed'&&t>=5&&t%5===0)team=plan(q,rates,capacity,previous)
    const arrivals=gates.map((_,i)=>{
      const bell=(center,width)=>Math.exp(-0.5*((t-center-offset)/width)**2)
      const extra=scenario===1&&i===0?26*bell(33,6):scenario===3&&i===3?32*bell(62,5):0
      const n=Math.round((4+[26,21,18,20][i]*bell(35+i*4,16)+extra)*(.78+.44*rng()))
      history[i].push(n)
      const walking=Math.max(0,team[i]-previous[i])
      moves+=walking
      total+=n
      const done=Math.min(q[i]+n,(team[i]-walking)*capacity[i])
      served+=done
      q[i]+=n-done
      delay+=q[i]
      peak=Math.max(peak,q[i])
      return n
    })
    frames.push({t,team,queue:[...q],arrivals,rates,capacity,delay,moves,total,served,peak})
  }
  return frames
}
