import fs from 'node:fs'
const read=f=>fs.readFileSync(f,'utf8'), pages={}
for(const f of fs.readdirSync('pages')){
let h=read('pages/'+f)
if(!['impressum.html','admin.html'].includes(f)){
h=h.replace('</head>','<style>'+read('theme.css')+'</style></head>').replace(/<a href="admin.html" class="admin-nav keep">.*?<\/a>/,'<a href="index.html#bewertungen">Bewertungen</a>').replace('<a href="'+f+'">','<a class="current" href="'+f+'">')
.replace(/<div class="visual reveal">.*<\/div>/,()=>read('hero.html')).replace('FORMORA // 3D PRINT STUDIO','3D-Druck aus der Manufaktur')
if(['index.html','shop.html','404.html'].includes(f))h=h.replace('<footer',()=>read('reviews.html')+'<footer')
if(f==='shop.html')h=h.replace('const cats=',"search.value=new URLSearchParams(location.search).get('q')||'';const cats=")
}
if(f!=='impressum.html'){
h=h.replace('</head>','<style>'+read('orders.css')+'</style></head>')
.replace(/if\(order\)order.onclick=\(\)=>\{[\s\S]*?\n  \};/,'if(order)order.onclick=()=>window.checkout();')
.replace('<button id="cartBtn"','<button id="myOrders"><span>Meine </span>Bestellungen</button><button id="cartBtn"')
.replace('</body>',()=>read('order-ui.html')+'</body>')
.replace(/window.addEventListener\("pagehide",saveCart\);[\s\S]*?hidden"\)saveCart\(\)\}\);/,'window.addEventListener("storage",e=>{if(e.key===CART_KEY){cart=readLocalCart();renderCart()}});window.addEventListener("pageshow",e=>{if(e.persisted){cart=readLocalCart();renderCart()}});')
.replace('cart=(local && local.length)?local:db;', 'let present=false;try{present=localStorage.getItem(CART_KEY)!==null}catch{} cart=present?readLocalCart():(local.length?local:db);')
if(f==='shop.html')h=h.replace('category=b.dataset.cat;', 'category=b.dataset.cat;search.value="";').replace('el.className="product reveal show"','el.className="product"').replace('visibleProducts.forEach','if(!visibleProducts.length)box.textContent="Keine passenden Artikel gefunden.";visibleProducts.forEach')
}
if(f!=='admin.html'){
 h=h.replace('</head>','<style>'+read('responsive.css')+'</style></head>').replace('</body>','<a class="adminLink" href="/admin.html"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="10" width="16" height="12" rx="3"/><path d="M7 10V7a5 5 0 0110 0v3M12 14v4"/></svg>Admin-Login</a></body>')
 .replace(/<span style="float:right">.*?Admin<\/a><\/span>/,'')
 .replace(/const DEFAULT_DATA = [\s\S]*?function money\(v\)/,()=>`const DEFAULT_DATA = (__CATALOG__).data;
function loadData(){return DEFAULT_DATA}
function esc(s){return String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')}
function money(v)`)
 .replaceAll('${p.name}','${esc(p.name)}').replaceAll('${p.cat}','${esc(p.cat)}').replaceAll('${p.desc}','${esc(p.desc)}').replaceAll('${x.name}','${esc(x.name)}').replaceAll('${c}','${esc(c)}')
 .replace('document.getElementById("heroTitle").innerHTML=d.heroTitle.replace(". ",".<br>")','if(!document.getElementById("heroTitle"))return;document.getElementById("heroTitle").textContent=d.heroTitle')
 .replace('if(!Array.isArray(cart))cart=[];',`if(!Array.isArray(cart))cart=[];
 const oldCart=cart;
 cart=oldCart.flatMap(x=>{const p=DEFAULT_DATA.products.find(i=>i.id===x.id);return p?[{...p,qty:x.qty}]:[]});
 if(oldCart.length!==cart.length||oldCart.some((x,i)=>x.price!==cart[i]?.price))document.getElementById('items')?.insertAdjacentHTML('beforebegin','<p>Dein Warenkorb wurde an die aktuellen Preise und verfügbaren Produkte angepasst.</p>');`)
}
for(const m of h.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(m[1])
pages[f]=h
}
const initial=JSON.parse(read('pages/shop.html').match(/const DEFAULT_DATA = (.*);/)[1])
fs.writeFileSync('worker/index.js','const initial='+JSON.stringify(initial)+',loginPage='+JSON.stringify(read('login.html'))+',pages='+JSON.stringify(pages)+';\n'+read('api.js')+'\n'+read('orders.js')+'\n'+read('catalog.js'))
