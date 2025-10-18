import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import {
  Home,
  DollarSign,
  Users,
  MapPin,
  Maximize,
  Edit,
  Trash2,
} from 'lucide-react-native';
import * as roomService from '../../services/roomService';

const RoomDetailScreen = ({ route, navigation }) => {
  const { id } = route.params;
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRoomDetail();
  }, [id]);

  const loadRoomDetail = async () => {
    try {
      const response = await roomService.getRoomById(id);
      setRoom(response.data);
    } catch (error) {
      console.error('Load room detail error:', error);
      Alert.alert('Lỗi', 'Không thể tải thông tin phòng');
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Xác nhận xóa',
      `Bạn có chắc muốn xóa phòng "${room.name}"?`,
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            try {
              await roomService.deleteRoom(id);
              Alert.alert('Thành công', 'Đã xóa phòng');
              navigation.goBack();
            } catch (error) {
              Alert.alert('Lỗi', 'Không thể xóa phòng');
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  if (!room) {
    return null;
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'occupied':
        return '#10b981';
      case 'available':
        return '#3b82f6';
      case 'maintenance':
        return '#f59e0b';
      default:
        return '#64748b';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'occupied':
        return 'Đã thuê';
      case 'available':
        return 'Trống';
      case 'maintenance':
        return 'Bảo trì';
      default:
        return status;
    }
  };

  return (
    <ScrollView style={styles.container}>
      {room.image_main && (
        <Image
          source={{ uri: room.image_main }}
          style={styles.mainImage}
          resizeMode="cover"
        />
      )}

      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>{room.name}</Text>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: getStatusColor(room.status) },
            ]}
          >
            <Text style={styles.statusText}>{getStatusText(room.status)}</Text>
          </View>
        </View>
        <Text style={styles.price}>
          {room.price?.toLocaleString('vi-VN')} đ/tháng
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Thông tin chi tiết</Text>
        <View style={styles.infoGrid}>
          {room.area && (
            <View style={styles.infoItem}>
              <Maximize size={20} color="#64748b" />
              <Text style={styles.infoLabel}>Diện tích</Text>
              <Text style={styles.infoValue}>{room.area} m²</Text>
            </View>
          )}

          {room.floor !== null && (
            <View style={styles.infoItem}>
              <Home size={20} color="#64748b" />
              <Text style={styles.infoLabel}>Tầng</Text>
              <Text style={styles.infoValue}>{room.floor}</Text>
            </View>
          )}

          {room.max_people && (
            <View style={styles.infoItem}>
              <Users size={20} color="#64748b" />
              <Text style={styles.infoLabel}>Sức chứa</Text>
              <Text style={styles.infoValue}>{room.max_people} người</Text>
            </View>
          )}

          {room.deposit && (
            <View style={styles.infoItem}>
              <DollarSign size={20} color="#64748b" />
              <Text style={styles.infoLabel}>Đặt cọc</Text>
              <Text style={styles.infoValue}>
                {room.deposit.toLocaleString('vi-VN')} đ
              </Text>
            </View>
          )}
        </View>
      </View>

      {room.description && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mô tả</Text>
          <View style={styles.card}>
            <Text style={styles.description}>{room.description}</Text>
          </View>
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tiện nghi</Text>
        <View style={styles.amenitiesContainer}>
          {room.has_air_conditioner && (
            <View style={styles.amenityBadge}>
              <Text style={styles.amenityText}>Điều hòa</Text>
            </View>
          )}
          {room.has_water_heater && (
            <View style={styles.amenityBadge}>
              <Text style={styles.amenityText}>Nóng lạnh</Text>
            </View>
          )}
          {room.has_kitchen && (
            <View style={styles.amenityBadge}>
              <Text style={styles.amenityText}>Bếp</Text>
            </View>
          )}
          {room.has_fridge && (
            <View style={styles.amenityBadge}>
              <Text style={styles.amenityText}>Tủ lạnh</Text>
            </View>
          )}
          {room.has_washing_machine && (
            <View style={styles.amenityBadge}>
              <Text style={styles.amenityText}>Máy giặt</Text>
            </View>
          )}
          {room.has_bed && (
            <View style={styles.amenityBadge}>
              <Text style={styles.amenityText}>Giường</Text>
            </View>
          )}
          {room.has_wardrobe && (
            <View style={styles.amenityBadge}>
              <Text style={styles.amenityText}>Tủ quần áo</Text>
            </View>
          )}
          {room.has_tv && (
            <View style={styles.amenityBadge}>
              <Text style={styles.amenityText}>TV</Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => navigation.navigate('RoomForm', { id })}
        >
          <Edit size={20} color="#fff" />
          <Text style={styles.editButtonText}>Sửa thông tin</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
          <Trash2 size={20} color="#fff" />
          <Text style={styles.deleteButtonText}>Xóa phòng</Text>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainImage: {
    width: '100%',
    height: 300,
    backgroundColor: '#f1f5f9',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 12,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  infoItem: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: '#64748b',
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  description: {
    fontSize: 16,
    color: '#334155',
    lineHeight: 24,
  },
  amenitiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  amenityBadge: {
    backgroundColor: '#eff6ff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#bfdbfe',
  },
  amenityText: {
    fontSize: 14,
    color: '#2563eb',
    fontWeight: '500',
  },
  actions: {
    padding: 16,
    gap: 12,
    paddingBottom: 32,
  },
  editButton: {
    flexDirection: 'row',
    backgroundColor: '#2563eb',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  editButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  deleteButton: {
    flexDirection: 'row',
    backgroundColor: '#ef4444',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default RoomDetailScreen;
