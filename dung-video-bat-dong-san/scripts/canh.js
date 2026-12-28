// Dựng cảnh từ KB (kịch bản JSON), HH (hình học), MOC (mốc từng từ), SOL (số liệu tỉnh). Không cần sửa tệp này khi làm tỉnh mới.
const MAU=['#4aa3ff','#22e0b8','#ff6a4d'],VANG='#ffd84a',NEON='#5fe3ff',MD=['#6dff8e','#ff5a7a',VANG,'#ffffff','#c77bff'],MG=['#5b8cff','#c77bff','#7be04a','#ffa13d','#ff5a7a','#22e0b8','#ffd84a'];
Object.assign(HH.cu_tam||{},KB.tam_cu||{}); // tam_cu: dời tên tỉnh cũ khi đè nhau
const CU=Object.keys(HH.cu),TINHKHAC=HH.vn.filter(v=>v.m!=KB.ma),CN=KB.canh.length,ANH=KB.canh.flatMap(c=>(c.anh||[]).map(a=>a.tep));
const VN_MAP=Object.fromEntries(HH.vn.map(v=>[String(v.m),v.p])),VN_PROVS=HH.vn.filter(v=>v.m!='hs'&&v.m!='ts');
const GAN=[];KB.canh.forEach((c,i)=>(c.gan||[]).forEach((g,j)=>{g.span??=14;g.id='gan'+(i+1)+'_'+j;if(g.span<=45&&!(HH.gan_trong||[]).includes(g.id))GAN.push(g.id)}));
const dem=(i,o,mac)=>o.khi?at(i,o.khi):mac??C0(i)+.4,co=(i,p)=>{try{return at(i,p)}catch{return null}};
const TO_TINH=KB.canh.flatMap((c,q)=>(c.to_tinh||[]).map((o,j)=>({o,q,i:q+1,ma:String(o.ma),m:o.mau||MG[j%7],s:dem(q+1,o,C0(q+1)+.3+j*.5),e:C1(q+1)+.2})));
// chỉ tô tỉnh cũ ở mở đầu khi lời gọi tên từ hai tỉnh cũ (tránh nhầm tỉnh mới với tỉnh cũ trùng tên)
const NHIEU=i=>CU.filter(k=>co(i,k)!=null).length>1;
const hien=(t,a,b,f=.6)=>cua(t,a,b,f),khungcua=R=>{const q=R.flat();return[Math.min(...q.map(p=>p[0])),Math.min(...q.map(p=>p[1])),Math.max(...q.map(p=>p[0])),Math.max(...q.map(p=>p[1]))]};
const kx=111.32*Math.cos(TAM[1]*Math.PI/180),B0=HH.khung,cg=b=>[(b[0]+b[2])/2,(b[1]+b[3])/2],vua=b=>Math.max((b[2]-b[0])*kx*1.18,(b[3]-b[1])*110.6*1.22),CT0=cg(B0),FIT=vua(B0),TL=(B0[3]-B0[1])*110.6/((B0[2]-B0[0])*kx),CAO=TL>.9;
// ---- máy quay: tự suy từ kiểu hình, `may` trong kịch bản sẽ thay
const KM=[],VNA=[109.7,15.6,2020,0,0],VNB=[109.6,15.8,1900,0,0];
function key(t,p){const n=KM.length?KM.at(-1)[0]+.05:-1;KM.push([Math.max(t,n),...p])}
const lech=(p,k,b,z=1)=>[p[0],p[1],p[2]*k,p[3]*z,p[4]+b];
function vungcua(c){if(c.vung)return khungcua(HH.cu[c.vung].slice(0,1));const G=(c.ghim||[]).filter(g=>!g.xa);if(!G.length)return null;const b=khungcua([G.map(g=>[g.lon,g.lat])]),p=Math.max(.13,.35*Math.max(b[2]-b[0],b[3]-b[1]));return[b[0]-p,b[1]-p,b[2]+p,b[3]+p]}
function tuthe(c,i){if(c.may)return[...c.may,...[0,0,0].slice(0,5-c.may.length)];const f=(k,p,b)=>[...CT0,FIT*k,p,b];
 switch(c.hinh){case'vi_tri':return f(1.02,34,-4);case'toa_do':{const q=f(CAO?1.62:1.32,10,0);if(CAO)q[1]-=FIT*.05/110.6;return q};case'giap':return f(1.75,20,0);case'do_cao':{if(!c.thanh)return f(.95,52,-22);const q=f(TL>.65?1.36:1.04,42,8);if(TL>.65)q[1]-=FIT*.07/110.6;return q};case'giao_thong':return f(1.1,22,0);case'gop':return f(1.03,34,0);case'tong_ket':return f(CAO?1.18:1,36,0);case'keu_goi':return f(CAO?1.25:1.15,30,8);
  case'bo_bien':if(HH.bo.length){const b=khungcua(HH.bo);return[...cg(b),Math.max(FIT*.5,vua(b)*.98),44,-14]}return f(1,40,-10);
  case'lop':{const b=vungcua(c);return b?[...cg(b),Math.min(FIT*1.05,Math.max(FIT*.34,vua(b)*(c.vung?1:1.15))),42,i%2?10:-12]:f(.85,42,-8)}}
 return f(1,34,0)}
