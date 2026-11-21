# Ôn Luyện IELT

Website học tiếng Anh tương tác viết bằng HTML, CSS và Vanilla JavaScript, không dùng frontend framework. Toàn bộ bài luyện trong dự án là nội dung tự biên soạn, không phải đề thi IELTS chính thức.

## Mở website

- Mở thư mục dự án trong VS Code và dùng Live Server, hoặc chạy `python -m http.server 8000`, rồi truy cập `http://localhost:8000`.
- Microphone và API giọng nói cần HTTPS hoặc localhost. Một số tài nguyên ngoài yêu cầu Internet.

## Bài học và nội dung

- Có sáu bài Listening, sáu Reading, sáu Speaking và sáu Writing mẫu, chia cấp độ/chủ đề; trang bài học lọc theo trình độ và lưu tiến độ bằng LocalStorage.
- Bài đọc, câu hỏi, lời giải, prompts và từ vựng được tự viết cho dự án, không sao chép đề IELTS có bản quyền.
- Từ vựng mẫu được mở rộng trong `js/vocabulary.js`.
- Hình minh họa SVG nằm ở `assets/images/`.
- Tài liệu nguồn/giấy phép của mẫu âm thanh bên ngoài và giới hạn sử dụng ghi ở `assets/audio/README.md`. Một audio Commons được stream từ nguồn gốc; không được đóng gói vào repo. Các bài khác có thể dùng giọng Speech Synthesis tại trình duyệt.

## Tệp chính

- Bài học và dữ liệu: `js/listening.js`, `js/reading.js`, `js/speaking.js`, `js/writing.js`, `js/vocabulary.js`.
- Hiển thị thư viện bài học: `js/course-library.js`.
- Logic ứng dụng và lưu trữ: `js/app.js`, `js/storage.js`.
- Giao diện: `css/style.css`; bố cục thư viện khóa học: `css/course-library.css`.

## Kiểm tra nhanh

1. Mở Listening/Reading/Speaking/Writing từ menu hoặc “Luyện 4 kỹ năng”; thử lọc cấp độ và mở từng bài.
2. Hoàn thành câu hỏi Listening/Reading để xem giải thích và cập nhật tiến độ.
3. Thử ghi âm Speaking (cần quyền microphone), lưu Writing, lưu từ vựng và tải lại trang.
4. Với audio bên ngoài, cần Internet; nếu nguồn không khả dụng, nút Speech Synthesis đọc transcript (các browser voices phụ thuộc thiết bị).
5. Xác thực thật, AI thật, leaderboard toàn hệ thống và đồng bộ nhiều thiết bị cần backend, hiện chưa có.
