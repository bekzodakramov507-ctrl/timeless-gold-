// ===== Mahsulotlar (keyin Supabase jadvaliga ko'chiriladi) =====
// Rasmlar: assets/products/p{id}-1.jpg va p{id}-2.jpg (zaxira manzillar js/tg-images.js ichida).
const CATS=['Rings','Necklaces','Bracelets','Bangles','Chains'];
const CAT_IMG={Rings:1,Necklaces:2,Bracelets:3,Bangles:15,Chains:20};
const PRODUCTS_RAW = [
  {id:1,name:'Aurora Diamond Ring',cat:'Rings',price:12900000,purity:'750',weight:4.2,stock:5,desc:'Solitaire diamond set in 18K yellow gold with a polished ring band.'},
  {id:2,name:'Eternal Gem Necklace',cat:'Necklaces',price:9800000,purity:'585',weight:6.8,stock:7,desc:'Fine gold chain with a brilliant-cut stone pendant.'},
  {id:3,name:'Royal Cuff Bracelet',cat:'Bracelets',price:15400000,purity:'750',weight:14.5,stock:3,desc:'Substantial hand-polished gold bracelet with a mirror finish.'},
  {id:5,name:'925 Silver Brilliant Ring',cat:'Rings',price:3200000,purity:'925',weight:3.8,stock:6,desc:'Sterling silver ring set with sparkling brilliant-cut stones.'},
  {id:6,name:'Sovereign Gold Link Chain',cat:'Chains',price:13300000,purity:'750',weight:18.2,stock:4,desc:'Bold gold link chain with a rich polished finish.'},
  {id:8,name:'Union Wedding Rings',cat:'Rings',price:11200000,purity:'585',weight:8.0,stock:8,desc:'Matching pair of polished gold rings for a wedding.'},
  {id:9,name:'Brilliance Tennis Bracelet',cat:'Bracelets',price:18600000,purity:'750',weight:9.3,stock:2,desc:'White gold bracelet lined with sparkling stones.'},
  {id:10,name:'Heritage Silver Band Ring',cat:'Rings',price:8400000,purity:'585',weight:15.0,stock:9,desc:'Classic silver-tone band ring with a polished, sculpted finish.'},
  {id:11,name:'Amour Heart Pendant',cat:'Necklaces',price:5300000,purity:'585',weight:3.1,stock:11,desc:'Delicate rose gold heart on a fine chain.'},
  {id:12,name:'Signature Gold Wedding Ring',cat:'Rings',price:7600000,purity:'750',weight:6.0,stock:10,desc:'Wide polished gold ring, a modern wedding classic.'},
  {id:13,name:'Celeste Diamond Ring',cat:'Rings',price:14800000,purity:'750',weight:4.8,stock:4,desc:'Fine diamond ring with a delicate pavé-set gold band.'},
  {id:14,name:'Golden Drop Necklace',cat:'Necklaces',price:8750000,purity:'585',weight:5.9,stock:8,desc:'Minimal yellow gold necklace with a polished drop pendant.'},
  {id:15,name:'Imperial Gold Baldog',cat:'Bangles',price:16900000,purity:'750',weight:12.8,stock:5,desc:'Statement gold baldog with a refined engraved surface.'},
  {id:17,name:'Milan Gold Bracelet',cat:'Bracelets',price:11900000,purity:'585',weight:16.4,stock:6,desc:'Bold structured gold bracelet crafted for a modern look.'},
  {id:18,name:'Eternity Diamond Wedding Ring',cat:'Rings',price:13800000,purity:'750',weight:7.2,stock:7,desc:'Diamond eternity ring designed to symbolize lasting commitment.'},
  {id:19,name:'Solstice Gold Ring',cat:'Rings',price:9200000,purity:'585',weight:5.1,stock:10,desc:'Sun-inspired gold ring with warm polished details.'},
  {id:20,name:'Classic Rope Gold Chain',cat:'Chains',price:10500000,purity:'750',weight:17.6,stock:5,desc:'Heavy rope-style gold chain with a rich mirror finish.'},
  {id:21,name:'Moonlight Pendant',cat:'Necklaces',price:6800000,purity:'585',weight:4.2,stock:12,desc:'Fine crescent pendant on a delicate gold chain.'},
  {id:22,name:'Diamond Link Bracelet',cat:'Bracelets',price:19200000,purity:'750',weight:10.5,stock:3,desc:'Luxurious diamond link bracelet in polished white gold.'},
  {id:24,name:'Promise Gold Wedding Rings',cat:'Rings',price:12400000,purity:'585',weight:8.8,stock:9,desc:'Pair of comfortable polished gold rings for everyday wear.'},
  {id:28,name:'Slim Gold Bracelet',cat:'Bracelets',price:7950000,purity:'585',weight:7.5,stock:9,desc:'Light and flexible gold bracelet for everyday elegance.'},
  {id:29,name:'Diamond Braziletka',cat:'Bracelets',price:17600000,purity:'750',weight:9.1,stock:4,desc:'Fine gold braziletka embellished with sparkling stones.'},
  {id:30,name:'Classic Gold Baldog',cat:'Bangles',price:15100000,purity:'750',weight:13.8,stock:5,desc:'Traditional polished gold baldog with timeless proportions.'},
  {id:31,name:'Engraved Gold Baldog Pair',cat:'Bangles',price:23800000,purity:'750',weight:21.4,stock:3,desc:'Pair of hand-engraved gold baldogs with detailed patterns.'},
  {id:34,name:'Italian Gold Tros Chain',cat:'Chains',price:14200000,purity:'750',weight:19.7,stock:5,desc:'Dense Italian-style gold chain with a premium polished finish.'},
  {id:35,name:'Fine Daily Gold Tros',cat:'Chains',price:7200000,purity:'585',weight:8.9,stock:12,desc:'Comfortable fine gold chain for pendant and everyday use.'},
  {id:36,name:'Royal Rope Gold Tros',cat:'Chains',price:18900000,purity:'750',weight:24.2,stock:3,desc:'Substantial twisted gold chain with a luxurious weight.'},
  {id:37,name:'Brilliant Diamond Ring',cat:'Rings',price:24500000,purity:'750',weight:5.2,stock:4,desc:'Bright diamond solitaire with a polished gold band and brilliant-cut detail.'},
  {id:38,name:'Celestial Gold Baldog',cat:'Bangles',price:17800000,purity:'750',weight:13.4,stock:5,desc:'Wide celestial gold baldog with sculpted, richly polished surfaces.'},
  {id:39,name:'Royal Gold Bilakuzuk',cat:'Bracelets',price:19600000,purity:'750',weight:11.8,stock:3,desc:'Luxury gold bilakuzuk with a radiant star-inspired pattern and diamond accents.'},
  {id:40,name:'Modern Klon Gold Tros',cat:'Chains',price:15200000,purity:'750',weight:20.3,stock:6,desc:'Modern klon-style gold tros chain with a bold, structured look.'},
  {id:41,name:'Classic Gold Tros Chain',cat:'Chains',price:12600000,purity:'585',weight:16.9,stock:8,desc:'Classic gold tros chain with interlocking links and a warm finish.'},
  {id:49,name:'Antique Gold Bilakuzuk',cat:'Bracelets',price:12800000,purity:'750',weight:12.2,stock:4,desc:'Antique-inspired gold bilakuzuk with fine ornamental detailing.'},
  {id:50,name:'Las Vegas Gold Bilakuzuk',cat:'Bracelets',price:8300000,purity:'585',weight:9.1,stock:7,desc:'Decorative gold bilakuzuk with a distinctive polished silhouette.'},
  {id:51,name:'Silver Gold Bilakuzuk',cat:'Bracelets',price:7600000,purity:'585',weight:8.8,stock:8,desc:'Silver and gold-toned bilakuzuk with elegant contrast.'},
  {id:52,name:'Electrotype Gold Bilakuzuk',cat:'Bracelets',price:10400000,purity:'750',weight:10.5,stock:5,desc:'Fine gold electrotype-style bilakuzuk with museum-inspired ornament.'},
  {id:53,name:'Napoleon Diamond Marjon',cat:'Necklaces',price:19800000,purity:'750',weight:14.7,stock:2,desc:'Majestic diamond marjon inspired by royal necklace craftsmanship.'},
  {id:54,name:'Blue Diamond Marjon',cat:'Necklaces',price:14200000,purity:'750',weight:9.6,stock:3,desc:'Blue diamond marjon with a refined brilliant-cut centerpiece.'},
  {id:55,name:'Silver Lace Baldog',cat:'Bangles',price:6800000,purity:'925',weight:11.2,stock:6,desc:'Sterling silver baldog with intricate lace-like patterns.'},
  {id:56,name:'Silver Filigree Baldog',cat:'Bangles',price:7200000,purity:'925',weight:12.4,stock:5,desc:'Hand-filigree silver baldog with detailed openwork.'},
  {id:57,name:'Silver Flora Baldog',cat:'Bangles',price:7900000,purity:'925',weight:13.1,stock:4,desc:'Floral silver baldog with polished and textured surfaces.'},
  {id:58,name:'Silver Mosaic Baldog',cat:'Bangles',price:8500000,purity:'925',weight:14.3,stock:4,desc:'Mosaic-pattern silver baldog with a refined mirror finish.'},
].map(p=>({...p,images:[`assets/products/p${p.id}-1.jpg`,`assets/products/p${p.id}-2.jpg`]}));

