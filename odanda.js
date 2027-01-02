/* Aurelya 3D / Odanda g\u00f6r */
(()=>{
// Renkler [ta\u015f, derz]
const R={hardal:[[196,148,38],[215,200,170]],tera:[[204,158,112],[220,210,195]],beyaz:[[238,235,227],[206,201,191]],kirmizi:[[158,34,32],[205,190,185]],yesil:[[38,102,62],[200,205,195]],
 siyah:[[22,22,24],[72,72,74]],pembe:[[214,184,204],[226,218,222]],turuncu:[[226,112,40],[226,210,196]],mint:[[150,206,182],[222,230,224]],petrol:[[22,108,114],[200,210,208]],
 cikolata:[[86,50,34],[170,150,135]],bordo:[[110,30,40],[205,195,190]],strata:[[205,122,62],[232,222,210]],kum:[[214,196,166],[232,226,214]],kremit:[[150,62,48],[214,204,196]],lila:[[206,180,206],[230,222,226]],
 sari:[[232,186,42],[230,222,200]],turkuaz:[[46,172,182],[220,230,230]],koyuturkuaz:[[18,124,142],[205,215,215]],mavi:[[32,82,168],[210,215,225]],kahve:[[112,72,46],[200,185,170]],
 lp_turkuaz:[[29,99,108],[236,233,226]],lp_kirmizi:[[179,35,34],[236,233,226]],lp_kahve:[[88,35,23],[236,233,226]],lp_sari:[[184,148,13],[236,233,226]],lp_bej:[[202,195,180],[236,233,226]],lp_mint:[[149,172,129],[236,233,226]],lp_pembe:[[159,136,133],[236,233,226]]};
const DERZ={beyaz:[236,233,226],gri:[150,148,144],antrasit:[60,60,62]};
// \u015eekil yard\u0131mc\u0131lar\u0131 (cm). Her par\u00e7a: [x,y,z,g,y,d,malzeme]
const kolon=(g,d,y,x=0,z=0)=>[[x,0,z,g,y,d,'m']];
const camUst=(g,d,yUst,x=0,z=0)=>[[x,yUst-1,z,g,1,d,'c']];
const kopru=(g,d,y,t=4)=>[[0,y-t,0,g,t,d,'m'],[-(g-t)/2,0,0,t,y-t,d,'m'],[(g-t)/2,0,0,t,y-t,d,'m']]; // U bank / konsol
const konsol=(g,d,y,b=10)=>[[0,y-b,0,g,b,d,'m'],[-(g-b)/2,0,0,b,y-b,d,'m'],[(g-b)/2,0,0,b,y-b,d,'m']];
const komodin=(g,d,y,t=3)=>[[0,y-t,0,g,t,d,'m'],[0,0,0,g,t,d,'m'],[-(g-t)/2,t,0,t,y-2*t,d,'m'],[(g-t)/2,t,0,t,y-2*t,d,'m'],[0,t,-(d-t)/2,g-2*t,y-2*t,t,'m']];
const P={};
const ekle=(k,ad,olcu,parca,renk,opt={})=>P[k]=Object.assign({ad,olcu,parca,renk},opt);
const kol=[['luma','Luma Hardal Mozaik Yan Sehpa','hardal'],['tera','Tera Mozaik Yan Sehpa','tera'],['elista','Elista Beyaz Mozaik Yan Sehpa','beyaz'],['aurora','Aurora K\u0131rm\u0131z\u0131 Mozaik Yan Sehpa','kirmizi'],
 ['velora','Velora Ye\u015fil Mozaik Yan Sehpa','yesil'],['umbra','Umbra Siyah Mozaik Yan Sehpa','siyah'],['rosera','Rosera Pembe Mozaik Yan Sehpa','pembe'],['mocha','Mocha \u00c7ikolata Kahvesi Mozaik Yan Sehpa','cikolata'],
 ];
for(const[k,a,r]of kol)ekle(k,a,'26 \u00d7 26 \u00d7 45 cm',kolon(26,26,45),r);
const minder=(g,d,y,h=6,tip='minder')=>[[0,y-h-1.6,0,g+.1,h+.2,d+.1,tip,0,2.2,1.1]];
for(const[k,a,r,kr]of[['umbra-sessa','Umbra Sessa Siyah Mozaik Puf','siyah',[22,22,24]],['luma-vessa','Luma Vessa Puf','hardal',[190,140,40]],['velora-sedra','Velora Sedra Puf','yesil',[30,80,50]],['elista-assis','Elista Assis Puf','beyaz',[232,229,220]]])
 ekle(k,a,'26 \u00d7 26 \u00d7 45 cm \u00b7 minderli',[...kolon(26,26,39),...minder(26,26,45,6,k==='luma-vessa'?'minderb':'minder')],r,{kumas:kr,tile:4.3});
for(const[k,a,r]of[['tera-glass','Tera Glass Caml\u0131 Yan Sehpa','tera'],['elista-glass','Elista Glass Caml\u0131 Yan Sehpa','beyaz'],['aurora-glass','Aurora Glass Caml\u0131 Yan Sehpa','kirmizi'],['umbra-glass','Umbra Glass Caml\u0131 Yan Sehpa','siyah'],['velora-glass','Velora Glass Caml\u0131 Yan Sehpa','yesil']])
 ekle(k,a,'26 \u00d7 26 \u00d7 45 cm \u00b7 cam 40 \u00d7 40 cm',[...kolon(26,26,44),...camUst(40,40,45)],r);
for(const[k,a,r]of[['velora-cube','Velora Cube Ye\u015fil Mozaik K\u00fcp','yesil'],['solena-cube','Solena Cube Turuncu Mozaik K\u00fcp','turuncu'],['aurora-cube','Aurora Cube K\u0131rm\u0131z\u0131 Mozaik K\u00fcp','kirmizi'],['elista-cube','Elista Cube Beyaz Mozaik K\u00fcp','beyaz']])
 ekle(k,a,'40 \u00d7 40 \u00d7 40 cm',kolon(40,40,40),r);
for(const[k,a,r]of[['velora-cube-mini','Velora Cube Mini','yesil'],['aurora-cube-mini','Aurora Cube Mini','kirmizi'],['elista-cube-mini','Elista Cube Mini','beyaz']])
 ekle(k,a,'31,5 \u00d7 31,5 \u00d7 31,5 cm',kolon(31.5,31.5,31.5),r);
for(const[k,a,r]of[['strata','Strata Turuncu Mozaik Sehpa','strata'],['strata-1','Strata Beyaz Mozaik Sehpa','beyaz'],['strata-2','Strata Siyah Mozaik Sehpa','siyah']])
 ekle(k,a,'31,5 \u00d7 31,5 \u00d7 31,5 cm',kolon(31.5,31.5,31.5),r,{tile:5});
ekle('initium','Initium Satran\u00e7 Desenli Mozaik Sehpa','30 \u00d7 30 \u00d7 45 cm',kolon(30,30,45),'beyaz',{tile:5,desen:'satranc'});
ekle('initium-mini','Initium Mini Satran\u00e7 Desenli K\u00fcp','30 \u00d7 30 \u00d7 30 cm',kolon(30,30,30),'beyaz',{tile:5,desen:'satranc'});
ekle('noctra','Noctra Siyah Mozaik Orta Sehpa','90 \u00d7 70 \u00d7 35 cm',kolon(90,70,35),'siyah');
ekle('aurexia','Aurexia Beyaz Mozaik Orta Sehpa','90 \u00d7 70 \u00d7 35 cm',kolon(90,70,35),'beyaz');
ekle('rosera-bedside','Rosera Lila Mozaik Komodin','40 \u00d7 30 \u00d7 44 cm',komodin(40,30,44),'pembe');
for(const[k,a,r]of[['elara-dresuar','Elara Beyaz Mozaik Dresuar','beyaz'],['nova-dresuar','Nova Siyah Mozaik Dresuar','siyah'],['greva-dresuar','Greva Mint Ye\u015fili Mozaik Dresuar','mint'],['truva-dresuar','Truva Kahverengi Mozaik Dresuar','cikolata'],['sovena-dresuar','Sovena Alt\u0131n Sar\u0131s\u0131 Mozaik Dresuar','hardal'],['supernova-dresuar','Supernova Renkli Mozaik Dresuar','beyaz']])
 ekle(k,a,'48 \u00d7 20 \u00d7 81 cm',konsol(48,20,81),r,k==='supernova-dresuar'?{desen:'renkli'}:{});
ekle('aeria-orta-sehpa','Aeria Beyaz Mozaik Orta Sehpa','100 \u00d7 31 \u00d7 31 cm',kopru(100,31,31),'beyaz');
// Lapidara serisi (5x5 cam mozaik, renk = secili varyant)
const LPAD={lp_turkuaz:'Turkuaz',lp_kirmizi:'K\u0131rm\u0131z\u0131',lp_kahve:'Kahverengi',lp_sari:'Sar\u0131',lp_bej:'Bej',lp_mint:'Mint',lp_pembe:'A\u00e7\u0131k Pembe'};
const LPVR={};for(const k in LPAD)LPVR[LPAD[k]]=k;
const lpRenk=()=>{const e=document.querySelector('.variant-types.selected-circle');return LPVR[e&&e.textContent.trim()]||'lp_turkuaz'};
for(const[k,a,olcu,parca]of[
 ['lapidara-kare-masa','Lapidara Kare Masa','91 \u00d7 91 \u00d7 76 cm',[[0,0,0,45,71,45,'m'],[0,71,0,91,5,91,'m']]],
 ['lapidara-masa','Lapidara Masa','141 \u00d7 91 \u00d7 76 cm',[[0,0,0,85,71,45,'m'],[0,71,0,141,5,91,'m']]],
 ['lapidara-dresuar','Lapidara Dresuar','91 \u00d7 44 \u00d7 91 cm',[[-11.5,0,0,15,86,25,'m'],[11.5,0,0,15,86,25,'m'],[0,86,0,91,5,44,'m']]],
 ['lapidara-orta-sehpa','Lapidara Orta Sehpa','86 \u00d7 44 \u00d7 38 cm',[[0,0,0,48,33,26,'m'],[0,33,0,86,5,44,'m']]]]){
 ekle(k,a,olcu,parca,'lp_turkuaz',{tile:5});Object.defineProperty(P[k],'renk',{get:lpRenk,enumerable:true,configurable:true})}
for(const[k,a,r]of[['vireya-orta-sehpa','Vireya Ye\u015fil Mozaik Orta Sehpa','yesil'],['savira-orta-sehpa','Savira Hardal Mozaik Orta Sehpa','hardal'],['noira-orta-sehpa','Noira Siyah Mozaik Orta Sehpa','siyah'],['thalora-orta-sehpa','Thalora Petrol Ye\u015fili Mozaik Orta Sehpa','petrol'],['mirela-orta-sehpa','Mirela Mint Ye\u015fili Mozaik Orta Sehpa','mint']])
 ekle(k,a,'79 \u00d7 37 \u00d7 37 cm',kopru(79,37,37),r);
const aera=r=>[...kolon(15,15,30,-35,-35),...kolon(15,15,30,35,-35),...kolon(15,15,30,-35,35),...kolon(15,15,30,35,35),...camUst(100,100,31)];
for(const[k,a,r]of[['aera-orta-sehpa','Aera Ye\u015fil Mozaik Cam Orta Sehpa','yesil'],['aera-orta-sehpa-1','Aera Turuncu Mozaik Cam Orta Sehpa','turuncu'],['aera-orta-sehpa-2','Aera K\u0131rm\u0131z\u0131 Mozaik Cam Orta Sehpa','kirmizi'],['aera-orta-sehpa-3','Aera Beyaz Mozaik Cam Orta Sehpa','beyaz']])
 ekle(k,a,'100 \u00d7 100 \u00d7 31 cm',aera(r),r);
ekle('umbra-trio','Umbra Trio Siyah Mozaik Sehpa','78 \u00d7 26 \u00d7 45 cm \u00b7 cam \u00fcst',[...kolon(26,26,44,-27),...kolon(26,26,44,0),...kolon(26,26,44,27),...camUst(100,45,45)],'siyah');
ekle('velora-trio','Velora Trio Ye\u015fil Mozaik Sehpa','78 \u00d7 26 \u00d7 45 cm \u00b7 cam \u00fcst',[...kolon(26,26,44,-27),...kolon(26,26,44,0),...kolon(26,26,44,27),...camUst(100,45,45)],'yesil');
ekle('velora-duo','Velora Duo Ye\u015fil Mozaik Orta Sehpa','2 kolon 26 \u00d7 26 \u00d7 45 cm \u00b7 cam \u00fcst',[...kolon(26,26,44,-25),...kolon(26,26,44,25),...camUst(100,50,45)],'yesil');

function tex(o){const per=(o.desen==='renkli'||o.desen==='karisik')?8:4,n=512,ts=n/per,g=Math.max(5,Math.round(ts*.09));let[b,gr]=R[o.renk];const b2=R[o.renk2||o.renk][0];if(o.derz&&DERZ[o.derz])gr=DERZ[o.derz];
 const pal=[[214,64,52],[240,180,40],[40,120,190],[60,160,90],[236,233,224],[230,120,40],[30,30,34],[200,90,160]];let s=7;const rnd=()=>(s=(s*9301+49297)%233280)/233280;
 const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');
 const m=document.createElement('canvas');m.width=m.height=n;const y=m.getContext('2d');
 const r=document.createElement('canvas');r.width=r.height=n;const z=r.getContext('2d');
 const ci=x.createImageData(n,n),mi=y.createImageData(n,n),ni=z.createImageData(n,n);const cols=[];
 for(let j=0;j<per;j++)for(let i=0;i<per;i++){let col=b;if(o.desen==='satranc')col=(i+j)%2?[24,24,26]:[238,235,227];if(o.desen==='renkli')col=pal[Math.floor(rnd()*pal.length)];if(o.desen==='dama')col=(i+j)%2?b2:b;if(o.desen==='serit')col=j%2?b2:b;if(o.desen==='karisik')col=rnd()<.45?b2:b;
  const v=1+(rnd()-.5)*.12,h=(rnd()-.5)*8*(col[0]+col[1]+col[2])/765;cols.push([col[0]*v+h,col[1]*v,col[2]*v-h].map(q=>Math.max(0,Math.min(255,q))))}
 for(let py=0;py<n;py++)for(let px=0;px<n;px++){const ti=Math.floor(px/ts),tj=Math.floor(py/ts),lx=px-ti*ts,ly=py-tj*ts,k=(py*n+px)*4;
  const dx=Math.min(lx,ts-1-lx)-g/2,dy=Math.min(ly,ts-1-ly)-g/2,d=Math.min(dx,dy);
  let nx=0,ny=0,ao=1;
  if(d<0){const gv=.82+((px*7+py*13)%17)/120;ci.data[k]=gr[0]*gv;ci.data[k+1]=gr[1]*gv;ci.data[k+2]=gr[2]*gv;mi.data[k+1]=235}
  else{const col=cols[tj*per+ti];const bev=4;if(d<bev){const t=1-d/bev,sl=t*t*.9;if(dx<dy){nx=lx<ts/2?-sl:sl}else{ny=ly<ts/2?sl:-sl};ao=.78+.22*(d/bev)}
   const sp=1+((px*31+py*17)%23-11)/900,hl=1+.05*(1-ly/ts);for(let q=0;q<3;q++)ci.data[k+q]=Math.min(255,col[q]*ao*sp*hl);mi.data[k+1]=d<1.5?120:38}
  ci.data[k+3]=255;mi.data[k+3]=255;mi.data[k]=255;
  const l=Math.hypot(nx,ny,1);ni.data[k]=(nx/l*.5+.5)*255;ni.data[k+1]=(ny/l*.5+.5)*255;ni.data[k+2]=(1/l*.5+.5)*255;ni.data[k+3]=255}
 x.putImageData(ci,0,0);y.putImageData(mi,0,0);z.putImageData(ni,0,0);return[c,r,m]}
const png=c=>new Promise(o=>c.toBlob(b=>b.arrayBuffer().then(o),'image/png'));
function geo(list,tw,th){const P=[],N=[],T=[],I=[];th=th||tw;
 for(const[bx,by,bz,W,H,D,,rot]of list){const cx=bx/100,cy=(by+H/2)/100,w=W/200,h=H/200,z0=(bz-D/2)/100,z1=(bz+D/2)/100,x0=-w,x1=w,y0=-h,y1=h;
  const ra=(rot||0)*Math.PI/180,co=Math.cos(ra),si=Math.sin(ra),tr=v=>[cx+v[0]*co-v[1]*si,cy+v[0]*si+v[1]*co,v[2]],tn=n=>[n[0]*co-n[1]*si,n[0]*si+n[1]*co,n[2]];
  const F=[[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[0,0,1],W,H],[[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[0,0,-1],W,H],
   [[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[1,0,0],D,H],[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[-1,0,0],D,H],
   [[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],[0,1,0],W,D],[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[0,-1,0],W,D]];
  for(const[a,b,c,d,n,fw,fh]of F){const s=P.length/3;for(const v of[a,b,c,d])P.push(...tr(v));const nn=tn(n);for(let q=0;q<4;q++)N.push(...nn);const uw=fw/tw,uh=fh/th;T.push(0,uh,uw,uh,uw,0,0,0);I.push(s,s+1,s+2,s,s+2,s+3)}}
 return{P,N,T,I}}
function geoYuv(list,tw,n=10){const P=[],N=[],T=[],I=[];
 for(const[bx,by,bz,W,H,D,,rx,rad]of list){const hw=W/200,hh=H/200,hd=D/200,rr=Math.min((rad||0)/100,hw,hh,hd),cx=bx/100,cy=(by+H/2)/100,cz=bz/100;
  const ra=(rx||0)*Math.PI/180,co=Math.cos(ra),si=Math.sin(ra),rot=v=>[v[0],v[1]*co-v[2]*si,v[1]*si+v[2]*co];
  const ix=hw-rr,iy=hh-rr,iz=hd-rr,cl=(v,m)=>Math.max(-m,Math.min(m,v));
  const F=[[2,0,1,1],[2,0,1,-1],[0,2,1,1],[0,2,1,-1],[1,0,2,1],[1,0,2,-1]];
  for(const[ax,ua,va,sg]of F){const s0=P.length/3,ext=[hw,hh,hd];
   for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const v=[0,0,0];v[ax]=sg*ext[ax];v[ua]=(i/n*2-1)*ext[ua]*(ax===2?sg:ax===0?-sg:1);v[va]=(j/n*2-1)*ext[va]*(ax===1?-sg:1);
    const c=[cl(v[0],ix),cl(v[1],iy),cl(v[2],iz)],d=[v[0]-c[0],v[1]-c[1],v[2]-c[2]],L=Math.hypot(...d)||1,nn=d.map(q=>q/L);
    const q=rr>0?[c[0]+nn[0]*rr,c[1]+nn[1]*rr,c[2]+nn[2]*rr]:v,pr=rot(q),nr=rot(rr>0?nn:[ax===0?sg:0,ax===1?sg:0,ax===2?sg:0]);
    P.push(cx+pr[0],cy+pr[1],cz+pr[2]);N.push(...nr);T.push(i/n*ext[ua]*200/tw,j/n*ext[va]*200/tw)}
   for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=s0+j*(n+1)+i,b=a+1,c=a+n+1,d=c+1;I.push(a,b,d,a,d,c)}}}
 // y\u00fcz y\u00f6nleri: \u00fc\u00e7gen sar\u0131m\u0131n\u0131 normale g\u00f6re d\u00fczelt
 for(let t=0;t<I.length;t+=3){const[a,b,c]=[I[t],I[t+1],I[t+2]].map(k=>[P[k*3],P[k*3+1],P[k*3+2]]),u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],
  cr=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],k=I[t]*3;if(cr[0]*N[k]+cr[1]*N[k+1]+cr[2]*N[k+2]<0){const x=I[t+1];I[t+1]=I[t+2];I[t+2]=x}}
 return{P,N,T,I}}
