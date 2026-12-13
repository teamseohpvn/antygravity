---
title: "NHÁP /dau-thuy-luc-2: hướng dẫn kỹ thuật"
---

## Cách chọn độ nhớt dầu thủy lực 32, 46 hay 68? {#chon-do-nhot}

Cấp đúng là cấp ghi trong hướng dẫn sử dụng của máy\*. Khi không còn tài liệu, hãy nhìn vào nhiệt độ dầu trong thùng lúc máy chạy ổn định: dầu càng nóng càng loãng, nên máy chạy nóng cần cấp đặc hơn.

| Loại máy | Nhiệt độ dầu khi chạy ổn định | Cấp nên dùng |
| :--- | :--- | :--- |
| Máy CNC, hệ điều khiển chính xác, máy hay khởi động nguội | Khoảng 37–58 °C | **ISO VG 32** |
| Máy ép, máy dập, máy chấn tải vừa | Khoảng 46–68 °C | **ISO VG 46** |
| Máy ép nhựa, máy ép tải nặng chạy 2–3 ca | Khoảng 55–78 °C | **ISO VG 68** |
| Máy xúc, máy đào, máy làm việc ngoài trời | Theo nhiệt độ môi trường, hãng máy ghi cụ thể | Thường VG 46, theo đúng hãng máy |
| Xe nâng | Theo hãng xe | Thường VG 32 hoặc 46, theo hướng dẫn của hãng xe |

Cột nhiệt độ là **số chúng tôi tự tính**: khoảng nhiệt độ mà mỗi cấp dầu giữ được độ nhớt 16–36 mm²/s, dải tối ưu của bơm pít-tông Rexroth A10VSO. Số liệu độ nhớt lấy từ TDS ENEOS Super Hyrando (cấp 46, 68) và PDS Chevron Hydraulic Oil AW (cấp 32), tính theo phương trình nhiệt độ – độ nhớt ASTM D341. Bơm khác hãng có dải khác, nhưng thứ tự 32 → 46 → 68 theo nhiệt độ thì giống nhau.