KB.canh.forEach((c,q)=>{const i=q+1,a=C0(i),z=C1(i),D=z-a,vao=q?a+Math.min(1.6,D*.4):0;
 if(KB.toan_quoc&&!q&&KB.hook_manh){const p=tuthe(c,q);key(0,[p[0],p[1],p[2]*1.22,10,-12]);key(.75,p);key(Math.max(1.2,z-.1),lech(p,.93,5,1.05));return}
 if(c.hinh=='mo_dau'){const bay=c.bay?at(i,c.bay)-.1:a+(q?Math.min(2.2,D*.5):Math.min(1.7,D*.35));key(q?a+Math.min(1.5,D*.33):0,q?VNB:VNA);key(bay,VNB);if(D-(bay-a)>2.6){key(bay+1.9,[...CT0,FIT*1.06,28,0]);key(z,[...CT0,FIT*1.0,34,-5])}else key(z+.5,[...CT0,FIT*1.03,30,0]);return}
 const G=(c.gan||[]).map(g=>({g,t:dem(i,g,a)})).sort((x,y)=>x.t-y.t),p=tuthe(c,q);
 if(c.hinh=='can_canh'||(G.length&&G[0].t<a+2.2)){}else{key(vao,p);key(G.length?G[0].t-.15:z-.15,lech(p,.94,q%2?7:-7,1.08))}
 G.forEach(({g,t},j)=>{const y=[g.lon,g.lat,g.span,g.nghieng??54,g.xoay??-14],di=j<G.length-1?G[j+1].t-.15:z-.1;
  if(KB.hook_manh&&!q&&!j&&c.hinh=='can_canh'){key(0,[g.lon,g.lat,g.span*3.4,18,-36]);key(.68,y);key(Math.max(1.2,di),lech(y,.84,22,1.06));return}
  const den=!q&&!j?0:Math.max(t,a)+1.3;key(den,y);key(Math.max(den+.4,di),lech(y,.88,16,1.05))})});
key(C1(CN)+.5,lech(tuthe(KB.canh[CN-1],CN),1.05,14));
function may(t){let i=0;while(i<KM.length-2&&t>KM[i+1][0])i++;const a=KM[i],b=KM[i+1],lin=cl((t-a[0])/Math.max(.01,b[0]-a[0])),u=ez(lin),xa=Math.hypot((a[1]-b[1])*kx,(a[2]-b[2])*110);const q=Math.abs(Math.log(a[3]/b[3]))<.15&&xa<a[3]*.1?lin*.35+u*.65:u;
 // bay giữa hai điểm xa nhau thì lùi máy ra giữa chừng
 const lui=Math.max(1,xa*1.15/Math.max(a[3],b[3])),z=a[3]*Math.pow(b[3]/a[3],q)*Math.pow(lui,Math.sin(Math.PI*q)),w=lui>1.02||Math.abs(a[3]-b[3])/a[3]<.03?q:(a[3]*Math.pow(b[3]/a[3],q)-a[3])/(b[3]-a[3]);
 return[lerp(a[1],b[1],w),lerp(a[2],b[2],w),z,lerp(a[4],b[4],q),lerp(a[5],b[5],q),lerp(caoTB(a),caoTB(b),q)]}
