import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import Toast from 'react-native-toast-message';

// Base URL - thay đổi theo server của bạn
// Android Emulator: http://10.0.2.2:8000/api
// iOS Simulator: http://localhost:8000/api
// Real Device: http://192.168.x.x:8000/api
const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 giây timeout
});

// Request interceptor để thêm token vào header
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await SecureStore.getItemAsync('access_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('Lỗi lấy token:', error);
    }
    return config;
  },
  (error) => {
    Toast.show({
      type: 'error',
      text1: 'Lỗi kết nối',
      text2: 'Không thể gửi yêu cầu',
      position: 'top',
    });
    return Promise.reject(error);
  }
);

// Response interceptor để xử lý lỗi và refresh token
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Xử lý lỗi kết nối
    if (!error.response) {
      Toast.show({
        type: 'error',
        text1: 'Lỗi kết nối',
        text2: 'Không thể kết nối đến máy chủ. Vui lòng kiểm tra mạng!',
        position: 'top',
        visibilityTime: 4000,
      });
      return Promise.reject(error);
    }

    // Xử lý token hết hạn (401)
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = await SecureStore.getItemAsync('refresh_token');
        const accessToken = await SecureStore.getItemAsync('access_token');
        
        if (refreshToken && accessToken) {
          const response = await axios.post(`${API_BASE_URL}/refresh`, {
            refresh_token: refreshToken,
          }, {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          });

          const { access_token } = response.data.data;
          await SecureStore.setItemAsync('access_token', access_token);

          originalRequest.headers.Authorization = `Bearer ${access_token}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        // Xóa token và yêu cầu đăng nhập lại
        await SecureStore.deleteItemAsync('access_token');
        await SecureStore.deleteItemAsync('refresh_token');
        await SecureStore.deleteItemAsync('user_info');
        
        Toast.show({
          type: 'error',
          text1: 'Phiên đăng nhập hết hạn',
          text2: 'Vui lòng đăng nhập lại',
          position: 'top',
          visibilityTime: 3000,
        });
        
        return Promise.reject(refreshError);
      }
    }

    // Xử lý các lỗi khác
    const errorMessage = error.response?.data?.message || 'Đã xảy ra lỗi';
    
    if (error.response?.status === 403) {
      Toast.show({
        type: 'error',
        text1: 'Không có quyền truy cập',
        text2: 'Bạn không có quyền thực hiện thao tác này',
        position: 'top',
      });
    } else if (error.response?.status === 404) {
      Toast.show({
        type: 'error',
        text1: 'Không tìm thấy',
        text2: errorMessage,
        position: 'top',
      });
    } else if (error.response?.status >= 500) {
      Toast.show({
        type: 'error',
        text1: 'Lỗi máy chủ',
        text2: 'Máy chủ đang gặp sự cố. Vui lòng thử lại sau!',
        position: 'top',
      });
    }

    return Promise.reject(error);
  }
);

export default api;