function geoKemer(list,tw){const P=[],N=[],T=[],I=[];
 for(const[bx,by,bz,W,H,D,,t,R]of list){const a=t/2,c=D/2,b=Math.min(2.6,a*.85),rc=Math.max(.5,R-a),xl=-(W-t)/2,xr=(W-t)/2,yt=H-a;
  // merkez cizgisi: sol bacak yukari, yay, ust, yay, sag bacak asagi
  const C=[];const seg=(p0,p1,n)=>{for(let i=0;i<n;i++){const f=i/n;C.push({p:[p0[0]+(p1[0]-p0[0])*f,p0[1]+(p1[1]-p0[1])*f],nr:null})}};
  const arc=(cx,cy,a0,a1,n)=>{for(let i=0;i<n;i++){const an=a0+(a1-a0)*i/n;C.push({p:[cx+Math.cos(an)*rc,cy+Math.sin(an)*rc],nr:[Math.cos(an),Math.sin(an)]})}};
  seg([xl,0],[xl,yt-rc],6);arc(xl+rc,yt-rc,Math.PI,Math.PI/2,10);seg([xl+rc,yt],[xr-rc,yt],8);arc(xr-rc,yt-rc,Math.PI/2,0,10);seg([xr,yt-rc],[xr,0],6);C.push({p:[xr,0],nr:null});
  // normaller (disa dogru)
  for(let i=0;i<C.length;i++){if(C[i].nr)continue;const p=C[Math.max(0,i-1)].p,q=C[Math.min(C.length-1,i+1)].p,dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy)||1;C[i].nr=[-dy/L,dx/L]}
  // kesit: yuvarlak koseli dikdortgen (u: normal yonu, v: z)
  const L=[];const cs=[[a-b,c-b,0],[-(a-b),c-b,Math.PI/2],[-(a-b),-(c-b),Math.PI],[a-b,-(c-b),Math.PI*1.5]];
  for(const[ox,oz,a0]of cs)for(let k=0;k<=4;k++){const an=a0+k/4*Math.PI/2;L.push([ox+Math.cos(an)*b,oz+Math.sin(an)*b,Math.cos(an),Math.sin(an)])}
  L.push(L[0]);let per=[0];for(let k=1;k<L.length;k++)per.push(per[k-1]+Math.hypot(L[k][0]-L[k-1][0],L[k][1]-L[k-1][1]));
  let sl=[0];for(let i=1;i<C.length;i++)sl.push(sl[i-1]+Math.hypot(C[i].p[0]-C[i-1].p[0],C[i].p[1]-C[i-1].p[1]));
  const s0=P.length/3,m=L.length;
  for(let i=0;i<C.length;i++){const{p,nr}=C[i];for(let k=0;k<m;k++){const[u,v,nu,nv]=L[k];
   const bu=u+(nu>.3?.55*Math.cos(v/c*Math.PI/2)*nu:0),bv=v+(Math.abs(nv)>.3?.35*Math.cos(u/a*Math.PI/2)*nv:0);P.push((bx+p[0]+nr[0]*bu)/100,(by+p[1]+nr[1]*bu)/100,(bz+bv)/100);const nx=nr[0]*nu,ny=nr[1]*nu,nz=nv,l=Math.hypot(nx,ny,nz)||1;N.push(nx/l,ny/l,nz/l);T.push(sl[i]/tw,per[k]/tw)}}
  for(let i=0;i<C.length-1;i++)for(let k=0;k<m-1;k++){const A=s0+i*m+k,B=A+1,Cc=A+m,Dd=Cc+1;I.push(A,Cc,Dd,A,Dd,B)}
  // ayak altlari
  for(const i of[0,C.length-1]){const ci=P.length/3;const{p}=C[i];P.push((bx+p[0])/100,(by)/100,bz/100);N.push(0,-1,0);T.push(0,0);
   for(let k=0;k<m;k++){const[u,v]=L[k];P.push((bx+p[0]+u)/100,by/100,(bz+v)/100);N.push(0,-1,0);T.push(u/tw,v/tw)}
   for(let k=0;k<m-1;k++)I.push(ci,ci+1+k,ci+2+k)}}
 for(let t=0;t<I.length;t+=3){const[a,b,c]=[I[t],I[t+1],I[t+2]].map(k=>[P[k*3],P[k*3+1],P[k*3+2]]),u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],
  cr=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],k=I[t]*3;if(cr[0]*N[k]+cr[1]*N[k+1]+cr[2]*N[k+2]<0){const x=I[t+1];I[t+1]=I[t+2];I[t+2]=x}}
 return{P,N,T,I}}
