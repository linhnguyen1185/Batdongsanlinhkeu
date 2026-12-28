# python3 xuat.py anh KB.json THU_MUC OUT [t1 t2 …]  : ảnh thử, mỗi cảnh một khung nếu không ghi giây (kèm bảng tổng hợp bang.jpg)
# python3 xuat.py phan KB.json THU_MUC I N OUT.mp4   : dựng phần I trên N
import sys,base64,subprocess,urllib.parse
from playwright.sync_api import sync_playwright
from chung import *
kieu,kb,D=sys.argv[1:4];K=doc_kb(kb);moc=open(D+'/moc.json').read();MO=json.loads(moc);dai=MO['dai'];S=dict(SO[str(K['ma'])]);S['ten_giap']={k:v['ten'] for k,v in TINH.items()};R=os.path.dirname(os.path.abspath(__file__))
if [c['loi'].split() for c in K['canh']]!=[[w[0] for w in c['tu']] for c in MO['canh']]:sys.exit('Lời trong kịch bản khác lời đã thu: chạy lại giong.py')
js=f"const MOC={moc},HH={open(D+'/du-lieu/hinh-hoc.json').read()},KB={json.dumps(K,ensure_ascii=False)},SOL={json.dumps(S,ensure_ascii=False)};"
trang='<!doctype html><meta charset=utf-8><canvas id=c></canvas><script src=dl.js></script><script src=may.js></script><script src=canh.js></script>'
def tra(r):
    u=urllib.parse.unquote(r.request.url.split('/',3)[3].split('?')[0])
    if u=='':r.fulfill(body=trang,content_type='text/html; charset=utf-8')
    elif u=='dl.js':r.fulfill(body=js,content_type='text/javascript; charset=utf-8')
    else:
        f=next((f for f in(R+'/'+u,D+'/'+u) if os.path.isfile(f)),None);r.fulfill(path=f) if f else r.fulfill(status=404)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist'] if sys.platform=='darwin' else ['--enable-gpu','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']);g=b.new_page();loi=[];g.on('pageerror',lambda e:loi.append(str(e)));g.on('console',lambda m:print(m.text))
    def mo():
        g.route('**/*',tra);g.goto('http://ban-do.test/')
        if loi:sys.exit('LỖI trang: '+loi[0])
        g.evaluate('nap()')
    mo()
    def f(t):
        for _ in range(6):   # mất ngữ cảnh đồ họa thì nạp lại trang rồi vẽ lại đúng khung đó
            r=g.evaluate('t=>jpg(t)',t)
            if r:return base64.b64decode(r)
            print('nạp lại ở',round(t,2),flush=True);g.goto('http://ban-do.test/');g.evaluate('nap()')
        sys.exit('không vẽ được khung')
    if kieu=='anh':
        O=sys.argv[4];os.makedirs(O,exist_ok=True);T=[float(x) for x in sys.argv[5:]] or [.05]+[c['s']+(c['e']-c['s'])*.78 for c in MO['canh']];F=[]
        for i,t in enumerate(T):q=f'{O}/{i:02d}.jpg';open(q,'wb').write(f(t));F.append(q)
        print(g.evaluate('PDtxt()'))
        from PIL import Image
        n=6;w,h=360,640;m=Image.new('RGB',(n*w,-(-len(F)//n)*h))
        for i,q in enumerate(F):m.paste(Image.open(q).resize((w,h)),(i%n*w,i//n*h))
        m.save(O+'/bang.jpg',quality=88);print('xem',O+'/bang.jpg');X=tre(K,MO['canh']);print('ĐỊA DANH HIỆN TRỄ:\n  '+'\n  '.join(X) if X else 'Không có địa danh hiện trễ')
    else:
        i,n=int(sys.argv[4]),int(sys.argv[5]);N=math.ceil(dai*30);a,z=N*i//n,N*(i+1)//n
        x=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-r','30',sys.argv[6]],stdin=subprocess.PIPE)
        for k in range(a,z):x.stdin.write(f(k/30))
        x.stdin.close();assert x.wait()==0;print(i,z-a,'khung')
    b.close()
