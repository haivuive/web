ELVORIX — BẢN TRÌNH DIỄN CHO GITHUB PAGES

MỤC ĐÍCH
Trình diễn giao diện HTML/CSS/JavaScript của website thời trang Nam/Nữ.
Không nhận đơn hàng, không thu tiền và không vận hành cửa hàng trực tuyến.
Dự án độc lập, không liên kết hoặc đại diện cho 5S Fashion.
Ảnh và dữ liệu sản phẩm tham khảo thuộc nguồn 5sfashion.vn.
Việc đóng gói không cấp thêm quyền đối với ảnh của bên thứ ba.

CẤU TRÚC
index.html nằm ngay tại thư mục gốc của repository.
assets/, app.js, catalog.js, styles.css và các tệp news* phải nằm cùng cấp.
.nojekyll tắt xử lý Jekyll cho bộ HTML tĩnh.
Không có khóa API, mật khẩu, mã truy cập hoặc cấu hình Sites trong gói.

ĐƯA LÊN GITHUB PAGES
1. Tạo repository GitHub dành cho bản trình diễn.
2. Đưa toàn bộ nội dung thư mục này vào gốc nhánh main bằng Git.
   Không đưa nguyên tệp ZIP lên và chờ Pages tự giải nén.
3. Vào Settings > Pages.
4. Chọn Source: Deploy from a branch.
5. Chọn nhánh main và thư mục / (root), sau đó Save.
6. Khi GitHub hoàn tất, dùng địa chỉ Pages được hiển thị trong Settings.

Nếu dùng GitHub Free, repository dùng cho Pages cần ở chế độ công khai.
Không kèm dữ liệu riêng tư trong repository.

TIN TỨC
Bài mẫu phát hành nằm trong news-data.js.
Bài tự soạn chỉ lưu trên trình duyệt đang dùng. Nút Tải bản sao bài viết
tạo file JSON để giữ nội dung và dùng khi cập nhật bài trong repository.
Không có máy chủ hoặc hệ thống quản trị bài viết trực tuyến.

TÀI LIỆU CHÍNH THỨC
https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