function furTex(){if(furTex.c)return furTex.c;const n=256,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),im=x.createImageData(n,n);let s=11;const R=()=>(s=(s*9301+49297)%233280)/233280;const A=new Float32Array(n*n);
 for(let q=0;q<1400;q++){const cx=R()*n,cy=R()*n,r=1.5+R()*2.5,h=.55+R()*.45;for(let y=-4;y<=4;y++)for(let X=-4;X<=4;X++){const d=Math.hypot(X,y)/r;if(d>1)continue;const k=(((Math.round(cy+y)%n)+n)%n)*n+(((Math.round(cx+X)%n)+n)%n);A[k]=Math.max(A[k],h*(1-d*d))}}
 for(let i=0;i<n*n;i++){const g=Math.floor(200+55*A[i]);im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=g;im.data[i*4+3]=Math.floor(255*A[i])}
 x.putImageData(im,0,0);return furTex.c=c}
function bukletTex(){if(bukletTex.c)return bukletTex.c;const n=512,h=new Float32Array(n*n);let s=5;const R=()=>(s=(s*9301+49297)%233280)/233280;
 for(let q=0;q<5200;q++){const cx=R()*n,cy=R()*n,r=2.2+R()*3.2,w=.9+R()*.9,amp=.6+R()*.8;
  for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++){const d=Math.abs(Math.hypot(x,y*(.8+R()*.4))-r);if(d>w*2.2)continue;const px=((Math.round(cx+x)%n)+n)%n,py=((Math.round(cy+y)%n)+n)%n;h[py*n+px]+=amp*Math.exp(-d*d/(w*w))}}
 let mx=0;for(const v of h)mx=Math.max(mx,v);
 const mk=()=>{const c=document.createElement('canvas');c.width=c.height=n;return c};const cn=mk(),ca=mk(),xn=cn.getContext('2d'),xa=ca.getContext('2d'),im=xn.createImageData(n,n),ia=xa.createImageData(n,n);
 const H=(a,b)=>h[(((b%n)+n)%n)*n+(((a%n)+n)%n)]/mx;
 for(let y=0;y<n;y++)for(let X=0;X<n;X++){const dx=(H(X+1,y)-H(X-1,y))*5,dy=(H(X,y+1)-H(X,y-1))*5,l=Math.hypot(dx,dy,1),k=(y*n+X)*4;
  im.data[k]=(-dx/l*.5+.5)*255;im.data[k+1]=(-dy/l*.5+.5)*255;im.data[k+2]=(1/l*.5+.5)*255;im.data[k+3]=255;
  const ao=Math.round(255*(.8+.2*Math.min(1,H(X,y)*1.5)));ia.data[k]=ia.data[k+1]=ia.data[k+2]=ao;ia.data[k+3]=255}
 xn.putImageData(im,0,0);xa.putImageData(ia,0,0);return bukletTex.c=[cn,ca]}
function fircaTex(){const n=256,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),im=x.createImageData(n,n);let s=3;const R=()=>(s=(s*9301+49297)%233280)/233280;
 const row=new Float32Array(n);for(let y=0;y<n;y++)row[y]=(R()-.5);
 for(let y=0;y<n;y++)for(let X=0;X<n;X++){const k=(y*n+X)*4,d=(row[(y+1)%n]-row[(y+n-1)%n])*.35;im.data[k]=128;im.data[k+1]=(d*.5+.5)*255;im.data[k+2]=250;im.data[k+3]=255}
 x.putImageData(im,0,0);return c}
function tuglaTex(){const n=256,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');
 x.fillStyle='rgba(236,246,243,.30)';x.fillRect(0,0,n,n);
 let g=x.createRadialGradient(n/2,n/2,n*.18,n/2,n/2,n*.72);g.addColorStop(0,'rgba(240,250,247,0)');g.addColorStop(.75,'rgba(150,196,184,.35)');g.addColorStop(1,'rgba(128,182,168,.7)');x.fillStyle=g;x.fillRect(0,0,n,n);
 x.lineWidth=18;x.strokeStyle='rgba(150,200,186,.55)';x.strokeRect(9,9,n-18,n-18);
 x.lineWidth=3;x.strokeStyle='rgba(255,255,255,.95)';x.strokeRect(19,19,n-38,n-38);
 x.lineWidth=2;x.strokeStyle='rgba(255,255,255,.7)';x.strokeRect(2,2,n-4,n-4);
 x.save();x.beginPath();x.rect(22,22,n-44,n-44);x.clip();
 for(let i=0;i<13;i++){const px=24+i*16.5;x.beginPath();x.moveTo(px,0);for(let y=0;y<=n;y+=6)x.lineTo(px+Math.sin(y/15+i*.8)*5,y);
  x.strokeStyle=i%2?'rgba(255,255,255,.55)':'rgba(110,160,148,.28)';x.lineWidth=i%2?2:3.5;x.stroke()}
 x.restore();
 g=x.createLinearGradient(0,0,n*.7,n*.7);g.addColorStop(0,'rgba(255,255,255,.5)');g.addColorStop(.28,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,n,n);
 return c}
function seritTex(){const n=128,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');
 for(let i=0;i<4;i++){x.fillStyle=i%2?'rgb(78,50,30)':'rgb(200,164,112)';x.fillRect(i*32,0,32,n)}x.globalAlpha=.12;x.strokeStyle='#000';for(let i=0;i<40;i++){x.beginPath();const px=(i*37)%n;x.moveTo(px,0);x.lineTo(px+3,n);x.stroke()}return c}
function mermerTex(){const n=512,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');let s=11;const R=()=>(s=(s*9301+49297)%233280)/233280;
 x.fillStyle='rgb(38,40,44)';x.fillRect(0,0,n,n);
 for(let i=0;i<60;i++){const px=R()*n,py=R()*n,r=30+R()*110,v=R()<.5?70+R()*40:15,g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,`rgba(${v},${v+2},${v+6},${.18+R()*.2})`);g.addColorStop(1,`rgba(${v},${v+2},${v+6},0)`);x.fillStyle=g;x.fillRect(0,0,n,n)}
 x.filter='blur(1px)';x.lineCap='round';
 const vein=(px,py,a,w,len)=>{x.strokeStyle=`rgba(210,213,219,${a})`;x.lineWidth=w;x.beginPath();x.moveTo(px,py);let ang=1.1+R()*.9;for(let k=0;k<len;k++){ang+=(R()-.5)*.7;const nx=px+Math.cos(ang)*9,ny=py+Math.sin(ang)*9;x.lineTo(nx,ny);px=nx;py=ny;if(R()<.06&&w>.6)vein(px,py,a*.7,w*.6,len*.4|0)}x.stroke()};
 for(let i=0;i<7;i++)vein(R()*n,R()*n*.3,.45+R()*.4,.9+R()*1.6,40+R()*40|0);
 for(let i=0;i<14;i++)vein(R()*n,R()*n,.2+R()*.2,.6,12+R()*20|0);
 x.filter='none';return c}
const MAT={c:{pbrMetallicRoughness:{baseColorFactor:[.85,.95,.93,.28],metallicFactor:0,roughnessFactor:.05},alphaMode:'BLEND',doubleSided:true},
 gb:{tex:tuglaTex,t:19,pbrMetallicRoughness:{baseColorFactor:[1,1,1,1],metallicFactor:0,roughnessFactor:.06},alphaMode:'BLEND',doubleSided:true,ext:{KHR_materials_transmission:{transmissionFactor:.88},KHR_materials_ior:{ior:1.5},KHR_materials_volume:{thicknessFactor:2,attenuationDistance:70,attenuationColor:[.86,.97,.94]}}},
 ayna:{pbrMetallicRoughness:{baseColorFactor:[.97,.97,.98,1],metallicFactor:1,roughnessFactor:.04}},
 satin:{pbrMetallicRoughness:{baseColorFactor:[.8,.81,.83,1],metallicFactor:1,roughnessFactor:.42}},
 celik:{tex:fircaTex,normal:1,t:30,pbrMetallicRoughness:{baseColorFactor:[.66,.67,.69,1],metallicFactor:1,roughnessFactor:.3}},
 galv:{pbrMetallicRoughness:{baseColorFactor:[.82,.83,.85,1],metallicFactor:1,roughnessFactor:.32}},
 sm:{pbrMetallicRoughness:{baseColorFactor:[.03,.03,.03,1],metallicFactor:.7,roughnessFactor:.45}},
 mermer:{tex:mermerTex,t:62,pbrMetallicRoughness:{baseColorFactor:[1,1,1,1],metallicFactor:0,roughnessFactor:.2}},
 ahsap:{pbrMetallicRoughness:{baseColorFactor:[.40,.24,.12,1],metallicFactor:0,roughnessFactor:.6}},
 serit:{tex:seritTex,t:20,pbrMetallicRoughness:{baseColorFactor:[1,1,1,1],metallicFactor:0,roughnessFactor:.6}},
 rovena:{pbrMetallicRoughness:{baseColorFactor:[.33,.048,.03,1],metallicFactor:0,roughnessFactor:1}},
 ceviz:{pbrMetallicRoughness:{baseColorFactor:[.21,.105,.05,1],metallicFactor:0,roughnessFactor:.55}},
 koyuAhsap:{pbrMetallicRoughness:{baseColorFactor:[.04,.025,.018,1],metallicFactor:0,roughnessFactor:.6}},
 kadife:{pbrMetallicRoughness:{baseColorFactor:[.45,.12,.07,1],metallicFactor:0,roughnessFactor:.85}},
 isik:{pbrMetallicRoughness:{baseColorFactor:[1,.85,.6,1],metallicFactor:0,roughnessFactor:1},emissiveFactor:[1,.72,.4]}};
const lin=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)};
const KOK=((document.currentScript||{}).src||'https://baranb.github.io/aurelya-evinde-gor/odanda.js').replace(/[^/]*$/,'');
// cam tugla kutusunu tek tek tuglalara bol (19 cm, aralarinda ince derz boslugu)
function gbBol(L){const out=[],B=19,gap=.5;for(const q of L){const[x,y,z,g,h,d]=q;
 const n9=q[9]||[];const nx=n9[0]||Math.max(1,Math.round(g/B)),ny=n9[1]||Math.max(1,Math.round(h/B)),nz=n9[2]||Math.max(1,Math.round(d/B));const sx=g/nx,sy=h/ny,sz=d/nz;
 for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)for(let k=0;k<nz;k++)out.push([x-g/2+sx*(i+.5),y+sy*j+gap/2,z-d/2+sz*(k+.5),sx-gap,sy-gap,sz-gap,'gb'])}return out}