const PRODUCTS = PRODUCTS_RAW;

// ===== Yordamchilar =====
const $=s=>document.querySelector(s);
const money=n=>new Intl.NumberFormat('en-US').format(n).replace(/,/g,' ')+" so'm";
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=(src,cls='',alt='Timeless Gold jewelry')=>`<img src="${src}" class="${cls}" loading="lazy" alt="${esc(alt)}" onerror="tgErr(this)">`;
let cart=load('tg_cart',{}), favs=load('tg_favs',[]), filter='All', query='';

function toast(t){const e=$('#toast');e.textContent=t;e.classList.remove('hidden');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.add('hidden'),1800)}

function applySeasonalDecor(){
  const month=new Date().getMonth();
  const season=month>=2&&month<=4?'spring':month>=5&&month<=7?'summer':month>=8&&month<=10?'autumn':'winter';
  const decorations={
    spring:{label:'BAHOR',symbol:'✿',accent:'#a8b879',glow:'rgba(168,184,121,.16)',particles:['✿','❀','❁']},
    summer:{label:'YOZ',symbol:'☼',accent:'#e4b64d',glow:'rgba(228,182,77,.18)',particles:[]},
    autumn:{label:'KUZ',symbol:'🍂',accent:'#c98245',glow:'rgba(201,130,69,.17)',particles:['🍂','🍁','🍂']},
    winter:{label:'',symbol:'',accent:'#d4a437',glow:'rgba(212,164,55,.12)',particles:[]}
  };
  const decor=decorations[season];
  document.body.dataset.season=season;
  document.body.style.setProperty('--season-accent',decor.accent);
  document.body.style.setProperty('--season-glow',decor.glow);
  $('#seasonDecor').textContent=`${decor.symbol}  ${decor.label}`;
  const particleLayer=$('#seasonalParticles');
  particleLayer.replaceChildren();
  decor.particles.forEach((symbol,index)=>{
    const count=season==='spring'?14:season==='autumn'?18:24;
    for(let i=index;i<count;i+=decor.particles.length){
      const particle=document.createElement('span');
      particle.className='season-particle';
      particle.textContent=symbol;
      particle.style.setProperty('--particle-left',`${(i*37+index*19)%100}%`);
      particle.style.setProperty('--particle-delay',`${-((i*13+index*7)%24)}s`);
      particle.style.setProperty('--particle-duration',`${14+(i*7)%14}s`);
      particle.style.setProperty('--particle-drift',`${((i*29)%150)-75}px`);
      particle.style.setProperty('--particle-size',`${.75+((i*17)%8)/10}rem`);
      particleLayer.append(particle);
    }
  });
}

