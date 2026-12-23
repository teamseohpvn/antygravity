// Các dòng mỡ hiện trên bảng giá, dùng chung cho trang báo giá mỡ và trang nhập tồn kho /admin/kho.
import { bangGiaTuJson } from './gia-json';
import type { DongGiaCongKhai } from './gia';
import { AN_DONG } from '../data/bao-gia-mo-boi-tron';

export function dongGiaMo(): DongGiaCongKhai[] {
  return [...bangGiaTuJson('mo-chiu-nhiet').rows, ...bangGiaTuJson('mo-boi-tron-cong-nghiep').rows]
    .filter((r) => !AN_DONG.includes(r.ten) && r.thap && r.cao);
}
