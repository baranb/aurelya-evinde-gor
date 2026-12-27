/* Aurelya 3D / Odanda g\u00f6r */
(()=>{
// Renkler [ta\u015f, derz]
const R={hardal:[[196,148,38],[215,200,170]],tera:[[204,158,112],[220,210,195]],beyaz:[[238,235,227],[206,201,191]],kirmizi:[[158,34,32],[205,190,185]],yesil:[[38,102,62],[200,205,195]],
 siyah:[[22,22,24],[72,72,74]],pembe:[[214,184,204],[226,218,222]],turuncu:[[226,112,40],[226,210,196]],mint:[[150,206,182],[222,230,224]],petrol:[[22,108,114],[200,210,208]],
 cikolata:[[86,50,34],[170,150,135]],bordo:[[110,30,40],[205,195,190]],strata:[[205,122,62],[232,222,210]],kum:[[214,196,166],[232,226,214]],kremit:[[150,62,48],[214,204,196]],lila:[[206,180,206],[230,222,226]]};
// \u015eekil yard\u0131mc\u0131lar\u0131 (cm). Her par\u00e7a: [x,y,z,g,y,d,malzeme]
const kolon=(g,d,y,x=0,z=0)=>[[x,0,z,g,y,d,'m']];
const camUst=(g,d,yUst,x=0,z=0)=>[[x,yUst-1,z,g,1,d,'c']];
const kopru=(g,d,y,t=4)=>[[0,y-t,0,g,t,d,'m'],[-(g-t)/2,0,0,t,y-t,d,'m'],[(g-t)/2,0,0,t,y-t,d,'m']]; // U bank / konsol
const konsol=(g,d,y,b=10)=>[[0,y-b,0,g,b,d,'m'],[-(g-b)/2,0,0,b,y-b,d,'m'],[(g-b)/2,0,0,b,y-b,d,'m']];
const komodin=(g,d,y,t=3)=>[[0,y-t,0,g,t,d,'m'],[0,0,0,g,t,d,'m'],[-(g-t)/2,t,0,t,y-2*t,d,'m'],[(g-t)/2,t,0,t,y-2*t,d,'m'],[0,t,-(d-t)/2,g-2*t,y-2*t,t,'m']];
const P={};
const ekle=(k,ad,olcu,parca,renk,opt={})=>P[k]=Object.assign({ad,olcu,parca,renk},opt);
const kol=[['luma','Luma Hardal Mozaik Yan Sehpa','hardal'],['tera','Tera Mozaik Yan Sehpa','tera'],['elista','Elista Beyaz Mozaik Yan Sehpa','beyaz'],['aurora','Aurora K\u0131rm\u0131z\u0131 Mozaik Yan Sehpa','kirmizi'],
 ['velora','Velora Ye\u015fil Mozaik Yan Sehpa','yesil'],['umbra','Umbra Siyah Mozaik Yan Sehpa','siyah'],['rosera','Rosera Pembe Mozaik Yan Sehpa','pembe'],
 ];
for(const[k,a,r]of kol)ekle(k,a,'26 \u00d7 26 \u00d7 45 cm',kolon(26,26,45),r);
const minder=(g,d,y,h=6)=>[[0,y-h,0,g+.6,h-2.2,d+.6,'kumas'],[0,y-2.2,0,g-.8,1.2,d-.8,'kumas'],[0,y-1,0,g-3,.7,d-3,'kumas'],[0,y-.3,0,g-6,.3,d-6,'kumas']];
for(const[k,a,r,kr]of[['umbra-sessa','Umbra Sessa Siyah Mozaik Puf','siyah',[22,22,24]],['luma-vessa','Luma Vessa Puf','hardal',[190,140,40]],['velora-sedra','Velora Sedra Puf','yesil',[30,80,50]],['elista-assis','Elista Assis Puf','beyaz',[232,229,220]]])
 ekle(k,a,'26 \u00d7 26 \u00d7 45 cm \u00b7 minderli',[...kolon(26,26,39),...minder(26,26,45)],r,{kumas:kr,tile:4.3});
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
for(const[k,a,r]of[['vireya-orta-sehpa','Vireya Ye\u015fil Mozaik Orta Sehpa','yesil'],['savira-orta-sehpa','Savira Hardal Mozaik Orta Sehpa','hardal'],['noira-orta-sehpa','Noira Siyah Mozaik Orta Sehpa','siyah'],['thalora-orta-sehpa','Thalora Petrol Ye\u015fili Mozaik Orta Sehpa','petrol'],['mirela-orta-sehpa','Mirela Mint Ye\u015fili Mozaik Orta Sehpa','mint']])
 ekle(k,a,'79 \u00d7 37 \u00d7 37 cm',kopru(79,37,37),r);
const aera=r=>[...kolon(15,15,30,-35,-35),...kolon(15,15,30,35,-35),...kolon(15,15,30,-35,35),...kolon(15,15,30,35,35),...camUst(100,100,31)];
for(const[k,a,r]of[['aera-orta-sehpa','Aera Ye\u015fil Mozaik Cam Orta Sehpa','yesil'],['aera-orta-sehpa-1','Aera Turuncu Mozaik Cam Orta Sehpa','turuncu'],['aera-orta-sehpa-2','Aera K\u0131rm\u0131z\u0131 Mozaik Cam Orta Sehpa','kirmizi'],['aera-orta-sehpa-3','Aera Beyaz Mozaik Cam Orta Sehpa','beyaz']])
 ekle(k,a,'100 \u00d7 100 \u00d7 31 cm',aera(r),r);
ekle('umbra-trio','Umbra Trio Siyah Mozaik Sehpa','78 \u00d7 26 \u00d7 45 cm \u00b7 cam \u00fcst',[...kolon(26,26,44,-27),...kolon(26,26,44,0),...kolon(26,26,44,27),...camUst(100,45,45)],'siyah');
ekle('velora-trio','Velora Trio Ye\u015fil Mozaik Sehpa','78 \u00d7 26 \u00d7 45 cm \u00b7 cam \u00fcst',[...kolon(26,26,44,-27),...kolon(26,26,44,0),...kolon(26,26,44,27),...camUst(100,45,45)],'yesil');
ekle('velora-duo','Velora Duo Ye\u015fil Mozaik Orta Sehpa','2 kolon 26 \u00d7 26 \u00d7 45 cm \u00b7 cam \u00fcst',[...kolon(26,26,44,-25),...kolon(26,26,44,25),...camUst(100,50,45)],'yesil');

function tex(o){const per=o.desen==='renkli'?8:4,n=512,ts=n/per,g=Math.max(5,Math.round(ts*.09));const[b,gr]=R[o.renk];
 const pal=[[214,64,52],[240,180,40],[40,120,190],[60,160,90],[236,233,224],[230,120,40],[30,30,34],[200,90,160]];let s=7;const rnd=()=>(s=(s*9301+49297)%233280)/233280;
 const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');
 const m=document.createElement('canvas');m.width=m.height=n;const y=m.getContext('2d');
 const r=document.createElement('canvas');r.width=r.height=n;const z=r.getContext('2d');
 const ci=x.createImageData(n,n),mi=y.createImageData(n,n),ni=z.createImageData(n,n);const cols=[];
 for(let j=0;j<per;j++)for(let i=0;i<per;i++){let col=b;if(o.desen==='satranc')col=(i+j)%2?[24,24,26]:[238,235,227];if(o.desen==='renkli')col=pal[Math.floor(rnd()*pal.length)];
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
function geoYuv(list,tw){const P=[],N=[],T=[],I=[],n=10;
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
 // yüz yönleri: üçgen sarımını normale göre düzelt
 for(let t=0;t<I.length;t+=3){const[a,b,c]=[I[t],I[t+1],I[t+2]].map(k=>[P[k*3],P[k*3+1],P[k*3+2]]),u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],
  cr=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],k=I[t]*3;if(cr[0]*N[k]+cr[1]*N[k+1]+cr[2]*N[k+2]<0){const x=I[t+1];I[t+1]=I[t+2];I[t+2]=x}}
 return{P,N,T,I}}
function tuglaTex(){const n=128,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.fillStyle='rgb(214,228,230)';x.fillRect(0,0,n,n);
 x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=7;x.strokeRect(3,3,n-6,n-6);x.strokeStyle='rgba(150,175,180,.5)';x.lineWidth=2;
 for(let i=0;i<6;i++){x.beginPath();x.moveTo(12,20+i*17);x.bezierCurveTo(45,8+i*17,80,34+i*17,116,18+i*17);x.stroke()}return c}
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
 gb:{tex:tuglaTex,t:19,pbrMetallicRoughness:{baseColorFactor:[1,1,1,.6],metallicFactor:0,roughnessFactor:.12},alphaMode:'BLEND',doubleSided:true},
 ayna:{pbrMetallicRoughness:{baseColorFactor:[.97,.97,.98,1],metallicFactor:1,roughnessFactor:.04}},
 satin:{pbrMetallicRoughness:{baseColorFactor:[.8,.81,.83,1],metallicFactor:1,roughnessFactor:.42}},
 galv:{pbrMetallicRoughness:{baseColorFactor:[.82,.83,.85,1],metallicFactor:1,roughnessFactor:.32}},
 sm:{pbrMetallicRoughness:{baseColorFactor:[.03,.03,.03,1],metallicFactor:.7,roughnessFactor:.45}},
 mermer:{tex:mermerTex,t:62,pbrMetallicRoughness:{baseColorFactor:[1,1,1,1],metallicFactor:0,roughnessFactor:.2}},
 ahsap:{pbrMetallicRoughness:{baseColorFactor:[.55,.36,.2,1],metallicFactor:0,roughnessFactor:.7}},
 serit:{tex:seritTex,t:20,pbrMetallicRoughness:{baseColorFactor:[1,1,1,1],metallicFactor:0,roughnessFactor:.6}},
 rovena:{pbrMetallicRoughness:{baseColorFactor:[.33,.048,.03,1],metallicFactor:0,roughnessFactor:1}},
 ceviz:{pbrMetallicRoughness:{baseColorFactor:[.21,.105,.05,1],metallicFactor:0,roughnessFactor:.55}},
 koyuAhsap:{pbrMetallicRoughness:{baseColorFactor:[.04,.025,.018,1],metallicFactor:0,roughnessFactor:.6}},
 kadife:{pbrMetallicRoughness:{baseColorFactor:[.45,.12,.07,1],metallicFactor:0,roughnessFactor:.85}},
 isik:{pbrMetallicRoughness:{baseColorFactor:[1,.85,.6,1],metallicFactor:0,roughnessFactor:1},emissiveFactor:[1,.72,.4]}};
const lin=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)};
const KOK=((document.currentScript||{}).src||'https://baranb.github.io/aurelya-evinde-gor/odanda.js').replace(/[^/]*$/,'');
async function glb(o){if(o.dosya)return KOK+o.dosya;const k=(o.desen==='renkli'?8:4),tile=(o.tile||2.5)*k,tileH=(o.tileH||o.tile||2.5)*k;
 const keys=[...new Set(o.parca.map(p=>p[6]))];const acc=[],views=[],chunks=[];let off=0;
 const add=(buf)=>{views.push({buffer:0,byteOffset:off,byteLength:buf.byteLength});chunks.push(buf);const pad=(4-buf.byteLength%4)%4;if(pad)chunks.push(new ArrayBuffer(pad));off+=buf.byteLength+pad;return views.length-1};
 const prims=[],mats=[],images=[],textures=[];const addTex=async c=>{images.push({bufferView:add(await png(c)),mimeType:'image/png'});textures.push({source:images.length-1,sampler:0});return textures.length-1};
 for(const key of keys){const parts=o.parca.filter(p=>p[6]===key);let g,mat;
  if(key==='m'||key.startsWith('m:')){g=geo(parts,tile,tileH);const t=tex(key==='m'?o:Object.assign({},o,{renk:key.slice(2)}));const a=await addTex(t[0]),b=await addTex(t[1]),c=await addTex(t[2]);
   mat={name:'mozaik'+(key==='m'?'':'-'+key.slice(2)),pbrMetallicRoughness:{baseColorTexture:{index:a},metallicRoughnessTexture:{index:c},metallicFactor:0,roughnessFactor:1},normalTexture:{index:b}}}
  else if(key==='kumas'){g=geo(parts,100);const r=o.kumas||[236,233,226];mat={name:'kumas',pbrMetallicRoughness:{baseColorFactor:[...r.map(lin),1],metallicFactor:0,roughnessFactor:1}}}
  else{const M=MAT[key];g=(parts.some(p=>p[8])?geoYuv:geo)(parts,M.t||100);mat=JSON.parse(JSON.stringify(Object.assign({},M,{tex:undefined,t:undefined})));mat.name=key;if(M.tex)mat.pbrMetallicRoughness.baseColorTexture={index:await addTex(M.tex())}}
  mats.push(mat);let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];for(let i=0;i<g.P.length;i+=3)for(let q=0;q<3;q++){mn[q]=Math.min(mn[q],g.P[i+q]);mx[q]=Math.max(mx[q],g.P[i+q])}
  const a0=acc.length;acc.push({bufferView:add(new Uint16Array(g.I).buffer),componentType:5123,count:g.I.length,type:'SCALAR'},{bufferView:add(new Float32Array(g.P).buffer),componentType:5126,count:g.P.length/3,type:'VEC3',min:mn,max:mx},
   {bufferView:add(new Float32Array(g.N).buffer),componentType:5126,count:g.N.length/3,type:'VEC3'},{bufferView:add(new Float32Array(g.T).buffer),componentType:5126,count:g.T.length/2,type:'VEC2'});
  prims.push({attributes:{POSITION:a0+1,NORMAL:a0+2,TEXCOORD_0:a0+3},indices:a0,material:mats.length-1})}
 const j={asset:{version:'2.0'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0,name:o.ad}],meshes:[{primitives:prims}],materials:mats,
  samplers:[{magFilter:9729,minFilter:9987,wrapS:10497,wrapT:10497}],accessors:acc,bufferViews:views,buffers:[{byteLength:off}]};
 if(images.length){j.images=images;j.textures=textures}
 let js=new TextEncoder().encode(JSON.stringify(j));const jp=(4-js.length%4)%4;js=new Uint8Array([...js,...Array(jp).fill(32)]);
 const bin=new Uint8Array(off);let p=0;for(const c of chunks){bin.set(new Uint8Array(c),p);p+=c.byteLength}
 const total=28+js.length+bin.length,out=new Uint8Array(total),dv=new DataView(out.buffer);
 dv.setUint32(0,0x46546C67,true);dv.setUint32(4,2,true);dv.setUint32(8,total,true);dv.setUint32(12,js.length,true);dv.setUint32(16,0x4E4F534A,true);out.set(js,20);
 dv.setUint32(20+js.length,bin.length,true);dv.setUint32(24+js.length,0x004E4942,true);out.set(bin,28+js.length);
 return URL.createObjectURL(new Blob([out],{type:'model/gltf-binary'}))}

