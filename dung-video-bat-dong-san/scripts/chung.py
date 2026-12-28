# Hàm dùng chung: đọc kịch bản, hình học, tìm dữ liệu
import json,os,re,sys,math,glob,unicodedata,csv,builtins
for _s in(sys.stdout,sys.stderr):   # Windows: in được tiếng Việt
    if hasattr(_s,'reconfigure'):_s.reconfigure(encoding='utf-8',errors='replace')
def open(f,m='r',**k):   # luôn đọc ghi chữ bằng UTF-8, không phụ thuộc hệ điều hành
    if 'b' not in m:k.setdefault('encoding','utf-8')
    return builtins.open(f,m,**k)
SK=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));DL=SK+'/assets/du-lieu'
XA=json.load(open(DL+'/xa.json'));SO=json.load(open(DL+'/so-lieu-dia-hinh.json'))
TINH={int(r['ma']):r for r in csv.DictReader(open(DL+'/34-tinh-thanh.csv',encoding='utf-8-sig'))}
UA={'User-Agent':'map-video-builder/1.0'}
nz=lambda s:re.sub(r'[.,?:!;"“”]','',s.lower())
kd=lambda s:re.sub(r'[^a-z0-9]+','-',unicodedata.normalize('NFD',s.lower().replace('đ','d')).encode('ascii','ignore').decode()).strip('-')
def polys(f):
    d=json.load(open(f));G=d.get('features',[d])[0];G=G.get('geometry',G);return G['coordinates'] if G['type']=='MultiPolygon' else [G['coordinates']]
GOC={}
for f in glob.glob(DL+'/goc/*.geojson'):
    n=int(re.search(r'(\d+)_',os.path.basename(f))[1]);GOC['hs' if n==32 and 'khu' in f else 'ts' if n==59 else n]=f
def rdp(p,e):
    keep={0,len(p)-1};st=[(0,len(p)-1)]
    while st:
        a,b=st.pop();ax,ay=p[a][:2];dx,dy=p[b][0]-ax,p[b][1]-ay;L=math.hypot(dx,dy);m=0;k=None
        for i in range(a+1,b):
            q=abs(dy*(p[i][0]-ax)-dx*(p[i][1]-ay))/L if L else math.hypot(p[i][0]-ax,p[i][1]-ay)
            if q>m:m,k=q,i
        if m>e:keep.add(k);st+=[(a,k),(k,b)]
    return [[round(c,5) for c in p[i][:2]] for i in sorted(keep)]
dt=lambda r:abs(sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(r,r[1:]+r[:1])))/2
def trong(q,P):
    s=False
    for c in P:
        r=c[0]
        for a,b in zip(r,r[1:]):
            if (a[1]>q[1])!=(b[1]>q[1]) and q[0]<(b[0]-a[0])*(q[1]-a[1])/(b[1]-a[1])+a[0]:s=not s
    return s
def cau_hinh(k):   # biến môi trường, rồi tới duong-dan.json (riêng từng máy, không đưa lên GitHub)
    f=SK+'/duong-dan.json';return os.environ.get(k) or (json.load(open(f)).get(k) if os.path.exists(f) else None)
def tre(K,canh):   # địa danh hiện quá sát lúc hết cảnh: người xem không kịp thấy
    N=[]
    for i,(c,m) in enumerate(zip(K['canh'],canh),1):
        T=[nz(w[0]) for w in m['tu']]
        for ten,can in(('gan',1.9),('ghim',.9)):
            for g in c.get(ten,[]):
                q=[nz(x) for x in (g.get('khi') or '').split()]
                if not q:continue
                k=next((k for k in range(len(T)) if T[k:k+len(q)]==q),None)
                if k is not None and m['e']-m['tu'][k][1]<can-.05:N.append(f'{i}: {ten} "{g["ten"]}" chỉ còn {m["e"]-m["tu"][k][1]:.1f} giây trước khi hết cảnh (cần {can}); đặt `khi` ở cụm từ sớm hơn')
    return N