const _ct=new Map,caoTB=k=>{if(k[3]>900)return 0;if(!_ct.has(k)){let s=0,n=0;const r=k[3]*.12/110;for(let i=-2;i<3;i++)for(let j=-2;j<3;j++){s+=cao(k[1]+i*r/2,k[2]+j*r/2);n++}_ct.set(k,s/n)}return _ct.get(k)};
const noi=c=>c>300?.2:c<30?.42:lerp(.42,1,cl((c-30)/60));
// ---- đường sá chạy nét theo trục dài của tuyến
function chay(n,t,a,b,c,w=7){const o=hien(t,a,b,.4),R=HH.duong[n]||[];if(o<=0||!R.length)return;const B=khungcua(R),x=(B[2]-B[0])>(B[3]-B[1]),f=ez((t-a)/1.6),ok=x?(q=>q[0]<=lerp(B[0],B[2],f)+1e-6):(q=>q[1]>=lerp(B[3],B[1],f)-1e-6);duong(R.map(r=>r.filter(ok)).filter(r=>r.length>1),{c,w,glow:14,a:o})}
function diemgiua(n){const R=(HH.duong[n]||[]).flat().filter(q=>trongtinh(q));if(!R.length)return null;const B=khungcua([R]),m=cg(B);return R.reduce((a,q)=>Math.hypot(q[0]-m[0],q[1]-m[1])<Math.hypot(a[0]-m[0],a[1]-m[1])?q:a)}
function trongtinh(q){let s=false;const r=HH.tinh[0];for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>q[1])!=(r[j][1]>q[1])&&q[0]<(r[j][0]-r[i][0])*(q[1]-r[i][1])/(r[j][1]-r[i][1])+r[i][0])s=!s;return s}
// ---- danh sách nhãn ghim và tự tránh đè nhau
const NG=[];const mauvung=c=>c.vung?MAU[CU.indexOf(c.vung)]:c._m;let sl=0;const daVung=[];
KB.canh.forEach((c,q)=>{if(c.hinh=='lop'){const k=c.lop??c.vung??(c.tieu_de?.[0]?.nho||q);if(!daVung.includes(k))daVung.push(k);c._l=daVung.indexOf(k)+1;c._m=MAU[(c._l-1)%3]}});
function rong(s,f){g.font=f;return g.measureText(s).width}
function dat_nhan(){KB.canh.forEach((c,q)=>{const i=q+1,m=mauvung(c)||'#ff8a2b',b=C1(i)+(i<CN?.15:9);
  const L=[...(c.ghim||[]).map(o=>({o,q:[o.lon,o.lat],s:o.ten,phu:o.phu,m:o.mau||m,t:dem(i,o,C0(i)+1.2)})),...(c.to_tinh||[]).filter(o=>o.ten&&o.lon!=null).map((o,j)=>({o,q:[o.lon,o.lat],s:o.ten,phu:o.phu,m:o.mau||MG[j%7],t:dem(i,o,C0(i)+.3+j*.5)})),...(c.duong||[]).filter(d=>!d.an).map((d,j)=>({o:d,q:d.diem||diemgiua(d.nhan),s:d.nhan,m:mau(d.mau||MD[j%5],-.35),t:dem(i,d)+.6}))].filter(x=>x.q&&x.t!=null);
  const GA=(c.gan||[]).map(o=>({o,q:[o.lon,o.lat],s:o.ten,phu:o.phu,m:o.mau||m,t:dem(i,o,C0(i))+(q?.75:.1),gan:1})).sort((x,y)=>x.t-y.t);
  GA.forEach((x,j)=>x.b=j<GA.length-1?GA[j+1].t-.6:b);const cat=GA.length&&(c.hinh!='can_canh')?GA[0].t-.3:b;L.forEach(x=>x.b=x.t<cat?Math.max(cat,x.t+.8):b);
  const da=[],diem=[];for(const x of[...L,...GA].filter(x=>!x.o.an)){const tm=Math.min(x.b-.4,Math.max(x.t+.9,C0(i)+1.8)),cam=may(tm);NOI=noi(cam[2]);datMay(cam);const p=P(...x.q),n=Math.max(rong(x.s,`800 42px ${FN}`),x.phu?rong(x.phu,`600 27px ${FN}`):0)+62,h=x.phu?104:72;let best=null;const du=c.thanh||c.so?1090:1400;
   for(const[dx,dy]of[[0,-150],[-170,-150],[170,-150],[-190,-60],[190,-60],[0,-240],[-200,-240],[200,-240],[-170,130],[170,130],[0,150],[-240,40],[240,40],[0,-330],[0,240]]){const X=cl(p[0]+dx,n/2+24,W-n/2-24),Y=p[1]+dy,r=[X-n/2,Y-h/2,X+n/2,Y+h/2];let e=Math.max(0,400-r[1])+Math.max(0,r[3]-du)+Math.hypot(dx,dy)*.12;for(const z of da)if(z.b>x.t){const ox=Math.min(r[2],z.r[2])-Math.max(r[0],z.r[0])+14,oy=Math.min(r[3],z.r[3])-Math.max(r[1],z.r[1])+14;if(ox>0&&oy>0)e+=400+ox*oy/50}for(const z of diem)if(z.b>x.t&&z.p[0]>r[0]-12&&z.p[0]<r[2]+12&&z.p[1]>r[1]-12&&z.p[1]<r[3]+12)e+=260;if(p[0]>r[0]-10&&p[0]<r[2]+10&&p[1]>r[1]-10&&p[1]<r[3]+10)e+=500;if(!best||e<best.e)best={e,dx,dy,r}}
   da.push({r:best.r,b:x.b});diem.push({p,b:x.b});NG.push({...x,dx:x.o.dx??best.dx,dy:x.o.dy??best.dy})}})}
function vietnam(t,a){if(a<=0)return;const R=TINHKHAC.flatMap(l=>l.p),cut=lerp(24,4.5,ez((t+.75)/1.7));g.save();const y=P(107,cut)[1];g.beginPath();g.rect(0,0,W,y);g.clip();for(const[c,w,al]of[['#5fe3ff',22,.16],['#5fe3ff',12,.35],['#d8fbff',6,1]])duong([...R,...HH.tinh],{c,w,glow:0,a:a*al,dong:true});duong(R,{c:'#0d1a24',w:1.5,glow:0,a,dong:true,fill:'#0d1a24'});duong(HH.tinh,{c:'#ff5a7a',w:3,glow:14,a,dong:true,fill:'#ff5a7a'});
 T('QĐ. Hoàng Sa',...P(112,17.45),26,{a:a*.95,w:700});T('QĐ. Trường Sa',...P(114.3,12.2),26,{a:a*.95,w:700});g.restore()}
