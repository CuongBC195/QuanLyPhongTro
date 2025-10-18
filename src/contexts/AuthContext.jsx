import React, { createContext, useState, useContext, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import Toast from 'react-native-toast-message';
import * as authService from '../services/authService';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = await SecureStore.getItemAsync('access_token');
      if (token) {
        setIsAuthenticated(true);
        Toast.show({
          type: 'success',
          text1: 'Chào mừng trở lại!',
          text2: 'Bạn đã đăng nhập thành công',
          position: 'top',
          visibilityTime: 2000,
        });
      }
    } catch (error) {
      console.error('Lỗi kiểm tra xác thực:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await authService.login(email, password);
      const { access_token, refresh_token, user: userData } = response.data;

      // Lưu token vào SecureStore
      await SecureStore.setItemAsync('access_token', access_token);
      await SecureStore.setItemAsync('refresh_token', refresh_token);
      
      // Lưu thông tin user
      if (userData) {
        await SecureStore.setItemAsync('user_info', JSON.stringify(userData));
        setUser(userData);
      }

      setIsAuthenticated(true);
      
      Toast.show({
        type: 'success',
        text1: 'Đăng nhập thành công!',
        text2: `Chào mừng ${userData?.fullname || email}`,
        position: 'top',
        visibilityTime: 3000,
      });

      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin!';
      
      Toast.show({
        type: 'error',
        text1: 'Đăng nhập thất bại',
        text2: errorMessage,
        position: 'top',
        visibilityTime: 3000,
      });

      return {
        success: false,
        message: errorMessage,
      };
    }
  };

  const register = async (fullname, email, password, phone) => {
    try {
      const response = await authService.register(fullname, email, password, phone);
      
      Toast.show({
        type: 'success',
        text1: 'Đăng ký thành công!',
        text2: 'Vui lòng đăng nhập để tiếp tục',
        position: 'top',
        visibilityTime: 3000,
      });

      return { success: true, data: response.data };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Đăng ký thất bại. Vui lòng thử lại!';
      
      Toast.show({
        type: 'error',
        text1: 'Đăng ký thất bại',
        text2: errorMessage,
        position: 'top',
        visibilityTime: 3000,
      });

      return {
        success: false,
        message: errorMessage,
      };
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
      
      Toast.show({
        type: 'info',
        text1: 'Đã đăng xuất',
        text2: 'Hẹn gặp lại bạn!',
        position: 'top',
        visibilityTime: 2000,
      });
    } catch (error) {
      console.error('Lỗi đăng xuất:', error);
    } finally {
      // Xóa tất cả thông tin đã lưu
      await SecureStore.deleteItemAsync('access_token');
      await SecureStore.deleteItemAsync('refresh_token');
      await SecureStore.deleteItemAsync('user_info');
      
      setIsAuthenticated(false);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
