// Bộ dựng bản đồ vệ tinh 3D: WebGL2 (địa hình) + canvas 2D (đường nét, chữ)
const W=1080,H=1920,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,u)=>a+(b-a)*u,ez=u=>{u=cl(u);return u*u*u*(u*(6*u-15)+10)},seg=(t,a,d)=>ez((t-a)/d);
const nz=s=>s.toLowerCase().replace(/[.,?:]/g,'');
const at=(i,p)=>{const q=p.split(' ').map(nz),T=MOC.canh[i-1].tu;for(let k=0;k+q.length<=T.length;k++)if(q.every((w,j)=>nz(T[k+j][0])===w))return T[k][1];throw Error('thiếu '+i+' '+p)},C0=i=>MOC.canh[i-1].s,C1=i=>MOC.canh[i-1].e;
const cua=(t,a,b,f=.45)=>Math.min(seg(t,a,f),1-seg(t,b-f,f));
// ---- tọa độ: km quanh tâm tỉnh
const TAM=HH.tam,HM=HH.hm,mx=l=>(l+180)/360,my=l=>(1-Math.asinh(Math.tan(l*Math.PI/180))/Math.PI)/2,U0=mx(TAM[0]),V0=my(TAM[1]),S=40075*Math.cos(TAM[1]*Math.PI/180),X=(l,b)=>[(mx(l)-U0)*S,-(my(b)-V0)*S];
const FOV=Math.tan(17.5*Math.PI/180),ASP=W/H,DY=.17,EXG=5*Math.sqrt(Math.min(1,1200/HM));
let NOI=1,K=null; // máy quay hiện tại
function datMay(c){const[lon,lat,span,p,b,hz=0]=c,z0=hz*EXG*NOI/1000,[x,y]=X(lon,lat),P=p*Math.PI/180,B=b*Math.PI/180,d=span/(2*FOV*ASP),dir=[Math.sin(B),Math.cos(B)];const e=[x-Math.sin(P)*dir[0]*d,y-Math.sin(P)*dir[1]*d,Math.cos(P)*d+z0],f=[Math.sin(P)*dir[0],Math.sin(P)*dir[1],-Math.cos(P)],r=[dir[1],-dir[0],0],u=[Math.cos(P)*dir[0],Math.cos(P)*dir[1],Math.sin(P)];K={e,f,r,u,d,span}}
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function chieu(x,y,z){const q=[x-K.e[0],y-K.e[1],z-K.e[2]],c=Math.max(dot(q,K.f),K.d*.05);return[W/2+dot(q,K.r)/(c*FOV*ASP)*W/2,H/2-(dot(q,K.u)/(c*FOV)+DY)*H/2]}
// ---- WebGL
const gc=document.createElement('canvas');gc.width=W;gc.height=H;const G=gc.getContext('webgl2',{antialias:true,preserveDrawingBuffer:true,alpha:false});
const VS=`#version 300 es
in vec2 a;in float h;uniform vec4 B;uniform vec3 e,f,r,u;uniform float dist,exg,off;out vec2 m;
void main(){m=a;vec2 q=mix(B.xy,B.zw,a);vec3 p=vec3(q,max(h,0.)*exg/1000.+off)-e;float z=dot(p,f);float n=dist*.05,F=dist*8.;
gl_Position=vec4(dot(p,r)/${(FOV*ASP).toFixed(6)},dot(p,u)/${FOV.toFixed(6)}+${DY}*z,(F+n)/(F-n)*z-2.*F*n/(F-n),z);}`;
const FS=`#version 300 es
precision highp float;in vec2 m;out vec4 o;uniform sampler2D sat,cao,mat,ct;uniform vec4 CB;uniform float vung,dim,hyp,cta,xam,sang;uniform vec3 tint[3];uniform vec3 ta;uniform vec4 B;
vec3 grade(vec3 c){float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.5);c=(c-.10)*1.75;c*=vec3(1.05,1.0,.92);return max(c,0.);}
vec3 ramp(float h){vec3 a=vec3(.07,.36,.17),b=vec3(.30,.62,.22),c=vec3(.86,.74,.28),d=vec3(.80,.42,.13),e=vec3(.45,.20,.10),w=vec3(.97,.90,.82);
 return h<8.?mix(a,b,h/8.):h<40.?mix(b,c,(h-8.)/32.):h<180.?mix(c,d,(h-40.)/140.):h<450.?mix(d,e,(h-180.)/270.):mix(e,w,(h-450.)/300.);}
void main(){vec3 c=texture(sat,m).rgb;
 if(vung<.5){c=grade(c);float l=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(l)*vec3(.75,.85,1.)*.32,xam);c*=mix(1.,.24,dim);o=vec4(c,1.);return;}
 vec2 q=mix(B.xy,B.zw,m),k=(q-CB.xy)/(CB.zw-CB.xy);vec2 kk=min(k,1.-k);float w=smoothstep(0.,.10,min(kk.x,kk.y))*cta;if(w>0.)c=mix(c,texture(ct,k).rgb,w);
 c=grade(c);vec3 M=texture(mat,m).rgb;float in_=clamp(M.r+M.g+M.b,0.,1.);vec4 E=texture(cao,m);float h=E.r*E.r*${HM.toFixed(1)},bong=E.g*2.;bool bien=E.b>.5&&in_<.5;
 vec3 y=bien?vec3(.07,.30,.50):ramp(h*${(750/Math.max(750,HM)).toFixed(4)})*mix(1.,bong,.85);
 vec3 s=c*mix(1.,bong,.45);
 vec3 z=mix(s,y,hyp*max(in_,bien?.75:.35));
 float ti=dot(M,ta);z=mix(z,(tint[0]*M.r+tint[1]*M.g+tint[2]*M.b)*(.35+1.1*dot(z,vec3(.3,.59,.11))),clamp(ti,0.,1.));
 z*=mix(mix(1.,.26,dim),sang,in_);
 vec2 mm=min(m,1.-m);o=vec4(z,smoothstep(0.,.05,min(mm.x,mm.y)));}`;
