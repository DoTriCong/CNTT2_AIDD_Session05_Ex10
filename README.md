# Starter Booking App - Session 05 Exercise 10

## Mô tả dự án
Ứng dụng đặt phòng họp với các tính năng:
- Xem lịch của tôi
- Xem danh sách phòng họp và số lịch
- Đặt phòng mới

## Bài tập
Phân tích hội thoại dài của Nam và tách thành 3 việc riêng biệt, sau đó thực hiện một việc và document các việc còn lại.

## Cấu trúc dự án
```
ex10/
├── docs/
│   ├── chat-log.md       # Hội thoại gốc của Nam
│   ├── analysis.md       # Phân tích 3 việc và so sánh cách tổ chức
│   └── handoff.md        # Handoff document cho 2 việc còn lại
├── server/
│   └── index.js          # Backend API (Express)
├── client/
│   ├── package.json
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── index.js
│       ├── App.js        # Main React component
│       └── App.css
├── evidence/             # Ảnh chụp màn hình minh chứng
│   └── README.md
├── ai-log.md             # Log quá trình làm bài
├── package.json
└── README.md
```

## Ba việc được xác định

### Việc 1: Tìm kiếm trên màn Lịch của tôi ✅ (Documented in handoff)
- Thêm ô tìm kiếm theo nội dung
- Lọc ngay khi gõ
- Case-insensitive
- Hiện "Không tìm thấy lịch phù hợp" khi không có kết quả

### Việc 2: Hiện số lịch trên màn Phòng họp ✅ (Documented in handoff)
- Hiển thị số lịch của mỗi phòng trong ngày được chọn
- Lịch đã hủy KHÔNG được đếm
- Ngày mặc định: 14/12/2026
- Cần sửa backend

### Việc 3: Đổi tiêu đề màn Đặt phòng ✅ (Completed)
- Đổi từ "Đặt phòng" thành "Đặt phòng mới"
- File: `client/src/App.js`
- Commit: `fix: change booking screen title from 'Đặt phòng' to 'Đặt phòng mới'`

## Cách tổ chức được chọn
**Cách A: Mỗi việc hoàn toàn riêng biệt**
- Mỗi việc có hội thoại riêng biệt
- Commit sau mỗi việc hoàn thành
- Nguy cơ lẫn việc thấp nhất
- Dễ kiểm thử và rollback

## Cài đặt và chạy

### Backend
```bash
npm install
npm start
```
Server chạy tại http://localhost:3001

### Frontend
```bash
cd client
npm install
npm start
```
Client chạy tại http://localhost:3000

## Git commits
```
9e3b35b feat: add mock starter-booking-app structure
edfbe2d docs: add analysis, handoff, ai-log and evidence folder
4110891 fix: change booking screen title from 'Đặt phòng' to 'Đặt phòng mới'
```

## Tài liệu tham khảo
- `docs/analysis.md` - Phân tích chi tiết 3 việc và so sánh các cách tổ chức
- `docs/handoff.md` - Handoff document cho việc 1 và việc 2
- `ai-log.md` - Log quá trình thực hiện bài tập

## Lưu ý
- Do link Google Drive yêu cầu authentication, đã tạo mock app để demonstrate
- Thay thế bằng actual starter-booking-app khi có file gốc
- Mock app đã bao gồm logic cho cả 3 việc (để tham khảo)
