# Thiệp Mời Lễ Tốt Nghiệp 2026 — Trường Đại học CMC

Trang web thiệp mời phong cách tạp chí tối giản (**Minimalist Editorial**) cho sự kiện **Lễ Tốt Nghiệp 2026 — Trường Đại học CMC** vào **Chủ Nhật, ngày 13/12/2026** tại **Trung tâm Hội nghị Quốc gia** (`Số 57 Đại lộ Thăng Long, Mễ Trì, Nam Từ Liêm, Hà Nội`).

## Luồng hoạt động theo Tọa độ & Range mời riêng
1. **Màn hình mở thiệp (`#invitationGate`)**: Khi bạn bè mở web, trang sẽ hỏi xác nhận vị trí GPS hiện tại trước khi vào nội dung chính.
2. **Đối chiếu với `guestRanges` trong `config.js`**:
   - Nếu tọa độ của người mở khớp với một range đang bật trong `guestRanges`, trang web tự động mở **thiệp mời cá nhân hóa riêng cho người bạn đó** (tiêu đề, lời ngỏ, câu trích dẫn, ảnh riêng, tên điền sẵn ở form RSVP + quãng đường từ chỗ họ tới lễ).
   - Nếu tọa độ **không khớp range nào** (hoặc người mở từ chối/bỏ qua định vị), trang web **tự động mở sang thiệp mời chung** một cách mượt mà, không hiện thông báo lệch vùng.

## Cách cấu hình danh sách Range mời riêng trong `config.js`
Mở file `config.js`, tìm mảng `guestRanges` và thêm từng người bạn theo 1 trong 2 cách:

### Cách 1: Tâm tọa độ + Bán kính
```js
{
  guestName: "Minh Anh",
  lat: 21.0312,
  lng: 105.7834,
  radiusMeters: 800, // hoặc dùng radiusKm: 0.8
  badge: "Thư mời dành riêng cho Minh Anh",
  heroNote: "Hẹn 12h15 ở sảnh chính chụp ảnh nhé!",
  letterTitle: "Gửi Minh Anh thân mến,",
  letterParagraphs: [
    "Đoạn văn lời mời riêng 1...",
    "Đoạn văn lời mời riêng 2..."
  ],
  pullQuote: "Câu trích dẫn riêng (tùy chọn)",
  photoUrl: "./TAT_4373.JPG" // ảnh riêng (tùy chọn)
}
```

### Cách 2: Khoảng Min / Max (`minLat`, `maxLat`, `minLng`, `maxLng`)
```js
{
  guestName: "Hội bạn Vạn Phúc",
  minLat: 20.970,
  maxLat: 20.985,
  minLng: 105.760,
  maxLng: 105.778,
  heroNote: "Tập hợp đầy đủ anh em Vạn Phúc sang chung vui cùng mình nhé!"
}
```
*(Nếu bỏ trống `enabled`, mặc định là `true`. Có thể đặt `enabled: false` để tạm tắt một mục mà không cần xóa).*

## Cách test nhanh trên máy tính
- Chạy máy chủ tại thư mục dự án:
  ```powershell
  python -m http.server 8080
  ```
- Mở `http://localhost:8080` để test bình thường, hoặc truyền tọa độ giả lập qua URL để test từng range:
  ```text
  http://localhost:8080/?lat=21.0312&lng=105.7834
  ```
  Sau đó bấm nút **"Xác nhận vị trí & Mở thiệp mời"** trên màn hình mở đầu để xem kết quả khớp range ngay lập tức.

## Đưa lên mạng (HTTPS miễn phí)
- Kéo thả cả thư mục `graduation` lên [Netlify Drop](https://app.netlify.com/drop) hoặc đẩy lên **GitHub Pages** / **Cloudflare Pages**.
- Trình duyệt điện thoại yêu cầu **HTTPS** để bật GPS tự động khi bạn bè mở link từ Messenger/Zalo.