function sh(t,s){const x=G.createShader(t);G.shaderSource(x,s);G.compileShader(x);if(!G.getShaderParameter(x,G.COMPILE_STATUS))throw Error(G.getShaderInfoLog(x));return x}
const PR=G.createProgram();G.attachShader(PR,sh(G.VERTEX_SHADER,VS));G.attachShader(PR,sh(G.FRAGMENT_SHADER,FS));G.bindAttribLocation(PR,0,'a');G.bindAttribLocation(PR,1,'h');G.linkProgram(PR);G.useProgram(PR);const L=n=>G.getUniformLocation(PR,n);
function tex(im,mip=true){const t=G.createTexture();G.bindTexture(G.TEXTURE_2D,t);G.pixelStorei(G.UNPACK_COLORSPACE_CONVERSION_WEBGL,G.NONE);G.texImage2D(G.TEXTURE_2D,0,G.RGBA,G.RGBA,G.UNSIGNED_BYTE,im);for(const k of[G.TEXTURE_WRAP_S,G.TEXTURE_WRAP_T])G.texParameteri(G.TEXTURE_2D,k,G.CLAMP_TO_EDGE);G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MIN_FILTER,mip?G.LINEAR_MIPMAP_LINEAR:G.LINEAR);if(mip){G.generateMipmap(G.TEXTURE_2D);const x=G.getExtension('EXT_texture_filter_anisotropic');if(x)G.texParameterf(G.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,8)}return t}
function luoi(nx,ny,hf){const a=new Float32Array((nx+1)*(ny+1)*3);let k=0;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){a[k++]=i/nx;a[k++]=j/ny;a[k++]=hf?hf(i/nx,j/ny):0}const I=new Uint32Array(nx*ny*6);k=0;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const p=j*(nx+1)+i;I.set([p,p+1,p+nx+1,p+1,p+nx+2,p+nx+1],k);k+=6}const v=G.createVertexArray();G.bindVertexArray(v);G.bindBuffer(G.ARRAY_BUFFER,G.createBuffer());G.bufferData(G.ARRAY_BUFFER,a,G.STATIC_DRAW);G.enableVertexAttribArray(0);G.vertexAttribPointer(0,2,G.FLOAT,false,12,0);G.enableVertexAttribArray(1);G.vertexAttribPointer(1,1,G.FLOAT,false,12,8);G.bindBuffer(G.ELEMENT_ARRAY_BUFFER,G.createBuffer());G.bufferData(G.ELEMENT_ARRAY_BUFFER,I,G.STATIC_DRAW);return{v,n:I.length}}
const anh=u=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>j(Error(u));i.src=u});
const TX={},BB={},km=b=>[(b[0]-U0)*S,-(b[1]-V0)*S,(b[2]-U0)*S,-(b[3]-V0)*S];let DEM,DW,DH,DBB,LV,LP;
function cao(lon,lat){const u=(mx(lon)-DBB[0])/(DBB[2]-DBB[0])*DW,v=(my(lat)-DBB[1])/(DBB[3]-DBB[1])*DH;if(u<0||v<0||u>=DW||v>=DH)return 0;return Math.max(0,DEM[(v|0)*DW+(u|0)])}
const IMG={};
async function nap(){
 for(const n of['vn','rong','vung',...GAN]){const b=await(await fetch('du-lieu/'+n+'.json')).json();BB[n]=km(b);if(n=='vung')BB.v0=b;TX[n]=tex(await anh('du-lieu/'+n+'.jpg'))}
 DBB=await(await fetch('du-lieu/cao.json')).json();const im=await anh('du-lieu/cao.png');DW=im.width;DH=im.height;let c=document.createElement('canvas');c.width=DW;c.height=DH;let x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);let d=x.getImageData(0,0,DW,DH);const MP=2000*S*(DBB[2]-DBB[0])/DW;DEM=new Float32Array(DW*DH);for(let i=0;i<DEM.length;i++)DEM[i]=d.data[i*4]*256+d.data[i*4+1]+d.data[i*4+2]/256-32768;
 for(let j=0;j<DH;j++)for(let i=0;i<DW;i++){const k=j*DW+i,h=DEM[k],l=DEM[j*DW+Math.max(0,i-1)],r=DEM[j*DW+Math.min(DW-1,i+1)],u=DEM[Math.max(0,j-1)*DW+i],o=DEM[Math.min(DH-1,j+1)*DW+i];const nx=-(r-l)/MP*2.2,ny=(o-u)/MP*2.2,q=1/Math.hypot(nx,ny,1),s=(-.55*nx+.55*ny+.63)*q;d.data[k*4]=Math.sqrt(cl(h/HM))*255;d.data[k*4+1]=cl(s/.63*.5)*255;d.data[k*4+2]=h<=0?255:0;d.data[k*4+3]=255}
 // vùng cao và vùng ảnh cùng hệ: vẽ độ cao vào khung của ảnh vệ tinh
 const v=BB.v0,cc=document.createElement('canvas');x.putImageData(d,0,0);cc.width=2304;cc.height=2048;let y=cc.getContext('2d');const sx=2304/(v[2]-v[0]),sy=2048/(v[3]-v[1]);y.fillStyle='#008000';y.fillRect(0,0,2304,2048);y.drawImage(c,(DBB[0]-v[0])*sx,(DBB[1]-v[1])*sy,(DBB[2]-DBB[0])*sx,(DBB[3]-DBB[1])*sy);TX.cao=tex(cc);
 y.globalCompositeOperation='source-over';y.fillStyle='#000';y.fillRect(0,0,2304,2048);y.globalCompositeOperation='lighter';for(const[k,f]of(CU.length?CU:[null]).map((k,i)=>[k,['#f00','#0f0','#00f'][i]])){y.fillStyle=f;y.beginPath();for(const r of k?HH.cu[k]:HH.tinh){r.forEach((q,i)=>{const a=(mx(q[0])-v[0])*sx,b=(my(q[1])-v[1])*sy;i?y.lineTo(a,b):y.moveTo(a,b)});y.closePath()}y.fill()}TX.mat=tex(cc);
 LP=luoi(1,1);const ilat=q=>Math.atan(Math.sinh(Math.PI*(1-2*q)))*180/Math.PI;LV=luoi(900,800,(a,b)=>cao((v[0]+a*(v[2]-v[0]))*360-180,ilat(v[1]+b*(v[3]-v[1]))));
 for(const n of ANH)IMG[n]=await anh('anh/'+n);dat_nhan();await document.fonts.ready;return true}
