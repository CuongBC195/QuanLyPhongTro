import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BuildingListScreen from '../screens/buildings/BuildingListScreen';
import BuildingDetailScreen from '../screens/buildings/BuildingDetailScreen';
import BuildingFormScreen from '../screens/buildings/BuildingFormScreen';

const Stack = createNativeStackNavigator();

const BuildingNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="BuildingList"
        component={BuildingListScreen}
        options={{ title: 'Danh sách tòa nhà' }}
      />
      <Stack.Screen
        name="BuildingDetail"
        component={BuildingDetailScreen}
        options={{ title: 'Chi tiết tòa nhà' }}
      />
      <Stack.Screen
        name="BuildingForm"
        component={BuildingFormScreen}
        options={({ route }) => ({
          title: route.params?.id ? 'Sửa tòa nhà' : 'Thêm tòa nhà',
        })}
      />
    </Stack.Navigator>
  );
};

export default BuildingNavigator;