Hai khoảng của cấp 46 và 68 chồng nhau ở 55–68 °C. Máy nằm trong khoảng này mà đang chạy tốt thì cứ giữ cấp cũ, đừng tự đổi. Với máy xúc, hãng máy ghi rất cụ thể: Komatsu dùng dầu [HO46-HM](https://www.komatsu.com/content/dam/komatsu/websites/south-africa/documents/parts/2-3.%20Oil%20-%20Hydraulic%20Oil.pdf), còn Hyundai R140LC-9 chọn [VG 15, 46 hoặc 68 theo nhiệt độ môi trường](https://plantforce.com/wp-content/uploads/2022/12/R140LC-9_EN_operator-manual_English.pdf). Cách đọc bảng nhiệt độ chi tiết hơn có ở bài [dầu thủy lực 32, 46, 68 khác nhau thế nào](/ho-tro-ky-thuat/dau-thuy-luc-32-46-68-khac-nhau).

## Phân biệt tiêu chuẩn HM, HLP, HV và dầu không kẽm {#tieu-chuan}

Các ký hiệu này cho biết dầu có những phụ gia gì, còn độ đặc thì do cấp VG quyết định. Vì vậy một mã dầu luôn ghi đủ cả hai, ví dụ "HM 68".

- **HM** (ISO 11158): dầu khoáng có phụ gia chống gỉ, chống ô xy hóa và **chống mài mòn**. Đây là loại phần lớn máy trong nhà xưởng dùng. Chữ **AW** (anti-wear) hay in trên nhãn là cách gọi thông dụng, gần tương đương HM.
- **HLP** (DIN 51524-2): tiêu chuẩn Đức cho cùng loại dầu chống mài mòn, tương đương HM. Máy châu Âu hay ghi HLP 46, HLP 68. Tiêu chuẩn này còn yêu cầu dầu qua phép thử tải FZG từ cấp 10 trở lên.
- **HV** (ISO 11158) hay **HVLP** (DIN 51524-3): HM có thêm phụ gia giúp độ nhớt ít thay đổi theo nhiệt độ, tức là chỉ số độ nhớt (VI) cao. Dùng cho máy làm việc ngoài trời, sáng lạnh trưa nóng. Xem thêm bài [chỉ số độ nhớt VI](/ho-tro-ky-thuat/chi-so-do-nhot-vi-dau-thuy-luc).
- **Dầu không kẽm** (zinc-free, ashless): chống mài mòn bằng phụ gia không chứa kẽm. Dùng khi bơm có chi tiết mạ bạc hoặc hợp kim đồng nhạy với kẽm, hoặc khi hãng bơm yêu cầu. Chiều ngược lại cũng có: Putzmeister yêu cầu dầu HLP cho bơm bê tông và [không chấp nhận dầu không kẽm](https://rallye.putzmeister.com/hydraulics).

Kho Dầu Công Nghiệp HP hiện có các mã HM / HLP. Bảng đầy đủ các loại HL, HM, HV, HG theo ISO 6743-4 có ở bài [dầu thủy lực HM, HV, HG, HS](/ho-tro-ky-thuat/dau-thuy-luc-hm-hv-hg-hs), cách nhận biết dầu có kẽm hay không có ở bài [dầu thủy lực không kẽm](/ho-tro-ky-thuat/dau-thuy-luc-khong-kem-ashless-zddp).

## So sánh dầu thủy lực 68 các hãng theo thông số TDS {#so-sanh-tds}

Bảng đặt số liệu điển hình của 13 mã ISO VG 68 cạnh nhau, gồm cả ba hãng kho không bán (Shell, Mobil, TotalEnergies) để bạn có mốc so sánh. Mọi con số lấy từ bảng thông số kỹ thuật (TDS) của hãng, ghi ở cột Nguồn. Ô "–" nghĩa là TDS không ghi.

| Mã | Tiêu chuẩn công bố | Độ nhớt 40 °C (mm²/s) | Chỉ số độ nhớt (VI) | Chớp cháy cốc hở (°C) | Đông đặc (°C) | Phê duyệt hãng bơm | Kẽm | Tại kho | Nguồn |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| [Castrol Hyspin AWS 68](/dau-thuy-luc/castrol-hyspin-aws-68) | ISO 11158 HM, DIN 51524-2 HLP | 68 | > 95 | 225 | −21 | Parker Denison HF-0/HF-1/HF-2, Eaton | Có | Có sẵn | [TDS Castrol 01/2023](https://www.castrol.com/content/dam/castrol/country-sites-new/en_us/united-states/home/documents/product/castrol-hyspin-aws-range-pds.pdf) |
| [Castrol Hyspin HLP-Z 68](/dau-thuy-luc/castrol-hyspin-hlpz-68) | DIN 51524-2 HLP, ISO 11158 HM | 68 | 93 | 245 | −27 | – | Có | Có sẵn | [TDS Castrol 06/2025](https://msdspds.castrol.com/bpglis/FusionPDS.nsf/Files/7F11F8ABD67B12B8802584BB0056F949/$File/bpxe-bjaedc.pdf) |
| [ENEOS Super Hyrando 68](/dau-thuy-luc/eneos-super-hyrando-68) | DIN 51524-2, ISO HM | 69,5 | 104 | 258 | −25 | – | Không công bố (bản SE không kẽm) | Có sẵn | [TDS ENEOS bản tiếng Việt 10/2015](https://www.eneos.com.vn/en/product/super-hyrando/) |
| [ENEOS Super Mulpus DX 68](/dau-thuy-luc/eneos-super-mulpus-dx) | – | 68,2 | 103 | 252 | −27,5 | – | – | Có sẵn | [TDS ENEOS 05/2024](https://www.eneos.co.jp/english/products/lubricants/pdf/ind-2506-2405e.pdf) |
| [Caltex Hydraulic Oil AW 68](/dau-thuy-luc/caltex-hydraulic-aw-68) | – | 65 | 95 (tối thiểu) | 240 | −21 | – | – | Có sẵn | [PDS Chevron châu Á – Thái Bình Dương](https://cglapps.chevron.com/sdspds/PDSDetailPage.aspx?docDataId=338972&docFormat=PDF) |
| [VHP Spinax AW Super 68](/dau-thuy-luc/vhp-spinax-aw) | ISO 11158 HM | 68 | 105 | 200 | < −15 | – | – | Có sẵn | [TDS VHP 06/2023](https://hoadauvhp.com/spinaxawsuper-nid14.html) |
| [X-One AW 68](/dau-thuy-luc/x-one-aw-68) | – | 75,1 | 147 | 242 | −24 | – | Có (148 ppm) | Có sẵn | [TDS X-One 12/10/2026](/tai-lieu/tds/x-one-aw-68.pdf) |
| [AIO HM 68](/dau-thuy-luc/aio-hm-68) (thương hiệu của HT VINA) | HM | 67,8 | 100 | 233 | −15 | – | – | Có sẵn | [TDS AIO 26/10/2026](/tai-lieu/tds/aio-hm-68.pdf) |
| [Cosmo Hydro AW 68](/dau-thuy-luc/cosmo-hydro-aw-68) | ISO 11158 HM, DIN 51524-2 HLP | 68,66 | 103 | 250 | −22,5 | Tương đương Denison HF-0/HF-1/HF-2, Eaton (theo Cosmo) | – | Tạm hết phuy 200 L | [TDS Cosmo 08/2020](https://web.archive.org/web/20240229111434/https://www.cosmo-lube.co.jp/Portals/0/images/product/tech/tech3543100.pdf) |
| Shell Tellus S2 MX 68 | ISO 11158 HM, DIN 51524-2 HLP | 68 | 105 | 230 | −24 | Parker Denison HF-0/HF-1/HF-2, Eaton, Bosch Rexroth | Có | Không bán | [TDS Shell (bản Mỹ, nhà phân phối đăng lại)](https://industrialfluidsmfg.twinoils.com/Asset/Tellus%20S2%20MX%2068.pdf) |
| Mobil DTE 26 Ultra | ISO 11158 HM, DIN 51524-2 | 68,6 | 104 | 252 | −30 | Denison HF-0/HF-1/HF-2, Eaton, Bosch Rexroth | Có | Không bán | [Mobil](https://www.mobil.com/en/sap/our-products/product-series/mobil-dte-20-ultra-series) |
| TotalEnergies Azolla ZS 68 | ISO 11158 HM, DIN 51524-2 HLP | 68 | 110 | 260 | −36 | Denison HF-0/HF-1/HF-2, Eaton, Bosch Rexroth | – | Không bán | [TDS TotalEnergies 11/2024](https://totaloilnz.co.nz/technical-documents/4063.pdf) |
| Caltex Rando HD 68 | ISO 11158 HM, DIN 51524-2 HLP | 65 | 110 | 240 | −30 | Parker Denison HF-0, Eaton Vickers, Bosch Rexroth | – | Không bán | [PDS Chevron châu Á – Thái Bình Dương 10/2025](https://cglapps.chevron.com/sdspds/PDSDetailPage.aspx?docDataId=374108&docFormat=PDF) |

EMI AW 68, EMER LAW 68, APEX TL 68 và Maxima 68 chưa có TDS công bố đủ chỉ tiêu nên chưa đưa vào bảng.

**Đọc bảng thế nào cho nhanh:**

- **Phê duyệt hãng bơm là chỗ khác nhau rõ nhất.** Trong các mã có sẵn tại kho, chỉ Castrol Hyspin AWS 68 có phê duyệt Denison và Eaton; Cosmo Hydro AW 68 được hãng công bố là tương đương. Máy không bắt buộc phê duyệt thì các mã HM 68 còn lại đều dùng được.
- **Độ nhớt:** 12 trong 13 mã nằm trong khoảng 61,2–74,8 mm²/s của cấp VG 68. X-One AW 68 ghi 75,1 mm²/s, nhỉnh hơn cận trên một chút, nên đo lô đầu tiên làm mốc.
- **Chỉ số độ nhớt** phần lớn nằm trong khoảng 93–110, đúng mức dầu HM. X-One AW 68 có VI 147, gần mức dầu HV.
- **Điểm chớp cháy** của mọi mã từ 200 °C trở lên, cao hơn nhiều so với nhiệt độ dầu khi máy chạy, nên không phải chỉ tiêu để chọn mã.

## Bảng mã tương đương giữa các hãng {#ma-tuong-duong}

Máy nhập khẩu thường được nạp sẵn Shell Tellus S2 MX 68 hoặc Mobil DTE 26. Đến kỳ thay dầu, bảng dưới giúp tìm mã cùng loại, dễ mua hơn. Dòng chống mài mòn (HM / HLP) và dòng chỉ số độ nhớt cao (HV / HVLP) của các hãng lớn thay được cho nhau nếu cùng cấp VG.

| Hãng | Dòng chống mài mòn (HM / HLP) | Dòng chỉ số độ nhớt cao (HV / HVLP) | Tại kho Dầu Công Nghiệp HP |
| :--- | :--- | :--- | :--- |
| Shell | Tellus S2 MX 32 / 46 / 68 | Tellus S2 VX 32 / 46 / 68 | Không bán, chỉ để tra cứu |
| Mobil | DTE 24 / 25 / 26 Ultra (thay dần DTE 24 / 25 / 26) | Univis N 32 / 46 / 68 | Không bán, chỉ để tra cứu |
| TotalEnergies | Azolla ZS 32 / 46 / 68 | Equivis ZS 32 / 46 / 68 | Không bán, chỉ để tra cứu |
| Castrol | Hyspin AWS 32 / 46 / 68; Hyspin HLP-Z 68 | Hyspin AWH-M 32 / 46 / 68 | Có [Hyspin AWS 68, 46](/dau-thuy-luc/castrol-hyspin-aws-68), [Hyspin HLP-Z 68](/dau-thuy-luc/castrol-hyspin-hlpz-68) |
| ENEOS | Super Hyrando 32 / 46 / 68; Super Mulpus DX 46 / 68 | – | Có [Super Hyrando 68](/dau-thuy-luc/eneos-super-hyrando-68), [Super Mulpus DX 68, 46](/dau-thuy-luc/eneos-super-mulpus-dx) |
| Caltex (Chevron) | Rando HD 32 / 46 / 68; Hydraulic Oil AW 68 | Rando HDZ 32 / 46 / 68 | Có [Hydraulic Oil AW 68](/dau-thuy-luc/caltex-hydraulic-aw-68) |
| VHP (Việt Nam) | Spinax AW 68; Spinax AW Super 68 | – | Có [Spinax AW, AW Super](/dau-thuy-luc/vhp-spinax-aw) |
| AIO (thương hiệu của HT VINA) | HM 46 / 68 | – | Có [AIO HM 68, HM 46](/dau-thuy-luc/aio-hm-68) |

Hai mã cùng hàng có cùng loại tiêu chuẩn, nhưng **không phải lúc nào cũng có cùng phê duyệt của hãng bơm**. Máy bắt buộc dầu được Parker Denison, Eaton hay Bosch Rexroth chấp thuận thì phải đối chiếu từng mã ở bảng TDS phía trên. Khi đổi hẳn hãng, nên xả dầu cũ, nạp, chạy rồi xả lại theo [hướng dẫn thay dầu thủy lực](/ho-tro-ky-thuat/huong-dan-thay-dau-thuy-luc), vì dầu nằm trong ống và xi-lanh không ít: máy xúc Yanmar ViO80-1B có [60 L trong thùng và 56 L ngoài thùng](https://www.yanmar.com/jp/construction/service_support/oil/cycle.html).

## 3 sai lầm hay gặp khi chọn dầu thủy lực {#sai-lam}

- **Tự đổi cấp độ nhớt theo cảm tính.** Dùng 46 cho máy ép chạy rất nóng thì màng dầu mỏng, phớt rò nhiều hơn; tự đổi máy ghi 46 lên 68 thì bơm hút khó lúc khởi động nguội. Chọn theo [bảng nhiệt độ ở trên](#chon-do-nhot).
- **Dùng dầu có kẽm cho bơm yêu cầu dầu không kẽm.** Máy ghi "zinc-free" hoặc "ashless" thì chọn đúng dòng không kẽm, dù dầu có kẽm rẻ và dễ mua hơn.
- **Thêm nhầm dầu động cơ vào thùng thủy lực.** Dầu động cơ có nhiều phụ gia tẩy rửa, phân tán, giữ nước lẫn trong dầu ở dạng nhũ, nên lẫn vào thùng thủy lực dễ làm dầu khó tách nước, nổi bọt và nhanh tắc lọc. Nên dán tên dầu lên nắp thùng và dùng can, phễu riêng.
