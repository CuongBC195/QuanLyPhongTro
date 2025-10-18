# 🔐 BẢO MẬT VÀ THÔNG BÁO

## 📱 Đã cập nhật

### ✅ SecureStore (Expo Secure Store)
Thay thế AsyncStorage bằng **Expo SecureStore** để lưu trữ token an toàn hơn.

**Lợi ích:**
- 🔒 **Mã hóa**: Token được mã hóa trước khi lưu
- 🛡️ **Bảo mật**: Sử dụng Keychain (iOS) và EncryptedSharedPreferences (Android)
- 🚫 **Không thể đọc**: Ứng dụng khác không thể truy cập
- ✨ **Best Practice**: Theo chuẩn bảo mật Expo

**Lưu trữ:**
```javascript
// Token được lưu an toàn
- access_token
- refresh_token  
- user_info
```

### ✅ Toast Message (React Native Toast Message)
Thêm **thông báo toast** đẹp mắt với 4 loại:

**Các loại Toast:**
- ✅ **Success** (Xanh lá): Thành công
- ❌ **Error** (Đỏ): Lỗi
- ℹ️ **Info** (Xanh dương): Thông tin
- ⚠️ **Warning** (Vàng): Cảnh báo

**Thiết kế:**
- 🎨 Giao diện đẹp với icon Lucide
- 🌈 Màu sắc phù hợp với từng loại
- 📍 Hiển thị ở đầu màn hình
- ⏱️ Tự động ẩn sau 2-3 giây
- 🎭 Có bóng đổ và viền màu

## 🔄 Các file đã cập nhật

### 1. package.json
Thêm 2 packages mới:
```json
"expo-secure-store": "~13.0.1",
"react-native-toast-message": "^2.1.7"
```

### 2. src/contexts/AuthContext.jsx
**Thay đổi:**
- ❌ Xóa: `AsyncStorage`
- ✅ Thêm: `SecureStore` + `Toast`

**Các thông báo:**
- Đăng nhập thành công ✅
- Đăng nhập thất bại ❌
- Đăng ký thành công ✅
- Đăng ký thất bại ❌
- Đăng xuất ℹ️
- Chào mừng trở lại ✅

### 3. src/config/api.js
**Thay đổi:**
- ❌ Xóa: `AsyncStorage`
- ✅ Thêm: `SecureStore` + `Toast`

**Xử lý lỗi tự động:**
- ⚠️ Lỗi kết nối mạng
- 🔒 Token hết hạn (401)
- 🚫 Không có quyền (403)
- ❓ Không tìm thấy (404)
- 💥 Lỗi máy chủ (500+)
- ⏱️ Timeout 10 giây

### 4. App.jsx
**Thêm Toast Component:**
```jsx
<Toast config={toastConfig} />
```

### 5. src/config/toastConfig.js (MỚI)
**Custom Toast UI:**
- 4 loại toast đẹp
- Icon từ Lucide
- Màu sắc phù hợp
- Shadow và border
- Responsive text

## 📖 Cách sử dụng

### Trong AuthContext (đã tích hợp)
```javascript
// Login thành công
Toast.show({
  type: 'success',
  text1: 'Đăng nhập thành công!',
  text2: 'Chào mừng Nguyễn Văn A',
  position: 'top',
  visibilityTime: 3000,
});

// Login thất bại
Toast.show({
  type: 'error',
  text1: 'Đăng nhập thất bại',
  text2: 'Email hoặc mật khẩu không đúng',
  position: 'top',
  visibilityTime: 3000,
});
```

### Trong các Screen khác
```javascript
import Toast from 'react-native-toast-message';

// Thành công
Toast.show({
  type: 'success',
  text1: 'Thêm phòng thành công!',
  text2: 'Phòng 101 đã được tạo',
});

// Lỗi
Toast.show({
  type: 'error',
  text1: 'Không thể xóa',
  text2: 'Phòng đang có khách thuê',
});

// Thông tin
Toast.show({
  type: 'info',
  text1: 'Đang tải dữ liệu...',
  text2: 'Vui lòng đợi',
});

// Cảnh báo
Toast.show({
  type: 'warning',
  text1: 'Cảnh báo',
  text2: 'Dữ liệu chưa được lưu',
});
```

