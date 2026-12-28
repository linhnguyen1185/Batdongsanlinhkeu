# python3 ban_doc.py THU_MUC_KICH_BAN  : tạo bản đọc NN-ten.md cho mỗi NN-ten.json và 00-muc-luc.md
import sys,glob
from chung import *
D=sys.argv[1];TH=dict(mo_dau='Bản đồ Việt Nam sáng viền, bay xuống tỉnh',can_canh='Mở ngay bằng cận cảnh vệ tinh',vi_tri='Tỉnh nổi trên nền tối',toa_do='Kẻ khung vĩ độ, kinh độ',giap='Tô lần lượt từng láng giềng',do_cao='Bản đồ độ cao',bo_bien='Đường bờ biển chạy sáng',giao_thong='Các tuyến đường chạy nét',gop='Tô màu các tỉnh cũ',lop='Tô vùng, ghim địa danh',tong_ket='Ghép các vùng lại',keu_goi='Nút mời bình luận')
def hinh(c):
    t=TH[c['hinh']]
    if c.get('thanh'):t='Ba thanh tỉ lệ: '+', '.join(f"{o['nhan'].lower()} {str(o['gt']).replace('.',',')}%" for o in c['thanh'])
    if c['hinh']=='lop':t=(c['vung']+' cũ: ' if c.get('vung') else '')+(c['tieu_de'][0]['dong'][0] if c.get('tieu_de') else t)
    x=[t]
    if c.get('gan'):x.append('bay sát '+', '.join(o['ten'] for o in c['gan']))
    if c.get('ghim'):x.append('ghim '+', '.join(o['ten'] for o in c['ghim']))
    if c.get('duong'):x.append(', '.join(o['nhan'] for o in c['duong']))
    if c.get('so'):x.append('số lớn '+', '.join(o['gt'] for o in c['so']))
    if c.get('mui_ten'):x.append('mũi tên chỉ hướng')
    if c['hinh'] in('gop','vi_tri') and c.get('tieu_de'):x.append('chữ: '+'; '.join(' '.join([o.get('nho','')]+o.get('dong',[])).strip() for o in c['tieu_de'] if o))
    if c.get('nut'):x.append('nút “'+c['nut']+'”')
    return '; '.join(x).replace('|','/')
ML=[];hk={}
for f in sorted(glob.glob(D+'/[0-9][0-9]-*.json')):
    K=doc_kb(f);T=TINH[K['ma']];C=K['canh'];am=[sum(len(doc_tu(w,K.get('doc',{})).split()) for w in c['loi'].split()) for c in C];h=C[0]['loi'];giay=[a*.235+.3 for a in am];tong=round(sum(giay)+1)
    for x in [h]+K['hook_khac']:hk.setdefault(nz(x),[]).append(K['ten'])
    M=[f"# {K['ten']}: {h}",'',f"Kiểu hook: **{K.get('kieu_hook','')}** · {len(C)} cảnh · ước khoảng {tong} giây giọng {K.get('giong','Hải Đăng')}",'','## Ba hook','',f"1. **Đang dùng:** {h}"]+[f'{i}. {x}' for i,x in enumerate(K['hook_khac'],2)]+['','## Lời đọc','']
    for c in C:M+=[c['loi'],'']
    M+=['## Phân cảnh','','| Cảnh | Giây (ước) | Hình |','|---|---|---|'];t=0
    for i,(c,g) in enumerate(zip(C,giay),1):M.append(f'| {i} | {t:.0f}–{t+g:.0f} | {hinh(c)} |');t+=g
    M+=['','## Cần đối chiếu trước khi đăng','']+['- '+x for x in K.get('can_doi_chieu',[])]+['','## Nguồn','']+['- '+(f'<{x}>' if x.startswith('http') else x) for x in K['nguon']]+['',f'Tệp để dựng: `{os.path.basename(f)}`','']
    open(f[:-5]+'.md','w').write('\n'.join(M));ML.append((K,h,tong,f))
M=['# Mục lục kịch bản các tỉnh thành','',f'{len(ML)} kịch bản. Ninh Bình đã có video riêng nên không nằm ở đây.','','| Mã | Tỉnh, thành | Kiểu hook | Hook đang dùng | Giây |','|---|---|---|---|---|']+[f"| {K['ma']:02d} | [{K['ten']}]({os.path.basename(f)[:-5]}.md) | {K.get('kieu_hook','')} | {h} | {t} |" for K,h,t,f in ML]
open(D+'/00-muc-luc.md','w').write('\n'.join(M)+'\n');trung={k:v for k,v in hk.items() if len(v)>1};print(len(ML),'bản đọc;','hook trùng: '+str(trung) if trung else 'không hook nào trùng')