// ===== Katalog =====
function card(p){
  const fav=favs.includes(p.id);
  return `<article class="card group bg-neutral-900/60 border border-neutral-800 hover:border-gold-500/50 rounded-2xl overflow-hidden transition">
    <div class="relative aspect-square overflow-hidden cursor-pointer" data-open="${p.id}">
      ${img(p.images[0],'w-full h-full object-cover',p.name)}
      <span class="absolute top-3 left-3 text-[10px] tracking-widest bg-black/70 text-gold-400 px-2 py-1 rounded-full">${esc(p.cat.toUpperCase())}</span>
      <button data-fav="${p.id}" aria-label="Favorite" class="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/70 grid place-items-center ${fav?'text-gold-400':'text-white'}">${fav?'♥':'♡'}</button>
    </div>
    <div class="p-4">
      <h3 class="font-serif text-xl leading-tight cursor-pointer" data-open="${p.id}">${esc(p.name)}</h3>
      <p class="text-xs text-neutral-500 mt-1 line-clamp-2">${esc(p.desc)}</p>
      <p class="text-gold-400 font-semibold mt-2">${money(p.price)}</p>
      <p class="text-xs mt-1 ${p.stock<4?'text-red-400':'text-neutral-500'}">${p.stock>0?`In stock: ${p.stock}`:'Out of stock'}</p>
      <button data-add="${p.id}" ${p.stock<1?'disabled':''} class="mt-3 w-full bg-gold-500 hover:bg-gold-400 disabled:opacity-40 text-black text-sm font-semibold rounded-full py-2 transition">Add to cart</button>
    </div></article>`;
}
function renderCats(){
  $('#cats').innerHTML=CATS.map(c=>`<button data-cat="${esc(c)}" class="group relative aspect-square rounded-2xl overflow-hidden border border-neutral-800 hover:border-gold-500">${img(`assets/products/p${CAT_IMG[c]}-1.jpg`,'w-full h-full object-cover opacity-70 group-hover:opacity-100 transition',`${c} jewelry`)}<span class="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black to-transparent font-serif text-lg">${esc(c)}</span></button>`).join('');
  $('#filters').innerHTML=['All',...CATS].map(c=>`<button data-cat="${esc(c)}" class="px-4 py-1.5 rounded-full border ${c===filter?'bg-gold-500 text-black border-gold-500':'border-neutral-700 hover:border-gold-500'}">${esc(c)}</button>`).join('');
}
function renderGrid(){
  const q=query.trim().toLowerCase();
  const list=PRODUCTS.filter(p=>(filter==='All'||p.cat===filter)&&(!q||(p.name+p.cat+p.desc).toLowerCase().includes(q)));
  $('#grid').innerHTML=list.map(card).join('');
  $('#empty').classList.toggle('hidden',list.length>0);
  $('#newGrid').innerHTML=[...PRODUCTS].reverse().slice(0,4).map(card).join('');
  renderCats();
}