const v3=c=>c[0]=='r'?c.match(/\d+/g).slice(0,3).map(x=>x/255):[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255);
function vedat(o){G.viewport(0,0,W,H);G.clearColor(.02,.04,.07,1);G.clear(G.COLOR_BUFFER_BIT|G.DEPTH_BUFFER_BIT);G.enable(G.BLEND);G.blendFunc(G.SRC_ALPHA,G.ONE_MINUS_SRC_ALPHA);
 for(const k of['e','f','r','u'])G.uniform3fv(L(k),K[k]);G.uniform1f(L('dist'),K.d);G.uniform1f(L('exg'),EXG*(o.noi??1));G.uniform1f(L('dim'),o.dim);G.uniform1f(L('hyp'),o.hyp);G.uniform1f(L('xam'),o.xam);G.uniform1f(L('sang'),o.sang??1);G.uniform3fv(L('tint'),[...v3(MAU[0]),...v3(MAU[1]),...v3(MAU[2])]);G.uniform3fv(L('ta'),o.ta);
 ['sat','cao','mat','ct'].forEach((n,i)=>G.uniform1i(L(n),i));const T=(i,t)=>{G.activeTexture(G.TEXTURE0+i);G.bindTexture(G.TEXTURE_2D,t)};T(1,TX.cao);T(2,TX.mat);const ct=o.ct||GAN[0]||'vung';T(3,TX[ct]);G.uniform4fv(L('CB'),BB[ct]);G.uniform1f(L('cta'),o.cta||0);
 G.disable(G.DEPTH_TEST);G.uniform1f(L('vung'),0);G.bindVertexArray(LP.v);for(const n of['vn','rong']){if(n=='rong'&&(o.vung_tat||K.span>900))continue;T(0,TX[n]);G.uniform4fv(L('B'),BB[n]);G.uniform1f(L('off'),0);G.drawElements(G.TRIANGLES,LP.n,G.UNSIGNED_INT,0)}
 if(o.ct&&o.ngoai&&o.cta>0){G.uniform1f(L('dim'),0);G.uniform1f(L('xam'),0);T(0,TX[o.ct]);G.uniform4fv(L('B'),BB[o.ct]);G.drawElements(G.TRIANGLES,LP.n,G.UNSIGNED_INT,0);G.uniform1f(L('dim'),o.dim);G.uniform1f(L('xam'),o.xam)}
 if(!o.vung_tat&&K.span<900){G.enable(G.DEPTH_TEST);G.uniform1f(L('vung'),1);T(0,TX.vung);G.uniform4fv(L('B'),BB.vung);G.bindVertexArray(LV.v);G.drawElements(G.TRIANGLES,LV.n,G.UNSIGNED_INT,0)}}