const vien=(R,c,a,w=5,glow=22)=>duong(R,{c,w,glow,a,dong:true});
const MACDINH={mo_dau:()=>['Địa danh Việt Nam',[KB.ten],NEON],can_canh:()=>['Địa danh Việt Nam',[KB.ten],NEON],vi_tri:()=>['Vị trí',[KB.ten],'#7dffb0'],toa_do:()=>['Tọa độ',['Khung tọa độ'],VANG],giap:()=>['Tiếp giáp',['Láng giềng'],NEON],do_cao:()=>['Bản đồ độ cao',['Cao và thấp'],'#ffb14a'],bo_bien:()=>['Phía biển',['Đường bờ biển'],NEON],giao_thong:()=>['Kết nối',['Đường đi qua'],'#ff7a90'],gop:()=>['Từ 01/07/2025',['Về một nhà'],NEON],tong_ket:()=>['Ghép các lớp lại',[KB.ten],NEON],keu_goi:()=>['Bạn muốn xem kỹ',['Nơi nào trước?'],VANG]};
// tên các tỉnh cũ: hai tên chạm nhau thì tự đẩy tên nằm dưới xuống vừa đủ
function tencu(t,z,phu,luc,b){const da=[];CU.map((k,j)=>({k,j,p:P(...HH.cu_tam[k]),s:luc(k,j)})).filter(x=>x.s!=null).sort((x,y)=>x.p[1]-y.p[1]).forEach(x=>{const n=rong(x.k.toUpperCase(),`900 ${z}px ${FN}`)+30,h=phu?z*.85+50:z+16;let y=x.p[1];for(const d of da)if(Math.abs(d.x-x.p[0])<(d.n+n)/2)y=Math.max(y,d.y+h);da.push({x:x.p[0],y,n});nhan(t,x.s,b,HH.cu_tam[x.k],x.k,phu,MAU[x.j],z,y-x.p[1])})}
function lop1(t,c,i){const a=C0(i),b=C1(i)+(i<CN?.1:9),m=mauvung(c)||{do_cao:'#ffb14a',giao_thong:'#ff7a90',vi_tri:'#7dffb0',toa_do:VANG,keu_goi:VANG}[c.hinh]||NEON;
 // tiêu đề
 const vetd=()=>{const D=c.tieu_de?.length?c.tieu_de:[{}],md=c.hinh=='lop'?[`Lớp ${c._l}${c.vung?' • '+c.vung+' cũ':''}`,[KB.ten],m]:MACDINH[c.hinh]();D.forEach((d,j)=>{const s=j?dem(i,d):i==1?-.6:a+.3,e=D[j+1]?dem(i,D[j+1]):b;tieude(t,s,e,d.nho||md[0],d.dong||md[1],d.mau||md[2])});};vetd();
 // số lớn, thanh tỉ lệ
 const O=c.so||[];O.forEach((o,j)=>so(t,dem(i,o,a+.8),b,o.nho,o.gt,o.mau||(c.hinh=='lop'?m:VANG),O.length>1?1145+(j%2)*160:1205));
 (c.thanh||[]).forEach((o,j)=>{const s=dem(i,o,a+.6+j*.8),u=cua(t,s,b,.3);if(u<=0)return;const y=1150+j*92,n=ez((t-s)/.9),k=o.mau||['#49d36a',VANG,'#ff8a2b','#fff'][j];T(o.nhan,90,y,38,{al:'left',w:700,a:u,max:690});T((o.gt*n).toFixed(o.gt%1?1:0).replace('.',',')+'%',990,y,50,{al:'right',a:u,gl:k});g.save();g.globalAlpha=u*.35;g.fillStyle='#fff';RR(90,y+32,900,10,5);g.fill();g.globalAlpha=u;g.fillStyle=k;RR(90,y+32,Math.max(10,900*cl(o.gt/100)*n),10,5);g.fill();g.restore()});
 for(const o of c.nhan||[])nhan(t,dem(i,o),b,[o.lon,o.lat],o.ten,o.phu,o.mau||m,o.co||46);
 (c.duong||[]).forEach((d,j)=>chay(d.nhan,t,dem(i,d),b,d.mau||MD[j%5]));
 for(const o of c.anh||[])theanh(t,dem(i,o),b,o.tep,735,1085,560,390,o.ten,m,o.nguon);
 if(c.hinh=='toa_do'){const[x0,y0,x1,y1]=B0,o=hien(t,a+.3,b,.4),px=(x1-x0)*.14,py=(y1-y0)*.12,s=[.14,.3,.5,.68].map((k,j)=>c.khi4?at(i,c.khi4[j]):a+(b-a)*k),L=(A,B,s)=>{const u=seg(t,s,.8);if(u<=0||o<=0)return;const R=[];for(let k=0;k<=30;k++)R.push([lerp(A[0],B[0],k/30*u),lerp(A[1],B[1],k/30*u)]);duong([R],{c:VANG,w:4,glow:16,a:o,dash:[20,14]})};L([x0-px,y0],[x1+px,y0],s[0]);L([x0-px,y1],[x1+px,y1],s[1]);L([x0,y0-py],[x0,y1+py],s[2]);L([x1,y0-py],[x1,y1+py],s[3]);
  const H=(q,w,s)=>{const u=hien(t,s+.3,b,.3);if(u<=0)return;const p=P(...q);g.save();g.globalAlpha=u;g.font=`800 31px ${FN}`;const n=g.measureText(w).width+30,x=cl(p[0],n/2+16,W-n/2-16);g.fillStyle='rgba(20,16,0,.88)';RR(x-n/2,p[1]-25,n,50,9);g.fill();g.strokeStyle=VANG;g.lineWidth=3;g.stroke();g.restore();T(w,x,p[1]+1,31,{w:800,c:'#fff0b0',a:u,sh:2})},Z=SOL.toa_do;H([x1+px*.7,y0],Z[0]+' B',s[0]);H([x1+px*.7,y1],Z[1]+' B',s[1]);H([x0,y1+py*.8],Z[2]+' Đ',s[2]);H([x1,y1+py*.8],Z[3]+' Đ',s[3]);so(t,s[0],b,'Vĩ độ Bắc',Z[0]+' – '+Z[1],VANG,1145);so(t,s[2],b,'Kinh độ Đông',Z[2]+' – '+Z[3],VANG,1305)}
 if(c.hinh=='giap'){const da=[],chu=[];(c.giap||[]).forEach((o,j)=>{const s=dem(i,o),u=hien(t,s,b,.45);if(u<=0)return;const k=o.bien?NEON:MG[j%7];let q=[o.lon,o.lat];if(o.ma){const G=HH.giap[o.ma];duong(G.p,{c:k,w:4,glow:18,a:u,dong:true,fill:mau(k,-.25).replace('rgb','rgba').replace(')',',.5)')});const d=[(G.tam[0]-G.ranh[0])*kx,(G.tam[1]-G.ranh[1])*110],n=Math.hypot(...d)||1,l=Math.min(n,FIT*.17);q=[G.ranh[0]+d[0]/n*l/kx,G.ranh[1]+d[1]/n*l/110]}else if(o.bien)duong(HH.bo,{c:'#aef4ff',w:9,glow:46,a:u});else{const N=c.giap.filter(z=>!z.ma&&!z.bien);duong(HH.bg.filter(r=>{const m=r[r.length>>1],f=z=>Math.hypot(z.lon-m[0],z.lat-m[1]);return N.every(z=>f(o)<=f(z))}),{c:k,w:9,glow:40,a:u})}
   const p=P(...q),tn=(o.ten||SOL.ten_giap[o.ma]).toUpperCase(),n=rong(tn,`900 46px ${FN}`)+20;let x=cl(p[0],n/2+30,W-n/2-30),y=cl(p[1],430,1330);for(let k=0;k<6;k++)for(const z of da)if(Math.abs(z[0]-x)<(z[2]+n)/2&&Math.abs(z[1]-y)<92)y=z[1]+(y>=z[1]?92:-92);da.push([x,y,n]);chu.push(()=>{T(tn,x,y,46,{a:u,gl:k,ls:1});if(o.phu)T(o.phu.toUpperCase(),x,y+39,25,{a:u,w:700,ls:3,gl:k})})});chu.forEach(f=>f())}
 if(c.hinh=='giap')vetd(); // vẽ lại tiêu đề để màu tỉnh láng giềng không che chữ
 if(c.hinh=='bo_bien'){const s=c.khi_bo?at(i,c.khi_bo):a+.8,u=hien(t,s,b,.4);if(u>0){const n=HH.bo.length,f=seg(t,s,1.8)*n;HH.bo.forEach((r,j)=>duong([r],{c:'#c9fbff',w:9,glow:40,a:u*(f>j?1:0),den:Math.max(.02,cl(f-j))}))}}
 if(c.mui_ten){const o=c.mui_ten,s=dem(i,o,a+1),u=hien(t,s,Math.min(b,s+3.2),.35);if(u>0){const n=Math.max(.05,seg(t,s,1.1)),R=[];for(let k=0;k<=30;k++)R.push([lerp(o.tu[0],o.den[0],k/30*n),lerp(o.tu[1],o.den[1],k/30*n)]);duong([R],{c:'#fff3b0',w:11,glow:36,a:u});const p=P(...R.at(-1)),q=P(...R.at(-4)),h=Math.atan2(p[1]-q[1],p[0]-q[0]);g.save();g.globalAlpha=u;g.translate(...p);g.rotate(h);g.fillStyle='#fff3b0';g.beginPath();g.moveTo(34,0);g.lineTo(-14,-24);g.lineTo(-14,24);g.fill();g.restore()}}
 if(c.hinh=='gop')tencu(t,44,'cũ',(k,j)=>co(i,k)??a+.4+j*.25,b);
 if(c.hinh=='mo_dau'&&NHIEU(i)&&K.span<600)tencu(t,44,'',k=>{const s=co(i,k);return s==null?null:Math.max(s,a)},b+.4);
 if(c.hinh=='tong_ket'&&!c.nhan)tencu(t,42,'cũ',(k,j)=>a+.6+j*.2,b);
 if(c.hinh=='keu_goi'){const n=co(i,c.khi_nut||'Bình luận')??C1(i)-2,u=seg(t,n,.3);if(u>0){const s=1+.045*Math.sin((t-n)*7);g.save();g.translate(540,1245);g.scale(s*u,s*u);g.shadowColor='#ff2f55';g.shadowBlur=40;g.fillStyle='#ff2f55';RR(-380,-58,760,116,58);g.fill();g.shadowBlur=0;g.strokeStyle='#fff';g.lineWidth=4;g.stroke();g.restore();T((c.nut||'Bình luận cho mình').toUpperCase(),540,1247,46,{a:u,sh:2,max:690})}}}
