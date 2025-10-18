import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TenantListScreen from '../screens/tenants/TenantListScreen';
import TenantDetailScreen from '../screens/tenants/TenantDetailScreen';
import TenantFormScreen from '../screens/tenants/TenantFormScreen';

const Stack = createNativeStackNavigator();

const TenantNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="TenantList"
        component={TenantListScreen}
        options={{ title: 'Danh sách khách thuê' }}
      />
      <Stack.Screen
        name="TenantDetail"
        component={TenantDetailScreen}
        options={{ title: 'Chi tiết khách thuê' }}
      />
      <Stack.Screen
        name="TenantForm"
        component={TenantFormScreen}
        options={({ route }) => ({
          title: route.params?.id ? 'Sửa khách thuê' : 'Thêm khách thuê',
        })}
      />
    </Stack.Navigator>
  );
};

export default TenantNavigator;