async function glb(o){if(o.dosya)return KOK+o.dosya;const EXT=new Set();const k=((o.desen==='renkli'||o.desen==='karisik')?8:4),tile=(o.tile||2.5)*k,tileH=(o.tileH||o.tile||2.5)*k;
 const keys=[...new Set(o.parca.map(p=>p[6]))];const acc=[],views=[],chunks=[];let off=0;
 const add=(buf)=>{views.push({buffer:0,byteOffset:off,byteLength:buf.byteLength});chunks.push(buf);const pad=(4-buf.byteLength%4)%4;if(pad)chunks.push(new ArrayBuffer(pad));off+=buf.byteLength+pad;return views.length-1};
 const prims=[],mats=[],images=[],textures=[];const addTex=async c=>{images.push({bufferView:add(await png(c)),mimeType:'image/png'});textures.push({source:images.length-1,sampler:0});return textures.length-1};
 const pushG=(g,mat)=>{mats.push(mat);let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];for(let i=0;i<g.P.length;i+=3)for(let q=0;q<3;q++){mn[q]=Math.min(mn[q],g.P[i+q]);mx[q]=Math.max(mx[q],g.P[i+q])}
  const a0=acc.length;acc.push({bufferView:add(new Uint16Array(g.I).buffer),componentType:5123,count:g.I.length,type:'SCALAR'},{bufferView:add(new Float32Array(g.P).buffer),componentType:5126,count:g.P.length/3,type:'VEC3',min:mn,max:mx},
   {bufferView:add(new Float32Array(g.N).buffer),componentType:5126,count:g.N.length/3,type:'VEC3'},{bufferView:add(new Float32Array(g.T).buffer),componentType:5126,count:g.T.length/2,type:'VEC2'});
  prims.push({attributes:{POSITION:a0+1,NORMAL:a0+2,TEXCOORD_0:a0+3},indices:a0,material:mats.length-1})};
 for(const key of keys){const parts=o.parca.filter(p=>p[6]===key);let g,mat;
  if(key==='m'||key.startsWith('m:')){g=geo(parts,tile,tileH);const t=tex(key==='m'?o:Object.assign({},o,{renk:key.slice(2)}));const a=await addTex(t[0]),b=await addTex(t[1]),c=await addTex(t[2]);
   mat={name:'mozaik'+(key==='m'?'':'-'+key.slice(2)),pbrMetallicRoughness:{baseColorTexture:{index:a},metallicRoughnessTexture:{index:c},metallicFactor:0,roughnessFactor:1},normalTexture:{index:b}}}
  else if(key==='minder'||key==='minderb'){g=geoYuv(parts,13);const p=parts[0],hw=p[3]/200,hd=p[5]/200,yc=(p[1]+p[4]/2)/100,hh=p[4]/200,cx=p[0]/100,cz=p[2]/100;
   for(let q=0;q<g.P.length;q+=3){const ty=(g.P[q+1]-yc)/hh;if(ty<=0)continue;const fx=Math.max(0,1-Math.abs((g.P[q]-cx)/hw)**2.5),fz=Math.max(0,1-Math.abs((g.P[q+2]-cz)/hd)**2.5);g.P[q+1]+=p[9]/100*fx*fz*ty*ty}
   const r=o.kumas||[236,233,226];if(key==='minderb'){const bt=bukletTex(),tn=await addTex(bt[0]),ta=await addTex(bt[1]);mat={name:key,pbrMetallicRoughness:{baseColorFactor:[...r.map(lin),1],baseColorTexture:{index:ta},metallicFactor:0,roughnessFactor:1},normalTexture:{index:tn,scale:1.2},occlusionTexture:{index:ta,strength:.7},extensions:{KHR_materials_sheen:{sheenColorFactor:r.map(v=>Math.min(1,lin(v)*.8+.2)),sheenRoughnessFactor:.7}}}}
   else mat={name:key,pbrMetallicRoughness:{baseColorFactor:[...r.map(v=>lin(v)*.85),1],metallicFactor:0,roughnessFactor:.75},extensions:{KHR_materials_sheen:{sheenColorFactor:r.map(v=>Math.min(1,lin(v)*1.6+.12)),sheenRoughnessFactor:.35}}};EXT.add('KHR_materials_sheen')}
  else if(key==='kurk'){const r=o.kumas||[236,233,226];const hs=(x,y,z)=>{const v=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return v-Math.floor(v)};
   const mk=()=>{g=geoYuv(parts,9,22);for(let q=0;q<g.P.length;q+=3){const k=hs(Math.round(g.P[q]*300),Math.round(g.P[q+1]*300),Math.round(g.P[q+2]*300)),d=(k*k)*.012;g.P[q]+=g.N[q]*d;g.P[q+1]+=g.N[q+1]*d;g.P[q+2]+=g.N[q+2]*d}return g};
   g=mk();const bt=bukletTex(),tn=await addTex(bt[0]),ta=await addTex(bt[1]);
   mat={name:key,pbrMetallicRoughness:{baseColorFactor:[...r.map(v=>lin(v)*.82),1],baseColorTexture:{index:ta},metallicFactor:0,roughnessFactor:1},normalTexture:{index:tn,scale:1.4},occlusionTexture:{index:ta,strength:.8},extensions:{KHR_materials_sheen:{sheenColorFactor:r.map(v=>Math.min(1,lin(v)*.8+.2)),sheenRoughnessFactor:.8}}};EXT.add('KHR_materials_sheen');
   const ft=furTex(),fi=await addTex(ft);g.shells=[];const L=14;
   for(let l=1;l<=L;l++){const f=l/L,off=f*.045,sg={P:g.P.map((v,i)=>v+g.N[i]*off+(i%3===1?-.03*f*f:0)),N:g.N.slice(),T:g.T.map(t=>t*.55),I:g.I.slice()};const sh=.7+.3*f;
    g.shells.push([sg,{name:'kurk'+l,alphaMode:'MASK',alphaCutoff:.12+.8*f,doubleSided:true,pbrMetallicRoughness:{baseColorFactor:[...r.map(v=>lin(v)*sh),1],baseColorTexture:{index:fi},metallicFactor:0,roughnessFactor:1},extensions:{KHR_materials_sheen:{sheenColorFactor:r.map(v=>Math.min(1,lin(v)*.8+.2)),sheenRoughnessFactor:.8}}}])}}
  else if(key==='kumas'||key==='kemer'){g=key==='kemer'?geoKemer(parts,13):(parts.some(p=>p[8])?geoYuv:geo)(parts,13);const r=o.kumas||[236,233,226];
   if(key==='kumas')for(const p of parts)if(p[9]){const hw=p[3]/200,hd=p[5]/200,yc=(p[1]+p[4]/2)/100,cx=p[0]/100,cz=p[2]/100;for(let q=0;q<g.P.length;q+=3)if(g.P[q+1]>yc){const fx=Math.max(0,1-((g.P[q]-cx)/hw)**2),fz=Math.max(0,1-((g.P[q+2]-cz)/hd)**2);g.P[q+1]+=p[9]/100*fx*fz*Math.min(1,(g.P[q+1]-yc)/(p[4]/200))}}
   const bt=bukletTex(),tn=await addTex(bt[0]),ta=await addTex(bt[1]);
   mat={name:key,pbrMetallicRoughness:{baseColorFactor:[...r.map(lin),1],baseColorTexture:{index:ta},metallicFactor:0,roughnessFactor:1},normalTexture:{index:tn,scale:.75},occlusionTexture:{index:ta,strength:.5},
    extensions:{KHR_materials_sheen:{sheenColorFactor:r.map(v=>Math.min(1,lin(v)*.6+.25)),sheenRoughnessFactor:.6}}};EXT.add('KHR_materials_sheen')}
  else{const M=MAT[key];const pp=key==='gb'?gbBol(parts):parts;g=(pp.some(p=>p[8])?geoYuv:geo)(pp,M.t||100);mat=JSON.parse(JSON.stringify(Object.assign({},M,{tex:undefined,t:undefined,ext:undefined})));if(M.ext){mat.extensions=M.ext;Object.keys(M.ext).forEach(e=>EXT.add(e))}mat.name=key;if(M.tex){const ti=await addTex(M.tex());if(M.normal){mat.normalTexture={index:ti,scale:.12};delete mat.normal}else mat.pbrMetallicRoughness.baseColorTexture={index:ti}}}
  pushG(g,mat);if(g.shells)for(const[sg,sm]of g.shells)pushG(sg,sm)}
 const j={asset:{version:'2.0'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0,name:o.ad}],meshes:[{primitives:prims}],materials:mats,
  samplers:[{magFilter:9729,minFilter:9987,wrapS:10497,wrapT:10497}],accessors:acc,bufferViews:views,buffers:[{byteLength:off}]};
 if(images.length){j.images=images;j.textures=textures}
 if(EXT.size)j.extensionsUsed=[...EXT];
 let js=new TextEncoder().encode(JSON.stringify(j));const jp=(4-js.length%4)%4;js=new Uint8Array([...js,...Array(jp).fill(32)]);
 const bin=new Uint8Array(off);let p=0;for(const c of chunks){bin.set(new Uint8Array(c),p);p+=c.byteLength}
 const total=28+js.length+bin.length,out=new Uint8Array(total),dv=new DataView(out.buffer);
 dv.setUint32(0,0x46546C67,true);dv.setUint32(4,2,true);dv.setUint32(8,total,true);dv.setUint32(12,js.length,true);dv.setUint32(16,0x4E4F534A,true);out.set(js,20);
 dv.setUint32(20+js.length,bin.length,true);dv.setUint32(24+js.length,0x004E4942,true);out.set(bin,28+js.length);
 return URL.createObjectURL(new Blob([out],{type:'model/gltf-binary'}))}


