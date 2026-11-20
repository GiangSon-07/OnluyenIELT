# Ôn Luyện IELT

Website học tiếng Anh tương tác viết bằng HTML, CSS và Vanilla JavaScript, không dùng frontend framework. Nội dung học trong dự án là ví dụ tự biên soạn, không phải đề thi IELTS chính thức.

## Mở website

- Mở `index.html` trực tiếp bằng trình duyệt hiện đại, hoặc chạy server tĩnh trong thư mục dự án, ví dụ `python -m http.server 8000`, rồi truy cập `http://localhost:8000`.
- Microphone và một số API trình duyệt thường cần HTTPS hoặc localhost. Google Fonts cần kết nối mạng; website vẫn dùng font hệ thống khi ngoại tuyến.

## Chức năng hiện có

- SPA điều hướng không tải lại; dashboard, 4 kỹ năng, từ vựng, shadowing, dictation, mini-games, mock test, tiến độ, leaderboard cục bộ và cài đặt sáng/tối.
- LocalStorage lưu hồ sơ demo (không lưu mật khẩu), từ đã lưu/đã thuộc, câu trả lời, bản nháp, kết quả bài luyện, mục tiêu và lịch sử hoạt động. Có thể xóa dữ liệu trong Cài đặt.
- Listening/Shadowing dùng Speech Synthesis của trình duyệt để đọc nội dung mẫu (không có file audio được cung cấp). Speaking/Shadowing ghi âm qua MediaRecorder khi được cấp quyền; nhận dạng giọng nói dùng Web Speech API nếu trình duyệt hỗ trợ.
- Leaderboard chỉ là dữ liệu cục bộ trên thiết bị hiện tại; các dòng mẫu được ghi nhãn. Không có đồng bộ người dùng/backend.
- Chatbot và gợi ý Writing là demo cơ bản; AI thật, xác thực thực tế, đồng bộ/leaderboard toàn hệ thống cần backend/API. Không có AI chấm phát âm hoặc chấm bài.

## Chỉnh sửa và bổ sung nội dung

- Bài học mẫu: `js/listening.js`, `js/reading.js`, `js/speaking.js`, `js/writing.js`, `js/shadowing.js`, `js/dictation.js`.
- Từ vựng mẫu: `js/vocabulary.js`; thêm từ theo cấu trúc object đã có, gồm `word`, `ipa`, `pos`, `meaning`, `example`, `synonyms`, `antonyms`, `topic`.
- Giao diện: `index.html` và `css/style.css`; điều hướng, tương tác, tính điểm và lưu trữ: `js/app.js` và `js/storage.js`.
- Khi chỉnh nội dung, giữ nguyên các thuộc tính cấu trúc để ứng dụng đọc đúng dữ liệu. Tránh lưu thông tin nhạy cảm hoặc mật khẩu trong LocalStorage.

## Kiểm tra nhanh

1. Mở Home, đổi qua từng mục sidebar và thử tìm kiếm.
2. Làm Listening/Reading rồi xem giải thích; thêm từ vào sổ từ và đánh dấu đã thuộc.
3. Nhập đoạn Writing và lưu nháp; thử shadowing/dictation và mini game.
4. Đổi theme, mục tiêu, tải lại trang để kiểm tra lưu trữ; thử reset demo khi cần.
5. Cho phép microphone trên localhost/HTTPS để kiểm tra ghi âm. API giọng nói phụ thuộc trình duyệt.
