# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CNTT18B06
- Mã lớp: CD-CNTT18B
- Ngày thực hiện: 2026-12-03
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Đã xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

Dữ liệu đầu vào là nội dung người dùng nhập. Kết quả hiển thị nội dung đã lưu sau khi bỏ khoảng trắng đầu/cuối, nếu nhập rỗng thì giữ kết quả cũ, nhấn Xóa sẽ trở về Chưa lưu nội dung.

### 1.2. Các state và vai trò

Noidung: Lưu nội dung người dùng đang nhập.  Ketqua: Lưu và hiển thị nội dung đã được lưu.

### 1.3. Luồng nhập / Lưu / Xóa

Nhập nội dung vào ô nhập là nhấn Lưu để bỏ khoảng trắng đầu/cuối và hiển thị kết quả, nếu nội dung rỗng thì giữ kết quả cũ; nhấn Xóa để làm trống ô nhập và đưa kết quả về Chưa lưu nội dung.

### 1.4. Đầu vào không hợp lệ và cách xử lý

Nhập nội dung chỉ có khoảng trắng, khi nhấn Lưu thì không lưu và giữ nguyên kết quả cũ.

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@nguyenducduong/baikiemtradot1

### Ghi chú triển khai

đã đạt theo mọi yêu cầu của đề bài. Chạy đc, nó nút 'Lưu' và 'Xóa' và hiển thi nội dung đã lưu.

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

<Button title="Tăng" onPress={increase()} />

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

Hàm increase() bị gọi khi component hiển thị thay vì chờ nút, gây cập nhật state liên tục.

### 3.3. Cách sửa

<Button title="Tăng" onPress={increase} />

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

Ô nhập trống, kết quả là 'Chưa lưu nội dung'.

**Hành động:**

Nhập “Hello” và Lưu.

**Kết quả mong đợi:**

Hiển thị “Nội dung đã lưu: Hello”.

**Kết quả quan sát:**

Chưa kiểm chứng

**Kết luận:** Chưa kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập trống, kết quả “Chưa lưu nội dung”.

**Hành động:**

Nhấn Lưu khi không nhập nội dung.

**Kết quả mong đợi:**

Không lưu, kết quả giữ nguyên.

**Kết quả quan sát:**

Chưa kiểm chứng.

**Kết luận:** Chưa kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

Đã lưu nội dung “Hello”.

**Hành động:**

Nhập vài dấu cách rồi nhấn Lưu.

**Kết quả mong đợi:**

Giữ nguyên “Nội dung đã lưu: ”.

**Kết quả quan sát:**

Chưa kiểm chứng

**Kết luận:** Chưa kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

Ô nhập có nội dung “o”, kết quả đã lưu.

**Hành động:**

Nhấm nút Xóa.

**Kết quả mong đợi:**

Ô nhập trống, kết quả trở về “Chưa lưu nội dung”.

**Kết quả quan sát:**

Chưa kiểm chứng.

**Kết luận:** Chưa kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: [Chưa trả lời]
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Chưa xác nhận
- Đã đưa TRA_LOI.md: Chưa xác nhận
- Đã bổ sung README.md: Chưa xác nhận

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
