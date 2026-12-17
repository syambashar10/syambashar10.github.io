import {simulate,scenarios} from './engine.mjs'
const rows=[]
for(const [scenario,name] of scenarios.entries()){
  const row={scenario:name}
  for(const mode of ['fixed','last','model']){
    let sum=0
    for(let seed=1;seed<=100;seed++)sum+=simulate({scenario,seed,mode}).at(-1).delay
    row[mode]=sum/100
  }
  rows.push(row)
}
console.log(JSON.stringify(rows,null,2))
