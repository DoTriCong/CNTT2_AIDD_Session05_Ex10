# Phân tích hội thoại - Tách 3 việc

## 1. Ba việc được xác định từ chat-log.md

### Việc 1: Tìm kiếm trên màn Lịch của tôi
**Yêu cầu đã chốt:**
- Thêm ô tìm kiếm theo nội dung
- Lọc ngay khi gõ (real-time filtering)
- Không phân biệt chữ hoa chữ thường (case-insensitive)
- Khi không tìm thấy lịch nào, hiện thông báo: "Không tìm thấy lịch phù hợp"

### Việc 2: Hiện số lịch trên màn Phòng họp
**Yêu cầu đã chốt:**
- Hiển thị số lịch của mỗi phòng trong một ngày được chọn
- Lịch đã hủy KHÔNG được đếm
- Ngày mặc định: 14/12/2026
- Cần sửa server/index.js để trả thêm số lịch

### Việc 3: Đổi tiêu đề màn Đặt phòng
**Yêu cầu đã chốt:**
- Đổi tiêu đề từ "Đặt phòng" thành "Đặt phòng mới"

---

## 2. Đề xuất cách tổ chức hội thoại

### Cách A: Theo thứ tự ưu tiên - Mỗi việc hoàn toàn riêng biệt

**Quy trình:**
1. Giao việc 1 → Làm → Kiểm thử → Commit → Đóng việc
2. Giao việc 2 → Làm → Kiểm thử → Commit → Đóng việc
3. Giao việc 3 → Làm → Kiểm thử → Commit → Đóng việc

**Đặc điểm:**
- Mỗi việc có hội thoại riêng biệt, không đan xen
- Agent chỉ tập trung vào một việc tại một thời điểm
- Commit sau mỗi việc hoàn thành

### Cách B: Theo nhóm chức năng - Gom việc liên quan

**Quy trình:**
1. Giao nhóm UI (Việc 1 + Việc 3) → Làm cả hai → Kiểm thử → Commit chung
2. Giao nhóm Backend (Việc 2) → Làm → Kiểm thử → Commit riêng

**Đặc điểm:**
- Gom việc cùng loại (frontend UI) lại
- Ít lần giao việc hơn
- Commit theo nhóm chức năng

### Cách C: Theo độ phức tạp - Từ đơn giản đến phức tạp

**Quy trình:**
1. Giao việc 3 (đổi tiêu đề - đơn giản nhất) → Làm → Kiểm thử → Commit
2. Giao việc 1 (tìm kiếm - trung bình) → Làm → Kiểm thử → Commit
3. Giao việc 2 (số lịch + backend - phức tạp nhất) → Làm → Kiểm thử → Commit

**Đặc điểm:**
- Làm việc đơn giản trước để tạo momentum
- Tăng dần độ khó
- Mỗi việc vẫn commit riêng

---

## 3. So sánh các cách

| Tiêu chí | Cách A (Riêng biệt) | Cách B (Nhóm chức năng) | Cách C (Độ phức tạp) |
|----------|---------------------|-------------------------|----------------------|
| **Dễ kiểm** | Rất dễ - mỗi việc test riêng | Khó hơn - phải test cả nhóm | Dễ - test từng việc riêng |
| **Dễ bỏ một việc** | Rất dễ - chỉ việc bỏ qua việc đó | Khó - phải tách ra khỏi nhóm | Dễ - bỏ việc đang làm |
| **Số lần giải thích lại** | Thấp - mỗi việc chỉ giải thích 1 lần | Trung bình - giải thích theo nhóm | Thấp - mỗi việc 1 lần |
| **Nguy cơ lẫn việc** | Rất thấp - hoàn toàn tách | Trung bình - có thể lẫn trong nhóm | Rất thấp - hoàn toàn tách |
| **Số lần commit** | 3 lần | 2 lần | 3 lần |
| **Thời gian tổng thể** | Trung bình | Nhanh hơn (ít context switch) | Trung bình |
| **Dễ rollback** | Dễ - rollback từng việc | Khó hơn - rollback cả nhóm | Dễ - rollback từng việc |

---

## 4. Cách được chọn: Cách A (Theo thứ tự ưu trí - Mỗi việc hoàn toàn riêng biệt)