ekle('avera','Avera Ayna Paslanmaz Yan Sehpa','31,5 \u00d7 31,5 \u00d7 31,5 cm',[[0,0,0,31.5,31.5,31.5,'ayna']],'beyaz');
ekle('avera-monolith','Avera Monolith Ayna Paslanmaz Yan Sehpa','30 \u00d7 30 \u00d7 60 cm',[[0,0,0,30,60,30,'ayna']],'beyaz');
ekle('specula','Specula Ayna Paslanmaz Orta Sehpa','100 \u00d7 100 \u00d7 30 cm',[[0,0,0,100,30,100,'ayna']],'beyaz');
ekle('tita','Tita Galvaniz Yan Sehpa','40 \u00d7 40 \u00d7 40 cm',[[0,0,0,40,40,40,'galv']],'beyaz');
ekle('tita-monolith','Tita Monolith Galvaniz Yan Sehpa','30 \u00d7 30 \u00d7 60 cm',[[0,0,0,30,60,30,'galv']],'beyaz');
ekle('ferra','Ferra Siyah Metal Yan Sehpa','30 \u00d7 30 \u00d7 70 cm',[[0,69,0,30,1,30,'sm'],[0,0,0,30,1,30,'sm'],[-14.5,1,0,1,68,30,'sm']],'siyah');
ekle('lucenta-cam-tugla-orta-sehpa','Lucenta Cam Tu\u011fla Orta Sehpa','95 \u00d7 57 \u00d7 46 cm',[[0,38,0,95,8,57,'gb'],[0,0,0,57,38,38,'gb']],'beyaz');
const vet=(L)=>[[0,38,0,L,8,38,'gb',0,0,[L/19,1,2]],...[-1,1].map(sx=>[sx*(L/4),0,0,8,38,19,'gb',0,0,[1,2,1]])];
ekle('vetria','Vetria Cam Tu\u011fla Orta Sehpa','57 \u00d7 38 \u00d7 46 cm',vet(57),'beyaz');
ekle('vetria-mini','Vetria Mini Cam Tu\u011fla Yan Sehpa','38 \u00d7 38 \u00d7 46 cm',vet(38),'beyaz');
ekle('stela','Stela Cam Tu\u011fla Yan Sehpa','27 \u00d7 27 \u00d7 59 cm',[[0,0,0,27,56,27,'gb'],[0,56,0,28,3,28,'ahsap']],'beyaz');
ekle('pela','Pela Ah\u015fap Tablal\u0131 Cam Tu\u011fla Yan Sehpa','27 \u00d7 27 \u00d7 40 cm',[[0,0,0,27,37,27,'gb',0,0,[2,2,2]],[0,37,0,29,3,29,'ahsap']],'beyaz');
ekle('gemina','Gemina Cam Tu\u011fla Kaide / Stand','57 \u00d7 38 \u00d7 82 cm',[[0,0,0,57,8,38,'gb',0,0,[3,1,2]],[-14,8,0,8,66,19,'gb',0,0,[1,4,1]],[14,8,0,8,66,19,'gb',0,0,[1,4,1]],[0,74,0,57,8,38,'gb',0,0,[3,1,2]]],'beyaz');
{const isikli=(G,H,D)=>[[0,H-2,0,G,2,D,'ahsap'],[0,0,0,G,2,D,'ahsap'],[-(G/2-1),2,0,2,H-4,D,'ahsap'],[G/2-1,2,0,2,H-4,D,'ahsap'],[0,2,0,G-4,H-4,8,'gb'],[0,4,-D/2+3,G-8,H-8,1,'isik']];
ekle('nitena','Nitena Ayd\u0131nlatmal\u0131 Cam Tu\u011fla Yan Sehpa','40 \u00d7 20 \u00d7 40 cm',isikli(40,40,20),'beyaz')}
ekle('celsia','Celsia Ayd\u0131nlatmal\u0131 Cam Tu\u011fla Sehpa','27 \u00d7 27 \u00d7 70 cm',[[0,0,0,27,8,27,'ahsap'],[0,66,0,27,4,27,'ahsap'],[-12.25,8,0,2.5,58,27,'ahsap'],[12.25,8,0,2.5,58,27,'ahsap'],[0,8,0,22,58,22,'gb',0,0,[1,2,1]],[0,14,0,8,46,8,'isik']],'beyaz');
{const a=Math.atan2(13.5,37)*180/Math.PI,L=Math.hypot(13.5,37);ekle('wexa-black','Wexa Black Siyah Metal Yan Sehpa \u2013 W Form','54 \u00d7 40 \u00d7 37 cm',[-20.25,-6.75,6.75,20.25].map((x,i)=>[x,18.5-L/2,0,1,L,40,'sm',i%2?-a:a]),'siyah');P['wexa-black'].boyut=[54,40,37];P['wexa-black'].uret=(G,D,Y)=>{const a=Math.atan2(G/4,Y)*180/Math.PI,L=Math.hypot(G/4,Y);return[-3,-1,1,3].map((f,i)=>[f*G/8,Y/2-L/2,0,1,L,D,'sm',i%2?-a:a])}}
ekle('litha','Litha Mermer ve Paslanmaz Yan Sehpa','30 \u00d7 30 \u00d7 60 cm',[[0,59.5,0,30,.5,30,'galv'],[14.75,0,0,.5,59.5,30,'galv'],[6.6,0,0,15.8,59.5,2.5,'mermer']],'beyaz');
ekle('altiora','Altiora Cam \u00dcst Paslanmaz Dresuar','110 \u00d7 40 \u00d7 91 cm',[[0,90,0,110,.8,40,'c'],[-40,0,0,30,90,30,'ayna'],[40,0,0,30,90,30,'ayna']],'beyaz');
ekle('pura-dresuar','Pura Beyaz Seramik Karo Dresuar','100 \u00d7 50 \u00d7 100 cm',[[0,92,0,100,8,50,'m'],[0,0,0,40,92,40,'m']],'beyaz',{tile:10});
ekle('pura-dresuar-1','Pura Siyah Seramik Karo Dresuar','100 \u00d7 50 \u00d7 100 cm',[[0,92,0,100,8,50,'m'],[0,0,0,40,92,40,'m']],'siyah',{tile:10});
ekle('caissa','Caissa Ah\u015fap Yan Sehpa','38 \u00d7 38 \u00d7 50 cm',[[0,0,0,38,50,38,'serit']],'beyaz');
ekle('cotta','Cotta Bordo Seramik Orta Sehpa','120 \u00d7 90 \u00d7 37,5 cm',[[0,0,0,120,37.5,90,'m']],'bordo',{tile:20,tileH:10});

// Rovena kadife berjer: haz\u0131r model dosyas\u0131 (76 \u00d7 84 \u00d7 74 cm)
ekle('rovena','Rovena Kadife Berjer','76 \u00d7 84 \u00d7 74 cm',[],'beyaz',{dosya:'rovena.glb'});

// Kumas kemer puflar (buklet, ici satine celik / ayna)
const kemer=(W,D,H,ic)=>{const t=6,iw=W-2*t,ih=H-t;return[[0,0,0,W,H,D,'kemer',t,9],
 ...(ic==='ayna'?[[0,0,D/2-1.2,iw,ih,.4,'ayna'],[0,0,-(D/2-1.2),iw,ih,.4,'ayna']]
  :[[-(iw/2-.2),0,0,.4,ih,D-3,'celik'],[iw/2-.2,0,0,.4,ih,D-3,'celik'],[0,15,0,iw,.4,D-3,'celik']])]};
ekle('ciela','Ciela Aynal\u0131 Pelu\u015f Orta Sehpa','100 \u00d7 100 \u00d7 30 cm',[[0,0,42.5,100,30,15,'kurk',0,7,0],[0,0,-42.5,100,30,15,'kurk',0,7,0],[42.5,0,0,15,30,99,'kurk',0,7,0],[-42.5,0,0,15,30,99,'kurk',0,7,0],[0,0,0,71,23,71,'ayna']],'beyaz',{kumas:[236,230,218]});
ekle('hylora','Hylora Puf','38 \u00d7 38 \u00d7 45 cm',kemer(38,38,45),'beyaz',{kumas:[196,150,30]});
ekle('aluna','Aluna Puf','38 \u00d7 38 \u00d7 45 cm',kemer(38,38,45),'beyaz',{kumas:[234,230,220]});
ekle('svelta','Svelta Siyah Puf','38 \u00d7 38 \u00d7 45 cm',kemer(38,38,45),'beyaz',{kumas:[30,30,32]});
ekle('aluna-portia','Aluna Portia Buklet ve Aynal\u0131 Uzun Puf','100 \u00d7 38 \u00d7 45 cm',kemer(100,38,45,'ayna'),'beyaz',{kumas:[234,230,220]});
// Siena: ceviz \u00e7er\u00e7eve, \u00f6nde ve arkada 3 \u00d7 3 cam tu\u011fla, i\u00e7i amber \u0131\u015f\u0131kl\u0131: haz\u0131r model dosyas\u0131
ekle('siena','Siena Cam Tu\u011fla ve Ah\u015fap Yan Sehpa','62 \u00d7 20 \u00d7 62 cm',[],'beyaz',{dosya:'siena.glb?v=2'});

// Yeni setler (27 Ara 2026)
const renkli=(k,g,d,y,x,r)=>[[x,0,0,g,y,d,'m:'+r]];
{const vr=()=>{const e=document.querySelector('.variant-types.selected-circle');return /bordo/i.test(e?e.textContent:'')?'b':'m'};
 const RK={m:['mint','kum','beyaz'],b:['bordo','pembe','kum']};
 ekle('tessa-uclu-set','Tessa \u00dc\u00e7l\u00fc Set','31,5 \u00d7 31,5 cm \u00b7 45 / 39 / 31,5 cm',[],'mint',{set:1});
 Object.defineProperty(P['tessa-uclu-set'],'parca',{get:()=>{const r=RK[vr()];return[...renkli(0,31.5,31.5,45,-36.5,r[0]),...renkli(0,31.5,31.5,39,0,r[1]),...renkli(0,31.5,31.5,31.5,36.5,r[2])]},enumerable:true,configurable:true});
 ekle('columa-uclu-set','Columa \u00dc\u00e7l\u00fc Set','26 \u00d7 26 cm \u00b7 80 / 60 / 45 cm',[],'mint',{set:1});
 Object.defineProperty(P['columa-uclu-set'],'parca',{get:()=>{const r=RK[vr()];return[...renkli(0,26,26,80,-33,r[0]),...renkli(0,26,26,60,0,r[1]),...renkli(0,26,26,45,33,r[2])]},enumerable:true,configurable:true});
 for(const k of['tessa-uclu-set','columa-uclu-set'])Object.defineProperty(P[k],'renk',{get:()=>RK[vr()][0],enumerable:true,configurable:true})}
// Alcova mozaik komodin (2 Oca 2027): iki boy x 5 renk, on yuzde acik nis; nis ici beyaz (Kar Beyazi'nda mint)
{const sec=()=>[...document.querySelectorAll('.variant-types.selected-circle')].map(e=>e.textContent.trim().toLocaleLowerCase('tr'));
 const mini=()=>sec().some(t=>/mini/.test(t));
 const renk=()=>{const t=sec().join(' ');return /bordo/.test(t)?'kremit':/pembe/.test(t)?'pembe':/kum/.test(t)?'kum':/beyaz/.test(t)?'beyaz':'mint'};
 const alc=(W,D,H,fs,ft,bk,dis,ic)=>{const nw=W-2*fs,nh=H-2*ft,nd=D-bk,zc=bk/2,L=.3;
  return[[0,0,0,W,ft,D,'m:'+dis],[0,H-ft,0,W,ft,D,'m:'+dis],[-(W-fs)/2,ft,0,fs,nh,D,'m:'+dis],[(W-fs)/2,ft,0,fs,nh,D,'m:'+dis],[0,ft,-(D-bk)/2,nw,nh,bk,'m:'+dis],
   [0,ft,zc,nw,L,nd,'m:'+ic],[0,H-ft-L,zc,nw,L,nd,'m:'+ic],[-(nw-L)/2,ft+L,zc,L,nh-2*L,nd,'m:'+ic],[(nw-L)/2,ft+L,zc,L,nh-2*L,nd,'m:'+ic],[0,ft+L,-(D/2)+bk+L/2,nw-2*L,nh-2*L,L,'m:'+ic]]};
 ekle('alcova','Alcova Mozaik Komodin','47,7 \u00d7 39,75 \u00d7 47,7 cm',[],'mint',{tile:2.65});
 const o=P['alcova'];
 Object.defineProperty(o,'parca',{get:()=>{const d=renk(),i=d==='beyaz'?'mint':'beyaz';return mini()?alc(37.1,29.15,37.1,5.3,7.95,3,d,i):alc(47.7,39.75,47.7,5.3,7.95,3,d,i)},enumerable:true,configurable:true});
 Object.defineProperty(o,'olcu',{get:()=>mini()?'Alcova Mini \u00b7 37,1 \u00d7 29,15 \u00d7 37,1 cm':'Alcova \u00b7 47,7 \u00d7 39,75 \u00d7 47,7 cm',enumerable:true,configurable:true});
 Object.defineProperty(o,'renk',{get:renk,enumerable:true,configurable:true})}
ekle('argenta-uclu-set','Argenta \u00dc\u00e7l\u00fc Set','30 \u00d7 30 cm \u00b7 31 / 39 / 45 cm',[[-35,0,0,30,31,30,'satin'],[0,0,0,30,39,30,'satin'],[35,0,0,30,45,30,'satin']],'beyaz',{set:1});
// Set d\u00fczenleri: birle\u015fik (yan yana k\u00fcmelenmi\u015f), ayr\u0131k (aral\u0131kl\u0131) ya da tek par\u00e7a
const duzen=(o,m)=>{const P0=o.parca;if(m==='ayrik')return P0;
 if(typeof m==='number'){const p=P0[m].slice();p[0]=0;p[2]=0;return[p]}
 const s=P0.map((p,i)=>i).sort((a,b)=>P0[b][4]-P0[a][4]),g=.5;const out=[];
 const w=Math.max(...P0.map(p=>p[3])),d=Math.max(...P0.map(p=>p[5]));
 const yer=[[-w/2-g,-d/2-g],[w/2+g,-d/2-g],[0,d/2+g]];
 s.forEach((i,j)=>{const p=P0[i].slice();p[0]=yer[j][0];p[2]=yer[j][1];out.push(p)});return out};