for(const k of['umbra-sessa','luma-vessa','velora-sedra','elista-assis'])delete P[k];
ekle('avera','Avera Ayna Paslanmaz Yan Sehpa','31,5 \u00d7 31,5 \u00d7 31,5 cm',[[0,0,0,31.5,31.5,31.5,'ayna']],'beyaz');
ekle('avera-monolith','Avera Monolith Ayna Paslanmaz Yan Sehpa','30 \u00d7 30 \u00d7 60 cm',[[0,0,0,30,60,30,'ayna']],'beyaz');
ekle('specula','Specula Ayna Paslanmaz Orta Sehpa','100 \u00d7 100 \u00d7 30 cm',[[0,0,0,100,30,100,'ayna']],'beyaz');
ekle('tita','Tita Galvaniz Yan Sehpa','40 \u00d7 40 \u00d7 40 cm',[[0,0,0,40,40,40,'galv']],'beyaz');
ekle('tita-monolith','Tita Monolith Galvaniz Yan Sehpa','30 \u00d7 30 \u00d7 60 cm',[[0,0,0,30,60,30,'galv']],'beyaz');
ekle('ferra','Ferra Siyah Metal Yan Sehpa','30 \u00d7 30 \u00d7 70 cm',[[0,69,0,30,1,30,'sm'],[0,0,0,30,1,30,'sm'],[-14.5,1,0,1,68,30,'sm']],'siyah');
{const a=Math.atan2(13.5,37)*180/Math.PI,L=Math.hypot(13.5,37);ekle('wexa-black','Wexa Black Siyah Metal Yan Sehpa \u2013 W Form','54 \u00d7 40 \u00d7 37 cm',[-20.25,-6.75,6.75,20.25].map((x,i)=>[x,18.5-L/2,0,1,L,40,'sm',i%2?-a:a]),'siyah')}
ekle('litha','Litha Mermer ve Paslanmaz Yan Sehpa','30 \u00d7 30 \u00d7 60 cm',[[0,59.5,0,30,.5,30,'galv'],[14.75,0,0,.5,59.5,30,'galv'],[6.6,0,0,15.8,59.5,2.5,'mermer']],'beyaz');
ekle('altiora','Altiora Cam \u00dcst Paslanmaz Dresuar','110 \u00d7 40 \u00d7 91 cm',[[0,90,0,110,.8,40,'c'],[-40,0,0,30,90,30,'ayna'],[40,0,0,30,90,30,'ayna']],'beyaz');
ekle('pura-dresuar','Pura Beyaz Seramik Karo Dresuar','100 \u00d7 50 \u00d7 100 cm',[[0,92,0,100,8,50,'m'],[0,0,0,40,92,40,'m']],'beyaz',{tile:10});
ekle('pura-dresuar-1','Pura Siyah Seramik Karo Dresuar','100 \u00d7 50 \u00d7 100 cm',[[0,92,0,100,8,50,'m'],[0,0,0,40,92,40,'m']],'siyah',{tile:10});
ekle('caissa','Caissa Ah\u015fap Yan Sehpa','38 \u00d7 38 \u00d7 50 cm',[[0,0,0,38,50,38,'serit']],'beyaz');
ekle('cotta','Cotta Bordo Seramik Orta Sehpa','120 \u00d7 90 \u00d7 37,5 cm',[[0,0,0,120,37.5,90,'m']],'bordo',{tile:20,tileH:10});

