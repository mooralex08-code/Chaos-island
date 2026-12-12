async function current(DB){
 const [rows]=await DB.batch([DB.prepare('SELECT revision,data FROM catalog WHERE id=1')])
 const row=rows.results[0]
 return row?{revision:row.revision,data:JSON.parse(row.data)}:{revision:0,data:initial}
}
function valid(d){
 const str=(s,max,optional=false)=>typeof s==='string'&&s.length<=max&&(optional||!!s.trim())&&!/[<>]/.test(s)
 if(!d||!str(d.brand,48)||!str(d.tagline,100,true)||!str(d.heroTitle,160)||!str(d.heroText,900,true)||!str(d.email,254,true)||!Array.isArray(d.products)||d.products.length>500)return false
 const ids=new Set()
 for(const p of d.products){
 if(!p||typeof p.id!=='string'||!/^[-\w]{1,60}$/.test(p.id)||ids.has(p.id)||!str(p.name,150)||!str(p.cat,50)||!str(p.desc,900,true)||!Number.isFinite(p.price)||p.price<0||p.price>100000||typeof p.image!=='string'||(p.image&&!/^\/photo\/[a-f0-9-]{36}$/.test(p.image)))return false
 ids.add(p.id)
 }
 return true
}
async function catalogAPI(req,DB,url){
 if(!await isOwner(req))return reply({},403)
 if(req.method!=='POST'||req.headers.get('origin')!==url.origin)return reply({},403)
 if(url.pathname==='/api/photo'){
 if(req.headers.get('content-type')!=='image/jpeg')return reply({},400)
 const bytes=new Uint8Array(await req.arrayBuffer())
 if(bytes.length>600000||bytes.length<12||bytes[0]!==255||bytes[1]!==216||bytes[2]!==255)return reply({},400)
 const id=crypto.randomUUID()
 await DB.prepare('INSERT INTO photos(id,bytes) VALUES(?,?)').bind(id,bytes).run()
 return reply({image:'/photo/'+id})
 }
 if(req.headers.get('content-type')!=='application/json')return reply({},400)
 const {revision,data}=await req.json().catch(()=>null)||{}
 if(!valid(data)||!Number.isSafeInteger(revision)||revision<0)return reply({},400)
 const json=JSON.stringify(data)
 if(new TextEncoder().encode(json).length>1200000)return reply({},413)
 const stmt=revision===0?DB.prepare('INSERT OR IGNORE INTO catalog(id,revision,data) VALUES(1,1,?)').bind(json):DB.prepare('UPDATE catalog SET data=?,revision=revision+1 WHERE id=1 AND revision=?').bind(json,revision)
 const result=await stmt.run()
 return result.meta.changes?reply({revision:revision+1}):reply({},409)
}
async function photo(DB,id){
 const [rows]=await DB.batch([DB.prepare('SELECT bytes FROM photos WHERE id=?').bind(id)])
 return rows.results.length?new Response(new Uint8Array(rows.results[0].bytes),{headers:{'Content-Type':'image/jpeg','X-Content-Type-Options':'nosniff','Cache-Control':'private,max-age=86400'}}):new Response(null,{status:404})
}