def uoc(K):   # mốc giây ước theo số âm tiết
    t=.1;S=[]
    for i,c in enumerate(K['canh']):
        s=0 if not i else t-.1;tu=[]
        for w in c['loi'].split():
            d=.225*max(1,len(doc_tu(w,K.get('doc',{})).split()));tu.append([w,round(t,3),round(t+d,3)]);t+=d+(.22 if w[-1] in '.?!' else .1 if w[-1] in ',:;' else 0)
        t+=.3;S.append(dict(s=round(s,3),tu=tu,e=round(t-.1,3)))
    S[-1]['e']=round(t+1,3);return dict(dai=round(t+1,3),uoc=True,canh=S)
def doc_kb(f):
    K=json.load(open(f));K['ma']=int(K['ma']);return K
def diem(K):
    for i,c in enumerate(K['canh'],1):
        for g in c.get('ghim',[]):yield i,c,g
# số -> chữ
CS='không một hai ba bốn năm sáu bảy tám chín'.split()
def _ba(n,du):
    t,c,d=n//100,n//10%10,n%10;o=[]
    if t or du:o+=[CS[t],'trăm']
    if c==0 and d and (t or du):o.append('linh')
    elif c==1:o.append('mười')
    elif c>1:o+=[CS[c],'mươi']
    if d:o.append('mốt' if d==1 and c>1 else 'lăm' if d==5 and c else 'tư' if d==4 and c>1 else CS[d])
    return o
def so_chu(s):
    if ',' in s:a,b=s.split(',');return so_chu(a)+' phẩy '+(' '.join(CS[int(x)] for x in b) if b[0]=='0' or len(b)>2 else so_chu(b))
    n=int(s.replace('.',''));
    if n==0:return 'không'
    o=[];D=['','nghìn','triệu','tỷ'];g=[]
    while n:g.append(n%1000);n//=1000
    for i in range(len(g)-1,-1,-1):
        if g[i]:o+=_ba(g[i],i<len(g)-1)+([D[i]] if i else [])
    return ' '.join(o)
DOC={'UNESCO':'U-nét-xcô','Ramsar':'Ram-sa','GDP':'gi đi pi','%':'phần trăm','km':'ki lô mét'}
def doc_tu(w,rieng={}):
    b=w.strip('.,?:!');
    if b in rieng:return w.replace(b,rieng[b])
    if b in DOC:return w.replace(b,DOC[b])
    if re.fullmatch(r'\d{1,3}(\.\d{3})+(,\d+)?|\d+(,\d+)?',b):return w.replace(b,so_chu(b))
    return w

# so lời với chữ máy nghe được
nz2=lambda s:re.sub(r'[\W_]','',s.lower())
def nghe_ra(t):   # đổi số, đơn vị máy nghe viết tắt về dạng đọc
    t=re.sub(r'(\d)(km|m|ha|MW|%)(?!\w)',r'\1 \2',t);D={'km':'ki lô mét','m':'mét','ha':'héc ta','MW':'mê ga oát','megawatt':'mê ga oát','v1':'về một','%':'phần trăm'}
    return [nz2(v) for w in t.replace('-',' ').split() for v in D.get(w.strip('.,?!') if w.strip('.,?!') in D else w.strip('.,?!').lower(),doc_tu(w)).split() if nz2(v)]
def lech_chu(loi,t):
    # chữ thiếu, thừa. Chữ nghe hơi khác, hoặc tên bị tách (Campuchia / căm pu chia), không tính vì thường do máy nghe
    import difflib
    A=[nz2(w) for w in loi.replace('-',' ').split() if nz2(w)];B=nghe_ra(t);T=[];H=[]
    for _,a,b,x,y in difflib.SequenceMatcher(None,A,B,autojunk=False).get_opcodes():
        if difflib.SequenceMatcher(None,''.join(A[a:b]),''.join(B[x:y]),autojunk=False).ratio()>=.6:continue
        if b-a>y-x:T.append(' '.join(A[a:b]))
        elif y-x>b-a:H.append(' '.join(B[x:y]))
    return T,H