function ve_toan_quoc(t){const cam=may(t);NOI=0;datMay(cam);
 vedat({dim:.48,hyp:0,xam:.14,ta:[0,0,0],sang:1.05,noi:0,vung_tat:true});
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(gc,0,0);
 let q=g.createLinearGradient(0,0,0,470);q.addColorStop(0,'rgba(2,7,13,.84)');q.addColorStop(1,'rgba(2,7,13,0)');g.fillStyle=q;g.fillRect(0,0,W,470);q=g.createLinearGradient(0,1120,0,H);q.addColorStop(0,'rgba(2,7,13,0)');q.addColorStop(.5,'rgba(2,7,13,.74)');q.addColorStop(1,'rgba(2,7,13,.96)');g.fillStyle=q;g.fillRect(0,1120,W,800);
 const allP=VN_PROVS.flatMap(v=>v.p);
 duong(allP,{c:'#5fe3ff',w:12,glow:0,a:.18,dong:true});
 duong(allP,{c:'rgba(120,230,255,.45)',w:1.8,glow:0,a:.9,dong:true,fill:'rgba(7,18,30,.48)'});
 if(t<C1(1)+.35){const cut=lerp(24.0,7.5,ez((t-.12)/2.3)),y=P(107,cut)[1];g.save();g.beginPath();g.rect(0,0,W,y);g.clip();duong(allP,{c:'#ffd84a',w:3.2,glow:18,a:.85*cua(t,.05,C1(1)+.3,.35),dong:true,fill:'rgba(255,180,60,.16)'});g.restore()}
 const finU=t>=C0(CN)-.2?seg(t,C0(CN)-.1,.6):0;
 if(finU>0){VN_PROVS.forEach((v,idx)=>{const col=MG[idx%7];duong(v.p,{c:col,w:3.2,glow:14,a:finU*.9,dong:true,fill:mau(col,-.2).replace('rgb','rgba').replace(')',',.42)')})})}
 else{
  const activeSet=new Set();
  for(const x of TO_TINH){if(t>=x.s&&t<=x.e+.15)activeSet.add(x.ma)}
  for(const x of TO_TINH){if(t>x.e&&x.i>=3&&!activeSet.has(x.ma)){const R=VN_MAP[x.ma];if(R)duong(R,{c:'#7deeff',w:2.2,glow:6,a:.85,dong:true,fill:'rgba(48,185,245,.26)'})}}
  for(const x of TO_TINH){if(t>=x.s&&t<=x.e+.2){const R=VN_MAP[x.ma],u=cua(t,x.s,x.e+.2,.28);if(R&&u>0){duong(R,{c:'#ffffff',gc:x.m,w:4.5,glow:22,a:u,dong:true,fill:mau(x.m,-.15).replace('rgb','rgba').replace(')',',.58)')});if(x.o.lon!=null){const p=P(x.o.lon,x.o.lat),w=(t*1.2)%1;g.save();g.globalAlpha=u*(1-w);g.strokeStyle=x.m;g.lineWidth=5;g.beginPath();g.arc(p[0],p[1],10+w*52,0,7);g.stroke();g.restore()}}}}
 }
 for(const id of['hs','ts']){const R=VN_MAP[id];if(R)duong(R,{c:'#ff5a7a',w:3,glow:14,a:.95,dong:true,fill:'#ff5a7a'})}
 const phs=P(112,17.45),pts=P(114.3,12.2);
 if(phs[0]>60&&phs[0]<W-60&&phs[1]>320&&phs[1]<1400)T('QĐ. Hoàng Sa',phs[0],phs[1],24,{a:.95,w:700,gl:'#ff5a7a'});
 if(pts[0]>60&&pts[0]<W-60&&pts[1]>320&&pts[1]<1400)T('QĐ. Trường Sa',pts[0],pts[1],24,{a:.95,w:700,gl:'#ff5a7a'});
 KB.canh.forEach((s,q)=>{if(t>C0(q+1)-1&&t<C1(q+1)+1)lop1(t,s,q+1)});
 for(const n of NG)ghim(t,n.t,n.b,n.q,n.s,n.m,n.dx,n.dy,n.phu);
 if(KB.hook_manh&&t>=.48&&t<=.85){const fl=Math.exp(-14*(t-.48))*.24;g.save();g.globalAlpha=fl;g.fillStyle='#ffe8a3';g.fillRect(0,0,W,H);g.restore()}
 phude(t);T('Ảnh vệ tinh: Sentinel-2 cloudless 2016, EOX (dữ liệu Copernicus) • Ranh giới 34 tỉnh/thành (2025)',540,1890,18,{w:500,a:.6,sh:3})}