// Rovena kadife berjer: hazır model dosyası (76 × 84 × 74 cm)
ekle('rovena','Rovena Kadife Berjer','76 × 84 × 74 cm',[],'beyaz',{dosya:'rovena.glb'});

// Siena: ceviz çerçeve, önde ve arkada 3 × 3 cam tuğla, içi amber ışıklı: hazır model dosyası
ekle('siena','Siena Cam Tuğla ve Ahşap Yan Sehpa','62 × 36 × 64 cm',[],'beyaz',{dosya:'siena.glb'});

// Yeni setler (27 Ara 2026)
const renkli=(k,g,d,y,x,r)=>[[x,0,0,g,y,d,'m:'+r]];
ekle('tessa-uclu-set','Tessa Üçlü Set','31,5 × 31,5 cm · 45 / 39 / 31,5 cm',[...renkli(0,31.5,31.5,45,-36.5,'mint'),...renkli(0,31.5,31.5,39,0,'kum'),...renkli(0,31.5,31.5,31.5,36.5,'beyaz')],'mint',{set:1});
ekle('columa-uclu-set','Columa Üçlü Set','26 × 26 cm · 45 / 60 / 80 cm',[...kolon(26,26,45,-33),...kolon(26,26,60,0),...kolon(26,26,80,33)],'beyaz',{set:1});
ekle('argenta-uclu-set','Argenta Üçlü Set','30 × 30 cm · 31 / 39 / 45 cm',[[-35,0,0,30,31,30,'satin'],[0,0,0,30,39,30,'satin'],[35,0,0,30,45,30,'satin']],'beyaz',{set:1});
// Set düzenleri: birleşik (yan yana kümelenmiş), ayrık (aralıklı) ya da tek parça
const duzen=(o,m)=>{const P0=o.parca;if(m==='ayrik')return P0;
 if(typeof m==='number'){const p=P0[m].slice();p[0]=0;p[2]=0;return[p]}
 const s=P0.map((p,i)=>i).sort((a,b)=>P0[b][4]-P0[a][4]),g=.5;const out=[];
 const w=Math.max(...P0.map(p=>p[3])),d=Math.max(...P0.map(p=>p[5]));
 const yer=[[-w/2-g,-d/2-g],[w/2+g,-d/2-g],[0,d/2+g]];
 s.forEach((i,j)=>{const p=P0[i].slice();p[0]=yer[j][0];p[2]=yer[j][1];out.push(p)});return out};
