# Lạnh Lại, sửa máy lạnh tại nhà

**Xem demo: https://maylanh.nguyenphattai.id.vn**

[![Lạnh Lại, sửa máy lạnh tại nhà](public/chia-se.jpg)](https://maylanh.nguyenphattai.id.vn)

Bấm bệnh của máy thì cả trang đổi theo: lý do, cách tự thử, giá sửa. Phần này chạy bằng HTML và CSS.

- **Công nghệ:** Astro, HTML, CSS (`:has()`), SVG, Cloudflare Workers
- **Người làm:** Nguyễn Phát Tài, https://nguyenphattai.id.vn
- **Bản mẫu:** thương hiệu, giá và thông tin cửa hàng là giả định, không bán hàng thật
- **Bản quyền:** mã để xem và tham khảo. Muốn dùng lại thì hỏi tôi trước. Phông, ảnh, mẫu 3D của người khác theo giấy phép riêng của họ

**Dùng agent (Claude Code, Codex…) để sửa web này:** mở thư mục này rồi giao việc. Claude Code tự đọc `CLAUDE.md`; agent khác thì bảo nó "đọc README.md và AGENTS.md rồi làm".

---

Landing page mẫu cho một thợ sửa máy lạnh, tủ lạnh tại nhà ở Bến Tre. Tiệm, số điện thoại, giá đều là giả định. Trang ghi rõ là bản mẫu, có `noindex`.

Khách bấm bệnh của máy (không lạnh, chảy nước, kêu to, có mùi hôi, không lên nguồn). Cả trang đổi theo: máy vẽ trên tường, lý do hay gặp, cách tự thử, giá sửa, dòng được tô trong bảng giá, tin Zalo mẫu.

HTML và CSS thuần, không có JavaScript. Cả trang kể cả phông chữ khoảng 57 KB nén.

## Chạy

```
npm install
npm run dev        # thêm -- --port 4330 nếu muốn cổng cố định
npm run build      # ra dist/
```

## Thiết kế theo ý nào

- **Khách của trang:** người có máy lạnh vừa hư giữa trưa, đang bực, cầm điện thoại một tay.
- **Điểm nhấn:** chọn bệnh của máy thì thấy lý do hay gặp, tự thử gì cho an toàn, giá khoảng bao nhiêu, rồi gọi. Không có JavaScript.
- **Nhìn:** bức tường nóng màu cam đào, máy lạnh treo trên cao, cái remote là chỗ bấm. Chọn bệnh nào thì cả bức tường đổi màu theo. Chữ Phudu và Familjen Grotesk.
- **Giữ nguyên khi sửa:** không thêm JavaScript, cả trang dưới 100 KB. Lời khuyên phải an toàn điện: ngắt cầu dao trước, không xúi khách mở máy hay đụng gas.

## Sửa chữ và giá ở đâu

| Muốn sửa | Mở file |
| --- | --- |
| Số điện thoại, giờ làm, phí coi máy, tiền xe | `src/tho.mjs` |
| Giá sửa máy lạnh, tủ lạnh | `src/gia.mjs` |
| Lý do, bước tự thử, dấu hiệu nguy hiểm, tin Zalo của từng bệnh | `src/benh.mjs` |
| Chữ các phần còn lại | `src/pages/index.astro` |
| Màu, cỡ chữ | đầu file `src/styles.css` |
| Hình vẽ | `src/components/May.astro`, `Cot.astro`, `Hinh.astro` |

Giá chỉ ghi một chỗ. Đổi trong `gia.mjs` thì màn hình remote, tờ hướng dẫn và bảng giá cùng đổi.

Năm bệnh đổi qua lại nhờ `:has()` trong CSS. Trình duyệt cũ chưa có `:has()` thì trang giấu remote và bày cả năm bệnh.

## Kiểm

```
npm run build
node kiem/thu.mjs                              # bài thử riêng, thêm tên phần để chạy một phần
node kiem/chung.mjs   # bộ kiểm chung
node kiem/chup.mjs 390x800:lanh,nuoc 1440x900:nguon:full   # chụp hình vào kiem/hinh/
```

Cần Google Chrome cài sẵn trên máy. `npm run kiem` chạy hết các bài kiểm.

Ảnh chia sẻ chụp từ chính trang: build, chạy `node kiem/chia-se.mjs`, rồi build lại.

## Nguồn của lời khuyên

Trang chỉ dặn việc chủ nhà làm được. Mở nắp trước và rửa lưới lọc là việc sách hãng cho người dùng tự làm. Không dặn tháo ốc, mở hộp điện hay đụng tới gas.

**Đã đọc bản gốc**

- Sách hướng dẫn Daikin FTKXS50/60/71FV1B, 3P190111-1C, trang 24 tới 28: gạt cầu dao trước khi vệ sinh, cách rút và rửa lưới lọc, ấn nắp cho khít, chờ ba phút, quạt cục nóng còn quay một phút, chạy quạt cho khô trong máy, khi nào phải ngưng và gọi thợ.
  https://www.daikin.co.uk/content/dam/document-library/operation-manuals/ac/split/ftks-f/FTKXS50-60-71FV1B_3P190111-1C_Operation%20manuals_English.pdf

**Đã đọc qua công cụ lấy trang, là bài của nơi bán hàng**

- Điện Máy Xanh: máy không lạnh (bài 629331), máy không hoạt động (1296418), tủ lạnh (949143, 903140, 667631, 579942)
- FPT Shop: máy kêu to (182365), máy bị nhảy CB (154238)
- CellphoneS: điều hòa không vào điện. Meta.vn: điều hòa bị nhảy aptomat (16526)
- Midea Việt Nam: máy lạnh không mát, chỉ đọc được một phần

**Chỉ thấy trong kết quả tìm kiếm, chưa mở được bản gốc**

- Đại học Washington: cầu dao nhảy thì chỉ gạt lại một lần. https://ehs.washington.edu/system/files/resources/resetting-circuit-breakers.pdf
- LG: không dùng vật nhọn cạy tuyết. https://www.lg.com/ae/support/product-help/CT20076033-1429070554480
- Thằn lằn, gián làm chạm board. Một số nguyên nhân chảy nước và mùi hôi (FPT Shop 171043, 166036)

## Nguồn của giá

Giá trên trang là giả định. Trước khi dùng cho thợ thật phải hỏi giá của thợ đó.

- Đặt theo bảng giá tham khảo của Điện Máy Xanh (bài 1585356, cập nhật 6/11/2025; bài 1581811 về gas, 20/8/2025) và FPT Shop (196125): thay tụ, thay mô tơ quạt, sửa hoặc thay board, block, thông ống nước, nạp gas.
- Chỉ thấy trong kết quả tìm kiếm: rửa máy 200.000đ, hàn chỗ xì gas.
- Tự đặt, không có nguồn: tủ lạnh, rửa kỹ, siết ốc, thay cầu dao, tách ống, treo lại máy, phí coi máy, tiền xe, bảo hành ba tháng.

## Chữ và hình

Phudu và Familjen Grotesk, giấy phép OFL, bản quyền nằm cạnh phông trong `src/fonts/`. Hình trên trang là SVG tự vẽ.