function ve(t){if(KB.toan_quoc){ve_toan_quoc(t);return}const cam=may(t);NOI=noi(cam[2]);datMay(cam);const c=K.span;
 const hyp=Math.max(0,...KB.canh.map((s,q)=>s.hinh=='do_cao'?hien(t,C0(q+1)+.4,C1(q+1)+.5,.8):0));
 const tt=CU.map((k,j)=>Math.max(0,...KB.canh.map((s,q)=>{const i=q+1,a=C0(i),b=C1(i);if(s.hinh=='gop')return .62*hien(t,a+.2,b+.4);if(s.hinh=='tong_ket')return .55*hien(t,a+.3,b+.3);if(s.hinh=='lop'&&s.vung==k)return .5*hien(t,a+.2,s.gan?.length?Math.max(a+1.2,dem(i,s.gan[0],a)):b);if(s.hinh=='mo_dau'){const m=NHIEU(i)?co(i,k):null;return m==null?0:.55*hien(t,m,b+.6,.3)}return 0})));while(tt.length<3)tt.push(0);
 let ct=null,cta=0;KB.canh.forEach((s,q)=>(s.gan||[]).forEach((o,j)=>{if(!GAN.includes(o.id))return;const G=s.gan,a=q||j?dem(q+1,o,C0(q+1))+.2:-2,b=G[j+1]?dem(q+1,G[j+1])+.8:C1(q+1)+.8,u=hien(t,a,b,.5);if(u>cta)[ct,cta]=[o.id,u]}));let ngoai=false;if(ct){const b=BB[ct],v=BB.vung,m=[(b[0]+b[2])/2,(b[1]+b[3])/2];ngoai=m[0]<v[0]||m[0]>v[2]||m[1]>v[1]||m[1]<v[3]}
 vedat({dim:c>900?1:c>400?.85:lerp(.72,1,cl((300-c)/170))*(c<30?.6:1),hyp,xam:cl((c-300)/600),ta:tt.slice(0,3),ct,cta,ngoai,sang:1.05,noi:NOI});
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(gc,0,0);
 let q=g.createLinearGradient(0,0,0,470);q.addColorStop(0,'rgba(2,7,13,.82)');q.addColorStop(1,'rgba(2,7,13,0)');g.fillStyle=q;g.fillRect(0,0,W,470);q=g.createLinearGradient(0,1120,0,H);q.addColorStop(0,'rgba(2,7,13,0)');q.addColorStop(.5,'rgba(2,7,13,.72)');q.addColorStop(1,'rgba(2,7,13,.95)');g.fillStyle=q;g.fillRect(0,1120,W,800);
 KB.canh.forEach((s,q)=>(s.gan||[]).forEach((o,j)=>{if((HH.gan_trong||[]).includes(o.id)&&t>=dem(q+1,o,C0(q+1))&&t<C1(q+1)+.8&&c<60)duong(HH.tinh,{c:'#8fd08a',w:2,glow:0,a:.95,dong:true,fill:'#3f7f4b'})}));
 const VN=cl((c-Math.max(260,FIT*1.9))/600);vietnam(t,VN);const vs=1-VN;if(vs>0)vien(HH.tinh,'#ffffff',vs*(c<30?.45:1),c<30?4:5,hyp>.3?26:20);
 if(VN>.3){const p=P(...TAM),r=TAM[0]<105;T(KB.ten.toUpperCase(),p[0]+(r?22:-22),p[1],46,{al:r?'left':'right',a:seg(t,.2,.4)*VN,gl:'#ff5a7a',max:r?600:p[0]-50});g.save();g.globalAlpha=VN;g.strokeStyle='#ff5a7a';g.lineWidth=5;const w=t%1;g.globalAlpha=VN*(1-w);g.beginPath();g.arc(p[0],p[1],14+w*60,0,7);g.stroke();g.restore()}
 CU.forEach((k,j)=>{if(tt[j]>.02&&c<900)vien(HH.cu[k].slice(0,3),mau(MAU[j],.35),cl(tt[j]*1.9),4,16)});
 KB.canh.forEach((s,q)=>{if(t>C0(q+1)-1&&t<C1(q+1)+1)lop1(t,s,q+1)});
 for(const n of NG)ghim(t,n.t,n.b,n.q,n.s,n.m,n.dx,n.dy,n.phu);
 if(KB.hook_manh&&t<C1(1)+.35&&KB.canh[0].gan?.[0]){
  const o=KB.canh[0].gan[0],u=cua(t,.22,C1(1)+.2,.25),p=P(o.lon,o.lat);
  if(u>0){const sp=1+1.6*(1-seg(t,.22,.48)),r1=92*sp,r2=134*sp;g.save();g.translate(...p);g.globalAlpha=u*.92;g.strokeStyle='#ffd84a';g.shadowColor='#ff6a4d';g.shadowBlur=18;g.lineWidth=4;g.save();g.rotate(t*1.6);g.setLineDash([24,16]);g.beginPath();g.arc(0,0,r1,0,7);g.stroke();g.restore();g.save();g.rotate(-t*1.1);g.strokeStyle='#5fe3ff';g.lineWidth=3;g.setLineDash([14,22]);g.beginPath();g.arc(0,0,r2,0,7);g.stroke();g.restore();
   const b=72*sp,l=22;g.strokeStyle='#fff';g.lineWidth=5;g.setLineDash([]);for(const[sx,sy]of[[-1,-1],[1,-1],[1,1],[-1,1]]){g.beginPath();g.moveTo(sx*b,sy*(b-l));g.lineTo(sx*b,sy*b);g.lineTo(sx*(b-l),sy*b);g.stroke()}g.restore()}
  if(t>=.48&&t<=.85){const fl=Math.exp(-14*(t-.48))*.24;g.save();g.globalAlpha=fl;g.fillStyle='#ffe8a3';g.fillRect(0,0,W,H);g.restore()}
 }
 phude(t);T('Ảnh vệ tinh: Sentinel-2 cloudless 2016, EOX (dữ liệu Copernicus) • Đường: © OpenStreetMap • Độ cao: Terrain Tiles',540,1890,18,{w:500,a:.6,sh:3})}
