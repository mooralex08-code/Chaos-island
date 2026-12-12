const reply=(x,status=200)=>Response.json(x,{status,headers:{'Cache-Control':'no-store'}})
export default {async fetch(req,{DB}){
 const url=new URL(req.url),path=url.pathname
 if(path.startsWith('/photo/'))return photo(DB,path.slice(7))
 if(path==='/api/catalog'||path==='/api/photo')return catalogAPI(req,DB,url)
 if(path==='/api/orders'||path==='/api/manage')return orders(req,DB,url)
 if(['/admin','/admin.html'].includes(path)&&!await isOwner(req))return new Response(loginPage,{status:403,headers:{'Content-Type':'text/html','Cache-Control':'no-store'}})
 if(path!='/api/reviews'){
 const key=path==='/'?'index.html':path.slice(1).replace(/^([\w-]+)$/,'$1.html')
 const ok=Object.hasOwn(pages,key)
 let html=ok?pages[key]:pages['404.html']
 if(html.includes('__CATALOG__')){
 const state=await current(DB)
 if(key!=='admin.html')state.data={...state.data,email:''}
 html=html.replace('__CATALOG__',()=>JSON.stringify(state).replaceAll('<','\\u003c'))
 }
 return new Response(html,{status:ok?200:404,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'private, no-store'}})
 }
 if(req.method==='GET'){
 const offset=Math.min(100000,Math.max(0,parseInt(url.searchParams.get('offset'))||0))
 const [stats,data]=await DB.batch([DB.prepare('SELECT count(*) AS total, avg(stars) AS mean FROM reviews'),DB.prepare('SELECT stars,nickname,message,created FROM reviews ORDER BY id DESC LIMIT 10 OFFSET ?').bind(offset)])
 return reply({...stats.results[0],items:data.results})
 }
 if(req.method!=='POST'||req.headers.get('Origin')!==url.origin||req.headers.get('Content-Type')!=='application/json')return reply({},403)
 const raw=await req.text()
 if(raw.length>5000)return reply({},413)
 const {stars,nickname,message}=await Promise.resolve().then(()=>JSON.parse(raw)).catch(()=>null)||{}
 if(!Number.isInteger(stars)||stars<1||stars>5||typeof nickname!=='string'||nickname.length>32||typeof message!=='string'||message.trim().length<3||message.length>600||/https?:|www\./i.test(message+nickname))return reply({},400)
 const now=Date.now()
 const client=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode((req.headers.get('CF-Connecting-IP')||'local')+Math.floor(now/86400000))))).join('-')
 const res=await DB.prepare('INSERT INTO reviews(stars,nickname,message,created,client) SELECT ?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM reviews WHERE created>? AND (client=? OR message=?))').bind(stars,nickname.trim()||'Anonym',message.trim(),now,client,now-60000,client,message.trim()).run()
 return reply({},res.meta.changes?201:429)
}}
