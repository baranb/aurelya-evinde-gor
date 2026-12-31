// Aurelya - "Odanda renk dene": müşteri odasının fotoğrafını yükler, ürünü fotoğrafa yerleştirir,
// renk seçeneklerini üstünde dener; odanın renklerine göre bir renk önerilir.
// Test süresince yalnızca ?renkdene ile ya da localStorage aurRenk=1 ile görünür.
(function(){
if(window.__aurRenk)return;window.__aurRenk=1;
const ACIK=(()=>{try{if(/[?&]renkdene/.test(location.search))localStorage.setItem('aurRenk','1');return localStorage.getItem('aurRenk')==='1'}catch(_){return /[?&]renkdene/.test(location.search)}})();
if(!ACIK)return;
const KOK=((document.currentScript||{}).src||'https://baranb.github.io/aurelya-evinde-gor/renkdene.js').replace(/[^/]*$/,'');
let KESIK=new Set(),ESLE={};fetch(KOK+'kesik/liste.json').then(r=>r.json()).then(a=>{KESIK=new Set(a)}).catch(()=>{});fetch(KOK+'kesik/esle.json').then(r=>r.json()).then(a=>{ESLE=a}).catch(()=>{});
const slug=()=>decodeURIComponent(location.pathname.replace(/^\/+|\/+$/g,''));

// ---------- ürün ve renk verisi ----------
const magaza=()=>{for(const i of document.images){const m=(i.currentSrc||i.src||'').match(/cdn\.myikas\.com\/images\/([0-9a-f-]{36})\//);if(m)return m[1]}return null};
const imgUrl=(id,w)=>{const s=magaza();return s?'https://cdn.myikas.com/images/'+s+'/'+id+'/'+(w||1080)+'/image.webp':null};
function urunBul(){let d=null;try{d=JSON.parse(document.getElementById('__NEXT_DATA__').textContent)}catch(_){}
 if(!d)return null;let best=null;const gez=(o,n)=>{if(!o||typeof o!=='object'||n>12)return;
  if(Array.isArray(o.variants)&&o.variants.length&&o.variants.some(v=>v&&Array.isArray(v.images))){if(!best||o.variants.length>best.variants.length)best=o}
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
// ---------- arayüz ----------
const css=`.aurr-btn{width:100%;margin-top:10px;padding:14px 16px;border:1px dashed #1d1b18;background:#fff;color:#1d1b18;font:600 14px/1 inherit;letter-spacing:.06em;cursor:pointer}
.aurr-btn:hover{background:#1d1b18;color:#fff}
.aurr-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(20,18,16,.6);display:flex;align-items:center;justify-content:center}
.aurr-box{position:relative;width:min(820px,96vw);height:min(860px,94vh);background:#f7f4ee;border-radius:16px;overflow:hidden;display:flex;flex-direction:column;font-family:inherit;color:#1d1b18}
.aurr-hd{padding:14px 52px 8px 18px}.aurr-hd b{display:block;font-size:17px}.aurr-hd span{font-size:13px;color:#77716a}
.aurr-x{position:absolute;top:10px;right:12px;width:36px;height:36px;border:0;border-radius:50%;background:#fff;font-size:20px;cursor:pointer;z-index:3}
.aurr-sah{position:relative;flex:1;min-height:0;background:#e9e3d8;overflow:hidden;touch-action:none}
.aurr-sah canvas{width:100%;height:100%;display:block}
.aurr-bos{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:20px}
.aurr-bos label{background:#1d1b18;color:#fff;border-radius:999px;padding:14px 22px;font-weight:600;cursor:pointer}
.aurr-duv{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.aurr-duv button{width:34px;height:34px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #cfc8bc;cursor:pointer}
.aurr-bos p{margin:0;font-size:13px;color:#77716a;max-width:420px}
.aurr-ara{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 16px;font-size:12px;color:#77716a}.aurr-ara input[type=range]{flex:1}
.aurr-ara button{border:1px solid #cfc8bc;background:#fff;border-radius:999px;padding:6px 10px;font:500 12px inherit;cursor:pointer}
.aurr-olcbar{display:none;margin:0 16px 6px;padding:10px 12px;border-radius:10px;background:#c79a4b;color:#1d1b18;font-size:13px;line-height:1.35;align-items:center;gap:8px;flex-wrap:wrap}.aurr-olcbar input{width:70px;padding:6px;border:1px solid #1d1b18;border-radius:6px;font:inherit}.aurr-olcbar button{border:0;border-radius:999px;padding:7px 12px;background:#1d1b18;color:#fff;font:600 12px inherit;cursor:pointer}
.aurr-oner{margin:0 16px 6px;padding:10px 12px;border-radius:10px;background:#1d1b18;color:#fff;font-size:13px;line-height:1.35;display:none}
.aurr-sw{display:flex;gap:10px;overflow-x:auto;padding:6px 16px 14px}
.aurr-sw button{flex:0 0 auto;width:92px;border:2px solid transparent;background:#fff;border-radius:12px;padding:6px;cursor:pointer;font:500 11px/1.25 inherit;color:#1d1b18;text-align:center}
.aurr-sw button[aria-pressed=true]{border-color:#1d1b18}.aurr-sw img{width:100%;height:70px;object-fit:contain;display:block;margin-bottom:4px}
.aurr-sw button.aurr-onerilen{box-shadow:0 0 0 2px #c79a4b}
.aurr-alt{display:flex;gap:8px;padding:0 16px 16px}.aurr-alt button{flex:1;border:0;border-radius:999px;padding:13px;font:600 14px inherit;cursor:pointer}
.aurr-sec{background:#1d1b18;color:#fff}.aurr-kay{background:#fff;color:#1d1b18;border:1px solid #cfc8bc!important}`;

const DUVAR=[['Beyaz','#f3f1ec'],['Krem','#e9dfcc'],['Bej','#d8c7ab'],['Açık gri','#cfcfcc'],['Antrasit','#4a4c50'],['Adaçayı yeşili','#a8b59b'],['Toprak','#b9775a'],['Lacivert','#2f3a52']];
function ornekOda(renk){const W=1600,H=1200,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const zy=H*.72;
 x.fillStyle=renk;x.fillRect(0,0,W,zy);let g=x.createRadialGradient(W*.3,H*.2,50,W*.5,H*.4,W*.9);g.addColorStop(0,'rgba(255,255,255,.18)');g.addColorStop(1,'rgba(0,0,0,.16)');x.fillStyle=g;x.fillRect(0,0,W,zy);
 x.fillStyle='rgba(255,255,255,.55)';x.fillRect(0,zy-26,W,26);x.fillStyle='rgba(0,0,0,.12)';x.fillRect(0,zy-2,W,2);
 g=x.createLinearGradient(0,zy,0,H);g.addColorStop(0,'#b48a62');g.addColorStop(1,'#8a6342');x.fillStyle=g;x.fillRect(0,zy,W,H-zy);
 x.strokeStyle='rgba(60,35,15,.18)';x.lineWidth=2;for(let i=-20;i<40;i++){x.beginPath();x.moveTo(W/2+(i*90-W/2)*.55,zy);x.lineTo(W/2+(i*90-W/2)*1.6,H);x.stroke()}
 for(let j=0;j<6;j++){const y=zy+(H-zy)*Math.pow(j/6,1.6);x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke()}
 return c}
function ac(){const R=renkler();if(!R.length)return;R.forEach(r=>{if(r.id&&KESIK.has(r.id)){r.img=KOK+'kesik/'+r.id+'.webp';r.kesik=1}else if(r.id&&ESLE[r.id])r.img=imgUrl(ESLE[r.id])});
 const ov=document.createElement('div');ov.className='aurr-ov';
 ov.innerHTML='<div class="aurr-box"><button class="aurr-x" aria-label="Kapat">×</button><div class="aurr-hd"><b>Odanda renk dene</b><span>Fotoğrafını yükle, ürünü yerine sürükle, renkleri dene.</span></div>'+
 '<div class="aurr-sah"><canvas></canvas><div class="aurr-bos"><label>📷 Odanın fotoğrafını yükle<input type="file" accept="image/*" hidden></label><p>🔒 Güvenliğin için: fotoğrafın sitemize yüklenmez, saklanmaz ve kimseyle paylaşılmaz. Yalnızca sana fikir vermesi için kendi cihazında işlenir; pencereyi kapatınca silinir (KVKK).</p><p style="margin-top:6px;color:#1d1b18;font-weight:600">Fotoğraf çekmek istemiyor musun? Duvar rengini seç:</p><div class="aurr-duv">'+DUVAR.map((d,i)=>'<button type="button" data-d="'+i+'" title="'+d[0]+'" style="background:'+d[1]+'"></button>').join('')+'</div></div></div>'+
 '<div class="aurr-ara"><span>Boyut</span><input type="range" min="10" max="160" value="30"><button type="button" class="aurr-ayna" title="Ürünün açısını fotoğrafa uydur">⇋ Aynala</button><button type="button" class="aurr-olc">📏 Gerçek boyut</button><button type="button" class="aurr-yeni">Baştan başla</button></div>'+
 '<div class="aurr-olcbar"></div><div class="aurr-oner"></div><div class="aurr-sw"></div><div class="aurr-alt"><button type="button" class="aurr-kay">Görseli kaydet</button><button type="button" class="aurr-sec">Bu rengi seç</button></div></div>';
 document.body.appendChild(ov);document.documentElement.style.overflow='hidden';
 const kapat=()=>{ov.remove();document.documentElement.style.overflow=''};ov.querySelector('.aurr-x').onclick=kapat;ov.onclick=e=>{if(e.target===ov)kapat()};
 const sah=ov.querySelector('.aurr-sah'),cv=sah.querySelector('canvas'),cx=cv.getContext('2d'),bos=sah.querySelector('.aurr-bos'),inp=bos.querySelector('input');
 const boy=ov.querySelector('input[type=range]'),sw=ov.querySelector('.aurr-sw'),onerK=ov.querySelector('.aurr-oner');
 let oda=null,secili=0,urun=[],poz={x:.5,y:.72},odaPal=[],ayna=false,olcek=null,olcMod=0,olcP=[];
 const OLC=urunOlcu();const olcBar=ov.querySelector('.aurr-olcbar');
 sw.innerHTML=R.map((r,i)=>'<button type="button" data-i="'+i+'" aria-pressed="'+(i===0)+'"><img alt="" src="'+(r.kesik?r.img:(r.img||'').replace('/1080/','/360/'))+'">'+(r.ad||'Renk '+(i+1))+'</button>').join('');
 // ürün görsellerini hazırla
 R.forEach((r,i)=>{urun[i]=null;yukle(r.img).then(im=>{const f=fonSil(im);urun[i]=f;const pp=palet(f.c,3,f.seffaf);r.rgb=hexRgb(r.kod)||(pp.find(q=>{const h=hsl(q.rgb);return h[2]<.97})||pp[0]||{}).rgb;ciz();onerGuncelle()}).catch(()=>{})});
 const olc=()=>{const r=sah.getBoundingClientRect(),d=window.devicePixelRatio||1;cv.width=r.width*d;cv.height=r.height*d};
 let alan=[0,0,0,0];
 function ciz(){olc();cx.clearRect(0,0,cv.width,cv.height);if(!oda)return;const s=Math.min(cv.width/oda.width,cv.height/oda.height),w=oda.width*s,h=oda.height*s,x0=(cv.width-w)/2,y0=(cv.height-h)/2;alan=[x0,y0,w,h];
  cx.drawImage(oda,x0,y0,w,h);const u=urun[secili];if(!u)return;const k=u.kirp;let uh,uw;if(olcek&&OLC){uh=OLC.y*olcek*h*boy.value/100;uw=uh*k[2]/k[3]}else{uw=w*boy.value/100;uh=uw*k[3]/k[2]}const ux=x0+poz.x*w-uw/2,uy=y0+poz.y*h-uh;
  if(u.seffaf){cx.save();cx.globalAlpha=.28;cx.filter='blur('+Math.max(2,uw/40)+'px)';cx.fillStyle='#000';cx.beginPath();cx.ellipse(ux+uw/2,uy+uh-uh*.01,uw*.48,Math.max(3,uh*.035),0,0,Math.PI*2);cx.fill();cx.restore()}
  if(ayna){cx.save();cx.translate(ux+uw/2,0);cx.scale(-1,1);cx.drawImage(u.c,k[0],k[1],k[2],k[3],-uw/2,uy,uw,uh);cx.restore()}else cx.drawImage(u.c,k[0],k[1],k[2],k[3],ux,uy,uw,uh);
  if(olcMod){cx.fillStyle='#c79a4b';cx.strokeStyle='#c79a4b';cx.lineWidth=4;olcP.forEach(p=>{cx.beginPath();cx.arc(x0+p[0]*w,y0+p[1]*h,10,0,7);cx.fill()});if(olcP.length===2){cx.beginPath();cx.moveTo(x0+olcP[0][0]*w,y0+olcP[0][1]*h);cx.lineTo(x0+olcP[1][0]*w,y0+olcP[1][1]*h);cx.stroke()}}}
 function onerGuncelle(){if(!odaPal.length||R.some((r,i)=>urun[i]===undefined))return;const o=oner(odaPal,R);if(!o)return;onerK.style.display='block';onerK.textContent='✨ Renk önerimiz · '+o.metin;
  sw.querySelectorAll('button').forEach(b=>b.classList.toggle('aurr-onerilen',o.ids.includes(+b.dataset.i)))}
 const fotoAl=f=>{if(!f)return;const u=URL.createObjectURL(f);yukle(u).then(im=>{oda=im;bos.style.display='none';odaPal=palet(im,5,false);ciz();onerGuncelle()})};
 inp.onchange=()=>fotoAl(inp.files[0]);bos.querySelector('.aurr-duv').onclick=e=>{const b=e.target.closest('button');if(!b)return;oda=ornekOda(DUVAR[+b.dataset.d][1]);bos.style.display='none';odaPal=palet(oda,5,false);ciz();onerGuncelle()};ov.querySelector('.aurr-yeni').onclick=()=>{bos.style.display='flex';oda=null;olcek=null;olcMod=0;olcP=[];olcBar.style.display='none';boy.min=10;boy.max=160;boy.value=30;ciz()};boy.oninput=ciz;
 sw.onclick=e=>{const b=e.target.closest('button');if(!b)return;secili=+b.dataset.i;sw.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));ciz()};
 // sürükleme ve iki parmakla büyütme
 const pt=new Map();let bas=null;
 cv.addEventListener('pointerdown',e=>{if(!oda)return;if(olcMod===1){const r=cv.getBoundingClientRect(),d=window.devicePixelRatio||1;const p=[((e.clientX-r.left)*d-alan[0])/alan[2],((e.clientY-r.top)*d-alan[1])/alan[3]];olcP.push(p);if(olcP.length===2){olcMod=2;olcSor()}ciz();return}if(olcMod===2)return;cv.setPointerCapture(e.pointerId);pt.set(e.pointerId,[e.clientX,e.clientY]);bas={poz:{...poz},boy:+boy.value,pts:new Map(pt)}});
 cv.addEventListener('pointermove',e=>{if(!pt.has(e.pointerId)||!bas)return;pt.set(e.pointerId,[e.clientX,e.clientY]);const r=cv.getBoundingClientRect(),d=window.devicePixelRatio||1;
  if(pt.size===1){const s=[...bas.pts.values()][0],c=[...pt.values()][0];poz.x=Math.min(1,Math.max(0,bas.poz.x+(c[0]-s[0])*d/alan[2]));poz.y=Math.min(1.2,Math.max(.05,bas.poz.y+(c[1]-s[1])*d/alan[3]))}
  else if(pt.size===2&&bas.pts.size===2){const a=[...bas.pts.values()],b=[...pt.values()];const d0=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]),d1=Math.hypot(b[0][0]-b[1][0],b[0][1]-b[1][1]);if(d0>10)boy.value=Math.min(160,Math.max(10,bas.boy*d1/d0))}
  ciz()});
 const birak=e=>{pt.delete(e.pointerId);bas=pt.size?{poz:{...poz},boy:+boy.value,pts:new Map(pt)}:null};cv.addEventListener('pointerup',birak);cv.addEventListener('pointercancel',birak);
 window.addEventListener('resize',ciz);
 ov.querySelector('.aurr-ayna').onclick=()=>{ayna=!ayna;ciz()};
 const olcSor=()=>{olcBar.style.display='flex';olcBar.innerHTML='İşaretlediğin şey kaç cm? <input type="number" inputmode="decimal" value="200"> <button type="button">Tamam</button> <span style="font-size:12px">(standart kapı ≈ 200 cm)</span>';const inp2=olcBar.querySelector('input');inp2.focus();inp2.select();
  olcBar.querySelector('button').onclick=()=>{const cm=parseFloat(String(inp2.value).replace(',','.'));if(!(cm>0))return;const dx=(olcP[1][0]-olcP[0][0])*alan[2],dy=(olcP[1][1]-olcP[0][1])*alan[3];olcek=Math.hypot(dx,dy)/alan[3]/cm;boy.value=100;boy.min=60;boy.max=140;olcMod=0;olcP=[];olcBar.innerHTML='✓ Ürün gerçek ölçüsünde gösteriliyor ('+OLC.metin+'). Gerekirse kaydırıcıyla ince ayar yap.';ciz()}};
 ov.querySelector('.aurr-olc').onclick=()=>{if(!oda)return;if(!OLC){olcBar.style.display='flex';olcBar.textContent='Bu ürünün ölçüsünü sayfada bulamadık.';return}olcMod=1;olcP=[];olcBar.style.display='flex';olcBar.textContent='Fotoğrafta boyunu bildiğin bir şeyin (ör. kapı, ayna) önce üst ucuna, sonra alt ucuna dokun. Ürünü koyacağın yere yakın bir şey seçersen sonuç daha doğru olur.';ciz()};
 ov.querySelector('.aurr-kay').onclick=()=>{if(!oda)return inp.click();try{const a=document.createElement('a');a.download='aurelya-odanda.png';a.href=cv.toDataURL('image/png');a.click()}catch(_){}};
 ov.querySelector('.aurr-sec').onclick=()=>{const ad=(R[secili].ad||'').split(' / ');kapat();
  // sayfadaki varyant seçicide aynı adlı seçeneğe bas
  for(const p of ad){const el=[...document.querySelectorAll('button,a,label,li,div,span')].find(x=>x.children.length<3&&x.offsetParent&&(x.innerText||'').trim().toLowerCase()===p.trim().toLowerCase()&&!x.closest('.aurr-ov'));if(el)el.click()}};
}
function tak(){const v=document.querySelector('.aurr-btn');const hedef=document.querySelector('.kt-btn')||document.querySelector('.aur3d-btn');if(v&&v.dataset.k===slug()&&(!hedef||v.previousElementSibling===hedef))return;document.querySelectorAll('.aurr-btn').forEach(b=>b.remove());
 if(!document.getElementById('__NEXT_DATA__')&&!document.querySelector('h1'))return;
 let yer=document.querySelector('.kt-btn')||document.querySelector('.aur3d-btn');if(!yer){const se=[...document.querySelectorAll('button')].find(b=>/sepete ekle/i.test(b.innerText||''));if(!se)return;yer=se.parentElement;while(yer.parentElement&&getComputedStyle(yer.parentElement).display.includes('flex')&&getComputedStyle(yer.parentElement).flexDirection.startsWith('row'))yer=yer.parentElement}
 const pu=urunBul();if(!pu||!pu.metaData||pu.metaData.slug!==slug())return;if(!renkler().length)return;const b=document.createElement('button');b.type='button';b.className='aurr-btn';b.dataset.k=slug();b.textContent='🎨 ODANDA RENK DENE · FOTOĞRAFINI YÜKLE';b.onclick=ac;yer.insertAdjacentElement('afterend',b)}
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
tak();new MutationObserver(()=>{clearTimeout(window.__aurRT);window.__aurRT=setTimeout(tak,300)}).observe(document.body,{childList:true,subtree:true});
})();