const slug=()=>decodeURIComponent(location.pathname.replace(/^\/+|\/+$/g,''));
// iPhone Quick Look ayni dosya adini (model.usdz) onbellekte tutup onceki urunu gosteriyordu: her acilista benzersiz ad ver
{const sa=HTMLAnchorElement.prototype.setAttribute;HTMLAnchorElement.prototype.setAttribute=function(a,v){if(a==='download'&&v==='model.usdz')v=(slug()||'aurelya')+'-'+Date.now()+'.usdz';return sa.call(this,a,v)}}
let mvYuk=null;const mvYukle=()=>mvYuk||(mvYuk=new Promise((ok,no)=>{if(customElements.get('model-viewer'))return ok();const sc=document.createElement('script');sc.type='module';sc.src='https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js';sc.onload=()=>customElements.whenDefined('model-viewer').then(ok);sc.onerror=no;document.head.appendChild(sc)}));
const css=`.aur3d-btn{width:100%;margin-top:10px;padding:14px 16px;border:1px solid #1d1b18;background:#fff;color:#1d1b18;font:600 14px/1 inherit;letter-spacing:.06em;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px}
.aur3d-btn:hover{background:#1d1b18;color:#fff}
.aur3d-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(20,18,16,.55);display:flex;align-items:center;justify-content:center}
.aur3d-box{position:relative;width:min(760px,94vw);height:min(720px,88vh);background:#f7f4ee;border-radius:16px;overflow:hidden;display:flex;flex-direction:column;font-family:inherit}
.aur3d-hd{padding:14px 52px 6px 18px;color:#1d1b18}.aur3d-hd b{display:block;font-size:17px;font-weight:600}.aur3d-hd span{font-size:13px;color:#77716a}
.aur3d-x{position:absolute;top:10px;right:12px;width:36px;height:36px;border:0;border-radius:50%;background:#fff;font-size:20px;cursor:pointer;color:#1d1b18}
.aur3d-box model-viewer{flex:1;width:100%;background:radial-gradient(#fff,#ece7de)}
.aur3d-ar{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);background:#1d1b18;color:#fff;border:0;border-radius:999px;padding:14px 22px;font-size:15px;font-weight:600}
.aur3d-dz{display:flex;flex-wrap:wrap;gap:6px;padding:4px 18px 8px}.aur3d-dz button{border:1px solid #cfc8bc;background:#fff;color:#1d1b18;border-radius:999px;padding:7px 12px;font:500 13px/1 inherit;cursor:pointer}.aur3d-dz button[aria-pressed=true]{background:#1d1b18;color:#fff;border-color:#1d1b18}
.aur3d-ar2{position:static;transform:none;align-self:center;margin:10px auto 0}
.aur3d-yol{margin:10px 14px 0;padding:12px 14px;border-radius:12px;background:#1d1b18;color:#fff;font-size:14px;line-height:1.4;display:flex;flex-direction:column;gap:8px;text-align:left}.aur3d-yol button{align-self:flex-start;border:0;border-radius:999px;background:#fff;color:#1d1b18;padding:9px 16px;font:600 14px/1 inherit;cursor:pointer}
.aur3d-not{font-size:12px;color:#77716a;text-align:center;padding:8px 14px 12px;margin:0}`;
function ac(k){const o=P[k];const ov=document.createElement('div');ov.className='aur3d-ov';
 ov.innerHTML='<div class="aur3d-box"><button class="aur3d-x" aria-label="Kapat">\u00d7</button><div class="aur3d-hd"><b></b><span></span></div><model-viewer camera-controls touch-action="pan-y" shadow-intensity="1" shadow-softness=".8" exposure="1.05" environment-image="neutral" ar ar-modes="webxr scene-viewer quick-look" ar-scale="fixed" ar-placement="floor" auto-rotate auto-rotate-delay="1500" rotation-per-second="12deg"><button slot="ar-button" class="aur3d-ar">\ud83d\udcf1 Odanda g\u00f6r</button></model-viewer><p class="aur3d-not">\u00c7evirmek i\u00e7in s\u00fcr\u00fckle. Telefonda "Odanda g\u00f6r"e bas\u0131p kameray\u0131 yere tutarsan \u00fcr\u00fcn ger\u00e7ek \u00f6l\u00e7\u00fcs\u00fcyle odana yerle\u015fir.</p></div>';
 ov.querySelector('b').textContent=o.ad;ov.querySelector('span').textContent='\u00d6l\u00e7\u00fcler: '+o.olcu;const mv=ov.querySelector('model-viewer');mv.alt=o.ad+' 3D modeli';
 const kapat=()=>{ov.remove();document.documentElement.style.overflow=''};ov.querySelector('.aur3d-x').onclick=kapat;ov.onclick=e=>{if(e.target===ov)kapat()};
 document.body.appendChild(ov);document.documentElement.style.overflow='hidden';
 let url='';const yukle=m=>mvYukle().then(()=>glb(o.set?Object.assign({},o,{parca:duzen(o,m)}):o)).then(u=>{if(url&&url.startsWith('blob:'))URL.revokeObjectURL(url);url=u;mv.src=u}).catch(()=>{});
 if(o.set){const dz=document.createElement('div');dz.className='aur3d-dz';const sec=[['birlesik','Birle\u015fik'],['ayrik','Ayr\u0131k']].concat(o.parca.map((p,i)=>[i,(String(p[4]).replace('.',','))+' cm tek']));
  dz.innerHTML=sec.map((x,i)=>'<button type="button" data-i="'+i+'" aria-pressed="'+(i===0)+'">'+x[1]+'</button>').join('');
  dz.onclick=e=>{const b=e.target.closest('button');if(!b)return;dz.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));yukle(sec[+b.dataset.i][0])};
  ov.querySelector('.aur3d-hd').after(dz);ov.querySelector('.aur3d-not').textContent='Birle\u015fik ya da ayr\u0131k g\u00f6r\u00fcn\u00fcm\u00fc se\u00e7; bir par\u00e7ay\u0131 ayr\u0131 bir yere koymak i\u00e7in o par\u00e7ay\u0131 tek se\u00e7ip odana yerle\u015ftir.'}
 yukle('birlesik');
 if(UYG){mv.removeAttribute('ar');const sb=mv.querySelector('[slot=ar-button]');if(sb)sb.remove();mv.addEventListener('load',()=>{if(ov.querySelector('.aur3d-ar2'))return;
  const b=document.createElement('button');b.type='button';b.className='aur3d-ar aur3d-ar2';b.textContent='\ud83d\udcf1 Odanda g\u00f6r';
  b.onclick=()=>{const hedef=location.origin+location.pathname+location.search+'#odanda';
   if(/android/i.test(navigator.userAgent)){location.href='intent://'+location.host+location.pathname+location.search+'#odanda#Intent;scheme=https;S.browser_fallback_url='+encodeURIComponent(hedef)+';end';return}
   let k=ov.querySelector('.aur3d-yol');if(!k){k=document.createElement('div');k.className='aur3d-yol';
    k.innerHTML='<b>Instagram i\u00e7inde kamera a\u00e7\u0131lam\u0131yor</b><span>Sa\u011f \u00fcstteki <b>\u2022\u2022\u2022</b> men\u00fcs\u00fcne bas, <b>"Harici taray\u0131c\u0131da a\u00e7"</b> (ya da "Safari\'de a\u00e7") se\u00e7. Sayfa Safari\'de a\u00e7\u0131l\u0131nca 3D pencere kendili\u011finden gelir, oradan "Odanda g\u00f6r"e bas.</span><button type="button">Linki kopyala</button>';
    k.querySelector('button').onclick=()=>{const t=k.querySelector('button');const ok=()=>{t.textContent='Kopyaland\u0131 \u2014 Safari\'ye yap\u0131\u015ft\u0131r'};
     if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(hedef).then(ok,()=>{prompt('Linki kopyala:',hedef)});else prompt('Linki kopyala:',hedef)};
    b.replaceWith(k);ov.querySelector('.aur3d-not').textContent=''}
   try{location.href='x-safari-'+hedef}catch(_){}};
  mv.after(b);ov.querySelector('.aur3d-not').textContent='Odana yerle\u015ftirmek i\u00e7in "Odanda g\u00f6r"e bas: sayfa telefonunun taray\u0131c\u0131s\u0131nda a\u00e7\u0131l\u0131r.'})}}
const UYG=/Instagram|FBAN|FBAV|FB_IAB|FBIOS|musical_ly|BytedanceWebview|TikTok|Line\//i.test(navigator.userAgent);
function tak(){const k=slug();const var_=document.querySelector('.aur3d-btn');if(var_&&var_.dataset.k!==k)var_.remove();if(!P[k]||document.querySelector('.aur3d-btn'))return;
 const box=document.querySelector('.product-detail-page-buy-box')||document.querySelector('.add-to-cart')?.parentElement;if(!box)return;
 const b=document.createElement('button');b.type='button';b.className='aur3d-btn';b.dataset.k=k;b.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/></svg>3D G\u00d6R \u00b7 ODANDA G\u00d6R';
 b.onclick=()=>ac(k);box.insertAdjacentElement('afterend',b);
 if(location.hash==='#odanda'&&!UYG){history.replaceState(null,'',location.pathname+location.search);ac(k)}}
// ---------- Kendin tasarla ----------
const KT_WA='905536299523';
const KT_RENK={beyaz:'Beyaz',siyah:'Siyah',kum:'Kum beji',tera:'Tera',hardal:'Hardal',sari:'Sar\u0131',turuncu:'Turuncu',kirmizi:'K\u0131rm\u0131z\u0131',kremit:'Kremit',bordo:'Bordo',pembe:'Pembe',lila:'Lila',mint:'Mint',yesil:'Ye\u015fil',turkuaz:'Turkuaz',koyuturkuaz:'Koyu turkuaz',petrol:'Petrol',mavi:'Mavi',kahve:'Kahverengi',cikolata:'\u00c7ikolata',strata:'Turuncu',kremit:'Kremit'};const KT_FIYAT=false;
const KT_SEKIL={
 kup:{ad:'K\u00fcp / Yan sehpa',g:40,d:40,y:45,f:(G,D,Y,t)=>kolon(G,D,Y)},
 blok:{ad:'Blok ayakl\u0131 sehpa / masa',g:90,d:45,y:40,f:(G,D,Y,t)=>{const pg=Math.max(t*2,Math.round(G*.55/t)*t),pd=Math.max(t*2,Math.round(D*.6/t)*t);return[[0,0,0,pg,Y-t,pd,'m'],[0,Y-t,0,G,t,D,'m']]}},
 rafli:{ad:'Rafl\u0131 orta sehpa',g:100,d:55,y:45,f:(G,D,Y,t)=>[[0,Y-t,0,G,t,D,'m'],[0,0,0,G,t,D,'m'],[-(G-t)/2,t,0,t,Y-2*t,D,'m'],[(G-t)/2,t,0,t,Y-2*t,D,'m']]},
 bench:{ad:'Bench',g:110,d:40,y:45,f:(G,D,Y,t)=>kopru(G,D,Y,t*2)},
 c:{ad:'C sehpa',g:45,d:35,y:55,f:(G,D,Y,t)=>[[0,Y-t,0,G,t,D,'m'],[0,0,0,G,t,D,'m'],[-(G-t)/2,t,0,t,Y-2*t,D,'m']]},
 dresuar:{ad:'Dresuar',g:91,d:44,y:91,f:(G,D,Y,t)=>{const lg=Math.max(t*2,Math.round(G*.165/t)*t),ld=Math.max(t*2,Math.round(D*.57/t)*t),x=Math.round(G*.126*10)/10;return[[-x,0,0,lg,Y-t,ld,'m'],[x,0,0,lg,Y-t,ld,'m'],[0,Y-t,0,G,t,D,'m']]}},
 tkolon:{ad:'Cam tu\u011fla yan sehpa',cam:1,g:2,d:2,y:2},
 tikili:{ad:'Cam tu\u011fla orta sehpa',cam:1,g:4,d:2,y:2},
 lucenta:{ad:'Lucenta \u00b7 cam tu\u011fla tablal\u0131 orta sehpa',cam:1,g:5,d:3,y:2,ustYok:1,tabla:8,f:(G,D,Y)=>[[0,Y,0,G,8,D,'gb'],[0,0,0,Math.max(19,G-38),Y,Math.max(19,D-19),'gb']]}};
