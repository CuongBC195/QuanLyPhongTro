import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import {
  Building2,
  Home,
  Users,
  DollarSign,
  TrendingUp,
  TrendingDown,
} from 'lucide-react-native';
import * as buildingService from '../../services/buildingService';
import * as roomService from '../../services/roomService';
import * as tenantService from '../../services/tenantService';
import * as billService from '../../services/billService';

const HomeScreen = () => {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState({
    totalBuildings: 0,
    totalRooms: 0,
    occupiedRooms: 0,
    totalTenants: 0,
    unpaidBills: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [buildings, rooms, tenants, bills] = await Promise.all([
        buildingService.getAllBuildings({ limit: 1 }),
        roomService.getAllRooms({ limit: 1 }),
        tenantService.getAllTenants({ limit: 1 }),
        billService.getAllBills({ limit: 1 }),
      ]);

      const occupiedRoomsRes = await roomService.getAllRooms({
        'filter[status]': 'occupied',
        limit: 1,
      });

      const unpaidBillsRes = await billService.getAllBills({
        'filter[status]': 'unpaid',
        limit: 1,
      });

      setStats({
        totalBuildings: buildings.data?.total || 0,
        totalRooms: rooms.data?.total || 0,
        occupiedRooms: occupiedRoomsRes.data?.total || 0,
        totalTenants: tenants.data?.total || 0,
        unpaidBills: unpaidBillsRes.data?.total || 0,
        totalRevenue: 0,
      });
    } catch (error) {
      console.error('Load stats error:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadStats();
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Tổng quan</Text>
        <Text style={styles.headerSubtitle}>
          Xem thống kê quản lý phòng trọ
        </Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.row}>
          <StatCard
            icon={<Building2 size={32} color="#fff" />}
            title="Tòa nhà"
            value={stats.totalBuildings}
            color="#3b82f6"
          />
          <StatCard
            icon={<Home size={32} color="#fff" />}
            title="Phòng trọ"
            value={stats.totalRooms}
            color="#8b5cf6"
          />
        </View>

        <View style={styles.row}>
          <StatCard
            icon={<Users size={32} color="#fff" />}
            title="Khách thuê"
            value={stats.totalTenants}
            color="#10b981"
          />
          <StatCard
            icon={<DollarSign size={32} color="#fff" />}
            title="Phòng đã thuê"
            value={stats.occupiedRooms}
            color="#f59e0b"
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tình trạng</Text>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <View style={styles.infoLeft}>
              <TrendingUp size={24} color="#10b981" />
              <Text style={styles.infoLabel}>Phòng đã cho thuê</Text>
            </View>
            <Text style={styles.infoValue}>
              {stats.occupiedRooms}/{stats.totalRooms}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.infoLeft}>
              <TrendingDown size={24} color="#ef4444" />
              <Text style={styles.infoLabel}>Hóa đơn chưa thanh toán</Text>
            </View>
            <Text style={[styles.infoValue, styles.dangerText]}>
              {stats.unpaidBills}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Thống kê phòng</Text>
        <View style={styles.progressCard}>
          <View style={styles.progressInfo}>
            <Text style={styles.progressLabel}>Tỷ lệ lấp đầy</Text>
            <Text style={styles.progressValue}>
              {stats.totalRooms > 0
                ? Math.round((stats.occupiedRooms / stats.totalRooms) * 100)
                : 0}
              %
            </Text>
          </View>
          <View style={styles.progressBarContainer}>
            <View
              style={[
                styles.progressBar,
                {
                  width: `${
                    stats.totalRooms > 0
                      ? (stats.occupiedRooms / stats.totalRooms) * 100
                      : 0
                  }%`,
                },
              ]}
            />
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const StatCard = ({ icon, title, value, color }) => (
  <View style={[styles.statCard, { backgroundColor: color }]}>
    <View style={styles.statIcon}>{icon}</View>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statTitle}>{title}</Text>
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
    backgroundColor: '#f8fafc',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
  },
  statsContainer: {
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 16,
  },
  statCard: {
    flex: 1,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  statIcon: {
    marginBottom: 12,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  statTitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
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
  infoCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  infoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  infoLabel: {
    fontSize: 16,
    color: '#334155',
  },
  infoValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
  },
  dangerText: {
    color: '#ef4444',
  },
  divider: {
    height: 1,
    backgroundColor: '#e2e8f0',
  },
  progressCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressLabel: {
    fontSize: 16,
    color: '#334155',
  },
  progressValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: '#e2e8f0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#2563eb',
    borderRadius: 4,
  },
});

export default HomeScreen;
