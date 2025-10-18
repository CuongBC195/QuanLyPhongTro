import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RoomListScreen from '../screens/rooms/RoomListScreen';
import RoomDetailScreen from '../screens/rooms/RoomDetailScreen';
import RoomFormScreen from '../screens/rooms/RoomFormScreen';

const Stack = createNativeStackNavigator();

const RoomNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="RoomList"
        component={RoomListScreen}
        options={{ title: 'Danh sách phòng' }}
      />
      <Stack.Screen
        name="RoomDetail"
        component={RoomDetailScreen}
        options={{ title: 'Chi tiết phòng' }}
      />
      <Stack.Screen
        name="RoomForm"
        component={RoomFormScreen}
        options={({ route }) => ({
          title: route.params?.id ? 'Sửa phòng' : 'Thêm phòng',
        })}
      />
    </Stack.Navigator>
  );
};

export default RoomNavigator;
