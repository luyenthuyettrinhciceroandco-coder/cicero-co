# Cicero&Co – nền tảng luyện thuyết trình

Bản dựng React + Vite, thiết kế responsive, dùng HashRouter để tương thích GitHub Pages. Backend đề xuất: Supabase (Auth, Postgres, Realtime, Storage, Edge Functions). AI được gọi từ Edge Function để không lộ API key.

## 1. Chạy frontend

```bash
npm install
cp .env.example .env
# Điền VITE_SUPABASE_URL và VITE_SUPABASE_ANON_KEY
npm run dev
```

Không cấu hình Supabase thì các trang giao diện vẫn mở được, nhưng dữ liệu đa thiết bị, xác thực và AI online không hoạt động.

## 2. Tạo backend Supabase

1. Tạo project tại https://supabase.com.
2. Vào SQL Editor, chạy toàn bộ `supabase/schema.sql`.
3. Trong Storage, kiểm tra bucket riêng tư `practice-recordings` đã được tạo.
4. Trong Authentication → URL Configuration, thêm URL website GitHub Pages vào Site URL / Redirect URLs.
5. Trong Project Settings → API, lấy Project URL và anon/public key. Điền vào `.env` local và GitHub repository secrets `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`.
6. Cài Supabase CLI, đăng nhập và liên kết project:

```bash
npm install -g supabase
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase secrets set OPENAI_API_KEY=YOUR_SECRET_KEY OPENAI_MODEL=gpt-4o-mini ALLOWED_ORIGIN=https://YOUR_USERNAME.github.io
supabase functions deploy ai-evaluate
supabase functions deploy ai-assistant
```

Không bao giờ đặt `service_role` hoặc `OPENAI_API_KEY` trong `.env` frontend, GitHub Pages, hay commit vào Git.

## 3. AI hiện đánh giá những gì?

- `ai-evaluate`: phân tích bản chép lời tiếng Việt về nội dung, logic, cấu trúc, độ rõ ràng và từ đệm; kết quả lưu vào bảng `evaluations` khi có thể.
- `ai-assistant`: trợ lý hội thoại hỗ trợ chuẩn bị và luyện thuyết trình.
- Không tuyên bố đánh giá ánh mắt, tư thế, cử chỉ, biểu cảm hoặc chất lượng âm thanh chỉ từ transcript. Những tiêu chí này cần pipeline media riêng (pose/hand/face/audio), sự đồng ý của người dùng, kiểm thử sai số và thông báo rõ giới hạn trước khi bật.

## 4. GitHub Pages

1. Tạo repository mới và push toàn bộ mã nguồn.
2. Thêm GitHub Actions secrets `VITE_SUPABASE_URL` và `VITE_SUPABASE_ANON_KEY`.
3. Vào Settings → Pages, chọn GitHub Actions.
4. Push lên nhánh `main`; workflow `.github/workflows/deploy.yml` tự build và deploy thư mục `dist`.

## 5. Kiểm thử và giới hạn

```bash
npm run build
npm run preview
```

Cần kiểm thử trên HTTPS và thiết bị thật đối với camera/micro. Camera không hoạt động trên HTTP thông thường (ngoại trừ localhost). Dữ liệu video không được tự tải lên nếu chưa triển khai luồng upload và người dùng chưa đồng ý. Các tính năng thi đấu, chat, đổi quà cần UI tích hợp truy vấn/Realtime và quy trình quản trị, chống spam, phân quyền; schema backend đã tạo nền tảng dữ liệu và RLS nhưng không có nghĩa mọi màn hình đã được nối xong.

## 6. An toàn dữ liệu

- RLS bật cho các bảng người dùng.
- Bucket video private, chỉ chủ sở hữu đọc/tải.
- AI secrets chỉ ở Supabase Edge Functions.
- Trước khi mở rộng cho học sinh, nên thêm chính sách lưu trữ/xóa dữ liệu, giới hạn dung lượng, rate limit, báo cáo nội dung và cơ chế xin phép rõ ràng.
