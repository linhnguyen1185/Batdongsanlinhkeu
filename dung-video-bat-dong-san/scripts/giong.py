# python3 giong.py kich-ban/NN.json THU_MUC [--lai 3,7]  : thu giọng VieNeu, kiểm từng câu, lấy mốc từng từ -> giong.wav, moc.json
#        [--co-san THU_MUC] : dùng tiếng có sẵn c1.wav, c2.wav… (mỗi cảnh một tệp) từ bất kỳ giọng nào, không cần VieNeu
#        [--uoc] : chỉ ước mốc theo số âm tiết để xem ảnh trước khi thu, không tạo giọng
import sys,os,subprocess,json,glob,shutil
from chung import doc_kb,doc_tu,uoc,cau_hinh,open,lech_chu
def co(k):return sys.argv[sys.argv.index(k)+1] if k in sys.argv else None
if '--uoc' in sys.argv:
    K=doc_kb(sys.argv[1]);D=sys.argv[2];os.makedirs(D,exist_ok=True)
    if os.path.exists(D+'/giong.wav'):sys.exit('Đã có giọng thật trong thư mục này, không ghi đè mốc.')
    M=uoc(K);json.dump(M,open(D+'/moc.json','w'),ensure_ascii=False);print('ước',M['dai'],'giây');sys.exit()
def tim():
    for p in [cau_hinh('PY_WHISPER'),sys.executable]+glob.glob('/Library/Frameworks/Python.framework/Versions/3.*/bin/python3')+[shutil.which(x) for x in('python3','python')]:
        if p and os.path.exists(p) and subprocess.run([p,'-c','import whisper,numpy'],capture_output=True).returncode==0:return p
    sys.exit('Cần Python có openai-whisper: đặt PY_WHISPER trong duong-dan.json')
if not os.environ.get('_TRONG'):
    p=tim();sys.exit(subprocess.run([p]+sys.argv,env=dict(os.environ,_TRONG='1')).returncode)
import re,difflib,wave,numpy as np,whisper,warnings
warnings.filterwarnings('ignore')
CS=co('--co-san');VN=cau_hinh('DOC_GIONG');VN=[VN] if VN else [cau_hinh('PY_VIENEU') or sys.executable,os.path.dirname(os.path.abspath(__file__))+'/doc_giong.py']
if not CS and not os.path.exists(VN[0]):sys.exit(f'Không thấy {VN[0]}: sửa DOC_GIONG hoặc PY_VIENEU trong duong-dan.json, hoặc dùng --co-san THU_MUC')
K=doc_kb(sys.argv[1]);D=sys.argv[2]+'/giong/';os.makedirs(D,exist_ok=True);SR=48000;TD=float(K.get('toc_do',.92));GI=K.get('giong','Hải Đăng')
lai=[int(x) for x in sys.argv[sys.argv.index('--lai')+1].split(',')] if '--lai' in sys.argv else []
C=[dict(goc=c['loi'].split(),doc=[doc_tu(w,K.get('doc',{})).split() for w in c['loi'].split()]) for c in K['canh']]
for c in C:   # giọng máy hay nuốt chữ Hồ trong "phố Hồ Chí Minh": chèn dấu phẩy ngầm, phụ đề giữ nguyên
    for i in range(len(c['goc'])-1):
        if c['goc'][i].lower()=='phố' and c['goc'][i+1]=='Hồ' and c['doc'][i]:c['doc'][i][-1]+=','
for c in C:c['loi']=' '.join(w for d in c['doc'] for w in d)
kf=D+'cu.json';cu=json.load(open(kf)) if os.path.exists(kf) else {}
GI='có sẵn' if CS else GI
if CS and lai:sys.exit('--lai không dùng chung với --co-san: thay tệp cN.wav rồi chạy lại')
nz=lambda s:re.sub(r'[\W_]','',s.lower());m=whisper.load_model('small')
goi='. '.join(dict.fromkeys([K['ten']]+[g['ten'] for c in K['canh'] for g in c.get('ghim',[])]))[:220]
CACH={}
def nghe(f,goc=False):
    if f not in CACH:CACH[f]=m.transcribe(f,language='vi',fp16=False,word_timestamps=True,condition_on_previous_text=False,initial_prompt=goi)
    return CACH[f]
def diem(f,c):
    # chấm trên dạng chữ và dạng số; phạt khi số từ nhận ra lệch nhiều (nuốt/lặp chữ)
    B=[nz(w) for w in nghe(f)['text'].split() if nz(w)];return max(difflib.SequenceMatcher(None,A,B,autojunk=False).ratio()-.02*max(0,len(A)-len(B)-2)*(k==0) for k,A in enumerate(([nz(w) for w in c['goc']],[nz(w) for w in c['loi'].split()])))
