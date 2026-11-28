# Portfolio Phan Nguyễn Quốc Quyền: 2o.id.vn

Site tĩnh dựng bằng Astro, gồm 5 loại trang: trang chủ, dự án, chi tiết dự án, giới thiệu, liên hệ.

## Chạy trên máy

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # xuất ra dist/
```

## Thêm hoặc sửa dự án

Mỗi dự án là một file trong `src/content/du-an/`. Chép một file có sẵn, đổi tên file (tên file thành đường dẫn `/du-an/<tên-file>`), sửa phần đầu file:

| Trường | Ý nghĩa |
| --- | --- |
| `ten` | Tên dự án |
| `mo_ta` | Một câu mô tả |
| `vai_tro` | Vai trò của bạn |
| `linh_vuc` | Danh sách lĩnh vực |
| `nam` | Thời gian |
| `don_vi` | Công ty / khách hàng |
| `anh`, `anh_alt` | Ảnh (để trong `public/anh/`) và mô tả ảnh |
| `thu_tu` | Thứ tự hiện (1 = đầu tiên) |
| `lien_ket` | (tuỳ chọn) đường dẫn tới sản phẩm thật |

Phần dưới là nội dung, viết bằng Markdown.

## Triển khai

Đẩy lên nhánh `main` thì GitHub Actions tự build và đưa lên GitHub Pages. Tên miền nằm ở `public/CNAME`.

DNS cho `2o.id.vn` (tại nhà cung cấp tên miền):

| Loại | Tên | Giá trị |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | <tài-khoản>.github.io |

## Ảnh minh hoạ tạm thời

Ảnh trong `public/anh/` là ảnh Unsplash (qua picsum.photos), ghi công ở chân trang. Thay bằng ảnh thật của từng dự án khi có.
