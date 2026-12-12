import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import worker from './worker/index.js'
import {createServer} from 'node:http'
const db=new DatabaseSync(':memory:')
db.exec(readFileSync('drizzle/0000_reviews.sql','utf8'))
db.exec(readFileSync("drizzle/0001_orders.sql","utf8"))
db.exec(readFileSync("drizzle/0002_catalog.sql","utf8"))
const DB={prepare(sql){const stmt=db.prepare(sql);return {bind(...args){this.args=args;return this},run(){return {meta:stmt.run(...this.args||[])}},all(){return {results:stmt.all(...this.args||[])}}}},batch(q){return q.map(s=>s.all())}}
if(process.argv.includes('--test')){
const origin='https://test.local',url=origin+'/api/reviews'
for(const [stars,code] of [[6,400],[4,201],[4,429]]){
const r=await worker.fetch(new Request(url,{method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify({stars,message:'Test',nickname:''})}),{DB})
if(r.status!==code)throw Error(r.status)}
const a=await (await worker.fetch(new Request(url),{DB})).json()
if(a.total!==1||a.mean!==4)throw Error()
console.log(a)
const assert=(await import('node:assert/strict')).default
const {createHash}=await import('node:crypto')
const source=readFileSync('worker/index.js','utf8').replace(/join\(''\)===\x27[a-f0-9]{64}\x27/,"join('')==='"+createHash('sha256').update('owner@test.invalid').digest('hex')+"'")
const test=(await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'))).default
async function send(path,user,body,status=200){
 const req=new Request(origin+path,{method:body?'POST':'GET',headers:{origin,'Content-Type':'application/json',...(user?{'oai-authenticated-user-id':user,'oai-authenticated-user-email':user+'@test.invalid'}:{})},body:body?JSON.stringify(body):undefined})
 const res=await test.fetch(req,{DB});assert.equal(res.status,status,path)
 return path.startsWith('/api')?res.json():res.text()
}
const payload={items:[{id:'p1',name:'Diorama Detail Set',price:14.9,qty:2}],nonce:crypto.randomUUID()}
await send('/api/orders',null,payload,401)
await send('/api/orders','alice',{...payload,items:[]},400)
const {id}=await send('/api/orders','alice',payload)
assert.equal((await send('/api/orders','alice',payload)).id,id)
assert.equal((await send('/api/orders','alice')).length,1)
assert.equal((await send('/api/orders','bob')).length,0)
await send('/api/manage','alice',null,403)
await send('/admin.html','alice',null,403)
assert.match(await send('/admin.html','owner'),/id="manageOrders"/)
assert.equal((await send('/api/manage','owner')).length,1)
for(let stage=1;stage<=4;stage++){
 await send('/api/manage','owner',{id,previous:stage-1,stage})
 assert.equal((await send('/api/orders','alice'))[0].stage,stage)
}
for(const path of ['/','/shop.html','/highlights.html','/so-gehts.html']){
 const h=await send(path,'alice');for(const s of ['id="myOrders"','id="orderWindow"','window.checkout()','window.checkout=','window.addEventListener("storage"'])assert.ok(h.includes(s),s)
}
console.log('Orders: OK')
const html=await send('/admin.html','owner')
const state=JSON.parse(html.match(/const state=(.*), \$=id/)[1])
assert.equal(state.data.products.length,16)
await send('/api/catalog','bob',state,403)
const photoHeaders={origin,'Content-Type':'image/jpeg','oai-authenticated-user-id':'owner','oai-authenticated-user-email':'owner@test.invalid'}
const bytes=new Uint8Array([255,216,255,1,1,1,1,1,1,1,255,217])
const image=(await (await test.fetch(new Request(origin+'/api/photo',{method:'POST',headers:photoHeaders,body:bytes}),{DB})).json()).image
assert.deepEqual(new Uint8Array(await (await test.fetch(new Request(origin+image),{DB})).arrayBuffer()),bytes)
state.data.products.push({id:'extra',name:'Testprodukt',desc:'Text',price:13.9,cat:'Neu',image})
state.data.products[0].price=10
assert.equal((await send('/api/catalog','owner',state)).revision,1)
await send('/api/catalog','owner',state,409)
await send('/api/orders','alice',{...payload,nonce:crypto.randomUUID()},412)
for(const page of ['/','/shop.html','/highlights.html','/so-gehts.html','/admin.html']){
 const text=await send(page,page==='/admin.html'?'owner':'alice')
 assert.ok(text.includes(image)&&text.includes('Testprodukt')&&!text.includes('__CATALOG__'))
 if(page!=='/admin.html')assert.ok(text.includes('class="adminLink"'))
 for(const m of text.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(m[1])
}
state.revision=1;state.data.products.pop()
await send('/api/catalog','owner',state)
assert.ok(!(await send('/shop.html','alice')).includes('Testprodukt'))
console.log('Catalog, photo bytes, owner access, concurrent changes and price changes OK')
}else createServer(async(req,res)=>{
let body='';for await(const chunk of req)body+=chunk
const r=await worker.fetch(new Request((req.headers.origin||'http://localhost')+req.url,{headers:req.headers,method:req.method,body:body||undefined}),{DB})
res.writeHead(r.status,Object.fromEntries(r.headers));res.end(await r.text())
}).listen(Number(process.env.PORT)||5173,'0.0.0.0')
