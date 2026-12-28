(async()=>{
if(!window.supabase||CFG.url.startsWith('PASTE'))return;
const db=supabase.createClient(CFG.url,CFG.key),{data:d}=await db.from('site').select().single(),{data:ph}=await db.from('photos').select().order('id',{ascending:false});
if(d){const w=document.createTreeWalker(document.body,4);let n;while(n=w.nextNode()){if(n.parentNode.tagName==='SCRIPT')continue;n.nodeValue=n.nodeValue.replace('6,20,000',d.price).replace('6.2 lakh',d.price).replace('99405 26766',d.phone1).replace('79041 76680',d.phone2)}
 document.querySelectorAll('a[href^="tel:"]').forEach(a=>a.href=a.href.replace('9940526766',d.phone1).replace('7904176680',d.phone2));
 document.querySelectorAll('a[href*="wa.me/"]').forEach(a=>a.href=a.href.replace('919940526766','91'+d.phone1));
 const open=window.open.bind(window);window.open=(u,...r)=>open(String(u).replace('919940526766','91'+d.phone1),...r);
 if(d.notice){const p=document.createElement('p');p.textContent=d.notice;p.style.cssText='background:#d9ab45;color:#000;padding:12px 130px 12px 12px;font-weight:800';document.querySelector('main').prepend(p)}}
const url=p=>db.storage.from('gallery').getPublicUrl(p).data.publicUrl;
const g=document.querySelector('.gal .shots'),posters=[],{data:im}=await db.from('images').select();
(im||[]).forEach(x=>{const k=+x.slot.replace(/\D/g,''),u=url(x.path);
 if(x.slot.startsWith('poster')){if(posters[k])posters[k].src=u;return}
 const old=P[k];P[k]=u;document.querySelectorAll('img').forEach(i=>{if(i.getAttribute('src')===old)i.src=u})});
const today=new Date().toLocaleDateString('en-CA'),{data:of}=await db.from('offers').select().order('id',{ascending:false}),live=(of||[]).filter(o=>!o.ends||o.ends>=today);
if(live.length){const s=document.createElement('section');s.className='info';s.dataset.p='home';if(!location.hash||location.hash==='#home')s.classList.add('on');
 s.append(Object.assign(document.createElement('h2'),{textContent:'Offers'}));
 live.forEach(o=>{const c=document.createElement('div');c.style.marginBottom='28px';
  if(o.path)c.append(Object.assign(new Image(),{src:url(o.path),alt:o.title,style:'width:100%;max-width:520px;display:block'}));
  c.append(Object.assign(document.createElement('h3'),{textContent:o.title}),Object.assign(document.createElement('p'),{textContent:o.detail+(o.ends?' Valid until '+o.ends.split('-').reverse().join('/')+'.':'')}));s.append(c)});
 document.getElementById('ride').after(s)}(ph||[]).forEach(p=>{const i=new Image();i.src=db.storage.from('gallery').getPublicUrl(p.path).data.publicUrl;i.alt=p.caption;i.onclick=()=>{const z=document.getElementById('zoom');z.firstChild.src=i.src;z.showModal()};g.prepend(i)});
})();
