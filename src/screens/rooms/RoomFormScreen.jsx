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
  Platform,
  Switch,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as roomService from '../../services/roomService';
import * as buildingService from '../../services/buildingService';
import { Image, Upload } from 'lucide-react-native';

const RoomFormScreen = ({ route, navigation }) => {
  const { id, buildingId } = route.params || {};
  const isEdit = !!id;

  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(isEdit);
  const [buildings, setBuildings] = useState([]);
  const [formData, setFormData] = useState({
    building_id: buildingId || '',
    name: '',
    price: '',
    deposit: '',
    area: '',
    floor: '',
    max_people: '',
    current_people: '',
    has_air_conditioner: false,
    has_water_heater: false,
    has_kitchen: false,
    has_fridge: false,
    has_washing_machine: false,
    has_bed: false,
    has_wardrobe: false,
    has_tv: false,
    electricity_unit_price: '',
    water_unit_price: '',
    description: '',
    status: 'available',
    note: '',
  });

  useEffect(() => {
    loadBuildings();
    if (isEdit) {
      loadRoom();
    }
  }, [id]);

  const loadBuildings = async () => {
    try {
      const response = await buildingService.getAllBuildings({ limit: 100 });
      setBuildings(response.data?.data || []);
    } catch (error) {
      console.error('Load buildings error:', error);
    }
  };

  const loadRoom = async () => {
    try {
      const response = await roomService.getRoomById(id);
      const room = response.data;
      setFormData({
        building_id: room.building_id?.toString() || '',
        name: room.name || '',
        price: room.price?.toString() || '',
        deposit: room.deposit?.toString() || '',
        area: room.area?.toString() || '',
        floor: room.floor?.toString() || '',
        max_people: room.max_people?.toString() || '',
        current_people: room.current_people?.toString() || '',
        has_air_conditioner: room.has_air_conditioner || false,
        has_water_heater: room.has_water_heater || false,
        has_kitchen: room.has_kitchen || false,
        has_fridge: room.has_fridge || false,
        has_washing_machine: room.has_washing_machine || false,
        has_bed: room.has_bed || false,
        has_wardrobe: room.has_wardrobe || false,
        has_tv: room.has_tv || false,
        electricity_unit_price: room.electricity_unit_price?.toString() || '',
        water_unit_price: room.water_unit_price?.toString() || '',
        description: room.description || '',
        status: room.status || 'available',
        note: room.note || '',
      });
    } catch (error) {
      console.error('Load room error:', error);
      Alert.alert('Lỗi', 'Không thể tải thông tin phòng');
      navigation.goBack();
    } finally {
      setInitialLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!formData.building_id) {
      Alert.alert('Lỗi', 'Vui lòng chọn tòa nhà');
      return;
    }

    if (!formData.name.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập tên phòng');
      return;
    }

    if (!formData.price) {
      Alert.alert('Lỗi', 'Vui lòng nhập giá phòng');
      return;
    }

    setLoading(true);
    try {
      const submitData = new FormData();
      
      // Append all fields
      Object.keys(formData).forEach((key) => {
        if (formData[key] !== '' && formData[key] !== null) {
          if (typeof formData[key] === 'boolean') {
            submitData.append(key, formData[key] ? '1' : '0');
          } else {
            submitData.append(key, formData[key].toString());
          }
        }
      });

      if (isEdit) {
        await roomService.updateRoom(id, submitData);
        Alert.alert('Thành công', 'Đã cập nhật phòng');
      } else {
        await roomService.createRoom(submitData);
        Alert.alert('Thành công', 'Đã thêm phòng mới');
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

  if (initialLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        {/* Building Selection */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>
            Tòa nhà <Text style={styles.required}>*</Text>
          </Text>
          <View style={styles.pickerContainer}>
            {buildings.map((building) => (
              <TouchableOpacity
                key={building.id}
                style={[
                  styles.pickerItem,
                  formData.building_id === building.id.toString() &&
                    styles.pickerItemSelected,
                ]}
                onPress={() =>
                  setFormData({ ...formData, building_id: building.id.toString() })
                }
                disabled={loading}
              >
                <Text
                  style={[
                    styles.pickerText,
                    formData.building_id === building.id.toString() &&
                      styles.pickerTextSelected,
                  ]}
                >
                  {building.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Room Name */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>
            Tên phòng <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Ví dụ: Phòng 101"
            value={formData.name}
            onChangeText={(text) => setFormData({ ...formData, name: text })}
            editable={!loading}
          />
        </View>

        {/* Price */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>
            Giá phòng (đ/tháng) <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Ví dụ: 3000000"
            value={formData.price}
            onChangeText={(text) => setFormData({ ...formData, price: text })}
            keyboardType="numeric"
            editable={!loading}
          />
        </View>

        {/* Deposit */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Đặt cọc (đ)</Text>
          <TextInput
            style={styles.input}
            placeholder="Ví dụ: 3000000"
            value={formData.deposit}
            onChangeText={(text) => setFormData({ ...formData, deposit: text })}
            keyboardType="numeric"
            editable={!loading}
          />
        </View>

        {/* Area & Floor */}
        <View style={styles.row}>
          <View style={[styles.inputContainer, { flex: 1 }]}>
            <Text style={styles.label}>Diện tích (m²)</Text>
            <TextInput
              style={styles.input}
              placeholder="25"
              value={formData.area}
              onChangeText={(text) => setFormData({ ...formData, area: text })}
              keyboardType="numeric"
              editable={!loading}
            />
          </View>
          <View style={[styles.inputContainer, { flex: 1 }]}>
            <Text style={styles.label}>Tầng</Text>
            <TextInput
              style={styles.input}
              placeholder="1"
              value={formData.floor}
              onChangeText={(text) => setFormData({ ...formData, floor: text })}
              keyboardType="numeric"
              editable={!loading}
            />
          </View>
        </View>

        {/* Max People */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Số người tối đa</Text>
          <TextInput
            style={styles.input}
            placeholder="2"
            value={formData.max_people}
            onChangeText={(text) =>
              setFormData({ ...formData, max_people: text })
            }
            keyboardType="numeric"
            editable={!loading}
          />
        </View>

        {/* Status */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Trạng thái</Text>
          <View style={styles.statusContainer}>
            {['available', 'occupied', 'maintenance'].map((status) => (
              <TouchableOpacity
                key={status}
                style={[
                  styles.statusButton,
                  formData.status === status && styles.statusButtonActive,
                ]}
                onPress={() => setFormData({ ...formData, status })}
                disabled={loading}
              >
                <Text
                  style={[
                    styles.statusButtonText,
                    formData.status === status && styles.statusButtonTextActive,
                  ]}
                >
                  {status === 'available'
                    ? 'Trống'
                    : status === 'occupied'
                    ? 'Đã thuê'
                    : 'Bảo trì'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Amenities */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Tiện nghi</Text>
          <View style={styles.amenitiesContainer}>
            <SwitchItem
              label="Điều hòa"
              value={formData.has_air_conditioner}
              onValueChange={(value) =>
                setFormData({ ...formData, has_air_conditioner: value })
              }
              disabled={loading}
            />
            <SwitchItem
              label="Nóng lạnh"
              value={formData.has_water_heater}
              onValueChange={(value) =>
                setFormData({ ...formData, has_water_heater: value })
              }
              disabled={loading}
            />
            <SwitchItem
              label="Bếp"
              value={formData.has_kitchen}
              onValueChange={(value) =>
                setFormData({ ...formData, has_kitchen: value })
              }
              disabled={loading}
            />
            <SwitchItem
              label="Tủ lạnh"
              value={formData.has_fridge}
              onValueChange={(value) =>
                setFormData({ ...formData, has_fridge: value })
              }
              disabled={loading}
            />
            <SwitchItem
              label="Máy giặt"
              value={formData.has_washing_machine}
              onValueChange={(value) =>
                setFormData({ ...formData, has_washing_machine: value })
              }
              disabled={loading}
            />
            <SwitchItem
              label="Giường"
              value={formData.has_bed}
              onValueChange={(value) =>
                setFormData({ ...formData, has_bed: value })
              }
              disabled={loading}
            />
            <SwitchItem
              label="Tủ quần áo"
              value={formData.has_wardrobe}
              onValueChange={(value) =>
                setFormData({ ...formData, has_wardrobe: value })
              }
              disabled={loading}
            />
            <SwitchItem
              label="TV"
              value={formData.has_tv}
              onValueChange={(value) =>
                setFormData({ ...formData, has_tv: value })
              }
              disabled={loading}
            />
          </View>
        </View>

        {/* Description */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Mô tả</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Mô tả chi tiết về phòng"
            value={formData.description}
            onChangeText={(text) =>
              setFormData({ ...formData, description: text })
            }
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

const SwitchItem = ({ label, value, onValueChange, disabled }) => (
  <View style={styles.switchItem}>
    <Text style={styles.switchLabel}>{label}</Text>
    <Switch
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
      trackColor={{ false: '#cbd5e1', true: '#93c5fd' }}
      thumbColor={value ? '#2563eb' : '#f1f5f9'}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  form: {
    padding: 16,
  },
  inputContainer: {
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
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
  pickerContainer: {
    gap: 8,
  },
  pickerItem: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  pickerItemSelected: {
    backgroundColor: '#eff6ff',
    borderColor: '#2563eb',
  },
  pickerText: {
    fontSize: 16,
    color: '#334155',
  },
  pickerTextSelected: {
    color: '#2563eb',
    fontWeight: '600',
  },
  statusContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  statusButton: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  statusButtonActive: {
    backgroundColor: '#eff6ff',
    borderColor: '#2563eb',
  },
  statusButtonText: {
    fontSize: 14,
    color: '#64748b',
  },
  statusButtonTextActive: {
    color: '#2563eb',
    fontWeight: '600',
  },
  amenitiesContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 12,
  },
  switchItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  switchLabel: {
    fontSize: 16,
    color: '#334155',
  },
  submitButton: {
    backgroundColor: '#2563eb',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 32,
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

export default RoomFormScreen;
