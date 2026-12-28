# python3 chuan_bi.py kich-ban/NN-ten.json THU_MUC : tải ảnh vệ tinh, độ cao, đường, ranh giới cũ -> THU_MUC/du-lieu
import sys,io,urllib.request,urllib.parse,collections,shutil,time,numpy as np,warnings
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw
from chung import *
warnings.filterwarnings('ignore');K=doc_kb(sys.argv[1]);D=sys.argv[2]+'/du-lieu';os.makedirs(D+'/xa',exist_ok=True);ma=K['ma']
def lay(u,data=None,n=4):
    for k in range(n):
        try:return urllib.request.urlopen(urllib.request.Request(u,data=data,headers=UA),timeout=60).read()
        except Exception:
            if k==n-1:raise
            time.sleep(1+k)
def o(lon,lat,z):n=2**z;r=math.radians(lat);return (lon+180)/360*n,(1-math.asinh(math.tan(r))/math.pi)/2*n
SAT='https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg';DEM='https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'
def o_so(b,z):x0,y1=o(b[0],b[1],z);x1,y0=o(b[2],b[3],z);return [int(q) for q in(x0,y0,x1,y1)]
def ghep(ten,url,z,b,ext):
    khoa=dict(z=z,b=[round(q,4) for q in b]);kf=f'{D}/{ten}.khoa'
    if os.path.exists(kf) and json.load(open(kf))==khoa:return
    x0,y0,x1,y1=o_so(b,z);im=Image.new('RGB',((x1-x0+1)*256,(y1-y0+1)*256));L=[(x,y) for x in range(x0,x1+1) for y in range(y0,y1+1)]
    with ThreadPoolExecutor(8) as p:
        for (x,y),d in zip(L,p.map(lambda q:lay(url.format(z=z,x=q[0],y=q[1])),L)):im.paste(Image.open(io.BytesIO(d)).convert('RGB'),((x-x0)*256,(y-y0)*256))
    im.save(f'{D}/{ten}.{ext}',**({'quality':92} if ext=='jpg' else {}));n=2**z
    json.dump([x0/n,y0/n,(x1+1)/n,(y1+1)/n],open(f'{D}/{ten}.json','w'));json.dump(khoa,open(kf,'w'));print(ten,'z',z,len(L),'ô',im.size,flush=True)
P=polys(GOC[ma]);k0=SO[str(ma)]['khung'];bb=list(k0)
G=[g for c in K['canh'] for g in c.get('ghim',[])+c.get('gan',[])]
for g in G:   # đảo gần bờ thì nới khung ảnh; đảo rất xa chỉ hiện ở tầm nhìn toàn quốc
    if not g.get('xa'):bb=[min(bb[0],g['lon']-.12),min(bb[1],g['lat']-.12),max(bb[2],g['lon']+.12),max(bb[3],g['lat']+.12)]
p=.09*max(bb[2]-bb[0],bb[3]-bb[1]);bb=[bb[0]-p,bb[1]-p,bb[2]+p,bb[3]+p]
def chon(zs,mx):
    for z in zs:
        q=o_so(bb,z)
        if (q[2]-q[0]+1)*(q[3]-q[1]+1)<=mx and max(q[2]-q[0],q[3]-q[1])<31:return z
    return zs[-1]
