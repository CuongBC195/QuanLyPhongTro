# Quản Lý Phòng Trọ - React Native Expo App

Ứng dụng quản lý phòng trọ đầy đủ tính năng, được xây dựng bằng React Native Expo.

## Tính năng chính

- **Xác thực người dùng**: Đăng ký, đăng nhập, đăng xuất với JWT
- **Quản lý tòa nhà**: CRUD tòa nhà
- **Quản lý phòng trọ**: CRUD phòng với hình ảnh, tiện nghi
- **Quản lý khách thuê**: CRUD thông tin khách thuê
- **Quản lý hóa đơn**: Tạo và theo dõi hóa đơn
- **Quản lý tiện ích**: Theo dõi điện, nước
- **Quản lý chi phí**: Ghi nhận các khoản chi

## Cài đặt

1. Clone repository:
```bash
git clone <repository-url>
cd QuanLyPhongTro
```

2. Cài đặt dependencies:
```bash
npm install
```

3. Cấu hình API:
- Mở file `src/config/api.js`
- Thay đổi `API_BASE_URL` thành URL server của bạn

4. Chạy ứng dụng:
```bash
# Khởi động Metro bundler
npm start

# Chạy trên Android
npm run android

# Chạy trên iOS (chỉ macOS)
npm run ios

# Chạy trên web
npm run web
```

## Cấu trúc thư mục

```
QuanLyPhongTro/
├── App.jsx                 # Entry point
├── package.json
├── app.json
├── babel.config.js
└── src/
    ├── config/            # Cấu hình (API, constants)
    │   └── api.js
    ├── contexts/          # React contexts (Auth)
    │   └── AuthContext.jsx
    ├── navigation/        # Navigation setup
    │   ├── RootNavigator.jsx
    │   ├── AuthNavigator.jsx
    │   ├── MainNavigator.jsx
    │   └── ...
    ├── screens/           # Tất cả màn hình
    │   ├── auth/
    │   ├── home/
    │   ├── buildings/
    │   ├── rooms/
    │   ├── tenants/
    │   ├── bills/
    │   ├── utilities/
    │   ├── expenses/
    │   └── settings/
    └── services/          # API services
        ├── authService.js
        ├── buildingService.js
        ├── roomService.js
        ├── tenantService.js
        ├── billService.js
        ├── utilityService.js
        └── expenseService.js
```

## API Endpoints

Ứng dụng kết nối với backend REST API với các endpoints:

- `/api/register` - Đăng ký
- `/api/login` - Đăng nhập
- `/api/logout` - Đăng xuất
- `/api/refresh` - Refresh token
- `/api/buildings` - CRUD tòa nhà
- `/api/rooms` - CRUD phòng
- `/api/tenants` - CRUD khách thuê
- `/api/bills` - CRUD hóa đơn
- `/api/utilities` - CRUD tiện ích
- `/api/expenses` - CRUD chi phí

## Dependencies chính

- **expo**: ~51.0.0
- **react**: 18.2.0
- **react-native**: 0.74.0
- **@react-navigation**: Navigation
- **axios**: HTTP client
- **lucide-react-native**: Icons
- **@react-native-async-storage/async-storage**: Local storage

## Lưu ý

- Đảm bảo server backend đang chạy trước khi sử dụng app
- Cập nhật `API_BASE_URL` trong `src/config/api.js`
- JWT tokens được lưu trong AsyncStorage
- Auto refresh token khi hết hạn

## License

MIT
