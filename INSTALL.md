# Hướng dẫn cài đặt và chạy ứng dụng

## Yêu cầu hệ thống

- Node.js (v18 trở lên)
- npm hoặc yarn
- Expo CLI
- Thiết bị Android/iOS hoặc emulator
- Backend API đang chạy

## Các bước cài đặt

### 1. Cài đặt dependencies

```bash
cd QuanLyPhongTro
npm install
```

### 2. Cấu hình API URL

Mở file `src/config/api.js` và thay đổi URL:

```javascript
const API_BASE_URL = 'http://YOUR_SERVER_IP:8000/api';
```

**Lưu ý quan trọng:**
- Với Android Emulator: Sử dụng `http://10.0.2.2:8000/api`
- Với iOS Simulator: Sử dụng `http://localhost:8000/api`
- Với thiết bị thật: Sử dụng địa chỉ IP thực của máy chủ (ví dụ: `http://192.168.1.100:8000/api`)

### 3. Chạy ứng dụng

#### Khởi động Metro Bundler:
```bash
npm start
```

Sau đó bạn có thể:
- Nhấn `a` để mở trên Android emulator
- Nhấn `i` để mở trên iOS simulator (chỉ macOS)
- Quét QR code bằng Expo Go app trên điết bị thật

#### Hoặc chạy trực tiếp:

**Android:**
```bash
npm run android
```

**iOS (chỉ macOS):**
```bash
npm run ios
```

**Web:**
```bash
npm run web
```

### 4. Cài đặt Expo Go (cho thiết bị thật)

- **Android**: Tải [Expo Go](https://play.google.com/store/apps/details?id=host.exp.exponent) từ Google Play
- **iOS**: Tải [Expo Go](https://apps.apple.com/app/expo-go/id982107779) từ App Store

## Kiểm tra kết nối API

Trước khi chạy app, đảm bảo:

1. Backend API đang chạy
2. Test endpoint bằng curl hoặc Postman:
```bash
curl http://YOUR_SERVER_IP:8000/api/
```

## Troubleshooting

### Lỗi kết nối API

**Triệu chứng**: "Network Error", "Cannot connect to server"

**Giải pháp**:
1. Kiểm tra backend đang chạy
2. Kiểm tra URL trong `src/config/api.js`
3. Với Android Emulator, sử dụng `10.0.2.2` thay vì `localhost`
4. Đảm bảo firewall không chặn kết nối

### Lỗi npm install

**Giải pháp**:
```bash
# Xóa node_modules và lock file
rm -rf node_modules package-lock.json

# Cài lại
npm install
```

### Lỗi Metro Bundler

**Giải pháp**:
```bash
# Clear cache
npm start -- --reset-cache
```

### Lỗi "Unable to resolve module"

**Giải pháp**:
```bash
# Watchman clear (macOS)
watchman watch-del-all

# Clear Metro cache
npm start -- --reset-cache
```

## Tính năng chính của app

1. **Đăng nhập/Đăng ký**
   - Email và password
   - JWT authentication
   - Auto refresh token

2. **Trang chủ**
   - Thống kê tổng quan
   - Số lượng tòa nhà, phòng, khách thuê
   - Tỷ lệ lấp đầy

3. **Quản lý tòa nhà**
   - Thêm/sửa/xóa tòa nhà
   - Xem chi tiết và danh sách phòng

4. **Quản lý phòng**
   - CRUD phòng với đầy đủ thông tin
   - Upload hình ảnh
   - Quản lý tiện nghi
   - Trạng thái phòng (trống/đã thuê/bảo trì)

5. **Quản lý khách thuê**
   - Thông tin cá nhân
   - CCCD
   - Thời gian thuê

6. **Quản lý hóa đơn**
   - Tạo hóa đơn theo tháng
   - Theo dõi thanh toán
   - Quản lý tiện ích (điện, nước)
   - Ghi nhận chi phí

## Cấu trúc dữ liệu

Xem file API specification để biết chi tiết về cấu trúc dữ liệu và endpoints.

## Support

Nếu gặp vấn đề, vui lòng:
1. Kiểm tra console logs
2. Kiểm tra React Native Debugger
3. Đọc lại README.md

## Build Production

### Android APK:
```bash
eas build --platform android
```

### iOS IPA:
```bash
eas build --platform ios
```

*Lưu ý: Cần cấu hình EAS Build trước khi build production*
