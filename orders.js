async function isOwner(req){
 const email=req.headers.get('oai-authenticated-user-email')?.trim().toLowerCase()
 if(!email||!req.headers.get('oai-authenticated-user-id'))return false
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(email))
 return [...new Uint8Array(bytes)].map(n=>n.toString(16).padStart(2,'0')).join('')==='dfe8cc0f77901ee54a284e8984514a349d3279e6a0332f9671fb71c92ed76cd1'
}
async function orders(req,DB,url){
 const customer=req.headers.get('oai-authenticated-user-id'),contact=req.headers.get('oai-authenticated-user-email')
 if(!customer||!contact)return reply({},401)
 const manage=url.pathname==='/api/manage'
 if(manage&&!await isOwner(req))return reply({},403)
 if(req.method==='GET'){
 const query=manage?DB.prepare('SELECT id,contact,items,stage,created,updated FROM orders ORDER BY id DESC'):DB.prepare('SELECT id,items,stage,created,updated FROM orders WHERE customer=? ORDER BY id DESC').bind(customer)
 const [rows]=await DB.batch([query])
 return reply(rows.results.map(x=>({...x,items:JSON.parse(x.items)})))
 }
 if(req.method!=='POST'||req.headers.get('origin')!==url.origin||req.headers.get('content-type')!=='application/json')return reply({},403)
 const data=await req.json().catch(()=>null)
 if(!data)return reply({},400)
 const now=Date.now()
 if(manage){
 const {id,stage,previous}=data
 if(!Number.isSafeInteger(id)||!Number.isInteger(stage)||stage<0||stage>4||!Number.isInteger(previous))return reply({},400)
 const result=await DB.prepare('UPDATE orders SET stage=?,updated=? WHERE id=? AND stage=?').bind(stage,now,id,previous).run()
 return reply({},result.meta.changes?200:409)
 }
 const {nonce,items}=data
 if(typeof nonce!=='string'||!/^[a-f0-9-]{36}$/.test(nonce)||!Array.isArray(items)||!items.length||items.length>100)return reply({},400)
 const clean=[]
 const products=(await current(DB)).data.products
 for(const item of items){
 if(!item||typeof item.name!=='string'||!item.name.trim()||item.name.length>150||!Number.isInteger(item.qty)||item.qty<1||item.qty>999||!Number.isFinite(item.price)||item.price<0||item.price>100000)return reply({},400)
 const product=products.find(p=>p.id===item.id)
 if(!product||product.name!==item.name||product.price!==item.price)return reply({},412)
 clean.push({name:item.name,qty:item.qty,cents:Math.round(item.price*100)})
 }
 const json=JSON.stringify(clean)
 const [,rows]=await DB.batch([
 DB.prepare('INSERT INTO orders(customer,contact,nonce,items,created,updated) VALUES(?,?,?,?,?,?) ON CONFLICT(customer,nonce) DO NOTHING').bind(customer,contact,nonce,json,now,now),
 DB.prepare('SELECT id,items FROM orders WHERE customer=? AND nonce=?').bind(customer,nonce)])
 const row=rows.results[0]
 if(!row||row.items!==json)return reply({},409)
 return reply({id:row.id})
}
