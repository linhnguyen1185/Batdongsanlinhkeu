# python3 kiem.py kich-ban/*.json  : soát kịch bản trước khi tốn công dựng
import sys
from chung import *
HINH={'mo_dau','can_canh','vi_tri','toa_do','giap','do_cao','bo_bien','giao_thong','gop','lop','tong_ket','keu_goi'}
hong=0
for f in sys.argv[1:]:
    K=doc_kb(f);L=[];N=[];ma=K['ma'];P=polys(GOC[ma])+(polys(GOC['hs']) if ma==21 else polys(GOC['ts']) if ma==23 else [])
    C=K['canh'];tong=0
    if len(K.get('hook_khac',[]))<2:L.append('cần ít nhất 2 hook khác')
    if C[-1]['hinh']!='keu_goi':L.append('cảnh cuối phải là keu_goi')
    if sum(c['hinh']=='keu_goi' for c in C)!=1:L.append('chỉ một lời kêu gọi')
    for i,c in enumerate(C,1):
        if c['hinh'] not in HINH:L.append(f'{i}: hình lạ {c["hinh"]}')
        T=[nz(w) for w in c['loi'].split()];am=sum(len(doc_tu(w,K.get('doc',{})).replace('-',' ').split()) for w in c['loi'].split());tong+=am
        if am>44:N.append(f'{i}: dài {am} âm tiết')
        for s in re.split(r'(?<=[.?!:]) ',c['loi']):
            n=sum(len(doc_tu(w).split()) for w in s.split())
            if n>28:N.append(f'{i}: câu {n} âm tiết: {s[:40]}…')
        def khi(o,ten):
            q=o.get('khi')
            if q and not any([nz(x) for x in q.split()]==T[k:k+len(q.split())] for k in range(len(T))):L.append(f'{i}: {ten} chờ "{q}" không có trong lời')
        for ten in('tieu_de','so','ghim','giap','thanh','duong','gan','nhan','to_tinh'):
            for o in c.get(ten,[]):
                khi(o,ten)
                if ten in('ghim','gan') and not K.get('toan_quoc') and not o.get('ngoai') and not any(trong((o['lon']+dx,o['lat']+dy),P) for dx in(-.02,0,.02) for dy in(-.02,0,.02)):L.append(f'{i}: {ten} {o.get("ten","")} ({o["lon"]},{o["lat"]}) nằm ngoài tỉnh')
                if ten=='giap' and 'ma' in o and TINH[o['ma']]['ten'] not in [g[0] for g in SO[str(ma)]['giap']]:L.append(f'{i}: {TINH[o["ma"]]["ten"]} không giáp tỉnh này')
        if c.get('vung') and c['vung'] not in [x[1] for x in XA[str(ma)].get('cu',[])]:L.append(f'{i}: vùng cũ lạ {c["vung"]}')
        if c['hinh']=='giap':
            thieu=[g[0] for g in SO[str(ma)]['giap'] if g[0] not in [TINH[o['ma']]['ten'] for o in c['giap'] if 'ma' in o]]
            if thieu:N.append(f'{i}: chưa nhắc giáp {", ".join(thieu)}')
    if not L:N+=tre(K,uoc(K)['canh'])
    if not K.get('toan_quoc') and not 300<=tong<=460:N.append(f'tổng {tong} âm tiết (nên 320–440)')
    if not K.get('toan_quoc') and len(set(x['hinh'] for x in C))<6:N.append('ít kiểu hình')
    if not K.get('nguon'):L.append('thiếu nguồn')
    am0=sum(len(doc_tu(w).split()) for w in re.split(r'(?<=[.?!]) ',C[0]['loi'])[0].split())
    if am0>18:N.append(f'câu mở đầu dài {am0} âm tiết')
    print(('LỖI ' if L else 'OK  ')+f'{K["ten"]}: {len(C)} cảnh, {tong} âm tiết, ~{tong/4.25:.0f} giây');[print('   LỖI',x) for x in L];[print('   nhắc',x) for x in N];hong+=bool(L)
sys.exit(1 if hong else 0)
