# ⚡ QUICK START GUIDE

## 🎯 Chạy app trong 5 phút

### 1️⃣ Cài đặt (1 phút)
```bash
cd QuanLyPhongTro
npm install
```

💡 **Nếu gặp lỗi dependency**: Đã có file `.npmrc` fix sẵn, hoặc chạy:
```bash
npm install --legacy-peer-deps
```

### 2️⃣ Cấu hình API (30 giây)
Mở `src/config/api.js`:
```javascript
// Dòng 6: Thay YOUR_IP bằng IP server của bạn
const API_BASE_URL = 'http://192.168.1.100:8000/api';
```

💡 **Tips chọn IP:**
- **Android Emulator**: `10.0.2.2:8000`
- **iOS Simulator**: `localhost:8000`  
- **Điện thoại thật**: IP máy tính (vd: `192.168.1.100:8000`)

### 3️⃣ Khởi động (30 giây)
```bash
npm start
```

Sau đó:
- Press **`a`** → Android emulator
- Press **`i`** → iOS simulator (macOS only)
- Scan **QR code** → Real device (cần Expo Go app)

### 4️⃣ Test (1 phút)

#### Đăng ký tài khoản mới:
```
Họ tên: Nguyễn Văn A
Email: test@example.com
Password: 123456
SĐT: 0912345678
```

#### Hoặc đăng nhập (nếu đã có):
```
Email: your-email@example.com
Password: your-password
```

### 5️⃣ Explore! 🎉

Bạn sẽ thấy:
- 📊 **Home**: Dashboard với stats
- 🏢 **Buildings**: Quản lý tòa nhà
- 🏠 **Rooms**: Quản lý phòng
- 👥 **Tenants**: Quản lý khách thuê
- 💰 **Bills**: Quản lý hóa đơn
- ⚙️ **Settings**: Cài đặt

---

## 🎬 Demo Flow

### Bước 1: Thêm tòa nhà
1. Tab **Buildings** → Nút **+**
2. Nhập:
   - Tên: "Tòa A"
   - Địa chỉ: "123 Đường ABC"
   - Mô tả: "Tòa nhà 5 tầng"
3. Nhấn **Thêm mới**

### Bước 2: Thêm phòng
1. Tab **Rooms** → Nút **+**
2. Chọn tòa nhà: "Tòa A"
3. Nhập:
   - Tên: "Phòng 101"
   - Giá: 3000000
   - Diện tích: 25
   - Tầng: 1
4. Chọn tiện nghi (điều hòa, tủ lạnh...)
5. Nhấn **Thêm mới**

### Bước 3: Thêm khách thuê
1. Tab **Tenants** → Nút **+**
2. Nhập:
   - Họ tên: "Trần Văn B"
   - SĐT: 0987654321
   - CCCD: 001234567890
3. Nhấn **Thêm mới**

### Bước 4: Xem thống kê
1. Tab **Home**
2. Xem tổng quan:
   - Số tòa nhà: 1
   - Số phòng: 1
   - Số khách thuê: 1
   - Tỷ lệ lấp đầy: 0%

---

## 🔧 Troubleshooting nhanh

### Lỗi: "Network Error"
**Nguyên nhân**: Không kết nối được API

**Giải pháp**:
```bash
# 1. Check backend đang chạy
curl http://YOUR_IP:8000/api

# 2. Check IP trong src/config/api.js
# 3. Android emulator dùng 10.0.2.2 thay vì localhost
```

### Lỗi: "Cannot find module"
**Giải pháp**:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Lỗi: "Metro bundler"
**Giải pháp**:
```bash
npm start -- --reset-cache
```

### App bị crash
**Giải pháp**:
1. Xem logs trong terminal
2. Check React Native Debugger
3. Restart Metro: `npm start`

---

## 📱 Cài Expo Go (cho điện thoại thật)

### Android
1. Mở Google Play Store
2. Search "Expo Go"
3. Install
4. Mở app → Scan QR từ terminal

### iOS
1. Mở App Store
2. Search "Expo Go"
3. Install
4. Mở app → Scan QR từ terminal

**Lưu ý**: Điện thoại và máy tính phải cùng WiFi!

---

## 🎨 Features demo

### ✅ Đã có (test ngay)
- Login/Register
- CRUD Buildings
- CRUD Rooms (với upload ảnh)
- CRUD Tenants
- Dashboard stats
- Search & Filter
- Pull to refresh
- Logout

### ⚠️ Chưa có (đang dev)
- Tạo hóa đơn (BillFormScreen)
- Nhập điện nước (UtilityFormScreen)
- Chi tiết hóa đơn (BillDetailScreen)
- Quản lý chi phí (ExpenseScreens)

---

## 📞 Support

### Tài liệu đầy đủ
- `README.md` - Overview
- `INSTALL.md` - Hướng dẫn cài đặt chi tiết
- `PROJECT_STRUCTURE.md` - Cấu trúc code
- `TODO.md` - Hướng dẫn hoàn thiện
- `SUMMARY.md` - Tổng kết project

### Debug mode
```bash
# Enable React Native Debugger
npm start
# Nhấn 'd' trong terminal
# Nhấn 'j' để mở debugger
```

### Check logs
```bash
# Android
adb logcat

# iOS
xcrun simctl spawn booted log stream
```

---

## 🚀 Production Build

### Android APK
```bash
# Install EAS CLI
npm install -g eas-cli

# Configure
eas build:configure

# Build
eas build --platform android
```

### iOS IPA
```bash
eas build --platform ios
```

*Cần Apple Developer Account cho iOS*

---

## ✨ Tips & Tricks

### Hot Reload
- Shake device → "Enable Fast Refresh"
- Hoặc nhấn `r` trong terminal

### Clear cache
```bash
npm start -- --reset-cache
```

### Update dependencies
```bash
npm update
```

### Check Expo SDK compatibility
```bash
npx expo-doctor
```

---

## 🎊 All Set!

Bạn đã sẵn sàng! Bắt đầu explore app ngay:

```bash
npm start
```

Nhấn `a` cho Android hoặc `i` cho iOS!

Happy coding! 🎉

---

**Need help?** Check the docs in this folder:
- README.md
- INSTALL.md  
- PROJECT_STRUCTURE.md
- TODO.md
- SUMMARY.md
