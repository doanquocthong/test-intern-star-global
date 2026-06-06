#  StarGlobal Mobile App (React Native)
## Giao diện
###  Giao diện ứng dụng

| Trang chủ | Chi tiết bài viết | Giới thiệu |
| :---: | :---: | :---: |
| <img src="Screenshot 2026-06-06 125635.png" width="220" alt="HomeScreen" /> | <img src="Screenshot 2026-06-06 125650.png" width="220" alt="DetailScreen" /> | <img src="Screenshot 2026-06-06 134435.png" width="220" alt="AboutScreen" /> |

| Form liên hệ | Chế độ Dark Mode |
| :---: | :---: |
| <img src="Screenshot 2026-06-06 125613.png" width="220" alt="ContactForm" /> | <img src="Screenshot 2026-06-06 134426.png" width="220" alt="DarkMode" /> |
## 1. Giới thiệu
Đây là một ứng dụng mobile đơn giản được xây dựng bằng **React Native (Expo)** nhằm mục đích bài kiểm tra năng lực ứng viên.

Ứng dụng mô phỏng một app tin tức đơn giản với các chức năng cơ bản như:
- Xem danh sách bài viết
- Xem chi tiết bài viết
- Form liên hệ gửi thông tin
- Chuyển đổi ngôn ngữ (VI/EN)
- Giao diện Bottom Tab Navigation

---

## 2. Công nghệ sử dụng
- React Native (Expo)
- React Navigation (Stack + Bottom Tabs)
- Context API (Theme & Language)
- EmailJS (gửi email form liên hệ)
- TypeScript (cơ bản)

---

## 3. Chức năng chính

### 1. Trang chủ (Home)
- Hiển thị hero section giới thiệu ứng dụng
- Danh sách bài viết dạng card
- Điều hướng sang trang chi tiết bài viết

### 2. Chi tiết bài viết
- Hiển thị ảnh, tiêu đề, mô tả và nội dung bài viết
- Giao diện dạng scroll

### 3. Trang About
- Giới thiệu ứng dụng
- Thông tin tính năng và developer

### 4. Form liên hệ
- Nhập: Họ tên, Email, Nội dung
- Gửi email thông qua EmailJS
- Hiển thị trạng thái thành công / thất bại

### 5. Chuyển đổi ngôn ngữ
- Hỗ trợ Tiếng Việt / Tiếng Anh
- Áp dụng cho toàn bộ UI thông qua Context

### 6. Bottom Navigation
- Điều hướng giữa Home và About
- Detail screen sử dụng Stack Navigation

---

## 4. Cấu trúc dự án

```text
src/
├── components/
├── context/
├── data/
├── navigation/
├── screens/
├── services/
├── theme/
├── hooks/
└── i18n/
```
## 5. Hạn chế của dự án

* **Chưa có backend riêng:** Dữ liệu bài viết hiện tại hoàn toàn là mock data.
* **Phụ thuộc bên thứ ba:** Dịch vụ EmailJS cần phải được cấu hình chính xác tài khoản trước khi chạy thực tế.
* **Chưa tối ưu hiệu năng:** Danh sách bài viết chưa áp dụng cơ chế phân trang (Pagination) trên FlatList.
* **Giao diện cơ bản:** UI dừng lại ở mức tối giản, chưa tích hợp các hiệu ứng chuyển động nâng cao (Animation).