const KT_MET={ayna:'Ayna paslanmaz',galv:'F\u0131r\u00e7alanm\u0131\u015f metal',sm:'Mat siyah metal',satin:'Satine paslanmaz'};const KT_METOK=['ayna','galv','sm','satin','c','mermer'];
const KT={metal:0,sekil:'kup',tile:2.5,renk:'beyaz',renk2:'siyah',desen:'duz',derz:'beyaz',G:40,D:40,Y:45,ust:'ceviz',isik:0,adim:0};
function ktParca(){const S=KT_SEKIL[KT.sekil];
 if(!S.cam)return S.f(KT.G,KT.D,KT.Y,5);
 const b=19,G=KT.G*b,D=KT.D*b,Y=KT.Y*b,ust=KT.ust==='yok'?[]:[[0,Y,0,G+4,3,D+4,KT.ust==='cam'?'c':'ceviz']];
 if(S.f)return S.f(G,D,Y);
 if(KT.sekil==='tkolon')return[[0,0,0,G,Y,D,'gb'],...ust];
 return[[-(G-b)/2,0,0,b,Y,D,'gb'],[(G-b)/2,0,0,b,Y,D,'gb'],...ust]}
function ktAlan(L){let a=0;for(const p of L){const[x,y,z,g,h,d]=p;let s=2*(g*h+d*h)+g*d;if(y>0)s+=g*d;
  if(L.some(q=>q!==p&&Math.abs(q[1]-(y+h))<.01))s-=g*d;a+=s}return a/1e4}
function ktFiyat(){const S=KT_SEKIL[KT.sekil];
 if(S.cam){const n=KT.sekil==='tkolon'?Math.max(KT.G*KT.Y,(2*KT.G+2*KT.D-4)*KT.Y):2*KT.D*KT.Y;
  const m=n*193*7+(KT.ust==='ceviz'?KT.G*KT.D*900:KT.ust==='cam'?KT.G*KT.D*500:0)+(KT.isik?2500:0);return{fiyat:Math.max(9900,Math.round(m/100)*100),detay:n+' cam tu\u011fla'}}
 const A=ktAlan(ktParca()),moz=KT.tile===5?2500:2300,c=A*1.15*moz+A*1.2*340+A*200+(2+2.5*A)*133.33+(A<.8?500:1000);
 return{fiyat:Math.max(6900,Math.round(c/.2233/100)*100),detay:A.toFixed(2).replace('.',',')+' m\u00b2 mozaik'}}
const ktTL=n=>n.toLocaleString('tr-TR')+' \u20ba';
function ktOzet(){const S=KT_SEKIL[KT.sekil];
 if(KT.metal){const v=n=>String(n).replace('.',','),ms=[...new Set(ktParca().map(p=>p[6]).filter(m=>KT_MET[m]))].map(m=>KT_MET[m]);return S.ad+' \u00b7 '+v(KT.G)+' \u00d7 '+v(KT.D)+' \u00d7 '+v(KT.Y)+' cm'+(ms.length?' \u00b7 '+ms.join(' / '):'')}
 if(S.cam&&S.ustYok)return S.ad+' \u00b7 '+(KT.G*19)+' \u00d7 '+(KT.D*19)+' \u00d7 '+(KT.Y*19+S.tabla)+' cm'+(KT.isik?' \u00b7 \u0131\u015f\u0131kl\u0131':'');
 if(S.cam)return S.ad+' \u00b7 '+(KT.G*19)+' \u00d7 '+(KT.D*19)+' \u00d7 '+(KT.Y*19+(KT.ust==='yok'?0:3))+' cm \u00b7 \u00fcst: '+({ceviz:'ceviz',cam:'cam',yok:'yok'})[KT.ust]+(KT.isik?' \u00b7 \u0131\u015f\u0131kl\u0131':'');
 const v=n=>String(n).replace('.',',');return S.ad+' \u00b7 '+v(KT.G)+' \u00d7 '+v(KT.D)+' \u00d7 '+v(KT.Y)+' cm \u00b7 '+String(KT.tile).replace('.',',')+'\u00d7'+String(KT.tile).replace('.',',')+' cm mozaik \u00b7 '+KT_RENK[KT.renk]+(['dama','serit','karisik'].includes(KT.desen)?' + '+KT_RENK[KT.renk2]:'')+(KT.desen!=='duz'?' \u00b7 '+({duz:'d\u00fcz',dama:'damal\u0131',serit:'\u00e7izgili',karisik:'kar\u0131\u015f\u0131k',renkli:'renkli'})[KT.desen]:'')+' \u00b7 derz '+KT.derz}
function ktUrun(o,k){let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];for(const q of o.parca){const[x,y,z,g,h,d]=q;mn=[Math.min(mn[0],x-g/2),Math.min(mn[1],y),Math.min(mn[2],z-d/2)];mx=[Math.max(mx[0],x+g/2),Math.max(mx[1],y+h),Math.max(mx[2],z+d/2)]}
 const[G0,D0,Y0]=o.boyut||[mx[0]-mn[0],mx[2]-mn[2],mx[1]-mn[1]],r1=v=>Math.round(v*10)/10;
 KT_SEKIL.urun={tile0:o.tile||2.5,ad:'Bu \u00fcr\u00fcn: '+o.ad.replace(/^Aurelya /,''),g:r1(G0),d:r1(D0),y:r1(Y0),f:o.uret||((G,D,Y)=>o.parca.map(q=>{const a=q.slice();a[0]=q[0]*G/G0;a[3]=q[3]*G/G0;a[1]=q[1]*Y/Y0;a[4]=q[4]*Y/Y0;a[2]=q[2]*D/D0;a[5]=q[5]*D/D0;return a}))};
 KT.sekil='urun';KT.G=r1(G0);KT.D=r1(D0);KT.Y=r1(Y0);KT.tile=o.tile||2.5;KT.tileH=o.tileH||0;KT.kumas=o.kumas;KT.renk=R[o.renk]?o.renk:'beyaz';
 if(o.desen==='satranc'){KT.desen='dama';KT.renk='beyaz';KT.renk2='siyah'}else KT.desen=o.desen==='renkli'?'renkli':'duz';
 if(!KT_RENK[KT.renk])KT_RENK[KT.renk]=LPAD[KT.renk]||KT.renk}
let ktT=null,ktUrl='';
function ktCiz(ov){const mv=ov.querySelector('model-viewer'),S=KT_SEKIL[KT.sekil];
 const f=ktFiyat();ov.querySelector('.kt-fiyat').textContent=KT_FIYAT?ktTL(f.fiyat):'';ov.querySelector('.kt-ozet').textContent=ktOzet();
 clearTimeout(ktT);ktT=setTimeout(()=>{mvYukle().then(()=>glb({ad:'Aurelya tasar\u0131m',parca:ktParca(),renk:KT.renk,renk2:KT.renk2,desen:KT.desen,derz:KT.derz,tile:KT.tile,tileH:KT.sekil==='urun'?KT.tileH||undefined:undefined,kumas:KT.kumas})).then(u=>{if(ktUrl)URL.revokeObjectURL(ktUrl);ktUrl=u;mv.src=u}).catch(()=>{})},180)}
function ktPanel(ov){const S=KT_SEKIL[KT.sekil],el=ov.querySelector('.kt-panel'),cam=!!S.cam;
 ov.querySelectorAll('.kt-tab').forEach((b,i)=>{b.setAttribute('aria-pressed',i===KT.adim);b.style.display=KT.metal?(i===1||i===4?'':'none'):(cam&&i===2)||(!cam&&i===3)||(S.ustYok&&i===3)?'none':'';b.textContent=KT.metal?(['','1 \u00d6l\u00e7\u00fc','','','2 G\u00f6nder'][i]):[['1 \u015eekil','2 \u00d6l\u00e7\u00fc','3 Renk','','4 G\u00f6nder'],['1 \u015eekil','2 \u00d6l\u00e7\u00fc','','3 \u00dcst / \u0131\u015f\u0131k','4 G\u00f6nder']][cam?1:0][i]});
 const cip=(ad,val,sec,lbl)=>'<button type="button" class="kt-cip" data-k="'+ad+'" data-v="'+val+'" aria-pressed="'+(sec)+'">'+lbl+'</button>';
 const say=(k,lbl,min,max,step,unit)=>'<div class="kt-say"><span>'+lbl+'</span><button type="button" data-s="'+k+'" data-d="-1">\u2212</button><b>'+String(KT[k]).replace('.',',')+unit+'</b><button type="button" data-s="'+k+'" data-d="1">+</button></div>';
 let h='';
 if(KT.adim===0)h='<div class="kt-grid">'+Object.entries(KT_SEKIL).sort((a,b)=>(b[0]==='urun')-(a[0]==='urun')).map(([k,v])=>cip('sekil',k,KT.sekil===k,v.ad)).join('')+'</div>';
 if(KT.adim===1)h=cam?say('G','En (tu\u011fla)',1,6,1,'')+say('D','Derinlik (tu\u011fla)',1,4,1,'')+say('Y','Y\u00fckseklik (tu\u011fla)',1,5,1,'')+'<p class="kt-not">1 tu\u011fla = 19 cm</p>'
  :say('G','En',20,200,5,' cm')+say('D','Derinlik',20,100,5,' cm')+say('Y','Y\u00fckseklik',20,100,5,' cm')+(KT.metal?'<p class="kt-not">\u00d6l\u00e7\u00fcy\u00fc 5 cm ad\u0131mlarla de\u011fi\u015ftir. Malzeme ve y\u00fczey \u00fcr\u00fcndeki gibi kal\u0131r.</p>':'<div class="kt-grid">'+[...new Set([2.5,5].concat(KT_SEKIL.urun&&KT_SEKIL.urun.tile0?[KT_SEKIL.urun.tile0]:[]))].map(t=>cip('tile',String(t),KT.tile===t,String(t).replace('.',',')+' \u00d7 '+String(t).replace('.',',')+' cm mozaik')).join('')+'</div>');
 if(KT.adim===2){const sw=(k,a)=>Object.keys(KT_RENK).map(r=>'<button type="button" class="kt-sw" data-k="'+k+'" data-v="'+r+'" title="'+KT_RENK[r]+'" aria-pressed="'+(KT[k]===r)+'" style="background:rgb('+R[r][0].join(',')+')"></button>').join('');
  h='<b class="kt-alt">Ana renk: '+KT_RENK[KT.renk]+'</b><div class="kt-sws">'+sw('renk')+'</div>'+(['dama','serit','karisik'].includes(KT.desen)?'<b class="kt-alt">\u0130kinci renk: '+KT_RENK[KT.renk2]+'</b><div class="kt-sws">'+sw('renk2')+'</div>':'')+
   '<b class="kt-alt">Derz</b><div class="kt-grid">'+cip('derz','beyaz',KT.derz==='beyaz','Beyaz')+cip('derz','gri',KT.derz==='gri','Gri')+cip('derz','antrasit',KT.derz==='antrasit','Antrasit')+'</div>'}
 if(KT.adim===3){if(cam)h='<b class="kt-alt">\u00dcst tabla</b><div class="kt-grid">'+cip('ust','ceviz',KT.ust==='ceviz','Ceviz')+cip('ust','cam',KT.ust==='cam','Cam')+cip('ust','yok',KT.ust==='yok','Yok')+'</div><div class="kt-grid">'+cip('isik','1',KT.isik===1,'I\u015f\u0131kl\u0131 (LED)')+cip('isik','0',KT.isik===0,'I\u015f\u0131ks\u0131z')+'</div>';
  else h='<div class="kt-grid">'+cip('desen','duz',KT.desen==='duz','D\u00fcz')+cip('desen','dama',KT.desen==='dama','Damal\u0131')+cip('desen','serit',KT.desen==='serit','\u00c7izgili')+cip('desen','karisik',KT.desen==='karisik','Kar\u0131\u015f\u0131k')+cip('desen','renkli',KT.desen==='renkli','Renkli')+'<button type="button" class="kt-cip kt-sasirt">\u015ea\u015f\u0131rt beni</button></div><p class="kt-not">Damal\u0131, \u00e7izgili ve kar\u0131\u015f\u0131kta ikinci rengi "Renk" ad\u0131m\u0131ndan se\u00e7.</p>'}
 if(KT.adim===4){const f=ktFiyat();h='<p class="kt-not" style="margin-top:0">'+ktOzet()+'</p><p class="kt-not">'+(KT_FIYAT?'Tahmini fiyat: <b>'+ktTL(f.fiyat)+'</b> ('+f.detay+'). ':'')+(KT.metal?'Fiyat ve teslim s\u00fcresini WhatsApp\'tan iletiriz. At\u00f6lyemizde sipari\u015fe \u00f6zel \u00fcretilir, \u0130stanbul i\u00e7i kendi ekibimizle teslim edilir.</p>':'Fiyat ve teslim s\u00fcresini WhatsApp\'tan iletiriz. El yap\u0131m\u0131d\u0131r, \u0130stanbul i\u00e7i kendi ekibimizle teslim edilir.</p>')+'<button type="button" class="kt-gonder">WhatsApp\'tan g\u00f6nder</button>'}
 el.innerHTML=h}
