# python3 am.py KB.json THU_MUC : tự tổng hợp hiệu ứng và nền (không dùng mẫu có bản quyền), trộn với giọng -> am.wav
import sys,wave,numpy as np
from scipy.signal import butter,sosfilt
from chung import doc_kb,nz,json,open
KB=doc_kb(sys.argv[1]);D=sys.argv[2];SR=48000;M=json.load(open(D+'/moc.json'));N=int(M['dai']*SR);r=np.random.default_rng(3)
w=wave.open(D+'/giong.wav');v=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.;v=np.pad(v,(0,max(0,N-len(v))))[:N]
fx=np.zeros(N+SR*4)
def at(i,p):
    T=[nz(x[0]) for x in M['canh'][i-1]['tu']];p=[nz(x) for x in p.split()]
    for k in range(len(T)):
        if T[k:k+len(p)]==p:return M['canh'][i-1]['tu'][k][1]
    raise KeyError((i,p))
C=lambda i:M['canh'][i-1]['s'];E=lambda i:M['canh'][i-1]['e']
def put(x,t,a): k=max(0,int(t*SR));fx[k:k+len(x)]+=x*a
tt=lambda d:np.arange(int(d*SR))/SR
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def vut(d=.42):t=tt(d);n=r.normal(size=len(t));u=t/d;return (bp(n,300,1500)*(1-u)+bp(n,1500,6000)*u)*np.sin(np.pi*u)**2*.5
def bop(f=520):t=tt(.12);return np.sin(2*np.pi*(f*t+f*2.2*t*t))*np.exp(-t*34)
def tach():t=tt(.05);return bp(r.normal(size=len(t)),1800,5200)*np.exp(-t*110)*1.6
def keng(f=1650):t=tt(.7);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*q)*a for k,q,a in((1,7,.5),(1.5,9,.35),(2.76,13,.2)))
def tram(d=1.3,f=52):t=tt(d);return np.sin(2*np.pi*(f*t+14*(1-np.exp(-t*9))/9*2))*np.exp(-t*3.2)+bp(r.normal(size=len(t)),60,300)*np.exp(-t*9)*.5
def dau():t=tt(.35);return np.sin(2*np.pi*95*t)*np.exp(-t*20)+bp(r.normal(size=len(t)),300,2200)*np.exp(-t*45)*.7
def tua(d):t=tt(d);p=2*np.pi*np.cumsum(300+900*(t/d)+160*np.sin(2*np.pi*13*t))/SR;return (np.sin(p)*.25+bp(r.normal(size=len(t)),800,4200)*.35)*np.minimum(1,np.minimum(t*15,(d-t)*15))
def song(d):t=tt(d);return bp(r.normal(size=len(t)),180,1100)*(.55+.45*np.sin(2*np.pi*t/3.2))*np.minimum(1,np.minimum(t*2,(d-t)*2))
def vo():t=tt(.6);x=bp(r.normal(size=len(t)),1200,8000)*np.exp(-t*9);return x*(r.random(len(t))>.4)
def nen():
    # nền hòa âm trầm, chậm, tự tổng hợp
    y=np.zeros(N+SR*4);H=[(98,146.8,220,293.7),(87.3,130.8,196,261.6),(110,164.8,220,329.6),(82.4,123.5,196,246.9)];d=8.
    for q in range(int(M['dai']/d)+1):
        t=tt(d+2);e=np.minimum(1,np.minimum(t/2.2,(d+2-t)/2.2));x=sum(np.sin(2*np.pi*f*t*(1+.0012*k)+k)/(1+.7*k) for k,f in enumerate(H[q%4]));x+=.5*sum(np.sin(2*np.pi*f*2.003*t)/(3+k) for k,f in enumerate(H[q%4]));k=int(q*d*SR);x=x*e;n=min(len(x),len(y)-k);y[k:k+n]+=x[:n]
    for q in range(int(M['dai']/1.0)):
        t=tt(.5);k=int(q*SR);f=H[(q//8)%4][q%4]*2;y[k:k+len(t)]+=np.sin(2*np.pi*f*t)*np.exp(-t*7)*.55
    return y
fx+=nen()*.035;put(tram(1.4,46),.05,.4)
if KB.get('hook_manh'):
    # Hook âm thanh 3-5 giây đầu: riser lao vào -> impact khóa mục tiêu -> nhịp xung điện tử
    put(tua(.55),0.,.42);put(vut(.55),.02,.45)
    put(tram(1.2,48),.50,.65);put(dau(),.52,.48);put(tach(),.52,.45);put(keng(1320),.54,.22)
    t_ht=min(E(1),5.2)
    for t0 in np.arange(1.0,max(1.0,t_ht-.25),.45):put(tach(),float(t0),.14)
    put(vut(.65),max(.8,E(1)-.3),.35);put(dau(),max(.9,E(1)-.08),.28)
for i,c in enumerate(KB['canh'],1):
    if i>1:put(vut(.95),C(i)-.05,.26)
    khi=lambda o,m=None:at(i,o['khi']) if o.get('khi') else (m if m is not None else C(i)+.6)
    if c['hinh']=='mo_dau':put(vut(1.2),at(i,c['bay']) if c.get('bay') else C(i)+1.2,.3)
    for g in c.get('gan',[]):put(vut(1),khi(g),.24);put(bop(560),khi(g)+.8,.15)
    for k in('ghim','giap','nhan','thanh','duong','to_tinh'):
        for g in c.get(k,[]):put(bop(560),khi(g),.16);put(tach(),khi(g),.2)
    for g in c.get('so',[]):put(keng(1480 if i==1 and KB.get('hook_manh') else 980),khi(g),.22 if i==1 and KB.get('hook_manh') else .12)
    for g in c.get('tieu_de',[])[1:]:put(keng(1180 if i==1 and KB.get('hook_manh') else 880),khi(g),.18 if i==1 and KB.get('hook_manh') else .1)
    if c['hinh']=='toa_do':
        for k in(.14,.3,.5,.68):put(tach(),C(i)+(E(i)-C(i))*k,.4)
    if c['hinh']=='gop':put(tram(1.1,58),C(i)+.4,.3)
    if c['hinh']=='bo_bien' or c.get('song'):put(song(E(i)-C(i)),C(i),.09)
    if c['hinh']=='keu_goi':put(bop(760),E(i)-2.2,.24)
v=v/np.sqrt(np.mean(v[np.abs(v)>.02]**2))*.13
env=np.convolve(np.abs(v),np.ones(4800)/4800,'same');y=v+fx[:N]*.62*(1-.3*np.clip(env/.1,0,1))
f=int(.25*SR);y[-f:]*=np.linspace(1,0,f);y=np.tanh(y*1.25)/1.25
o=wave.open(D+'/am.wav','wb');o.setnchannels(2);o.setsampwidth(2);o.setframerate(SR);o.writeframes((np.repeat(y[:,None],2,1)*32767).clip(-32767,32767).astype(np.int16).tobytes())
