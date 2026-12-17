# World Domination
Game chiến lược thế giới thật chạy trên trình duyệt. Dữ liệu bản đồ: Natural Earth 110m (public domain). Âm thanh được tạo bằng WebAudio nên không cần file audio; icon dùng emoji nên không cần file ảnh.

## Triển khai (cách đơn giản nhất)
1. Upload TOÀN BỘ nội dung thư mục này lên repo GitHub (tên bất kỳ).
2. Settings → Pages → Source: **Deploy from a branch** → `main` / `(root)`.
3. Mở `https://<user>.github.io/<repo>/`.

## Triển khai bằng GitHub Actions (build bằng Vite)
Settings → Pages → Source: **GitHub Actions**. Mỗi lần push lên `main` sẽ tự build và deploy.

## Chạy local
`npm install` rồi `npm run dev` (hoặc `npm run build && npm run preview`).
Không mở trực tiếp bằng file:// vì trình duyệt chặn tải dữ liệu.
