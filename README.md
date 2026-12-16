# Trang Web Bán Hàng & Tải Về — Phần Mềm Hỗ Trợ Văn Phòng

Thư mục `website/` là trang web tĩnh độc lập, chỉ chứa giao diện bán hàng, hình ảnh minh họa, tài liệu hướng dẫn PDF và tệp `latest.json` (tuyệt đối **không chứa mã nguồn phần mềm**).

Trang web tự động đọc `latest.json` để cập nhật:
- Phiên bản mới nhất & ngày phát hành
- Đường dẫn tải tệp cài đặt `.exe` (bản Thương mại) từ GitHub Releases
- Mã kiểm tra toàn vẹn `SHA-256`
- Danh sách điểm mới của phiên bản

---

## Bước 1: Tạo kho GitHub công khai (Public Repository)

1. Đăng nhập tài khoản GitHub **`HungLT04`**.
2. Tạo kho mới (hoặc dùng kho sẵn có) mang tên **`phan-mem-ho-tro-van-phong`** ở chế độ **Public** *(khớp với nguồn cập nhật tự động đã cấu hình sẵn trong phần mềm)*.

---

## Bước 2: Tải bộ cài đặt `.exe` lên GitHub Releases

1. Vào kho `https://github.com/HungLT04/phan-mem-ho-tro-van-phong` → chọn mục **Releases** (cột phải) → bấm **Draft a new release**.
2. Điền thông tin phát hành:
   - **Tag:** `v1.1.3` *(phải khớp chính xác với đường dẫn trong `latest.json`)*
   - **Release title:** `Phần Mềm Hỗ Trợ Văn Phòng v1.1.3`
3. Kéo thả tệp cài đặt vào khung **Attach binaries**:
   - `dist_releases\PhanMemHoTroVanPhong_ThuongMai_1.1.3_x64-setup.exe`
   - *(Nếu muốn bộ tự động cập nhật của bản Nội bộ cũng hoạt động qua kho này thì tải kèm `PhanMemHoTroVanPhong_NoiBo_1.1.3_x64-setup.exe`; trang web bán hàng chỉ hiển thị link bản Thương mại).*
4. Bấm **Publish release**.

---

## Bước 3: Đẩy thư mục `website/` lên GitHub & Bật GitHub Pages

Chạy lệnh sau bằng PowerShell tại thư mục gốc dự án:

```powershell
powershell -ExecutionPolicy Bypass -File scripts\publish_website.ps1 -Push
```

*(Hoặc đẩy thủ công trong thư mục `website/` bằng `git init -b main`, `git remote add origin https://github.com/HungLT04/phan-mem-ho-tro-van-phong.git`, `git add -A`, `git commit -m "Publish website"`, `git push -u origin main`.)*

Sau khi đẩy xong, bật **GitHub Pages**:
1. Vào **Settings → Pages** trong kho `HungLT04/phan-mem-ho-tro-van-phong`.
2. Ở mục **Build and deployment → Source**, chọn **Deploy from a branch**.
3. Chọn nhánh **`main`** và thư mục **`/ (root)`**, rồi bấm **Save**.
4. Chờ 1–2 phút, trang web sẽ hoạt động chính thức tại:
   `https://hunglt04.github.io/phan-mem-ho-tro-van-phong/`

---

## Cách cập nhật khi ra phiên bản mới (VD: `v1.1.4`, `v1.2.0`...)

Bạn **không cần sửa HTML**:
1. Chạy `scripts\build_editions.ps1` để đóng gói bản cài đặt mới & tạo `dist_releases\latest.json`.
2. Tải tệp `.exe` mới lên **GitHub Releases** với tag tương ứng (`v1.1.4`).
3. Chạy lại `powershell -ExecutionPolicy Bypass -File scripts\publish_website.ps1 -Push`.
   → Script sẽ tự cập nhật `latest.json` (kèm dung lượng MB thực tế) và 2 tệp PDF hướng dẫn lên GitHub Pages!

---

## Thay đổi ảnh chụp màn hình (nếu cần)

Toàn bộ ảnh chụp giao diện nằm trong thư mục `website/images/` (`trang-chu.webp`, `cong-cu-word.webp`, `tro-ly-ai.webp`, `cong-cu-pdf.webp`, `cong-cu-excel.webp`, `quan-ly-cong-viec.webp`, `tien-ich-van-phong.webp`, `tim-kiem-toan-van.webp`). Chỉ cần ghi đè file cùng tên để cập nhật ảnh mới.
