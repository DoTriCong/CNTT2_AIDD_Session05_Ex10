# Handoff Document - Các việc còn lại

## Thông tin chung
- **Dự án:** starter-booking-app
- **Người giao việc:** Nam
- **Người nhận:** Agent tiếp theo
- **Ngày:** 11/12/2026
- **Cách tổ chức:** Cách A - Mỗi việc hoàn toàn riêng biệt

## Việc đã hoàn thành
✅ **Việc 3: Đổi tiêu đề màn Đặt phòng**
- Đã đổi từ "Đặt phòng" thành "Đặt phòng mới"
- File: `client/src/App.js`
- Commit: `fix: change booking screen title from 'Đặt phòng' to 'Đặt phòng mới'`

---

## Việc 1: Tìm kiếm trên màn Lịch của tôi

### Trạng thái
🔄 **Chưa bắt đầu**

### Mô tả
Thêm chức năng tìm kiếm lịch theo nội dung trên màn "Lịch của tôi".

### Yêu cầu chi tiết
1. Thêm ô input tìm kiếm ở đầu màn Lịch của tôi
2. Lọc danh sách lịch ngay khi người dùng gõ (real-time filtering)
3. Tìm kiếm không phân biệt chữ hoa chữ thường (case-insensitive)
4. Khi không tìm thấy lịch nào phù hợp, hiện thông báo: "Không tìm thấy lịch phù hợp"
5. Ô tìm kiếm để trống thì hiện tất cả lịch

### File cần sửa
- `client/src/App.js` - Component `renderCalendarScreen()`
- Có thể cần thêm state `searchTerm` (đã có trong mock code)

### Logic hiện tại (đã có trong mock code)
```javascript
const [searchTerm, setSearchTerm] = useState('');

// Trong renderCalendarScreen:
<input
  type="text"
  placeholder="Tìm theo nội dung..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>

{schedules
  .filter(s => s.title.toLowerCase().includes(searchTerm.toLowerCase()))
  .map(schedule => (...))}

{schedules.filter(s => s.title.toLowerCase().includes(searchTerm.toLowerCase())).length === 0 && (
  <p className="no-result">Không tìm thấy lịch phù hợp</p>
)}
```

### Kiểm thử
- Gõ từ khóa có trong lịch → chỉ hiện lịch chứa từ khóa đó
- Gõ chữ hoa/thường khác nhau → vẫn tìm được
- Gõ từ khóa không có → hiện "Không tìm thấy lịch phù hợp"
- Xóa từ khóa → hiện lại tất cả lịch

### Commit message đề xuất
```
feat: add search functionality to My Calendar screen
- Add search input field
- Implement real-time filtering
- Case-insensitive search
- Show "Không tìm thấy lịch phù hợp" when no results
```

### Lưu ý
- Mock code đã có implementation, chỉ cần verify với thực tế
- Kiểm tra xem API trả về dữ liệu lịch như thế nào
- Có thể cần filter theo nhiều field (title, description, etc.)

---

## Việc 2: Hiện số lịch trên màn Phòng họp

### Trạng thái
🔄 **Chưa bắt đầu**

### Mô tả
Hiển thị số lượng lịch của mỗi phòng họp trong một ngày được chọn.

### Yêu cầu chi tiết
1. Trên màn Phòng họp, với mỗi phòng hiển thị số lịch trong ngày được chọn
2. Chỉ đếm lịch CÓ HIỆU LỰC (lịch đã hủy KHÔNG được đếm)
3. Ngày mặc định khi mở màn: 14/12/2026
4. Cần sửa server/index.js để API trả thêm số lịch
5. Frontend hiển thị số lịch nhận được từ server

### File cần sửa
- **Backend:** `server/index.js` - API `/api/rooms` cần trả thêm `scheduleCount`
- **Frontend:** `client/src/App.js` - Component `renderRoomsScreen()`

### Logic backend cần thêm
```javascript
// Trong GET /api/rooms
app.get('/api/rooms', (req, res) => {
  const selectedDate = req.query.date || '2026-12-14';
  
  const roomsWithCount = rooms.map(room => {
    const roomSchedules = schedules.filter(
      s => s.roomId === room.id && 
           s.date === selectedDate && 
           s.status === 'active'
    );
    return {
      ...room,
      scheduleCount: roomSchedules.length
    };
  });
  
  res.json(roomsWithCount);
});
```

### Logic frontend cần thêm
```javascript
// Trong renderRoomsScreen:
<div className="room-item">
  <h3>{room.name}</h3>
  <p>Sức chứa: {room.capacity}</p>
  <p>Số lịch: {room.scheduleCount}</p>
</div>
```

### Kiểm thử
- Mở màn Phòng họp → ngày mặc định là 14/12/2026
- Chọn ngày khác → số lịch cập nhật theo ngày
- Tạo lịch mới → số lịch tăng
- Hủy lịch → số lịch giảm
- Lịch đã hủy không được tính

### Commit message đề xuất
```
feat: display schedule count per meeting room
- Add scheduleCount to room API response
- Count only active schedules (exclude cancelled)
- Default date: 14/12/2026
- Frontend displays schedule count
```

### Lưu ý
- Cần query parameter `date` cho API `/api/rooms`
- Frontend cần gửi selectedDate khi gọi API
- Mock code đã có logic frontend, cần verify backend

---

## Thứ tự thực hiện đề xuất
1. **Việc 1 trước** (Tìm kiếm) - Chỉ frontend, đơn giản hơn
2. **Việc 2 sau** (Số lịch) - Cần sửa backend, phức tạp hơn

## Quy tắc nghiệp vụ từ chị Linh
- Lịch đã hủy không được đếm (cho Việc 2)
- Ngày mặc định là 14/12/2026 (cho Việc 2)
- Tìm không ra lịch nào thì hiện "Không tìm thấy lịch phù hợp" (cho Việc 1)

## Liên hệ
- Nếu có thắc mắc về yêu cầu, liên hệ Nam
- Kiểm tra `docs/analysis.md` để xem phân tích chi tiết