// ===== Savat / sevimlilar =====
const cartItems=()=>Object.entries(cart).map(([id,q])=>({p:PRODUCTS.find(x=>x.id==id),q})).filter(i=>i.p);
const cartTotal=()=>cartItems().reduce((s,i)=>s+i.p.price*i.q,0);
function badges(){
  const n=cartItems().reduce((s,i)=>s+i.q,0);
  $('#cartCount').textContent=n;$('#cartCount').classList.toggle('hidden',!n);
  $('#favCount').textContent=favs.length;$('#favCount').classList.toggle('hidden',!favs.length);
  save('tg_cart',cart);save('tg_favs',favs);
}
function addToCart(id,qty=1){
  const p=PRODUCTS.find(x=>x.id==id);const cur=cart[id]||0;
  if(cur+qty>p.stock){toast(`Only ${p.stock} in stock`);return false}
  cart[id]=cur+qty;badges();toast('Added to cart');if(drawerMode==='cart')openCart();return true;
}
function toggleFav(id){favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];badges();renderGrid();if(drawerMode==='fav')openFavs()}

let drawerMode=null;
function openDrawer(){drawerMode=drawerMode||'x';$('#drawer').classList.remove('translate-x-full');$('#overlay').classList.remove('hidden')}
function closeAll(){drawerMode=null;$('#drawer').classList.add('translate-x-full');$('#overlay').classList.add('hidden');closeModal()}
function openCart(){
  drawerMode='cart';$('#drawerTitle').textContent='Your Cart';
  const items=cartItems();
  $('#drawerBody').innerHTML=items.length?items.map(({p,q})=>`<div class="flex gap-3">${img(p.images[0],'w-20 h-20 rounded-xl object-cover',p.name)}<div class="flex-1 min-w-0"><p class="font-serif text-lg leading-tight">${esc(p.name)}</p><p class="text-gold-400 text-sm">${money(p.price)}</p>
    <div class="flex items-center gap-2 mt-2 text-sm"><button data-dec="${p.id}" class="w-7 h-7 rounded-full border border-neutral-700">−</button><span>${q}</span><button data-inc="${p.id}" class="w-7 h-7 rounded-full border border-neutral-700">+</button><button data-del="${p.id}" class="ml-auto text-neutral-500 hover:text-red-400 text-xs">Remove</button></div></div></div>`).join(''):'<p class="text-neutral-500 text-center py-16">Your cart is empty.</p>';
  $('#drawerFoot').innerHTML=items.length?`<div class="flex justify-between text-sm text-neutral-400"><span>Subtotal</span><span>${money(cartTotal())}</span></div><div class="flex justify-between text-lg mt-1"><span>Total</span><span class="text-gold-400 font-semibold">${money(cartTotal())}</span></div><button id="checkoutBtn" class="mt-4 w-full bg-gold-500 text-black font-semibold rounded-full py-3">Checkout</button>`:'';
  openDrawer();
}
function openFavs(){
  drawerMode='fav';$('#drawerTitle').textContent='Favorites';
  const list=PRODUCTS.filter(p=>favs.includes(p.id));
  $('#drawerBody').innerHTML=list.length?list.map(p=>`<div class="flex gap-3 items-center">${img(p.images[0],'w-20 h-20 rounded-xl object-cover',p.name)}<div class="flex-1"><p class="font-serif text-lg leading-tight">${esc(p.name)}</p><p class="text-gold-400 text-sm">${money(p.price)}</p></div><button data-add="${p.id}" class="text-xs bg-gold-500 text-black rounded-full px-3 py-1.5">Add</button><button data-fav="${p.id}" class="text-gold-400">♥</button></div>`).join(''):'<p class="text-neutral-500 text-center py-16">No favorites yet.</p>';
  $('#drawerFoot').innerHTML='';openDrawer();
}

