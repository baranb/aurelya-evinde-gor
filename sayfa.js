/* Aurelya ürün sayfası düzeni: ölçü + teslim süresi satırı, sade araç düğmeleri, müşteri fotoğrafları */
(()=>{
if(window.__aurSayfa)return;window.__aurSayfa=1;
const KOK=(document.currentScript&&document.currentScript.src||'https://baranb.github.io/aurelya-evinde-gor/sayfa.js').replace(/sayfa\.js.*$/,'');
const slug=()=>decodeURIComponent(location.pathname.replace(/^\/+|\/+$/g,''));
const TESLIM='7–10 iş günü';
const OLCU={'umbra-trio':'cam 100 × 70 cm · ayaklar 26 × 26 × 45 cm','velora-trio':'cam 100 × 70 cm · ayaklar 26 × 26 × 45 cm','velora-duo':'cam 100 × 70 cm · ayaklar 26 × 26 × 45 cm','grana-kahve-bari':'95 × 57 × 83 cm','siena':''};
const sure=k=>/^grana/.test(k)?'25–30 iş günü':TESLIM; // sözleşmedeki süreler
const css=`.aurs-bilgi{display:grid;gap:7px;margin:14px 0 0;padding:12px 14px;background:#f7f4ee;border-radius:8px;font-size:14px;line-height:1.35;color:#1d1b18}
.aurs-bilgi div{display:flex;gap:9px;align-items:flex-start}.aurs-bilgi svg{flex:none;margin-top:1px}.aurs-bilgi b{font-weight:600}
.aurs-arac{margin:16px 0 14px}.aurs-arac p{margin:0 0 7px;font-size:13px;color:#77716a}
.aurs-sira{display:flex;gap:8px}
.aurs-sira>button.aur3d-btn,.aurs-sira>button.kt-btn,.aurs-sira>button.aurr-btn{flex:1 1 0;min-width:0;width:auto;margin:0;padding:12px 6px;border:1px solid #d9d2c6;border-radius:10px;background:#fff;color:#1d1b18;font-size:0;letter-spacing:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:7px;text-align:center}
.aurs-sira>button:hover{border-color:#1d1b18!important;background:#f7f4ee!important;color:#1d1b18!important}
.aurs-sira>button>svg{width:22px;height:22px;flex:none}.aurs-sira .aurs-ad{font-size:13px;line-height:1.25;font-weight:600}
.product-detail-page-detail-box .buy-now-button{margin-top:10px}
.aurs-foto{margin:22px 0 0}.aurs-foto h3{margin:0 0 10px;font-size:16px;font-weight:600}.aurs-foto div{display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory}
.aurs-foto a{flex:none;scroll-snap-align:start;color:#1d1b18;text-decoration:none;font-size:13px}.aurs-foto img{display:block;height:230px;width:190px;border-radius:10px;object-fit:cover;margin-bottom:5px}`;
const sv=d=>'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
const IK={cetvel:sv('<path d="M3 16 16 3l5 5L8 21z"/><path d="m7 12 2 2m1-5 3 3m0-6 2 2"/>'),kamyon:sv('<path d="M2 6h12v10H2zM14 10h4l4 3v3h-8z"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>'),
 kup:sv('<path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="m3 7 9 5 9-5M12 12v10"/>'),kalem:sv('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>'),damla:sv('<path d="M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3z"/>')};
const yazi=(b,ik,ad)=>{if(!b||b.querySelector('.aurs-ad'))return;b.setAttribute('aria-label',b.textContent.trim());b.innerHTML=IK[ik]+'<span class="aurs-ad">'+ad+'</span>'};
let foto=null;const fotoAl=()=>foto||(foto=fetch(KOK+'musteri.json').then(r=>r.ok?r.json():[]).catch(()=>[]));
function duzen(){const kutu=document.querySelector('.product-detail-page-detail-box'),al=kutu&&kutu.querySelector('.product-detail-page-buy-box');if(!al)return;const k=slug(),p=(window.__aurP||{})[k];
 // 1) ölçü ve teslim süresi: fiyatın altında
 let bil=kutu.querySelector('.aurs-bilgi');if(bil&&bil.dataset.k!==k){bil.remove();bil=null}
 if(!bil){const o=k in OLCU?OLCU[k]:(p&&p.olcu)||'',s=sure(k);{bil=document.createElement('div');bil.className='aurs-bilgi';bil.dataset.k=k;
  bil.innerHTML=(o?'<div>'+IK.cetvel+'<span><b>Ölçü:</b> '+o+'</span></div>':'')+'<div>'+IK.kamyon+'<span><b>Teslim:</b> '+s+' · İstanbul içi ücretsiz</span></div>';al.before(bil)}}
 // 2) araç düğmeleri: aynı düğmeler, tek sırada
 const d=[['.aur3d-btn','kup','3D odanda gör'],['.kt-btn','kalem','Kendin tasarla'],['.aurr-btn','damla','Rengini bul']].map(([s,i,a])=>{const b=kutu.querySelector(s);yazi(b,i,a);return b}).filter(Boolean);
 let ar=kutu.querySelector('.aurs-arac');
 if(d.length){if(!ar){ar=document.createElement('div');ar.className='aurs-arac';ar.innerHTML='<p>Almadan önce evinde dene</p><div class="aurs-sira"></div>'}
  const hemen=kutu.querySelector('.buy-now-button'),yer=hemen&&hemen.parentElement===kutu?hemen:al;if(ar.previousElementSibling!==yer)yer.after(ar);
  const sr=ar.lastElementChild;if(d.some((b,i)=>sr.children[i]!==b)||sr.children.length!==d.length)sr.replaceChildren(...d)}else if(ar)ar.remove();
 // 3) gerçek müşteri fotoğrafları (musteri.json doluysa)
 const f=kutu.querySelector('.aurs-foto');if(f&&f.dataset.k!==k)f.remove();
 if(!kutu.querySelector('.aurs-foto'))fotoAl().then(j=>{if(!Array.isArray(j)||slug()!==k||kutu.querySelector('.aurs-foto'))return;
  const ev=k.replace(/^aera-orta-sehpa-1$/,'aera-orta-sehpa'),oz=j.filter(a=>a.s===ev),l=oz.concat(j.filter(a=>a.s!==ev)).slice(0,Math.max(6,oz.length));if(!l.length)return;
  const e=document.createElement('div');e.className='aurs-foto';e.dataset.k=k;e.innerHTML='<h3>Müşterilerimizin evinden</h3><div></div>';
  for(const a of l){const x=document.createElement('a');if(a.s!==ev)x.href='/'+a.s;const m=new Image();m.loading='lazy';m.alt='Müşterimizin evinde Aurelya '+a.ad;m.src=KOK+'musteri/'+a.f;const c=document.createElement('span');c.textContent=a.ad;x.append(m,c);e.lastChild.appendChild(x)}
  kutu.appendChild(e)})}
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
let t;const calis=()=>{try{duzen()}catch(e){}};calis();new MutationObserver(()=>{clearTimeout(t);t=setTimeout(calis,200)}).observe(document.body,{childList:true,subtree:true});
})();