const slug=()=>decodeURIComponent(location.pathname.replace(/^\/+|\/+$/g,''));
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
 if(o.set){const dz=document.createElement('div');dz.className='aur3d-dz';const sec=[['birlesik','Birleşik'],['ayrik','Ayrık']].concat(o.parca.map((p,i)=>[i,(String(p[4]).replace('.',','))+' cm tek']));
  dz.innerHTML=sec.map((x,i)=>'<button type="button" data-i="'+i+'" aria-pressed="'+(i===0)+'">'+x[1]+'</button>').join('');
  dz.onclick=e=>{const b=e.target.closest('button');if(!b)return;dz.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));yukle(sec[+b.dataset.i][0])};
  ov.querySelector('.aur3d-hd').after(dz);ov.querySelector('.aur3d-not').textContent='Birleşik ya da ayrık görünümü seç; bir parçayı ayrı bir yere koymak için o parçayı tek seçip odana yerleştir.'}
 yukle('birlesik');
 if(UYG){mv.removeAttribute('ar');const sb=mv.querySelector('[slot=ar-button]');if(sb)sb.remove();mv.addEventListener('load',()=>{if(ov.querySelector('.aur3d-ar2'))return;
  const b=document.createElement('button');b.type='button';b.className='aur3d-ar aur3d-ar2';b.textContent='\ud83d\udcf1 Odanda g\u00f6r';
  b.onclick=()=>{const hedef=location.origin+location.pathname+location.search+'#odanda';
   if(/android/i.test(navigator.userAgent)){location.href='intent://'+location.host+location.pathname+location.search+'#odanda#Intent;scheme=https;S.browser_fallback_url='+encodeURIComponent(hedef)+';end';return}
   let k=ov.querySelector('.aur3d-yol');if(!k){k=document.createElement('div');k.className='aur3d-yol';
    k.innerHTML='<b>Instagram i\u00e7inde kamera a\u00e7\u0131lam\u0131yor</b><span>Sa\u011f \u00fcstteki <b>\u2022\u2022\u2022</b> men\u00fcs\u00fcne bas, <b>"Taray\u0131c\u0131da a\u00e7"</b>\u0131 se\u00e7. Sayfa Safari\'de a\u00e7\u0131l\u0131nca 3D pencere kendili\u011finden gelir, oradan "Odanda g\u00f6r"e bas.</span><button type="button">Linki kopyala</button>';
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
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
tak();new MutationObserver(()=>{clearTimeout(window.__aur3dT);window.__aur3dT=setTimeout(tak,250)}).observe(document.body,{childList:true,subtree:true});
})();