## 🎨 Toast Properties

```javascript
Toast.show({
  type: 'success' | 'error' | 'info' | 'warning',
  text1: 'Tiêu đề ngắn gọn',
  text2: 'Mô tả chi tiết (optional)',
  position: 'top' | 'bottom',
  visibilityTime: 2000, // ms
  autoHide: true,
  topOffset: 30,
  bottomOffset: 40,
});
```

## 🔐 SecureStore API

### Lưu dữ liệu
```javascript
import * as SecureStore from 'expo-secure-store';

await SecureStore.setItemAsync('key', 'value');
```

### Lấy dữ liệu
```javascript
const value = await SecureStore.getItemAsync('key');
```

### Xóa dữ liệu
```javascript
await SecureStore.deleteItemAsync('key');
```

## 🎯 Ví dụ hoàn chỉnh

### Login Screen với Toast
```javascript
const handleLogin = async () => {
  const result = await login(email, password);
  
  if (result.success) {
    // Toast success đã tự động hiển thị trong AuthContext
    navigation.replace('Main');
  } else {
    // Toast error đã tự động hiển thị trong AuthContext
    console.log('Login failed:', result.message);
  }
};
```

### CRUD với Toast
```javascript
const handleDelete = async (id) => {
  try {
    await deleteRoom(id);
    
    Toast.show({
      type: 'success',
      text1: 'Xóa thành công!',
      text2: 'Phòng đã được xóa khỏi danh sách',
    });
    
    fetchRooms(); // Refresh list
  } catch (error) {
    Toast.show({
      type: 'error',
      text1: 'Xóa thất bại',
      text2: error.response?.data?.message || 'Vui lòng thử lại',
    });
  }
};
```

## ⚡ Tính năng tự động

### Trong api.js
**Tự động xử lý:**
1. ✅ Thêm token vào mọi request
2. 🔄 Refresh token khi hết hạn
3. 🚪 Đăng xuất khi refresh thất bại
4. 📢 Hiển thị toast cho mọi lỗi mạng
5. ⏱️ Timeout sau 10 giây

### Trong AuthContext
**Tự động xử lý:**
1. ✅ Lưu token an toàn khi login
2. 👤 Lưu thông tin user
3. 🔍 Check auth khi khởi động app
4. 📢 Hiển thị toast mọi thao tác
5. 🗑️ Xóa sạch khi logout

## 🎉 Kết quả

Bây giờ app của bạn có:
- ✅ Bảo mật token tốt nhất (SecureStore)
- ✅ Thông báo đẹp và chuyên nghiệp
- ✅ Xử lý lỗi tự động thông minh
- ✅ Toàn bộ tiếng Việt
- ✅ UX/UI tốt hơn rất nhiều

## 🚀 Test ngay

1. **Start app:**
```bash
npm start
```

2. **Test các tính năng:**
- Đăng nhập → Thấy toast "Đăng nhập thành công!"
- Đăng nhập sai → Thấy toast "Đăng nhập thất bại"
- Đăng ký → Thấy toast "Đăng ký thành công!"
- Tắt backend → Thấy toast "Lỗi kết nối"
- Đăng xuất → Thấy toast "Đã đăng xuất"

3. **Kiểm tra SecureStore:**
- Token được lưu an toàn
- Không thể đọc từ bên ngoài
- Tự động xóa khi logout

## 💡 Tips

1. **Custom Toast màu:**
   - Edit `src/config/toastConfig.js`
   - Thay đổi colors và styles

2. **Thêm toast type mới:**
   - Thêm vào `toastConfig`
   - Chọn icon từ Lucide

3. **Thay đổi position:**
   ```javascript
   Toast.show({
     position: 'bottom', // thay vì 'top'
   });
   ```

4. **Tắt auto hide:**
   ```javascript
   Toast.show({
     autoHide: false, // Phải tắt thủ công
   });
   
   // Tắt thủ công
   Toast.hide();
   ```

Happy coding! 🎨🔐
