# python3 dung.py KB.json THU_MUC RA.mp4  : âm thanh + 2 phần hình song song + ghép + kiểm tệp
import sys,subprocess,os,re,json,shutil
R=os.path.dirname(os.path.abspath(__file__));kb,D,ra=sys.argv[1:4];py=sys.executable
if os.path.exists(ra):sys.exit(f'{ra} đã có, hãy đặt tên khác để không ghi đè')
if not os.path.exists(D+'/giong.wav'):sys.exit('Chưa có giọng thật (mới chỉ có mốc ước): chạy giong.py trước')
dai=json.load(open(D+'/moc.json',encoding='utf-8'))['dai'];nhap=D+'/tam/xong.mp4'
T=D+'/tam';os.makedirs(T,exist_ok=True)
P=[subprocess.Popen([py,R+'/am.py',kb,D])]+[subprocess.Popen([py,R+'/xuat.py','phan',kb,D,str(i),'2',f'{T}/p{i}.mp4']) for i in(0,1)]
if any([p.wait() for p in P]):sys.exit('có bước hỏng, xem dòng lỗi ở trên')
open(T+'/ds.txt','w').write("file 'p0.mp4'\nfile 'p1.mp4'\n")
# ghép vào tệp nháp, xong mới đưa ra ngoài: hỏng giữa chừng không để lại video dở
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',T+'/ds.txt','-i',D+'/am.wav','-c:v','copy','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',nhap],check=True)
ra_dai=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',nhap],capture_output=True,text=True,check=True).stdout)
if abs(ra_dai-dai)>.5:sys.exit(f'Video dài {ra_dai:.1f} giây, đáng lẽ {dai:.1f}: tệp nháp ở {nhap}')
shutil.move(nhap,ra)
print(subprocess.run(['ffprobe','-v','error','-show_entries','stream=width,height,nb_frames,duration','-of','csv=p=0',ra],capture_output=True,text=True).stdout)
e=subprocess.run(['ffmpeg','-hide_banner','-i',ra,'-vf','blackdetect=d=0.1:pix_th=0.04,freezedetect=n=-60dB:d=1.5','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
X=[l.strip() for l in e.splitlines() if re.search(r'black_start|freeze_(start|dur)|^ +I:|Peak:',l)];print('\n'.join(X));print('CẢNH BÁO: có đoạn đen hoặc đứng hình' if any('black' in l or 'freeze' in l for l in X) else 'Không có đoạn đen hay đứng hình')