function ktAc(){if(document.querySelector('.kt-ov'))return;const ov=document.createElement('div');ov.className='aur3d-ov kt-ov';
 ov.innerHTML='<div class="aur3d-box kt-box"><button class="aur3d-x" aria-label="Kapat">\u00d7</button><div class="aur3d-hd"><b>Kendin tasarla</b><span>'+(KT.metal?'\u00d6l\u00e7\u00fcn\u00fc se\u00e7, at\u00f6lyemizde sana \u00f6zel \u00fcretelim.':'\u015eeklini, \u00f6l\u00e7\u00fcn\u00fc ve rengini se\u00e7.')+'</span></div>'+
  '<model-viewer camera-controls touch-action="pan-y" shadow-intensity="1" shadow-softness=".8" exposure="1.05" environment-image="neutral" camera-orbit="35deg 70deg auto" '+(UYG?'':'ar ar-modes="webxr scene-viewer quick-look" ar-scale="fixed" ar-placement="floor" ')+'><button slot="ar-button" class="aur3d-ar">\ud83d\udcf1 Odanda g\u00f6r</button></model-viewer>'+
  '<div class="kt-alt-bar"><span class="kt-ozet"></span><b class="kt-fiyat"></b></div><div class="kt-tabs">'+['1 \u015eekil','2 \u00d6l\u00e7\u00fc','3 Renk','4 Desen','5 G\u00f6nder'].map((t,i)=>'<button type="button" class="kt-tab" data-a="'+i+'">'+t+'</button>').join('')+'</div><div class="kt-panel"></div></div>';
 const kapat=()=>{ov.remove();document.documentElement.style.overflow='';if(location.hash==='#kendin-tasarla')history.replaceState(null,'',location.pathname+location.search)};
 ov.querySelector('.aur3d-x').onclick=kapat;ov.onclick=e=>{if(e.target===ov)kapat()};
 ov.querySelector('.kt-tabs').onclick=e=>{const b=e.target.closest('.kt-tab');if(!b)return;KT.adim=+b.dataset.a;if(KT.metal&&KT.adim!==4)KT.adim=1;else if(!KT_SEKIL[KT.sekil].cam&&KT.adim===3)KT.adim=2;ktPanel(ov)};
 ov.querySelector('.kt-panel').onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.classList.contains('kt-gonder')){const f=ktFiyat();window.open('https://wa.me/'+KT_WA+'?text='+encodeURIComponent('Merhaba, Kendin tasarla ile bir \u00fcr\u00fcn tasarlad\u0131m:\n'+ktOzet()+(KT_FIYAT?'\nTahmini fiyat: '+ktTL(f.fiyat):'\nFiyat bilgisi alabilir miyim?')+'\nSayfa: '+location.origin+location.pathname),'_blank');return}
  if(b.classList.contains('kt-sasirt')){const ks=Object.keys(KT_RENK),r=()=>ks[Math.floor(Math.random()*ks.length)];KT.renk=r();do{KT.renk2=r()}while(KT.renk2===KT.renk);KT.desen=['dama','serit','karisik'][Math.floor(Math.random()*3)];KT.derz=['beyaz','gri','antrasit'][Math.floor(Math.random()*3)];ktPanel(ov);ktCiz(ov);return}
  if(b.dataset.s){const k=b.dataset.s,cam=KT_SEKIL[KT.sekil].cam,st=cam?1:5,lim=cam?{G:[1,6],D:[1,4],Y:[1,5]}:{G:[20,200],D:[20,100],Y:[20,100]};KT[k]=Math.min(lim[k][1],Math.max(lim[k][0],cam?KT[k]+st*(+b.dataset.d):(+b.dataset.d>0?Math.floor(KT[k]/5)*5+5:Math.ceil(KT[k]/5)*5-5)));ktPanel(ov);ktCiz(ov);return}
  if(b.dataset.k){const k=b.dataset.k;let v=b.dataset.v;if(k==='tile'||k==='isik')v=+v;KT[k]=v;
   if(k==='sekil'){const S=KT_SEKIL[v];KT.G=S.g;KT.D=S.d;KT.Y=S.y;KT.adim=1;if(v!=='urun'){KT.tileH=0;KT.kumas=undefined;KT.desen='duz'}}
   ktPanel(ov);ktCiz(ov)}};
 document.body.appendChild(ov);document.documentElement.style.overflow='hidden';ktPanel(ov);ktCiz(ov)}
window.aurelyaTasarla=ktAc;
const ktCss=`.kt-box{height:min(860px,94vh)}.kt-box model-viewer{min-height:220px}
.kt-alt-bar{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:10px 18px 4px}.kt-ozet{font-size:12px;color:#77716a;line-height:1.3}.kt-fiyat{font-size:20px;white-space:nowrap}
.kt-tabs{display:flex;gap:6px;padding:6px 18px;overflow-x:auto}.kt-tab{flex:1;min-width:0;border:1px solid #cfc8bc;background:#fff;color:#1d1b18;border-radius:8px;padding:8px 6px;font:500 12px/1 inherit;cursor:pointer;white-space:nowrap}.kt-tab[aria-pressed=true]{background:#1d1b18;color:#fff;border-color:#1d1b18}
.kt-panel{padding:6px 18px 16px;min-height:150px;max-height:34vh;overflow:auto}.kt-grid{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
.kt-cip{border:1px solid #cfc8bc;background:#fff;color:#1d1b18;border-radius:999px;padding:9px 13px;font:500 13px/1 inherit;cursor:pointer}.kt-cip[aria-pressed=true]{background:#1d1b18;color:#fff;border-color:#1d1b18}
.kt-say{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid #e6e0d6}.kt-say span{flex:1;font-size:14px}.kt-say b{min-width:62px;text-align:center;font-size:15px}.kt-say button{width:34px;height:34px;border-radius:50%;border:1px solid #cfc8bc;background:#fff;font-size:18px;cursor:pointer;color:#1d1b18}
.kt-alt{display:block;font-size:13px;margin:8px 0 4px}.kt-sws{display:flex;flex-wrap:wrap;gap:6px}.kt-sw{width:30px;height:30px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #cfc8bc;cursor:pointer}.kt-sw[aria-pressed=true]{box-shadow:0 0 0 2px #1d1b18}
.kt-not{font-size:12px;color:#77716a;margin:8px 0 0;line-height:1.45}.kt-gonder{margin-top:12px;width:100%;border:0;border-radius:999px;background:#1f8f4e;color:#fff;padding:14px;font:600 15px/1 inherit;cursor:pointer}
.kt-btn{width:100%;margin-top:8px;padding:13px 16px;border:1px dashed #1d1b18;background:transparent;color:#1d1b18;border-radius:8px;font:600 13px/1 inherit;letter-spacing:.04em;cursor:pointer}`;
function ktTak(){const k=slug();if(document.querySelector('.kt-btn'))return;const o=P[k];
 const baslik=((document.querySelector('h1')||{}).textContent||'')+' '+document.title;
 const camSayfa=/cam\s*tu[\u011fg]la|cam\s*blok/i.test(baslik);
 let kat='';if(o&&!o.dosya)kat=o.parca.some(p=>p[6]==='gb')?'cam':o.parca.some(p=>p[6]==='m'||String(p[6]).startsWith('m:'))?'moz':'';
 if(!kat&&o&&!o.dosya&&o.parca.every(p=>KT_METOK.includes(p[6]))&&o.parca.some(p=>KT_MET[p[6]]))kat='metal';
 if(!kat&&(camSayfa||k==='siena'))kat='cam';if(!kat)return;
 const a=document.querySelector('.aur3d-btn')||document.querySelector('.product-detail-page-buy-box')||(document.querySelector('.add-to-cart')||{}).parentElement;if(!a)return;
 const b=document.createElement('button');b.type='button';b.className='kt-btn';b.textContent='\u270e KEND\u0130N TASARLA \u00b7 \u00d6L\u00c7\u00dc VE \u00dcST TABLAYI SE\u00c7';
 if(kat==='metal')b.textContent='\u270e KEND\u0130N TASARLA \u00b7 \u00d6L\u00c7\u00dcN\u00dc SE\u00c7';
 if(kat==='moz')b.textContent='\u270e KEND\u0130N TASARLA \u00b7 \u00d6L\u00c7\u00dc VE RENG\u0130N\u0130 SE\u00c7';
 if(kat==='cam'&&/lucenta/i.test(k+' '+baslik))b.textContent='\u270e KEND\u0130N TASARLA \u00b7 \u00d6L\u00c7\u00dcN\u00dc SE\u00c7';
 b.onclick=()=>{KT.metal=kat==='metal'?1:0;if(kat==='cam'){delete KT_SEKIL.urun;const orta=/orta|bar|kahve/i.test(baslik);KT.sekil=/lucenta/i.test(k+' '+baslik)?'lucenta':orta?'tikili':'tkolon';const S=KT_SEKIL[KT.sekil];KT.G=S.g;KT.D=S.d;KT.Y=S.y;KT.isik=/ayd\u0131nlatma|\u0131\u015f\u0131kl\u0131|\u0131\u015f\u0131k/i.test(baslik)?1:0;KT.ust=/ah\u015fap|ceviz/i.test(baslik)?'ceviz':KT.ust}else ktUrun(o,k);KT.adim=1;ktAc()};a.insertAdjacentElement('afterend',b)}

const st=document.createElement('style');st.textContent=css+ktCss;document.head.appendChild(st);
const herIki=()=>{tak();ktTak()};herIki();new MutationObserver(()=>{clearTimeout(window.__aur3dT);window.__aur3dT=setTimeout(herIki,250)}).observe(document.body,{childList:true,subtree:true});
{const VR={'yeşil':'yesil','yesil':'yesil','kırmızı':'kirmizi','kirmizi':'kirmizi','turuncu':'turuncu','beyaz':'beyaz','siyah':'siyah','hardal':'hardal','mint':'mint','bordo':'bordo','pembe':'pembe','lila':'lila','sarı':'sari','sari':'sari','turkuaz':'turkuaz','petrol':'petrol','kahverengi':'kahve','kahve':'kahve','çikolata':'cikolata','tera':'tera','kum':'kum','bej':'kum','krem':'kum'};
 for(const k in P){const o=P[k],d=Object.getOwnPropertyDescriptor(o,'renk');if(!d||d.get||o.set||o.dosya||!o.parca.some(q=>q[6]==='m'||q[6]==='minder'||q[6]==='minderb'))continue;const ilk=o.renk;
  Object.defineProperty(o,'renk',{get:()=>{if(slug()!==k)return ilk;const e=document.querySelector('.variant-types.selected-circle');const n=e?e.textContent.trim().toLocaleLowerCase('tr'):'';let r=VR[n];if(!r)return ilk;if(r==='turuncu'&&ilk==='strata')r='strata';if(r==='beyaz'&&o.desen)return ilk;return r},enumerable:true,configurable:true})}}
window.__aurP=P;{const r=document.createElement('script');r.src=KOK+'renkdene.js?v=12';document.head.appendChild(r)}{const r=document.createElement('script');r.src=KOK+'sayfa.js?v=3';document.head.appendChild(r)}
const ktHash=()=>{if(location.hash==='#kendin-tasarla')ktAc()};ktHash();window.addEventListener('hashchange',ktHash);
})();