// ===== Modal (mahsulot, checkout, login) =====
function showModal(html){$('#modalBox').innerHTML=`<button id="modalClose" class="absolute top-3 right-4 text-3xl z-10" aria-label="Close">×</button>`+html;$('#modal').classList.remove('hidden');$('#modal').classList.add('flex');$('#overlay').classList.remove('hidden')}
function closeModal(){$('#modal').classList.add('hidden');$('#modal').classList.remove('flex');if(!drawerMode)$('#overlay').classList.add('hidden')}
function openProduct(id){
  const p=PRODUCTS.find(x=>x.id==id);let qty=1;
  const similar=PRODUCTS.filter(x=>x.cat===p.cat&&x.id!==p.id).concat(PRODUCTS.filter(x=>x.cat!==p.cat)).slice(0,3);
  showModal(`<div class="grid md:grid-cols-2 gap-6 p-5 md:p-8">
    <div><div class="aspect-square rounded-2xl overflow-hidden border border-neutral-800">${img(p.images[0],'w-full h-full object-cover',p.name).replace('<img','<img id="mainImg"')}</div>
      <div class="flex gap-2 mt-3">${p.images.map((s,i)=>`<button data-gal="${s}" class="w-20 h-20 rounded-xl overflow-hidden border border-neutral-700 hover:border-gold-500">${img(s,'w-full h-full object-cover',`${p.name} view ${i+1}`)}</button>`).join('')}</div></div>
    <div><p class="text-gold-400 text-xs tracking-widest">${esc(p.cat.toUpperCase())}</p><h2 class="font-serif text-4xl mt-1">${esc(p.name)}</h2>
      <p class="text-gold-400 text-2xl font-semibold mt-3">${money(p.price)}</p><p class="text-neutral-400 mt-4">${esc(p.desc)}</p>
      <dl class="grid grid-cols-3 gap-3 mt-5 text-sm"><div class="bg-neutral-900 rounded-xl p-3"><dt class="text-neutral-500 text-xs">Purity</dt><dd>${p.purity}</dd></div><div class="bg-neutral-900 rounded-xl p-3"><dt class="text-neutral-500 text-xs">Weight</dt><dd>${p.weight} g</dd></div><div class="bg-neutral-900 rounded-xl p-3"><dt class="text-neutral-500 text-xs">In stock</dt><dd>${p.stock}</dd></div></dl>
      <div class="flex items-center gap-3 mt-6"><button id="qMinus" class="w-9 h-9 rounded-full border border-neutral-700">−</button><span id="qVal" class="w-6 text-center">1</span><button id="qPlus" class="w-9 h-9 rounded-full border border-neutral-700">+</button></div>
      <div class="flex gap-3 mt-5"><button id="mAdd" class="flex-1 border border-gold-500 text-gold-400 rounded-full py-3 hover:bg-gold-500 hover:text-black transition">Add to cart</button><button id="mBuy" class="flex-1 bg-gold-500 text-black font-semibold rounded-full py-3">Buy now</button></div>
      <button data-fav="${p.id}" class="mt-3 text-sm text-neutral-400 hover:text-gold-400">${favs.includes(p.id)?'♥ In favorites':'♡ Add to favorites'}</button></div></div>
    <div class="px-5 md:px-8 pb-8"><h3 class="font-serif text-2xl mb-3">Similar products</h3><div class="grid grid-cols-3 gap-3">${similar.map(s=>`<button data-open="${s.id}" class="text-left">${img(s.images[0],'rounded-xl aspect-square object-cover w-full',s.name)}<p class="text-sm mt-1">${esc(s.name)}</p></button>`).join('')}</div></div>`);
  $('#qMinus').onclick=()=>{qty=Math.max(1,qty-1);$('#qVal').textContent=qty};
  $('#qPlus').onclick=()=>{qty=Math.min(p.stock,qty+1);$('#qVal').textContent=qty};
  $('#mAdd').onclick=()=>addToCart(p.id,qty);
  $('#mBuy').onclick=()=>{if(addToCart(p.id,qty)){closeModal();openCheckout()}};
}
function openCheckout(){
  if(!cartItems().length)return toast('Cart is empty');
  $('#drawer').classList.add('translate-x-full');drawerMode=null;
  showModal(`<form id="coForm" class="p-6 md:p-8 space-y-3"><h2 class="font-serif text-3xl mb-2">Checkout</h2>
    <input name="name" required placeholder="Full name" class="w-full bg-black border border-neutral-800 rounded-xl px-4 py-3">
    <input name="phone" required placeholder="Phone (+998…)" pattern="[+0-9 ()-]{7,}" class="w-full bg-black border border-neutral-800 rounded-xl px-4 py-3">
    <input name="address" required placeholder="Delivery address" class="w-full bg-black border border-neutral-800 rounded-xl px-4 py-3">
    <select name="pay" class="w-full bg-black border border-neutral-800 rounded-xl px-4 py-3"><option>Cash on delivery</option><option>Card on delivery</option></select>
    <div class="border-t border-neutral-800 pt-3 text-sm">${cartItems().map(({p,q})=>`<div class="flex justify-between py-0.5"><span>${esc(p.name)} × ${q}</span><span>${money(p.price*q)}</span></div>`).join('')}<div class="flex justify-between text-lg mt-2"><span>Total</span><span class="text-gold-400 font-semibold">${money(cartTotal())}</span></div></div>
    <button class="w-full bg-gold-500 text-black font-semibold rounded-full py-3">Place order</button></form>`);
  $('#coForm').onsubmit=e=>{
    e.preventDefault();const f=Object.fromEntries(new FormData(e.target));
    const order={id:'TG-'+Date.now().toString().slice(-7),date:new Date().toISOString(),...f,items:cartItems().map(({p,q})=>({id:p.id,name:p.name,qty:q,price:p.price})),total:cartTotal(),status:'new'};
    const orders=load('tg_orders',[]);orders.push(order);save('tg_orders',orders);
    cart={};badges();
    $('#modalBox').innerHTML=`<div class="p-10 text-center"><p class="text-5xl">✦</p><h2 class="font-serif text-3xl mt-3">Thank you!</h2><p class="text-neutral-400 mt-2">Order <b class="text-gold-400">${order.id}</b> received. We will contact you shortly.</p><button id="modalClose" class="mt-6 bg-gold-500 text-black rounded-full px-8 py-2.5 font-semibold">Continue shopping</button></div>`;
  };
}

