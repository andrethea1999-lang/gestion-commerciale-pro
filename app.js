const KEY='gcp_demo_data_v1';
const empty={products:[],customers:[],suppliers:[],settings:{company:'Mon entreprise'},pending:[]};
let db=load();
function load(){try{return {...empty,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return structuredClone(empty)}}
function save(){localStorage.setItem(KEY,JSON.stringify(db));render();}
function add(formId,collection,fields){document.getElementById(formId).addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);const item={id:crypto.randomUUID(),createdAt:new Date().toISOString()};fields.forEach(k=>item[k]=f.get(k)||'');db[collection].push(item);db.pending.push({id:crypto.randomUUID(),type:'create_'+collection,recordId:item.id,createdAt:new Date().toISOString()});e.currentTarget.reset();save();});}
add('product-form','products',['name','quantity','price']);
add('customer-form','customers',['name','phone']);
add('supplier-form','suppliers',['name','phone']);
document.getElementById('settings-form').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.currentTarget);db.settings={company:f.get('company')||'Mon entreprise',phone:f.get('phone'),email:f.get('email'),address:f.get('address')};const file=f.get('logo');if(file&&file.size){db.settings.logo=await fileToDataURL(file)}db.pending.push({id:crypto.randomUUID(),type:'update_settings',createdAt:new Date().toISOString()});save();alert('Paramètres enregistrés sur cet appareil.');});
function fileToDataURL(file){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file)})}
function safe(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function renderList(id,items,format){document.getElementById(id).innerHTML=items.length?items.map(format).join(''):'<p>Aucun élément enregistré.</p>'}
function render(){document.getElementById('product-count').textContent=db.products.length;document.getElementById('customer-count').textContent=db.customers.length;document.getElementById('supplier-count').textContent=db.suppliers.length;document.getElementById('pending-count').textContent=db.pending.length;document.getElementById('company-title').textContent=db.settings.company||'Mon entreprise';renderList('product-list',db.products,x=>`<div><span>${safe(x.name)} · Stock : ${safe(x.quantity)}</span><strong>${Number(x.price||0).toLocaleString('fr-FR')} GNF</strong></div>`);renderList('customer-list',db.customers,x=>`<div><span>${safe(x.name)} · ${safe(x.phone)}</span><small>Client</small></div>`);renderList('supplier-list',db.suppliers,x=>`<div><span>${safe(x.name)} · ${safe(x.phone)}</span><small>Fournisseur</small></div>`)}
window.addEventListener('online',()=>document.getElementById('connection-state').textContent='Connexion Internet disponible · synchronisation à configurer');window.addEventListener('offline',()=>document.getElementById('connection-state').textContent='Hors connexion · données locales');
if('serviceWorker'in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}))}
document.getElementById('connection-state').textContent=navigator.onLine?'En ligne · données locales':'Hors connexion · données locales';render();
