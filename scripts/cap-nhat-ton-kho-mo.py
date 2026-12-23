#!/usr/bin/env python3
"""Cập nhật tồn kho mỡ rồi đẩy lên GitHub; Cloudflare tự build và đăng lại trang.

  python3 scripts/cap-nhat-ton-kho-mo.py --mau ton.csv        # xuất file CSV mẫu từ số hiện có
  python3 scripts/cap-nhat-ton-kho-mo.py ton.csv              # kiểm tra, KHÔNG ghi gì
  python3 scripts/cap-nhat-ton-kho-mo.py ton.csv --day        # ghi, commit, push nhánh đang đứng

Nguồn là file CSV hoặc link CSV của Google Sheet (Tệp > Chia sẻ > Công bố lên web > CSV).
Dòng "CHỐT SỐ LÚC" ghi giờ kho kiểm số, dạng 24/12/2026 08:30. Script không tự lấy giờ chạy:
số quá 24 giờ, thiếu dòng hoặc sai tên thì dừng, trang giữ nguyên số và giờ cũ.
"""
import argparse, csv, io, json, subprocess, sys, urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

GOC = Path(__file__).resolve().parent.parent
TEP = 'src/data/ton-kho-mo.json'
VN = timezone(timedelta(hours=7))
COT = ['ten', 'quy_cach', 'hai_duong', 'quan_tru', 'nhu_quynh']
CHOT = 'CHỐT SỐ LÚC'


def git(*a):
    return subprocess.run(['git', *a], cwd=GOC, check=True, capture_output=True, text=True).stdout.strip()


def doc(nguon):
    if nguon.startswith('https://'):
        with urllib.request.urlopen(nguon, timeout=30) as r:
            chu = r.read().decode('utf-8-sig')
    else:
        chu = Path(nguon).read_text('utf-8-sig')
    bang = csv.DictReader(io.StringIO(chu))
    if bang.fieldnames != COT:
        sys.exit(f'LỖI: dòng tiêu đề phải là {",".join(COT)}')
    luc, ton, loi = None, {}, []
    for i, d in enumerate(bang, 2):
        ten, qc = (d['ten'] or '').strip(), (d['quy_cach'] or '').strip()
        if not ten:
            continue
        if ten == CHOT:
            try:
                luc = datetime.strptime(qc, '%d/%m/%Y %H:%M').replace(tzinfo=VN)
            except ValueError:
                loi.append(f'dòng {i}: giờ chốt "{qc}" phải có dạng 24/12/2026 08:30')
            continue
        khoa = f'{ten}|{qc}'
        so = [(d[c] or '').strip() for c in COT[2:]]
        if khoa in ton:
            loi.append(f'dòng {i}: trùng {khoa}')
        if not all(s.isascii() and s.isdigit() for s in so):
            loi.append(f'dòng {i}: số lượng phải là số nguyên từ 0: {khoa} {so}')
            so = [0, 0, 0]
        ton[khoa] = [int(s) for s in so]
    return luc, ton, loi


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('nguon')
    p.add_argument('--mau', action='store_true')
    p.add_argument('--day', action='store_true')
    a = p.parse_args()
    if a.day:
        if git('status', '--porcelain', '--untracked-files=no'):
            sys.exit('LỖI: thư mục đang có thay đổi chưa commit, không đẩy.')
        git('pull', '--ff-only', '-q')
    cu = json.loads((GOC / TEP).read_text('utf-8'))
    if a.mau:
        if Path(a.nguon).exists():
            sys.exit(f'LỖI: {a.nguon} đã có, không ghi đè.')
        with open(a.nguon, 'w', encoding='utf-8-sig', newline='') as f:
            w = csv.writer(f)
            w.writerow(COT)
            w.writerow([CHOT, '', '', '', ''])
            for k, so in cu['ton'].items():
                w.writerow([*k.split('|'), '', '', ''] if cu['so_mau'] else [*k.split('|'), *so])
        return print(f'Đã xuất {a.nguon}, {len(cu["ton"])} dòng.')

    luc, ton, loi = doc(a.nguon)
    nay = datetime.now(VN)
    if not luc:
        loi.append(f'chưa có giờ ở dòng "{CHOT}"')
    elif luc > nay + timedelta(minutes=5):
        loi.append(f'giờ chốt {luc:%d/%m/%Y %H:%M} nằm ở tương lai')
    elif nay - luc > timedelta(hours=24):
        loi.append(f'số chốt từ {luc:%d/%m/%Y %H:%M}, đã quá 24 giờ')
    loi += [f'thiếu dòng: {k}' for k in cu['ton'] if k not in ton]
    loi += [f'tên không có trên bảng giá: {k}' for k in ton if k not in cu['ton']]
    if loi:
        sys.exit('KHÔNG cập nhật:\n- ' + '\n- '.join(loi))
    moi = {'cap_nhat': luc.strftime('%Y-%m-%dT%H:%M+07:00'), 'so_mau': False, 'ton': {k: ton[k] for k in cu['ton']}}
    if moi == cu:
        return print('Không có gì mới.')
    for k in cu['ton']:
        if cu['ton'][k] != ton[k]:
            print(f'  {k}: {cu["ton"][k]} -> {ton[k]}')
    print(f'Hợp lệ: {len(ton)} dòng, chốt lúc {luc:%H:%M %d/%m/%Y}.')
    if not a.day:
        return print('Mới kiểm tra, chưa ghi. Thêm --day để cập nhật trang.')
    dong = ',\n'.join(f'    {json.dumps(k, ensure_ascii=False)}: {json.dumps(v)}' for k, v in moi['ton'].items())
    (GOC / TEP).write_text(f'{{\n  "cap_nhat": "{moi["cap_nhat"]}",\n  "so_mau": false,\n  "ton": {{\n{dong}\n  }}\n}}\n', 'utf-8')
    git('commit', '-q', '-m', f'Tồn kho mỡ: số chốt {luc:%H:%M %d/%m/%Y}', '--', TEP)
    git('push', '-q', 'origin', 'HEAD')
    print('Đã đẩy lên GitHub, trang sẽ build lại.')


main()
