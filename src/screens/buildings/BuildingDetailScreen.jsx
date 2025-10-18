import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Building2, MapPin, Edit, Trash2, Home } from 'lucide-react-native';
import * as buildingService from '../../services/buildingService';
import * as roomService from '../../services/roomService';

const BuildingDetailScreen = ({ route, navigation }) => {
  const { id } = route.params;
  const [building, setBuilding] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBuildingDetail();
  }, [id]);

  const loadBuildingDetail = async () => {
    try {
      const [buildingRes, roomsRes] = await Promise.all([
        buildingService.getBuildingById(id),
        roomService.getAllRooms({ 'filter[building_id]': id }),
      ]);

      setBuilding(buildingRes.data);
      setRooms(roomsRes.data?.data || []);
    } catch (error) {
      console.error('Load building detail error:', error);
      Alert.alert('Lỗi', 'Không thể tải thông tin tòa nhà');
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Xác nhận xóa',
      `Bạn có chắc muốn xóa tòa nhà "${building.name}"? Tất cả phòng trong tòa nhà sẽ bị xóa.`,
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            try {
              await buildingService.deleteBuilding(id);
              Alert.alert('Thành công', 'Đã xóa tòa nhà');
              navigation.goBack();
            } catch (error) {
              Alert.alert('Lỗi', 'Không thể xóa tòa nhà');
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

  if (!building) {
    return null;
  }

  const occupiedRooms = rooms.filter((r) => r.status === 'occupied').length;
  const availableRooms = rooms.filter((r) => r.status === 'available').length;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Building2 size={48} color="#2563eb" />
        </View>
        <Text style={styles.title}>{building.name}</Text>
        <View style={styles.addressContainer}>
          <MapPin size={16} color="#64748b" />
          <Text style={styles.address}>{building.address}</Text>
        </View>
      </View>

      {building.description && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mô tả</Text>
          <View style={styles.card}>
            <Text style={styles.description}>{building.description}</Text>
          </View>
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Thống kê phòng</Text>
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{rooms.length}</Text>
            <Text style={styles.statLabel}>Tổng số phòng</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statValue, styles.successText]}>
              {occupiedRooms}
            </Text>
            <Text style={styles.statLabel}>Đã cho thuê</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statValue, styles.warningText]}>
              {availableRooms}
            </Text>
            <Text style={styles.statLabel}>Còn trống</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Danh sách phòng</Text>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('RoomTab', {
                screen: 'RoomForm',
                params: { buildingId: id },
              })
            }
          >
            <Text style={styles.addLink}>+ Thêm phòng</Text>
          </TouchableOpacity>
        </View>

        {rooms.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Home size={48} color="#cbd5e1" />
            <Text style={styles.emptyText}>Chưa có phòng nào</Text>
          </View>
        ) : (
          <View style={styles.roomList}>
            {rooms.map((room) => (
              <TouchableOpacity
                key={room.id}
                style={styles.roomCard}
                onPress={() =>
                  navigation.navigate('RoomTab', {
                    screen: 'RoomDetail',
                    params: { id: room.id },
                  })
                }
              >
                <View style={styles.roomHeader}>
                  <Text style={styles.roomName}>{room.name}</Text>
                  <View
                    style={[
                      styles.statusBadge,
                      room.status === 'occupied' && styles.occupiedBadge,
                      room.status === 'available' && styles.availableBadge,
                      room.status === 'maintenance' && styles.maintenanceBadge,
                    ]}
                  >
                    <Text style={styles.statusText}>
                      {room.status === 'occupied'
                        ? 'Đã thuê'
                        : room.status === 'available'
                        ? 'Trống'
                        : 'Bảo trì'}
                    </Text>
                  </View>
                </View>
                <Text style={styles.roomPrice}>
                  {room.price?.toLocaleString('vi-VN')} đ/tháng
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => navigation.navigate('BuildingForm', { id })}
        >
          <Edit size={20} color="#fff" />
          <Text style={styles.editButtonText}>Sửa thông tin</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
          <Trash2 size={20} color="#fff" />
          <Text style={styles.deleteButtonText}>Xóa tòa nhà</Text>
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
  header: {
    backgroundColor: '#fff',
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
  },
  addressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  address: {
    fontSize: 16,
    color: '#64748b',
  },
  section: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 12,
  },
  addLink: {
    color: '#2563eb',
    fontSize: 14,
    fontWeight: '600',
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
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#64748b',
    textAlign: 'center',
  },
  successText: {
    color: '#10b981',
  },
  warningText: {
    color: '#f59e0b',
  },
  roomList: {
    gap: 12,
  },
  roomCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  roomHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  roomName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  occupiedBadge: {
    backgroundColor: '#dcfce7',
  },
  availableBadge: {
    backgroundColor: '#dbeafe',
  },
  maintenanceBadge: {
    backgroundColor: '#fef3c7',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1e293b',
  },
  roomPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  emptyContainer: {
    backgroundColor: '#fff',
    padding: 40,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  emptyText: {
    fontSize: 16,
    color: '#64748b',
    marginTop: 12,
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

export default BuildingDetailScreen;
