# World Domination 2.0
Game chiến lược thế giới thật, chạy trên trình duyệt, hỗ trợ PWA (thêm vào màn hình chính iPhone). Không cần backend.

## Triển khai trên GitHub (chỉ cần iPhone)
**Cách A – GitHub Actions (khuyên dùng):** upload toàn bộ nội dung thư mục này (kể cả `.github/workflows/deploy.yml`), rồi Settings → Pages → Source: *GitHub Actions*.
**Cách B – không build:** upload nội dung thư mục `dist` (bản đã build) và chọn Pages → Deploy from a branch → main / root.

## Dữ liệu
Hình học, tên, thủ đô, dân số, GDP: Natural Earth 1:110m (public domain). Số liệu dân số/GDP là ước tính của Natural Earth theo năm ghi trên từng quốc gia (không phải 2026). Diện tích tính từ hình học (xấp xỉ). Lãnh đạo: "Chưa xác minh" – chưa có nguồn đã kiểm chứng. Xem `data/meta.json`.