**Lý do chọn:**
- Đáp ứng tốt nhất yêu cầu "Mỗi việc phải kiểm và commit riêng được"
- Nguy cơ lẫn việc thấp nhất
- Dễ kiểm thử từng việc độc lập
- Dễ bỏ một việc nếu cần
- Dễ rollback nếu có vấn đề

**Thứ tự thực hiện đề xuất:**
1. Việc 3 (Đổi tiêu đề) - Đơn giản nhất, làm nhanh để tạo momentum
2. Việc 1 (Tìm kiếm) - Chỉ frontend, không phụ thuộc backend
3. Việc 2 (Số lịch) - Phức tạp nhất, cần sửa backend

---

## 5. Lời giao cho từng việc

### Việc 1: Tìm kiếm trên màn Lịch của tôi

**Mô tả:**
Thêm chức năng tìm kiếm lịch theo nội dung trên màn "Lịch của tôi".

**Yêu cầu chi tiết:**
1. Thêm ô input tìm kiếm ở đầu màn Lịch của tôi
2. Lọc danh sách lịch ngay khi người dùng gõ (real-time filtering)
3. Tìm kiếm không phân biệt chữ hoa chữ thường (case-insensitive)
4. Khi không tìm thấy lịch nào phù hợp, hiện thông báo: "Không tìm thấy lịch phù hợp"
5. Ô tìm kiếm để trống thì hiện tất cả lịch

**File cần sửa:**
- Frontend: component hiển thị danh sách lịch
- Có thể cần: state quản lý từ khóa tìm kiếm

**Kiểm thử:**
- Gõ từ khóa có trong lịch → chỉ hiện lịch chứa từ khóa đó
- Gõ chữ hoa/thường khác nhau → vẫn tìm được
- Gõ từ khóa không có → hiện "Không tìm thấy lịch phù hợp"
- Xóa từ khóa → hiện lại tất cả lịch

**Commit message:**
```
feat: add search functionality to My Calendar screen
- Add search input field
- Implement real-time filtering
- Case-insensitive search
- Show "Không tìm thấy lịch phù hợp" when no results
```

---

### Việc 2: Hiện số lịch trên màn Phòng họp

**Mô tả:**
Hiển thị số lượng lịch của mỗi phòng họp trong một ngày được chọn.

**Yêu cầu chi tiết:**
1. Trên màn Phòng họp, với mỗi phòng hiển thị số lịch trong ngày được chọn
2. Chỉ đếm lịch CÓ HIỆU LỰC (lịch đã hủy KHÔNG được đếm)
3. Ngày mặc định khi mở màn: 14/12/2026
4. Cần sửa server/index.js để API trả thêm số lịch
5. Frontend hiển thị số lịch nhận được từ server

**File cần sửa:**
- Backend: server/index.js (API trả danh sách phòng)
- Frontend: component hiển thị danh sách phòng họp

**Logic backend:**
```javascript
// Khi trả danh sách phòng, thêm field scheduleCount
// Filter: status !== 'cancelled' && date === selectedDate
```

**Kiểm thử:**
- Mở màn Phòng họp → ngày mặc định là 14/12/2026
- Chọn ngày khác → số lịch cập nhật theo ngày
- Tạo lịch mới → số lịch tăng
- Hủy lịch → số lịch giảm
- Lịch đã hủy không được tính

**Commit message:**
```
feat: display schedule count per meeting room
- Add scheduleCount to room API response
- Count only active schedules (exclude cancelled)
- Default date: 14/12/2026
- Frontend displays schedule count
```

---

### Việc 3: Đổi tiêu đề màn Đặt phòng

**Mô tả:**
Đổi tiêu đề của màn Đặt phòng từ "Đặt phòng" thành "Đặt phòng mới".

**Yêu cầu chi tiết:**
1. Tìm component/page hiển thị màn Đặt phòng
2. Đổi tiêu đề từ "Đặt phòng" thành "Đặt phòng mới"
3. Không thay đổi chức năng, chỉ đổi text hiển thị

**File cần sửa:**
- Frontend: component/page Đặt phòng

**Kiểm thử:**
- Mở màn Đặt phòng → tiêu đề hiển thị "Đặt phòng mới"
- Chức năng đặt phòng vẫn hoạt động bình thường

**Commit message:**
```
fix: change booking screen title
- Change title from "Đặt phòng" to "Đặt phòng mới"
```
