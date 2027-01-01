// Aurelya - "Odanda renk dene": müşteri odasının fotoğrafını yükler, ürünü fotoğrafa yerleştirir,
// renk seçeneklerini üstünde dener; odanın renklerine göre bir renk önerilir.
// Test süresince yalnızca ?renkdene ile ya da localStorage aurRenk=1 ile görünür.
(function(){
if(window.__aurRenk)return;window.__aurRenk=1;
const ACIK=(()=>{try{if(/[?&]renkdene/.test(location.search))localStorage.setItem('aurRenk','1');return localStorage.getItem('aurRenk')==='1'}catch(_){return /[?&]renkdene/.test(location.search)}})();
// herkese açık (1 Ocak 2027)
const KOK=((document.currentScript||{}).src||'https://baranb.github.io/aurelya-evinde-gor/renkdene.js').replace(/[^/]*$/,'');
let KESIK=new Set(),ESLE={};fetch(KOK+'kesik/liste.json').then(r=>r.json()).then(a=>{KESIK=new Set(a)}).catch(()=>{});fetch(KOK+'kesik/esle.json').then(r=>r.json()).then(a=>{ESLE=a}).catch(()=>{});
const slug=()=>decodeURIComponent(location.pathname.replace(/^\/+|\/+$/g,''));

// ---------- ürün ve renk verisi ----------
const magaza=()=>{for(const i of document.images){const m=(i.currentSrc||i.src||'').match(/cdn\.myikas\.com\/images\/([0-9a-f-]{36})\//);if(m)return m[1]}return null};
const imgUrl=(id,w)=>{const s=magaza();return s?'https://cdn.myikas.com/images/'+s+'/'+id+'/'+(w||1080)+'/image.webp':null};
function urunBul(){let d=null;try{d=JSON.parse(document.getElementById('__NEXT_DATA__').textContent)}catch(_){}
 if(!d)return null;let best=null;const gez=(o,n)=>{if(!o||typeof o!=='object'||n>12)return;
  if(Array.isArray(o.variants)&&o.variants.length&&o.variants.some(v=>v&&Array.isArray(v.images))){const bu=o.metaData&&o.metaData.slug===slug();if(bu&&!(best&&best.__bu))best=Object.assign(o,{__bu:1});else if(!best||(!best.__bu&&o.variants.length>best.variants.length))best=o}
  for(const k in o)gez(o[k],n+1)};gez(d,0);return best}
function renkler(){const p=urunBul();const out=[];
 if(p){const deger={};const tipler=p.productVariantTypes||p.variantTypes||[];
  const kaydet=(v)=>{if(v&&v.id&&v.name)deger[v.id]={ad:v.name,kod:v.colorCode||null}};
  const tara=(o,n)=>{if(!o||typeof o!=='object'||n>6)return;if(Array.isArray(o))return o.forEach(x=>tara(x,n+1));if(o.id&&o.name&&('colorCode' in o||'thumbnailImageId' in o||o.variantTypeId))kaydet(o);for(const k in o)tara(o[k],n+1)};tara(tipler,0);
  const goruldu=new Set();
  for(const v of p.variants){if(!v||v.isActive===false||v.deleted)continue;
   const im=(v.images||[]).slice().sort((a,b)=>(b.isMain?1:0)-(a.isMain?1:0)||(a.order||0)-(b.order||0));
   const id=im[0]&&(im[0].imageId||im[0].id);if(!id)continue;
   const vv=(v.variantValues||v.variantValueIds||[]).map(x=>deger[x.variantValueId||x.id||x]).filter(Boolean);
   const ad=vv.map(x=>x.ad).join(' / ')||v.name||'';const anahtar=ad||id;if(goruldu.has(anahtar))continue;goruldu.add(anahtar);
   out.push({ad,id,kod:(vv.find(x=>x.kod)||{}).kod,img:imgUrl(id),alt:im.slice(1,4).map(x=>imgUrl(x.imageId||x.id))})}}
 if(!out.length){const g=[...document.images].map(i=>i.currentSrc||i.src).filter(s=>/cdn\.myikas\.com\/images\/[0-9a-f-]{36}\/[0-9a-f-]{36}\//.test(s));
  const tek=[...new Set(g.map(s=>s.replace(/\/\d+\/([^/]+)$/,'/1080/$1')))];const ana=tek.find(s=>/photoroom/i.test(s))||tek[0];
  if(ana)out.push({ad:(document.querySelector('h1')||{}).innerText||'',img:ana,alt:tek.filter(s=>s!==ana).slice(0,3)})}
 return out}

function urunOlcu(){const t=(document.body.innerText||'').replace(/\u00a0/g,' ');const m=t.match(/(\d{2,3}(?:[.,]\d)?)\s*[×xX]\s*(\d{2,3}(?:[.,]\d)?)\s*[×xX]\s*(\d{2,3}(?:[.,]\d)?)\s*cm/);if(!m)return null;const n=m.slice(1,4).map(v=>parseFloat(v.replace(',','.')));return{x:n[0],z:n[1],y:n[2],metin:m[0]}}
// ---------- görüntü işleri ----------
const yukle=src=>new Promise((ok,no)=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>ok(i);i.onerror=no;i.src=src});
// beyaz/açık fonu köşelerden taşma doldurmayla şeffaf yap
function fonSil(img){const W=Math.min(900,img.naturalWidth),H=Math.round(img.naturalHeight*W/img.naturalWidth);
 const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(img,0,0,W,H);
 let d;try{d=x.getImageData(0,0,W,H)}catch(_){return{c,kirp:[0,0,W,H],seffaf:false}}const a=d.data;
 const k=[0,W-1,(H-1)*W,(H-1)*W+W-1].map(p=>[a[p*4],a[p*4+1],a[p*4+2],a[p*4+3]]);
 const sf=k.filter(q=>q[3]<20).length;if(sf>=2){return{c,kirp:kutu(a,W,H),seffaf:true}}
 const fon=k.reduce((s,q)=>[s[0]+q[0]/4,s[1]+q[1]/4,s[2]+q[2]/4],[0,0,0]);const ac=(fon[0]+fon[1]+fon[2])/3;
 const yakin=(p,t)=>{const r=a[p],g=a[p+1],b=a[p+2];const fk=Math.abs(r-fon[0])+Math.abs(g-fon[1])+Math.abs(b-fon[2]);if(fk<t)return true;const mx=Math.max(r,g,b),mn=Math.min(r,g,b);return t<90&&mn>168&&mx-mn<16&&fk<t*2.4};
 if(ac<200||k.some(q=>Math.abs(q[0]-fon[0])+Math.abs(q[1]-fon[1])+Math.abs(q[2]-fon[2])>40))return{c,kirp:[0,0,W,H],seffaf:false};
 const ziy=new Uint8Array(W*H),yig=[0,W-1,(H-1)*W,W*H-1];
 while(yig.length){const p=yig.pop();if(ziy[p])continue;ziy[p]=1;if(!yakin(p*4,48))continue;a[p*4+3]=0;const px=p%W,py=(p/W)|0;
  if(px>0)yig.push(p-1);if(px<W-1)yig.push(p+1);if(py>0)yig.push(p-W);if(py<H-1)yig.push(p+W)}
 // kenar yumuşatma
 for(let p=0;p<W*H;p++)if(a[p*4+3]&&yakin(p*4,90)){const px=p%W,py=(p/W)|0;if((px>0&&!a[(p-1)*4+3])||(px<W-1&&!a[(p+1)*4+3])||(py>0&&!a[(p-W)*4+3])||(py<H-1&&!a[(p+W)*4+3]))a[p*4+3]=110}
 x.putImageData(d,0,0);return{c,kirp:kutu(a,W,H),seffaf:true}}
function kutu(a,W,H){let x0=W,y0=H,x1=0,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(a[(y*W+x)*4+3]>30){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 return x1>x0?[x0,y0,x1-x0+1,y1-y0+1]:[0,0,W,H]}
// baskın renkler (basit k-ortalama)
function palet(src,n,maske){const W=64,H=Math.max(1,Math.round(src.height*64/src.width));const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(src,0,0,W,H);
 let a;try{a=x.getImageData(0,0,W,H).data}catch(_){return[]}const px=[];for(let i=0;i<a.length;i+=4){if(maske&&a[i+3]<128)continue;px.push([a[i],a[i+1],a[i+2]])}
 if(!px.length)return[];let m=Array.from({length:n},(_,i)=>px[Math.floor(i*px.length/n)].slice());let say=[];
 for(let it=0;it<8;it++){const s=m.map(()=>[0,0,0,0]);for(const p of px){let b=0,bd=1e9;m.forEach((q,j)=>{const dd=(p[0]-q[0])**2+(p[1]-q[1])**2+(p[2]-q[2])**2;if(dd<bd){bd=dd;b=j}});s[b][0]+=p[0];s[b][1]+=p[1];s[b][2]+=p[2];s[b][3]++}
  m=s.map((q,j)=>q[3]?[q[0]/q[3],q[1]/q[3],q[2]/q[3]]:m[j]);say=s.map(q=>q[3])}
 return m.map((q,j)=>({rgb:q,pay:say[j]/px.length})).sort((p,q)=>q.pay-p.pay)}
const hsl=([r,g,b])=>{r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s,l]};
// ürün adındaki renk kelimesinden gerçek rengi bul (yaşam alanı fotoğrafından ölçmek yanıltıcı)
const SOZ=[['zümrüt','#1f6b4f'],['adaçayı','#9aab8c'],['mint','#9fd6c2'],['haki','#6f7048'],['yeşil','#3f7a55'],['turkuaz','#1f9aa6'],['petrol','#1f5f6b'],['lacivert','#263552'],['mavi','#3a6ea8'],['çikolata','#4a2c20'],['mocha','#5a3a2a'],['kahve','#5b3a28'],['bordo','#6e1f2a'],['kiremit','#b5543a'],['terrakota','#b8603f'],['kırmızı','#b3272d'],['turuncu','#d9732e'],['hardal','#c99a2e'],['sarı','#e0b93a'],['pembe','#e3a9b4'],['lila','#b9a3c9'],['mor','#6b4a86'],['kum','#d8c4a0'],['bej','#d9c6a6'],['krem','#eee4cf'],['fildişi','#f1ead8'],['beyaz','#f4f2ee'],['antrasit','#3e4044'],['siyah','#1d1d1f'],['gri','#9a9a98'],['gümüş','#c6c8ca'],['altın','#c9a45a'],['bronz','#8c6a43']];
const adRenk=ad=>{const a=String(ad||'').toLocaleLowerCase('tr');for(const [k,h] of SOZ)if(a.indexOf(k)>=0)return hexRgb(h);return null};
const ADLAR=[['beyaz','#f4f2ee'],['krem','#ece2cc'],['bej','#d4c1a1'],['açık gri','#cfcfcc'],['gri','#8f9092'],['antrasit','#45474b'],['siyah','#1f1f21'],['kahve','#5b3a28'],['toprak','#a86a4a'],['kiremit','#b5543a'],['kırmızı','#b3272d'],['bordo','#6e1f2a'],['turuncu','#d9732e'],['hardal','#c99a2e'],['sarı','#e0b93a'],['yeşil','#3f7a55'],['adaçayı','#9aab8c'],['mint','#9fd6c2'],['turkuaz','#1f9aa6'],['mavi','#3a6ea8'],['lacivert','#263552'],['pembe','#e3a9b4'],['mor','#6b4a86'],['ahşap','#a9805a']];
const NOTR=['beyaz','krem','bej','açık gri','gri','antrasit','siyah'];const renkAdi=rgb=>{const c=(Math.max(...rgb)-Math.min(...rgb))/255;let b='',bd=1e9;for(const [n,h] of ADLAR){if(c<.07&&NOTR.indexOf(n)<0)continue;const q=hexRgb(h);const d=(rgb[0]-q[0])**2+(rgb[1]-q[1])**2+(rgb[2]-q[2])**2;if(d<bd){bd=d;b=n}}return b};
const hexRgb=h=>{const m=/^#?([0-9a-f]{6})$/i.exec(h||'');return m?[0,2,4].map(i=>parseInt(m[1].substr(i,2),16)):null};
// oda paletine göre her rengi puanla: ana tonla (duvar/zemin) çok aynı olmasın, odadaki bir vurgu tonuyla uyumlu olsun
function oner(oda,urunler){if(!oda.length)return null;const ana=hsl(oda[0].rgb);const liste=[];
 urunler.forEach((u,i)=>{if(!u.rgb)return;const h=hsl(u.rgb);let p=0,uyum=false;
  const fark=Math.min(Math.abs(h[0]-ana[0]),360-Math.abs(h[0]-ana[0]));p+=Math.abs(h[2]-ana[2])*2.2;if(h[1]<.15&&ana[1]<.15)p-=.3;
  for(const r of oda.slice(1,5)){const q=hsl(r.rgb);if(q[1]<.12)continue;const f=Math.min(Math.abs(h[0]-q[0]),360-Math.abs(h[0]-q[0]));if(f<30&&h[1]>.12){p+=.8*Math.min(1,r.pay*4);uyum=true}}
  if(fark>150&&h[1]>.2&&ana[1]>.12)p+=.35;
  const koyu=h[2]<ana[2];const neden=uyum?'odandaki renklerle uyumlu':h[1]<.15?(koyu?'açık duvarın önünde net, şık bir kontrast':'koyu alanını ferahlatır'):(koyu?'duvarının önünde belirgin, şık durur':'mekânı aydınlatır, yumuşak bir geçiş sağlar');
  liste.push({i,p,ad:u.ad||('Renk '+(i+1)),neden})});
 if(!liste.length)return null;liste.sort((x,y)=>y.p-x.p);const s=liste.slice(0,2);if(s[1]&&s[1].neden===s[0].neden)s[1].neden=s[1].neden==='odandaki renklerle uyumlu'?'mekâna sıcak ve canlı bir vurgu katar':'farklı ama yine uyumlu bir alternatif';
 const metin=s.length===1?s[0].ad+' çok yakışır: '+s[0].neden+'.':'Odana en çok şu iki renk yakışır: '+s[0].ad+' ('+s[0].neden+') ya da '+s[1].ad+' ('+s[1].neden+'). İkisinden birini seçebilirsin.';
 return{ids:s.map(x=>x.i),metin}}

// ---------- puanlama: odaya göre tüm seçenekleri sırala ----------
function sirala(oda,ops){const ana=hsl(oda[0].rgb);const out=[];const cr=c=>(Math.max(...c)-Math.min(...c))/255;const uz=(p,q)=>Math.abs(p[0]-q[0])+Math.abs(p[1]-q[1])+Math.abs(p[2]-q[2]);oda=[oda[0]].concat(oda.slice(1).filter(r=>uz(r.rgb,oda[0].rgb)>45));
 ops.forEach((u,i)=>{if(!u.rgb)return;const h=hsl(u.rgb);const uc=cr(u.rgb);let p=0,uyum=false;
  const fark=Math.min(Math.abs(h[0]-ana[0]),360-Math.abs(h[0]-ana[0]));p+=Math.abs(h[2]-ana[2])*2.2;if(uc<.1&&cr(oda[0].rgb)<.1)p-=.3;
  for(const r of oda.slice(1,5)){const q=hsl(r.rgb);if(cr(r.rgb)<.1)continue;const f=Math.min(Math.abs(h[0]-q[0]),360-Math.abs(h[0]-q[0]));if(f<30&&uc>.12){p+=.8*Math.min(1,r.pay*4);uyum=true}}
  if(fark>150&&h[1]>.2&&ana[1]>.12)p+=.35;
  const koyu=h[2]<ana[2];const duv=renkAdi(oda[0].rgb),bu=renkAdi(u.rgb);let es='';
  if(uyum){for(const r of oda.slice(1,5)){const q=hsl(r.rgb);if(cr(r.rgb)<.1)continue;const f=Math.min(Math.abs(h[0]-q[0]),360-Math.abs(h[0]-q[0]));if(f<30){es=renkAdi(r.rgb);break}}}
  const neden=uyum?('Odandaki '+es+' tonlarıyla aynı aileden; '+duv+' duvarla bütünlüklü, sakin durur.'):uc<.1?(koyu?(duv[0].toLocaleUpperCase('tr')+duv.slice(1)+' duvarın önünde net bir kontrast yaratır; sade ama öne çıkar.'):('Koyu alanı ferahlatır; '+duv+' duvarla sade ve aydınlık durur.')):(koyu?('Bu '+bu+' ton '+duv+' duvarın önünde belirgin ve iddialı durur; odanın odak noktası olur.'):('Bu '+bu+' ton '+duv+' duvara canlı ama yumuşak bir vurgu katar.'));
  out.push({i,p,neden})});
 out.sort((a,b)=>b.p-a.p);if(out[1]&&out[1].neden===out[0].neden)out[1].neden='Farklı ama yine uyumlu bir alternatif.';return out}

// ---------- seçenekler: bu ürünün renkleri + aynı ölçüdeki kardeş ürünler ----------
const ogGorsel=async k=>{try{const h=await (await fetch('/'+k)).text();const baslik=((h.match(/<title>([^<]*)<\/title>/)||[])[1]||'');
 // önce BU ürünün kendi görsellerinden fonu temizlenmiş (kesik) olanı, yoksa paylaşım görseli
 let ids=[];try{const d=JSON.parse((h.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/)||[])[1]);const gez=(o,n)=>{if(!o||typeof o!=='object'||n>12||ids.length)return;if(o.metaData&&o.metaData.slug===k&&Array.isArray(o.variants)){o.variants.forEach(v=>(v.images||[]).forEach(im=>ids.push(im.imageId||im.id)));return}for(const x in o)gez(o[x],n+1)};gez(d,0)}catch(_){}
 const kk=ids.find(x=>KESIK.has(x));const m=h.match(/<meta[^>]+property="og:image"[^>]+content="([^"]+)"/)||h.match(/content="([^"]+)"[^>]+property="og:image"/);
 return{img:kk?KOK+'kesik/'+kk+'.webp':(m?m[1].replace(/&amp;/g,'&'):null),baslik}}catch(_){return{img:null,baslik:''}}};
function kardesler(){const P=window.__aurP;const k=slug();if(!P||!P[k])return[];const imza=o=>o.olcu+'|'+JSON.stringify(o.parca).replace(/minderb/g,'minder');const ben=imza(P[k]);
 const tam=Object.keys(P).filter(x=>x!==k&&imza(P[x])===ben).map(x=>({k:x,ad:P[x].ad}));if(tam.length>=2)return tam;
 const moz=o=>!o.dosya&&o.parca.some(p=>p[6]==='m'||String(p[6]).startsWith('m:'));if(!moz(P[k]))return tam;
 const tip=o=>{const a=o.ad.toLocaleLowerCase('tr');return /dresuar|konsol/.test(a)?'d':/masa/.test(a)&&!/sehpa/.test(a)?'ma':/orta sehpa|trio|duo/.test(a)?'o':'y'};
 const kutuO=o=>{let g=0,y=0,d=0;for(const p of o.parca){g=Math.max(g,Math.abs(p[0])*2+p[3]);y=Math.max(y,p[1]+p[4]);d=Math.max(d,Math.abs(p[2])*2+p[5])}return[g,y,d]};
 const b=kutuO(P[k]),t=tip(P[k]),fark=o=>{const c=kutuO(o);return c.reduce((s,v,i)=>s+Math.abs(Math.log((v+1)/(b[i]+1))),0)};
 const benz=Object.keys(P).filter(x=>x!==k&&!tam.some(q=>q.k===x)&&moz(P[x])&&!P[x].set&&tip(P[x])===t&&!/lapidara-(kare-)?masa/.test(x)).sort((a,c)=>fark(P[a])-fark(P[c])).slice(0,6-tam.length).map(x=>({k:x,ad:P[x].ad}));
 return tam.concat(benz)}
async function secenekler(){const ad=((document.querySelector('h1')||{}).innerText||'').trim();const ops=[];
 for(const r of renkler()){const img=(r.id&&KESIK.has(r.id))?KOK+'kesik/'+r.id+'.webp':r.img;ops.push({ad:r.ad?ad+' · '+r.ad:ad,renkAd:r.ad,img,kod:r.kod,tur:'varyant',baslik:r.ad?'':document.title})}
 if(ops.length===1&&ops[0].renkAd==='')ops[0].tur='bu';
 for(const kd of kardesler()){const g=await ogGorsel(kd.k);if(g.img)ops.push({ad:kd.ad,img:g.img,tur:'kardes',k:kd.k,baslik:g.baslik})}
 if(ops.length&&!ops.some(o=>o.tur==='bu')&&!renkler().some(r=>r.ad))ops[0].tur='bu';
 return ops}
async function renkOlc(o){const n=hexRgb(o.kod)||adRenk(o.renkAd)||adRenk(o.ad)||adRenk(o.baslik);if(n){o.rgb=n;return}try{const im=await yukle(o.img);const f=fonSil(im);const c=document.createElement('canvas');const k=f.kirp;const W=Math.round(k[2]*.6),H=Math.round(k[3]*.6);c.width=Math.max(1,W);c.height=Math.max(1,H);c.getContext('2d').drawImage(f.c,k[0]+k[2]*.2,k[1]+k[3]*.2,W,H,0,0,W,H);
 const pp=palet(c,3,f.seffaf);o.rgb=hexRgb(o.kod)||adRenk(o.renkAd||o.ad)||(pp.find(q=>{const h=hsl(q.rgb);return h[2]<.95&&h[2]>.05})||pp[0]||{}).rgb}catch(_){}}

// ---------- arayüz ----------
const css=`.aurr-btn{width:100%;margin-top:10px;padding:14px 16px;border:1px dashed #1d1b18;background:#fff;color:#1d1b18;font:600 14px/1.2 inherit;letter-spacing:.05em;cursor:pointer}
.aurr-btn:hover{background:#1d1b18;color:#fff}
.aurr-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(20,18,16,.6);display:flex;align-items:center;justify-content:center}
.aurr-box{position:relative;width:min(760px,96vw);max-height:94vh;overflow:auto;background:#f7f4ee;border-radius:16px;font-family:inherit;color:#1d1b18;padding:18px}
.aurr-box h3{margin:0 40px 4px 0;font-size:18px}.aurr-box .alt{font-size:13px;color:#77716a;margin:0 0 12px}
.aurr-x{position:absolute;top:10px;right:12px;width:36px;height:36px;border:0;border-radius:50%;background:#fff;font-size:20px;cursor:pointer}
.aurr-yuk{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;padding:18px;border:1px dashed #cfc8bc;border-radius:12px;background:#fff}
.aurr-yuk label{background:#1d1b18;color:#fff;border-radius:999px;padding:14px 22px;font-weight:600;cursor:pointer}
.aurr-yuk p{margin:0;font-size:12.5px;color:#77716a;max-width:460px}
.aurr-duv{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.aurr-duv button{width:34px;height:34px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #cfc8bc;cursor:pointer}
.aurr-foto{display:flex;gap:12px;align-items:center;margin-bottom:12px}.aurr-foto img,.aurr-foto canvas{width:92px;height:92px;object-fit:cover;border-radius:10px}
.aurr-foto .pal{display:flex;gap:4px;margin-top:6px}.aurr-foto .pal i{width:18px;height:18px;border-radius:50%;display:block;border:1px solid #0002}
.aurr-foto button{border:1px solid #cfc8bc;background:#fff;border-radius:999px;padding:6px 12px;font:500 12px inherit;cursor:pointer;margin-top:8px}
.aurr-kart{display:grid;grid-template-columns:96px 1fr;gap:12px;align-items:center;background:#fff;border-radius:12px;padding:10px;margin-bottom:10px;border:2px solid transparent}
.aurr-kart.en{border-color:#c79a4b}.aurr-kart img{width:96px;height:96px;object-fit:contain}
.aurr-kart b{display:block;font-size:14px}.aurr-kart .et{display:inline-block;font-size:11px;font-weight:700;background:#c79a4b;color:#1d1b18;border-radius:999px;padding:2px 8px;margin-bottom:4px}
.aurr-kart p{margin:4px 0 8px;font-size:12.5px;color:#5d5850}
.aurr-kart .bt{display:flex;gap:8px;flex-wrap:wrap}.aurr-kart .bt a,.aurr-kart .bt button{border:1px solid #1d1b18;border-radius:999px;padding:7px 12px;font:600 12px inherit;color:#1d1b18;background:#fff;text-decoration:none;cursor:pointer}
.aurr-kart .bt .ana{background:#1d1b18;color:#fff}
.aurr-baslik{font-size:12px;font-weight:700;letter-spacing:.08em;color:#77716a;margin:14px 0 8px}
.aurr-bekle{font-size:13px;color:#77716a;padding:10px 0}`;
const DUVAR=[['Beyaz','#f3f1ec'],['Krem','#e9dfcc'],['Bej','#d8c7ab'],['Açık gri','#cfcfcc'],['Antrasit','#4a4c50'],['Adaçayı yeşili','#a8b59b'],['Toprak','#b9775a'],['Lacivert','#2f3a52']];
function ornekOda(renk){const W=1600,H=1200,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const zy=H*.72;
 x.fillStyle=renk;x.fillRect(0,0,W,zy);let g=x.createRadialGradient(W*.3,H*.2,50,W*.5,H*.4,W*.9);g.addColorStop(0,'rgba(255,255,255,.18)');g.addColorStop(1,'rgba(0,0,0,.16)');x.fillStyle=g;x.fillRect(0,0,W,zy);
 x.fillStyle='rgba(255,255,255,.55)';x.fillRect(0,zy-26,W,26);x.fillStyle='rgba(0,0,0,.12)';x.fillRect(0,zy-2,W,2);
 g=x.createLinearGradient(0,zy,0,H);g.addColorStop(0,'#b48a62');g.addColorStop(1,'#8a6342');x.fillStyle=g;x.fillRect(0,zy,W,H-zy);
 x.strokeStyle='rgba(60,35,15,.18)';x.lineWidth=2;for(let i=-20;i<40;i++){x.beginPath();x.moveTo(W/2+(i*90-W/2)*.55,zy);x.lineTo(W/2+(i*90-W/2)*1.6,H);x.stroke()}
 for(let j=0;j<6;j++){const y=zy+(H-zy)*Math.pow(j/6,1.6);x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke()}
 return c}
function ac(){const ov=document.createElement('div');ov.className='aurr-ov';
 ov.innerHTML='<div class="aurr-box"><button class="aurr-x" aria-label="Kapat">×</button><h3>Odama hangi renk yakışır?</h3><p class="alt">Ürünü koyacağın yerin fotoğrafını yükle; odanın renklerine bakıp bu ürünün en çok yakışacak renklerini önerelim. Beğendiğini kendi odanda 3D olarak dene.</p>'+
 '<div class="aurr-yuk"><label>📷 Fotoğraf yükle<input type="file" accept="image/*" hidden></label><p>🔒 Güvenliğin için: fotoğrafın sitemize yüklenmez, saklanmaz ve kimseyle paylaşılmaz. Yalnızca sana öneri sunmak için kendi cihazında incelenir; pencereyi kapatınca silinir (KVKK).</p><p style="color:#1d1b18;font-weight:600;margin-top:4px">Fotoğraf yüklemek istemiyor musun? Duvarının rengini seç:</p><div class="aurr-duv">'+DUVAR.map((d,i)=>'<button type="button" data-d="'+i+'" title="'+d[0]+'" style="background:'+d[1]+'"></button>').join('')+'</div></div><div class="aurr-sonuc"></div></div>';
 document.body.appendChild(ov);document.documentElement.style.overflow='hidden';
 const kapat=()=>{ov.remove();document.documentElement.style.overflow=''};ov.querySelector('.aurr-x').onclick=kapat;ov.onclick=e=>{if(e.target===ov)kapat()};
 const yukK=ov.querySelector('.aurr-yuk'),son=ov.querySelector('.aurr-sonuc'),inp=yukK.querySelector('input');
 const opsP=secenekler().then(async ops=>{await Promise.all(ops.map(renkOlc));return ops});
 async function analiz(kaynak,onizle){yukK.style.display='none';son.innerHTML='<div class="aurr-bekle">Odanın renklerine bakılıyor…</div>';
  const oda=palet(kaynak,5,false);const bolge=(y0,y1)=>{const c=document.createElement('canvas');c.width=48;c.height=48;const x=c.getContext('2d');const H=kaynak.height||kaynak.naturalHeight,W=kaynak.width||kaynak.naturalWidth;x.drawImage(kaynak,0,H*y0,W,H*(y1-y0),0,0,48,48);try{const a=x.getImageData(0,0,48,48).data;let r=0,g=0,b=0,n=0;for(let i=0;i<a.length;i+=4){r+=a[i];g+=a[i+1];b+=a[i+2];n++}return[r/n,g/n,b/n]}catch(_){return null}};const duvar=bolge(.05,.5);if(duvar)oda.unshift({rgb:duvar,pay:.5});const ops=await opsP;const sr=sirala(oda,ops);const sirali=sr.map(x=>Object.assign({},ops[x.i],{neden:x.neden}));ops.forEach(o=>{if(!o.rgb)sirali.push(Object.assign({},o,{neden:''}))});
  const kart=(o,j)=>{const et=j===0?'En uyumlu':j===1?'Alternatif':'';let bt='';
   if(o.tur==='kardes')bt='<a class="ana" href="/'+o.k+'#odanda">📱 Odanda 3D dene</a><a href="/'+o.k+'">Ürüne git</a>';
   else if(o.tur==='varyant')bt='<button type="button" class="ana" data-3d="'+j+'">📱 Odanda 3D dene</button><button type="button" data-sec="'+j+'">Bu rengi seç</button>';
   else bt='<button type="button" class="ana" data-3d="'+j+'">📱 Odanda 3D dene</button>';
   return '<div class="aurr-kart'+(j===0?' en':'')+'"><img alt="" src="'+o.img+'"><div>'+(et?'<span class="et">'+et+'</span>':'')+'<b>'+(o.rgb?'<i style="display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:6px;vertical-align:-1px;border:1px solid #0002;background:rgb('+o.rgb.map(Math.round).join(',')+')"></i>':'')+o.ad+'</b><p>'+(o.neden||'')+'</p><div class="bt">'+bt+'</div></div></div>'};
  son.innerHTML='<div class="aurr-foto"><span class="on"></span><div><b style="font-size:13px">Odanın renkleri</b><div class="pal">'+oda.map(c=>'<i style="background:rgb('+c.rgb.map(Math.round).join(',')+')"></i>').join('')+'</div><button type="button" class="aurr-yeni">Başka fotoğraf</button></div></div>'+
   '<div class="aurr-baslik">ÖNERİMİZ</div>'+sirali.slice(0,2).map(kart).join('')+(sirali.length>2?'<div class="aurr-baslik">DİĞER RENKLER</div>'+sirali.slice(2,8).map((o,j)=>kart(o,j+2)).join(''):'');
  son.querySelector('.on').appendChild(onizle);son.querySelector('.aurr-yeni').onclick=()=>{son.innerHTML='';yukK.style.display='flex'};
  const seçVaryant=o=>{for(const p of (o.renkAd||'').split(' / ')){const el=[...document.querySelectorAll('button,a,label,li,div,span')].find(x=>x.children.length<3&&x.offsetParent&&(x.innerText||'').trim().toLowerCase()===p.trim().toLowerCase()&&!x.closest('.aurr-ov'));if(el)el.click()}};
  son.querySelectorAll('[data-sec]').forEach(b=>b.onclick=()=>{seçVaryant(sirali[+b.dataset.sec]);kapat()});
  son.querySelectorAll('[data-3d]').forEach(b=>b.onclick=()=>{const o=sirali[+b.dataset['3d']];if(o.tur==='varyant')seçVaryant(o);kapat();setTimeout(()=>{const d=document.querySelector('.aur3d-btn');if(d)d.click()},o.tur==='varyant'?900:50)})}
 inp.onchange=()=>{const f=inp.files[0];if(!f)return;const u=URL.createObjectURL(f);yukle(u).then(im=>{const t=document.createElement('img');t.src=u;analiz(im,t)})};
 yukK.querySelector('.aurr-duv').onclick=e=>{const b=e.target.closest('button');if(!b)return;const c=ornekOda(DUVAR[+b.dataset.d][1]);const t=document.createElement('canvas');t.width=184;t.height=184;t.getContext('2d').drawImage(c,0,0,184,184);analiz(c,t)};
}
let __secSay=null;
async function uygunMu(){if(__secSay!==null)return __secSay;const n=renkler().filter(r=>r.ad).length+kardesler().length+1;__secSay=n;return n}
function tak(){const v=document.querySelector('.aurr-btn');const hedef=document.querySelector('.kt-btn')||document.querySelector('.aur3d-btn');if(v&&v.dataset.k===slug()&&(!hedef||v.previousElementSibling===hedef))return;document.querySelectorAll('.aurr-btn').forEach(b=>b.remove());
 const pu=urunBul();if(!pu||!pu.metaData||pu.metaData.slug!==slug())return;
 const say=renkler().filter(r=>r.ad).length+kardesler().length+(renkler().some(r=>r.ad)?0:1);if(say<2)return;
 let yer=document.querySelector('.kt-btn')||document.querySelector('.aur3d-btn');if(!yer){const se=[...document.querySelectorAll('button')].find(b=>/sepete ekle/i.test(b.innerText||''));if(!se)return;yer=se.parentElement;while(yer.parentElement&&getComputedStyle(yer.parentElement).display.includes('flex')&&getComputedStyle(yer.parentElement).flexDirection.startsWith('row'))yer=yer.parentElement}
 const b=document.createElement('button');b.type='button';b.className='aurr-btn';b.dataset.k=slug();b.textContent='🎨 ODAMA HANGİ RENK YAKIŞIR? · FOTOĞRAFINI YÜKLE';b.onclick=ac;yer.insertAdjacentElement('afterend',b)}
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
tak();new MutationObserver(()=>{clearTimeout(window.__aurRT);window.__aurRT=setTimeout(tak,300)}).observe(document.body,{childList:true,subtree:true});
})();