// ---- lớp 2D
const cv=document.getElementById('c');cv.width=W;cv.height=H;const g=cv.getContext('2d'),FN='-apple-system,"SF Pro Display","Helvetica Neue","Be Vietnam Pro","Segoe UI","Noto Sans",Arial';
const P=(l,b,dz=0)=>{const[x,y]=X(l,b);return chieu(x,y,cao(l,b)*EXG*NOI/1000+dz)};
function duong(R,{c='#fff',w=4,glow=18,a=1,gc,dash,fill,dong=false,tu=0,den=1}={}){if(a<=0)return;g.save();g.globalAlpha=a;g.lineJoin=g.lineCap='round';g.beginPath();for(const r of R){const n=r.length,i0=Math.floor(tu*(n-1)),i1=Math.ceil(den*(n-1));for(let i=i0;i<=i1;i++){const p=P(r[i][0],r[i][1]);i>i0?g.lineTo(...p):g.moveTo(...p)}if(dong)g.closePath()}if(fill){g.fillStyle=fill;g.fill()}if(dash)g.setLineDash(dash);g.strokeStyle=gc||c;g.globalAlpha=a*.35;g.lineWidth=w+glow*.7;g.stroke();g.globalAlpha=a*.5;g.lineWidth=w+glow*.3;g.stroke();g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w;g.stroke();g.restore()}
function T(s,x,y,z,{c='#fff',gl='#000',a=1,al='center',w=900,ls=0,sh=16,max}={}){if(a<=0)return;g.save();g.globalAlpha=a;g.font=`${w} ${z}px ${FN}`;g.letterSpacing=ls+'px';if(max){const q=g.measureText(s).width;if(q>max){z*=max/q;g.font=`${w} ${z}px ${FN}`}}g.textAlign=al;g.textBaseline='middle';g.lineJoin='round';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=sh;g.strokeStyle='rgba(3,8,14,.75)';g.lineWidth=z*.13;g.strokeText(s,x,y);g.shadowColor=gl;g.shadowBlur=z*.45;g.fillStyle=c;g.fillText(s,x,y);g.shadowBlur=0;g.fillText(s,x,y);g.restore()}
function tieude(t,a,b,k,s,c='#5fe3ff'){const u=cua(t,a,b,.35);if(u<=0)return;const d=(1-u)*24;T(k.toUpperCase(),540,205+d,36,{a:u,w:700,ls:7,c:'#fff',gl:c,max:960});s.forEach((x,i)=>T(x.toUpperCase(),540,285+i*82+d,80,{a:u,c:'#fff',gl:c,max:980}))}
function so(t,a,b,k,s,c='#ffe066',y=1205){const u=cua(t,a,b,.3);if(u<=0)return;T(k.toUpperCase(),540,y,34,{a:u,w:700,ls:6,gl:c});T(s,540,y+74,92,{a:u,c,gl:c,max:1000})}
const RR=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
function ghim(t,a,b,q,s,c,dx=0,dy=-170,phu){const u=cua(t,a,b,.3);if(u<=0)return;const p=P(q[0],q[1]),e=1+.25*Math.exp(-7*(t-a))*Math.cos(12*(t-a)),w=(t*1.0)%1;g.save();g.globalAlpha=u*(1-w);g.strokeStyle=c;g.lineWidth=5;g.beginPath();g.arc(p[0],p[1],12+w*46,0,7);g.stroke();g.globalAlpha=u;g.lineWidth=4;g.shadowColor=c;g.shadowBlur=14;g.beginPath();g.moveTo(...p);g.lineTo(p[0]+dx,p[1]+dy);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(p[0],p[1],10,0,7);g.fill();g.stroke();g.font=`800 42px ${FN}`;const n=Math.max(g.measureText(s).width,phu?(g.font=`600 27px ${FN}`,g.measureText(phu).width):0)+62,h=phu?104:72,x=cl(p[0]+dx,n/2+24,W-n/2-24),y=p[1]+dy;g.translate(x,y);g.scale(e*u,e*u);const L=g.createLinearGradient(-n/2,0,n/2,0);L.addColorStop(0,c);L.addColorStop(1,mau(c,-.35));g.fillStyle=L;RR(-n/2,-h/2,n,h,16);g.fill();g.shadowBlur=0;g.lineWidth=2.5;g.strokeStyle='rgba(255,255,255,.65)';g.stroke();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`800 42px ${FN}`;g.fillText(s,0,phu?-16:2);if(phu){g.font=`600 27px ${FN}`;g.fillText(phu,0,27)}g.restore()}
const mau=(c,k)=>'rgb('+v3(c).map(x=>Math.round(255*cl(k<0?x*(1+k):x+(1-x)*k))).join()+')';
function nhan(t,a,b,q,s,phu,c,z=54,dy=0){const u=cua(t,a,b,.35);if(u<=0)return;const p=P(q[0],q[1]);p[1]+=dy;T(s.toUpperCase(),p[0],p[1],z,{a:u,gl:c,ls:2});if(phu)T(phu.toUpperCase(),p[0],p[1]+z*.85,26,{a:u,w:700,ls:4,gl:c})}
function theanh(t,a,b,n,x,y,w,h,s,c,ng){const u=cua(t,a,b,.4);if(u<=0)return;const im=IMG[n];g.save();g.translate(x,y+(1-u)*50);g.globalAlpha=u;g.shadowColor=c;g.shadowBlur=30;g.fillStyle='#08121c';RR(-w/2,-h/2,w,h,24);g.fill();g.shadowBlur=0;g.save();RR(-w/2,-h/2,w,h,24);g.clip();const z=1.04+.05*cl((t-a)/6),k=Math.max(w/im.width,h/im.height)*z;g.drawImage(im,-im.width*k/2,-h/2-(im.height*k-h)*.18,im.width*k,im.height*k);const L=g.createLinearGradient(0,h/2-130,0,h/2);L.addColorStop(0,'rgba(0,0,0,0)');L.addColorStop(1,'rgba(0,0,0,.85)');g.fillStyle=L;g.fillRect(-w/2,h/2-130,w,130);g.restore();g.lineWidth=5;g.strokeStyle=c;RR(-w/2,-h/2,w,h,24);g.stroke();T(s,0,h/2-58,46,{gl:c,a:u});T(ng,0,h/2-20,20,{w:500,a:u*.85,sh:4});g.restore()}
