import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import * as tenantService from '../../services/tenantService';
import * as roomService from '../../services/roomService';

const TenantFormScreen = ({ route, navigation }) => {
  const { id } = route.params || {};
  const isEdit = !!id;

  const [loading, setLoading] = useState(false);
  const [rooms, setRooms] = useState([]);
  const [formData, setFormData] = useState({
    fullname: '',
    room_id: '',
    phone: '',
    cccd: '',
    start_date: '',
    end_date: '',
    note: '',
  });

  useEffect(() => {
    loadRooms();
    if (isEdit) {
      loadTenant();
    }
  }, [id]);

  const loadRooms = async () => {
    try {
      const response = await roomService.getAllRooms({ limit: 100 });
      setRooms(response.data?.data || []);
    } catch (error) {
      console.error('Load rooms error:', error);
    }
  };

  const loadTenant = async () => {
    try {
      const response = await tenantService.getTenantById(id);
      const tenant = response.data;
      setFormData({
        fullname: tenant.fullname || '',
        room_id: tenant.room_id?.toString() || '',
        phone: tenant.phone || '',
        cccd: tenant.cccd || '',
        start_date: tenant.start_date || '',
        end_date: tenant.end_date || '',
        note: tenant.note || '',
      });
    } catch (error) {
      console.error('Load tenant error:', error);
      Alert.alert('Lỗi', 'Không thể tải thông tin khách thuê');
      navigation.goBack();
    }
  };

  const handleSubmit = async () => {
    if (!formData.fullname.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập họ tên');
      return;
    }

    if (!formData.room_id) {
      Alert.alert('Lỗi', 'Vui lòng chọn phòng');
      return;
    }

    setLoading(true);
    try {
      const submitData = new FormData();
      Object.keys(formData).forEach((key) => {
        if (formData[key]) {
          submitData.append(key, formData[key].toString());
        }
      });

      if (isEdit) {
        await tenantService.updateTenant(id, submitData);
        Alert.alert('Thành công', 'Đã cập nhật khách thuê');
      } else {
        await tenantService.createTenant(submitData);
        Alert.alert('Thành công', 'Đã thêm khách thuê mới');
      }
      navigation.goBack();
    } catch (error) {
      console.error('Submit error:', error);
      Alert.alert(
        'Lỗi',
        error.response?.data?.message || 'Không thể lưu thông tin'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>
            Họ và tên <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Nhập họ và tên"
            value={formData.fullname}
            onChangeText={(text) =>
              setFormData({ ...formData, fullname: text })
            }
            editable={!loading}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Số điện thoại</Text>
          <TextInput
            style={styles.input}
            placeholder="Nhập số điện thoại"
            value={formData.phone}
            onChangeText={(text) => setFormData({ ...formData, phone: text })}
            keyboardType="phone-pad"
            editable={!loading}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>CCCD</Text>
          <TextInput
            style={styles.input}
            placeholder="Nhập số CCCD"
            value={formData.cccd}
            onChangeText={(text) => setFormData({ ...formData, cccd: text })}
            editable={!loading}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Ghi chú</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Ghi chú"
            value={formData.note}
            onChangeText={(text) => setFormData({ ...formData, note: text })}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            editable={!loading}
          />
        </View>

        <TouchableOpacity
          style={[styles.submitButton, loading && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.submitButtonText}>
              {isEdit ? 'Cập nhật' : 'Thêm mới'}
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  form: {
    padding: 16,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 8,
  },
  required: {
    color: '#ef4444',
  },
  input: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#1e293b',
  },
  textArea: {
    minHeight: 100,
  },
  submitButton: {
    backgroundColor: '#2563eb',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  submitButtonDisabled: {
    backgroundColor: '#94a3b8',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default TenantFormScreen;