def lech(f,c):return lech_chu(c['loi'],nghe(f)['text'])
def thu(ds,n):
    # gộp mọi câu cần thu vào một lần nạp mô hình
    if not ds:return
    J=D+'thu.json';json.dump(dict(canh=[dict(loi=C[i-1]['loi']) for i in ds for _ in range(n)]),open(J,'w'),ensure_ascii=False)
    r=subprocess.run([*VN,'--tep',J,'--giong',GI,'--ra',D+'thu.wav','--de'],capture_output=True,text=True)
    if r.returncode:sys.exit(r.stderr[-800:])
    k=0
    for i in ds:
        L=[]
        for _ in range(n):k+=1;f=f'{D}thu-canh-{k}.wav';CACH.pop(f,None);L.append((diem(f,C[i-1]),f))
        L.sort(reverse=True);dich=f'{D}c{i}.wav'
        if cu.get(str(i),{}).get('loi')==C[i-1]['loi'] and i not in lai and cu[str(i)]['d']>=L[0][0]:continue
        shutil.copy(L[0][1],dich);CACH[dich]=CACH[L[0][1]];cu[str(i)]=dict(loi=C[i-1]['loi'],d=round(L[0][0],3),g=GI)
    json.dump(cu,open(kf,'w'),ensure_ascii=False)
can=[i for i,c in enumerate(C,1) if i in lai or cu.get(str(i),{}).get('loi')!=c['loi'] or cu[str(i)].get('g')!=GI or not os.path.exists(f'{D}c{i}.wav')]
if CS:
    can=[]
    for i,c in enumerate(C,1):
        f=f'{CS}/c{i}.wav'
        if not os.path.exists(f):sys.exit('thiếu tệp '+f)
        if os.path.abspath(f)!=os.path.abspath(f'{D}c{i}.wav'):shutil.copy(f,f'{D}c{i}.wav')
        CACH.pop(f'{D}c{i}.wav',None);cu[str(i)]=dict(loi=c['loi'],d=round(diem(f'{D}c{i}.wav',c),3),g=GI)
    json.dump(cu,open(kf,'w'),ensure_ascii=False)
thu(can,1);yeu=[i for i in can if cu[str(i)]['d']<.86 or lech(f'{D}c{i}.wav',C[i-1])[0]];print('câu thu:',can,'thu thêm lượt:',yeu,flush=True);thu(yeu,3)
NGHI=[];out=[np.zeros(int(.1*SR))];t=.1;S=[]
for i,c in enumerate(C,1):
    f=f'{D}c{i}.wav';x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-af',f'atempo={TD}','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
    a=np.flatnonzero(np.abs(x)>.012);dau=max(0,a[0]-480);x=x[dau:a[-1]+3800];r=nghe(f)
    W=[(nz(w['word']),max(0,w['start']/TD-dau/SR),max(0,w['end']/TD-dau/SR)) for s in r['segments'] for w in s['words'] if nz(w['word'])]
    lo=[nz(w) for d in c['doc'] for w in d];own=[];k=0
    for d in c['doc']:own.append((k,k+len(d)));k+=len(d)
    B=[w[0] for w in W];pos=np.cumsum([0]+[len(w)+1 for w in lo]);X=[0.];Y=[0.];kh=0
    # neo cả con số: máy nghe viết số bằng chữ số thì khớp với từ gốc
    neo=[]
    for q in difflib.SequenceMatcher(None,lo,B,autojunk=False).get_matching_blocks():neo+=[(q.a+j,q.a+j+1,q.b+j) for j in range(q.size)]
    g=[nz(w) for w in c['goc']]
    for q in difflib.SequenceMatcher(None,g,B,autojunk=False).get_matching_blocks():neo+=[(own[q.a+j][0],own[q.a+j][1],q.b+j) for j in range(q.size) if g[q.a+j].isdigit()]
    for p,p2,b in sorted(neo):
        s,e=W[b][1:];kh+=1
        if s>=Y[-1]-.02 and pos[p]>=X[-1]:X+=[pos[p]+.01,pos[p2]-.5];Y+=[max(s,Y[-1]),max(e,s,Y[-1])]
    X.append(pos[-1]+.1);Y.append(len(x)/SR-.05);F=lambda p:float(np.interp(p,X,Y))
    th,du=lech(f,c)
    if th or du:NGHI.append(f'{i}:'+(f' thiếu "{"; ".join(th)}"' if th else '')+(f' thừa "{"; ".join(du)}"' if du else ''))
    print(i,f'{len(x)/SR:.1f}s điểm {cu[str(i)]["d"]}',r['text'].strip(),flush=True)
    S.append(dict(s=0 if i==1 else round(t-.1,3),tu=[[w,round(t+F(pos[a]+.01),3),round(t+F(pos[b]-.5),3)] for w,(a,b) in zip(c['goc'],own)]))
    out+=[x,np.zeros(int(.3*SR))];t+=(len(x)+int(.3*SR))/SR
out.append(np.zeros(SR));t+=1
for i in range(len(S)):S[i]['e']=S[i+1]['s'] if i<len(S)-1 else round(t,3)
y=np.concatenate(out);y=y/np.abs(y).max()*.8;w=wave.open(sys.argv[2]+'/giong.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((y*32767).astype(np.int16).tobytes());w.close()
json.dump(dict(dai=round(t,3),canh=S),open(sys.argv[2]+'/moc.json','w'),ensure_ascii=False);print('dài',round(t,1),'giây.')
print('CẦN XEM LẠI (máy nghe thấy thiếu hoặc thừa chữ):\n  '+'\n  '.join(NGHI)+'\nĐúng là lỗi thì chạy lại với --lai '+','.join(x.split(':')[0] for x in NGHI) if NGHI else 'Không câu nào thiếu hay thừa chữ. Tên riêng vẫn nên nghe lại.')
