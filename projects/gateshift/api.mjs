import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {simulate} from './engine.mjs'
let count=0,errors=0,elapsed=0
const assets=['/index.html','/ui.mjs','/engine.mjs','/model.mjs']
createServer(async(req,res)=>{
  function send(status,text,type='application/json'){
    res.writeHead(status,{'Content-Type':type+'; charset=utf-8'})
    res.end(text)
  }
  try{
    const u=new URL(req.url,'http://localhost')
    if(req.method!=='GET')return send(405,'{}')
    if(u.pathname==='/health')return send(200,'{"ok":true}')
    if(u.pathname==='/metrics')return send(200,'replays_total '+count+'\ninvalid_requests_total '+errors+'\nreplay_seconds_total '+elapsed+'\n','text/plain')
    if(u.pathname==='/api/replay'){
      const options={}
      for(const [key,value] of u.searchParams){
        if(!['staff','scenario','seed','mode'].includes(key)||Object.hasOwn(options,key)||!value)throw new RangeError()
        options[key]=key==='mode'?value:Number(value)
      }
      const start=performance.now()
      const data=simulate(options)
      elapsed+=(performance.now()-start)/1000
      count++
      return send(200,JSON.stringify(data))
    }
    const file=u.pathname==='/'?'/index.html':u.pathname
    if(!assets.includes(file))return send(404,'{}')
    return send(200,await readFile(new URL('.'+file,import.meta.url)),file.endsWith('html')?'text/html':'text/javascript')
  }catch(err){
    if(err instanceof RangeError||err.code==='ERR_INVALID_URL'){errors++;return send(400,'{"error":"Invalid parameters"}')}
    send(500,'{}')
  }
}).listen(Number(process.env.PORT||8080),process.env.HOST||'127.0.0.1')
