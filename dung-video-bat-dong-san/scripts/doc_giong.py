# python3 doc_giong.py --tep canh.json --giong "Hải Đăng" --ra thu.wav --de  : đọc từng cảnh bằng VieNeu-TTS (pip install vieneu) -> thu-canh-1.wav, thu-canh-2.wav…
# giong.py tự gọi tệp này. Muốn dùng bộ giọng khác: viết lệnh nhận đúng các tham số trên rồi khai vào DOC_GIONG.
import argparse,json,os,sys
p=argparse.ArgumentParser();p.add_argument('--tep');p.add_argument('--giong',default='Hải Đăng');p.add_argument('--ra');p.add_argument('--de',action='store_true');p.add_argument('--ds',action='store_true',help='liệt kê giọng');a=p.parse_args()
if not a.ds and not(a.tep and a.ra):p.error('cần --tep và --ra')
try:
    import numpy as np,soundfile as sf
    from vieneu import Vieneu
except ImportError as e:sys.exit(f'Thiếu thư viện giọng ({e}): pip install vieneu soundfile, hoặc khai PY_VIENEU trong duong-dan.json')
v=Vieneu();G=[i for _,i in v.list_preset_voices()]
if a.ds:print('\n'.join(G));sys.exit()
if a.giong not in G:sys.exit(f'Không có giọng "{a.giong}". Có: '+', '.join(G))
goc=os.path.splitext(a.ra)[0];C=json.load(open(a.tep,encoding='utf-8'))['canh']
if not a.de and any(os.path.exists(f'{goc}-canh-{i}.wav') for i in range(1,len(C)+1)):sys.exit('đã có tệp, thêm --de để ghi đè')
for i,c in enumerate(C,1):sf.write(f'{goc}-canh-{i}.wav',np.asarray(v.infer(c['loi'],voice=a.giong),dtype=np.float32),48000)