for x in('vn.jpg','vn.json'):shutil.copy(DL+'/'+x,D)
cx,cy=(k0[0]+k0[2])/2,(k0[1]+k0[3])/2;r=max(3.2,(max(k0[2]-k0[0],k0[3]-k0[1]))*1.3)
ghep('rong',SAT,8,(cx-r,cy-r,cx+r,cy+r),'jpg');ghep('vung',SAT,chon((12,11,10,9),340),bb,'jpg');ghep('cao',DEM,chon((11,10,9),130),bb,'png')
def bo_gai(f):
    # dữ liệu độ cao có vài điểm vọt sai hàng trăm mét, dựng 3D sẽ thành gai nhọn: thay bằng trung vị quanh đó
    from scipy.ndimage import median_filter
    a=np.array(Image.open(f).convert('RGB'));b=a.astype(np.float32);h=b[...,0]*256+b[...,1]+b[...,2]/256-32768
    m=median_filter(h,15);d=((m<25)&(h-m>250))|(h-m>900)
    if d.any():
        v=m[d]+32768;a[d]=np.stack([v//256,v%256,(v%1)*256],-1).astype(np.uint8);Image.fromarray(a).save(f)
    print('độ cao: sửa',int(d.sum()),'điểm gai')
bo_gai(D+'/cao.png')
n=0
for i,c in enumerate(K['canh'],1):
    for g in c.get('gan',[]):
        s=g.get('span',14)
        if s<=45:
            q=.075 if s<=17 else .15;n+=1;ghep(f'gan{i}_{c["gan"].index(g)}',SAT,14 if q<.1 else 13,(g['lon']-q,g['lat']-q,g['lon']+q,g['lat']+q),'jpg')
# --- ranh giới tỉnh cũ, ghép từ xã phường hiện nay
def vien(files):
    S=collections.Counter()
    for f in files:
        for c in polys(f):
            for r in c:
                q=[(round(x[0],6),round(x[1],6)) for x in r]
                for a,b in zip(q,q[1:]):
                    if a!=b:S[(min(a,b),max(a,b))]+=1
    N=collections.defaultdict(set)
    for (a,b),m in S.items():
        if m==1:N[a].add(b);N[b].add(a)
    R=[]
    while N:
        a=next(iter(N));c=[a]
        while N.get(a):
            b=N[a].pop();N[b].discard(a)
            if not N[a]:N.pop(a)
            c.append(b);a=b
        N.pop(a,None)
        if len(c)>20:R.append(rdp(c,EPS))
    R.sort(key=dt,reverse=True);return [r for r in R if dt(r)>2e-5][:60]
EPS=max(.0006,(k0[3]-k0[1])/2500);X=XA[str(ma)];cu={}
if X.get('cu') and any(c['hinh']=='gop' or c.get('vung') for c in K['canh']):
    U=f'https://raw.githubusercontent.com/ThangLeQuoc/vietnamese-provinces-database/{XA["commit"]}/json/geojson/{X["thu_muc"]}/wards/'
    T=[x for x in X['xa'] if not os.path.exists(f'{D}/xa/{x}.geojson')]
    def tx(x):
        d=lay(U+x+'.geojson');open(f'{D}/xa/{x}.geojson','wb').write(d)
    with ThreadPoolExecutor(8) as e:list(e.map(tx,T))
    print('xã phường',len(X['xa']),'tải mới',len(T),flush=True);B=[q[0] for q in X['cu']]+[10**6]
    for (a,ten),b in zip(X['cu'],B[1:]):
        F=[f'{D}/xa/{x}.geojson' for x in X['xa'] if a<=int(x.split('_')[0])<b and x.split('_',1)[1] not in('hoang_sa','truong_sa')]
        cu[ten]=vien(F);print('  tỉnh cũ',ten,len(F),'xã, đo được',round(sum(dt(r) for r in cu[ten])*111.2**2*math.cos(math.radians(cy))),'km²')
def tam(R):
    r=R[0];b=[f(q[i] for q in r) for f,i in((min,0),(min,1),(max,0),(max,1))];w=220;s=w/max(b[2]-b[0],b[3]-b[1]);im=Image.new('L',(w+4,w+4));ImageDraw.Draw(im).polygon([((q[0]-b[0])*s+2,(b[3]-q[1])*s+2) for q in r],fill=1)
    M=np.asarray(im);T=np.zeros(M.shape);A=M.copy();k=0   # điểm nằm sâu nhất bên trong
    while A.any():T+=A;A=A&np.roll(A,1,0)&np.roll(A,-1,0)&np.roll(A,1,1)&np.roll(A,-1,1)
    y,x=np.unravel_index(np.argmax(T),T.shape);return [round((x-2)/s+b[0],4),round(b[3]-(y-2)/s,4)]
tinh=[rdp(c[0],EPS) for c in P if dt(c[0])>1.2e-5];tinh.sort(key=dt,reverse=True)
if ma==21:tinh+=[rdp(c[0],.002) for c in polys(GOC['hs'])]
if ma==23:tinh+=[rdp(c[0],.002) for c in polys(GOC['ts'])]
# --- tỉnh giáp ranh, toàn quốc, bờ biển
ten2ma={v['ten']:k for k,v in TINH.items()};giap={}
goc=[q for c in P for q in c[0]];O=collections.defaultdict(int)
for t,h,_ in SO[str(ma)]['giap']:
    m=ten2ma[t];Q=polys(GOC[m]);giap[m]=dict(ten=t,p=[rdp(c[0],EPS*2) for c in Q if dt(c[0])>2e-4])
    for c in Q:
        for a,b in zip(c[0],c[0][1:]):
            u=max(1,int(math.hypot(a[0]-b[0],a[1]-b[1])/.004))
            for i in range(u):O[(round((a[0]+(b[0]-a[0])*i/u)/.01),round((a[1]+(b[1]-a[1])*i/u)/.01))]=m
    S=[q for q in goc if O.get((round(q[0]/.01),round(q[1]/.01)))==m];giap[m]['ranh']=[round(sum(q[i] for q in S)/max(1,len(S)),4) for i in(0,1)] if S else tam([max(giap[m]['p'],key=dt)]);giap[m]['tam']=tam([max(giap[m]['p'],key=dt)])
b=json.load(open(D+'/cao.json'));a=np.asarray(Image.open(D+'/cao.png').convert('RGB')).astype(np.float32);h=a[...,0]*256+a[...,1]+a[...,2]/256-32768
def cao(q):
    u,v=o(q[0],q[1],0);x=int((u-b[0])/(b[2]-b[0])*h.shape[1]);y=int((v-b[1])/(b[3]-b[1])*h.shape[0]);return h[y,x] if 0<=y<h.shape[0] and 0<=x<h.shape[1] else -9
BO=[];BG=[]
for r in [tinh[0]]:
    s=1 if sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(r,r[1:]+r[:1]))>0 else -1;cur=[]
    F=[]
    for p,q in zip(r,r[1:]):
        L=math.hypot(q[0]-p[0],q[1]-p[1]) or 1;nx,ny=(q[1]-p[1])/L*s,-(q[0]-p[0])/L*s;m=((p[0]+q[0])/2,(p[1]+q[1])/2)
        gan_tinh=any(O.get((round(m[0]/.01)+i,round(m[1]/.01)+j)) for i in(-1,0,1) for j in(-1,0,1))
        # phía ngoài có đảo của chính tỉnh này, hoặc nước ở xa hơn, thì là bờ vịnh chứ không phải biên giới
        dao=any(trong((m[0]+nx*d,m[1]+ny*d),[[c] for c in tinh[1:]]) for d in(.02,.04,.07,.1,.14,.18))
        F.append(not gan_tinh and (dao or sum(cao((m[0]+nx*d,m[1]+ny*d))<=0 for d in(.02,.035,.05,.07))>=3 or sum(cao((m[0]+nx*d,m[1]+ny*d))<=0 for d in(.03,.06,.1,.15))>=2))
    GT=[any(O.get((round((p[0]+q[0])/2/.01)+i,round((p[1]+q[1])/2/.01)+j)) for i in(-1,0,1) for j in(-1,0,1)) for p,q in zip(r,r[1:])]
    # lấp chỗ hở ngắn ở cửa sông
    i=0
    while i<len(F):
        if not F[i]:
            j=i
            while j<len(F) and not F[j]:j+=1
            if 0<i and j<len(F) and sum(math.hypot(r[k+1][0]-r[k][0],r[k+1][1]-r[k][1]) for k in range(i,j))<.09:F[i:j]=[True]*(j-i)
            i=j
        else:i+=1
    for k,f in enumerate(F):
        if f:
            if not cur:cur=[r[k]]
            cur.append(r[k+1])
        elif cur:BO.append(cur);cur=[]
    if cur:BO.append(cur)
    cur=[]
    for k,f in enumerate(F):
        if not f and not GT[k]:
            if not cur:cur=[r[k]]
            cur.append(r[k+1])
        elif cur:BG.append(cur);cur=[]
    if cur:BG.append(cur)
BO=[c for c in BO if sum(math.hypot(q[0]-p[0],q[1]-p[1]) for p,q in zip(c,c[1:]))>.05]
km=sum(math.hypot((q[0]-p[0])*111.3*math.cos(math.radians(cy)),(q[1]-p[1])*110.6) for c in BO for p,q in zip(c,c[1:]))
# --- đường sá OSM theo tên hoặc số hiệu trong kịch bản
DG=[d for c in K['canh'] for d in c.get('duong',[])];duong={}
if DG:
    kf=D+'/osm.khoa';khoa=json.dumps([DG,bb],ensure_ascii=False)
    if not(os.path.exists(kf) and open(kf).read()==khoa):
        bx=f'({bb[1]},{bb[0]},{bb[3]},{bb[2]})';q='[out:json][timeout:90];('
        for d in DG:
            if d.get('sat'):q+=f'way["railway"="rail"]["usage"="main"]{bx};'
            for r in d.get('ref',[]):q+=f'way["highway"]["ref"~"(^|;) ?{re.escape(r)} ?(;|$)"]{bx};'.replace('\\','\\\\')
            if d.get('ten_osm'):q+=f'way["name"~"{d["ten_osm"]}"]{bx};'
        q+=');out tags geom;'
        for u in('https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter'):
            try:d=lay(u,urllib.parse.urlencode({'data':q}).encode(),2);json.loads(d);break
            except Exception as e:print('đường sá:',u,e);d=None
        assert d,'không lấy được đường sá, chạy lại sau';open(D+'/osm.json','wb').write(d);open(kf,'w').write(khoa)
    E=json.load(open(D+'/osm.json'))['elements']
    for i,d in enumerate(DG):
        R=[]
        for e in E:
            t=e['tags'];rf=[x.strip() for x in (t.get('ref') or '').split(';')]
            if (d.get('sat') and t.get('railway')=='rail') or (t.get('highway') and set(rf)&set(d.get('ref',[]))) or (d.get('ten_osm') and re.search(d['ten_osm'],t.get('name') or '')):R.append(rdp([(p['lon'],p['lat']) for p in e['geometry']],EPS*.5))
        duong[d['nhan']]=R;print('  đường',d['nhan'],len(R),'đoạn')
        if not R:print('  CẢNH BÁO: không thấy tuyến này trong OpenStreetMap, sửa ref/ten_osm')
VN=[]
for m,f in GOC.items():VN.append(dict(m=m,p=[rdp(c[0],.006) if len(c[0])>12 else [q[:2] for q in c[0]] for c in polys(f) if len(c[0])>12 or m in('hs','ts')]))
v=h[h>0];hm=max(700.,float(np.percentile(v,99.9)))
from PIL import ImageStat
trong_anh=[f'gan{i}_{j}' for i,c in enumerate(K['canh'],1) for j,g in enumerate(c.get('gan',[])) if g.get('span',14)<=45 and max(ImageStat.Stat(Image.open(f'{D}/gan{i}_{j}.jpg')).stddev)<2]
if trong_anh:print('không có ảnh vệ tinh, sẽ tô màu đảo:',trong_anh)
json.dump(dict(gan_trong=trong_anh,tinh=tinh,cu=cu,cu_tam={k:tam(v) for k,v in cu.items()},tam=tam(tinh),giap=giap,bo=BO,bg=BG,duong=duong,vn=VN,khung=k0,hm=round(hm)),open(D+'/hinh-hoc.json','w'),ensure_ascii=False,separators=(',',':'))
for A in [a for c in K['canh'] for a in c.get('anh',[]) if a.get('commons')]:   # ảnh Wikimedia Commons theo đúng tên tệp
    os.makedirs(sys.argv[2]+'/anh',exist_ok=True);g=sys.argv[2]+'/anh/'+A['tep']
    if os.path.exists(g):continue
    q=json.loads(lay('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(dict(action='query',format='json',titles=A['commons'],prop='imageinfo',iiprop='url|extmetadata',iiurlwidth=1280))))
    I=list(q['query']['pages'].values())[0]['imageinfo'][0];M=I['extmetadata'];Image.open(io.BytesIO(lay(I['thumburl']))).convert('RGB').save(g,quality=92)
    print('ảnh',A['tep'],'| tác giả:',re.sub('<[^>]+>','',M.get('Artist',{}).get('value','?')).strip(),'| giấy phép:',M.get('LicenseShortName',{}).get('value','?'),'-> ghi vào trường nguon')
print('bờ biển nhận diện',len(BO),'đoạn, khoảng',round(km),'km (chỉ để vẽ, không dùng làm số liệu)');print('XONG',TINH[ma]['ten'])