// ---- phụ đề: chia theo dấu câu, tránh cắt giữa tên riêng và con số
const CUM=['ki lô mét vuông','cây số vuông','cây số','triệu người','phần trăm','vĩ bắc','kinh đông','diện tích','đường bờ','bờ biển','cao tốc','quốc lộ','đường sắt','biên giới','khu công nghiệp','di sản','thế giới','hỗn hợp','thiên nhiên','văn hóa','vườn quốc gia','cửa khẩu','sân bay','cảng biển','đồng bằng','cao nguyên','thành phố','đền tháp','rừng già','công viên','địa chất','núi lửa','vệ tinh','nhà máy','hồ nước','Việt Nam','Trung Quốc','Biển Đông','bình luận','cho mình','chính thức','Lớp thứ nhất','Lớp thứ hai','Lớp thứ ba','tháng 7','năm 2025','cao nhất','láng giềng','trung tâm','phía bắc','phía nam','phía đông','phía tây'].map(x=>nz(x).split(' '));
const PD=[];MOC.canh.forEach(c=>{let q=[];for(const w of c.tu){q.push(w);if(/[.,?:!;]$/.test(w[0])){chia(q);q=[]}}if(q.length)chia(q)});
function chia(q){const n=q.length,cat=Array(n+1).fill(0),z=q.map(w=>nz(w[0])),hoa=s=>/^\p{Lu}/u.test(s);for(let i=1;i<n;i++){const a=q[i-1][0],b=q[i][0];if((hoa(a)&&hoa(b)&&i>1)||(i==1&&hoa(a)&&hoa(b))||/^[\d.,]+$/.test(a)||(/^\d/.test(b)&&/^(năm|tháng|ngày|lộ|số|độ|gần|hơn|dưới|trên)$/i.test(a)))cat[i]=1}for(const G of CUM)for(let i=0;i+G.length<=n;i++)if(G.every((w,j)=>z[i+j]===w))for(let j=1;j<G.length;j++)cat[i+j]=1;const D=[0],V=[0];for(let i=1;i<=n;i++){D[i]=1e9;for(let l=1;l<=7&&l<=i;l++){const L=q.slice(i-l,i).map(w=>w[0]).join(' ').length,k=D[i-l]+(l-4.2)**2+(L>28?50:0)+(i<n&&cat[i]?14:0);if(k<D[i]){D[i]=k;V[i]=i-l}}}const o=[];for(let i=n;i>0;i=V[i])o.unshift(q.slice(V[i],i));PD.push(...o)}
function phude(t){const i=PD.findIndex((q,i)=>t>=q[0][1]-.04&&t<(PD[i+1]?Math.min(PD[i+1][0][1]-.04,q.at(-1)[2]+.35):q.at(-1)[2]+.6));if(i<0)return;T(PD[i].map(w=>w[0]).join(' ').replace(/[.,:;]$/,''),540,1485,56,{w:800,a:cl((t-PD[i][0][1]+.06)/.08),max:960,sh:10})}
window.jpg=t=>{ve(t);if(G.isContextLost()||G.getError())return null;return cv.toDataURL('image/jpeg',.93).slice(23)};window.PDtxt=()=>PD.map(q=>q.map(w=>w[0]).join(' ')).join(' | ');
