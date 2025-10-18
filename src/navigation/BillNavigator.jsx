import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BillListScreen from '../screens/bills/BillListScreen';
import BillDetailScreen from '../screens/bills/BillDetailScreen';
import BillFormScreen from '../screens/bills/BillFormScreen';
import UtilityListScreen from '../screens/utilities/UtilityListScreen';
import UtilityFormScreen from '../screens/utilities/UtilityFormScreen';
import ExpenseListScreen from '../screens/expenses/ExpenseListScreen';
import ExpenseFormScreen from '../screens/expenses/ExpenseFormScreen';

const Stack = createNativeStackNavigator();

const BillNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="BillList"
        component={BillListScreen}
        options={{ title: 'Danh sách hóa đơn' }}
      />
      <Stack.Screen
        name="BillDetail"
        component={BillDetailScreen}
        options={{ title: 'Chi tiết hóa đơn' }}
      />
      <Stack.Screen
        name="BillForm"
        component={BillFormScreen}
        options={({ route }) => ({
          title: route.params?.id ? 'Sửa hóa đơn' : 'Thêm hóa đơn',
        })}
      />
      <Stack.Screen
        name="UtilityList"
        component={UtilityListScreen}
        options={{ title: 'Quản lý tiện ích' }}
      />
      <Stack.Screen
        name="UtilityForm"
        component={UtilityFormScreen}
        options={({ route }) => ({
          title: route.params?.id ? 'Sửa tiện ích' : 'Thêm tiện ích',
        })}
      />
      <Stack.Screen
        name="ExpenseList"
        component={ExpenseListScreen}
        options={{ title: 'Quản lý chi phí' }}
      />
      <Stack.Screen
        name="ExpenseForm"
        component={ExpenseFormScreen}
        options={({ route }) => ({
          title: route.params?.id ? 'Sửa chi phí' : 'Thêm chi phí',
        })}
      />
    </Stack.Navigator>
  );
};

export default BillNavigator;