// ===== Hodisalar =====
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-open],[data-fav],[data-add],[data-cat],[data-inc],[data-dec],[data-del],[data-gal],#cartBtn,#favBtn,#drawerClose,#overlay,#modalClose,#checkoutBtn,#loginBtn,#menuBtn,#mobileNav a');
  if(!t)return;const d=t.dataset;
  if(d.open)return openProduct(+d.open);
  if(d.fav)return toggleFav(+d.fav),$('#mAdd')&&$('#modal').classList.contains('flex')&&openProduct(+d.fav);
  if(d.add)return addToCart(+d.add);
  if(d.cat){filter=d.cat;renderGrid();return document.getElementById('shop').scrollIntoView({behavior:'smooth'})}
  if(d.inc){addToCart(+d.inc);return openCart()}
  if(d.dec){const id=+d.dec;cart[id]>1?cart[id]--:delete cart[id];badges();return openCart()}
  if(d.del){delete cart[+d.del];badges();return openCart()}
  if(d.gal){const m=$('#mainImg');m.dataset.step=0;return m.src=d.gal}
  switch(t.id){
    case 'cartBtn':return openCart();
    case 'favBtn':return openFavs();
    case 'checkoutBtn':return openCheckout();
    case 'drawerClose':case 'overlay':case 'modalClose':return t.id==='modalClose'?closeModal():closeAll();
    case 'menuBtn':return $('#mobileNav').classList.toggle('hidden');
    case 'loginBtn':return showModal('<div class="p-10 text-center"><h2 class="font-serif text-3xl">Login</h2><p class="text-neutral-400 mt-3">Customer, cashier and admin accounts are enabled in the next step, together with the Supabase database.</p></div>');
  }
  if(t.matches('#mobileNav a'))$('#mobileNav').classList.add('hidden');
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
['#search','#searchM'].forEach(s=>$(s).addEventListener('input',e=>{query=e.target.value;renderGrid();if(query)document.getElementById('shop').scrollIntoView({behavior:'smooth'})}));
$('#newsForm').addEventListener('submit',e=>{e.preventDefault();const list=load('tg_news',[]);list.push($('#newsEmail').value.trim());save('tg_news',list);$('#newsMsg').textContent='Thank you for subscribing!';$('#newsMsg').className='mt-3 text-sm h-5 text-gold-400';e.target.reset()});

badges();renderGrid();applySeasonalDecor();