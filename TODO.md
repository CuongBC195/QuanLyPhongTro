# HƯỚNG DẪN HOÀN THIỆN CÁC MÀN HÌNH CÒN THIẾU

## Tổng quan

Project đã có 70% màn hình hoàn chỉnh. Các màn hình còn lại đã có file stub và có thể hoàn thiện dễ dàng theo pattern đã có.

## 1. TenantDetailScreen

### Cần implement:
- Hiển thị đầy đủ thông tin khách thuê
- Hiển thị ảnh CCCD (front/back)
- Thông tin phòng đang thuê
- Lịch sử thanh toán
- Nút sửa/xóa

### Pattern tham khảo:
Xem `RoomDetailScreen.jsx` hoặc `BuildingDetailScreen.jsx`

### Code mẫu:
```jsx
// Trong loadTenantDetail()
const response = await tenantService.getTenantById(id);
setTenant(response.data);

// UI sections:
// - Header với avatar/name
// - Thông tin cá nhân (phone, CCCD)
// - Ảnh CCCD (nếu có)
// - Thông tin phòng thuê
// - Thời gian thuê (start_date, end_date)
// - Ghi chú
// - Actions (Edit, Delete)
```

## 2. BillDetailScreen

### Cần implement:
- Thông tin hóa đơn (tháng, năm, tổng tiền)
- Thông tin khách thuê và phòng
- Chi tiết các khoản (tiền phòng, điện, nước, khác)
- Trạng thái thanh toán
- Lịch sử thanh toán
- Nút in hóa đơn (optional)
- Nút đánh dấu đã thanh toán

### API calls:
```jsx
const bill = await billService.getBillById(id);
const tenant = await tenantService.getTenantById(bill.tenant_id);
const room = await roomService.getRoomById(bill.room_id);
const utility = await utilityService.getAllUtilities({
  'filter[room_id]': bill.room_id,
  'filter[month_number]': bill.month_number,
  'filter[year]': bill.month,
});
```

### UI sections:
- Header với status badge
- Thông tin khách thuê/phòng
- Bảng chi tiết các khoản
- Tổng tiền
- Nút cập nhật trạng thái

## 3. BillFormScreen

### Cần implement:
- Select khách thuê (dropdown)
- Auto-fill phòng từ khách thuê
- Chọn tháng/năm
- Tính tổng tiền tự động:
  - Tiền phòng (từ room)
  - Tiền điện (từ utility)
  - Tiền nước (từ utility)
  - Chi phí khác (từ expenses)
- Trạng thái thanh toán

### Logic tính tiền:
```jsx
const calculateTotal = () => {
  const roomPrice = selectedRoom?.price || 0;
  const electricityPrice = (utility.electricity_new - utility.electricity_old) * 
                          (utility.electricity_price || room.electricity_unit_price);
  const waterPrice = (utility.water_new - utility.water_old) * 
                    (utility.water_price || room.water_unit_price);
  const expenseTotal = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  
  return roomPrice + electricityPrice + waterPrice + expenseTotal;
};
```

### Form fields:
- Tenant (dropdown/search)
- Room (auto-filled, readonly)
- Month/Year (picker)
- Total amount (calculated, readonly)
- Status (dropdown: unpaid/paid)

## 4. UtilityListScreen

### Pattern: Giống `RoomListScreen.jsx`

### Cần implement:
- FlatList với pagination
- Card hiển thị:
  - Tên phòng
  - Tháng/năm
  - Chỉ số điện (cũ → mới)
  - Chỉ số nước (cũ → mới)
- Search/Filter theo phòng, tháng
- Pull to refresh
- FAB thêm mới

### Card UI:
```jsx
<View style={styles.card}>
  <Text>Phòng: {item.room?.name}</Text>
  <Text>Tháng {item.month_number}/{item.year}</Text>
  <Text>Điện: {item.electricity_old} → {item.electricity_new}</Text>
  <Text>Nước: {item.water_old} → {item.water_new}</Text>
</View>
```

## 5. UtilityFormScreen

### Cần implement:
- Select phòng (dropdown)
- Chọn tháng/năm (picker)
- Input chỉ số điện:
  - Cũ (number)
  - Mới (number)
  - Giá (number, có thể lấy từ room)
- Input chỉ số nước:
  - Cũ (number)
  - Mới (number)
  - Giá (number, có thể lấy từ room)
- Validate: new >= old
- Hiển thị số tiền tính được

### Form fields:
```jsx
const [formData, setFormData] = useState({
  room_id: '',
  year: new Date().getFullYear(),
  month_number: new Date().getMonth() + 1,
  electricity_old: '',
  electricity_new: '',
  electricity_price: '',
  water_old: '',
  water_new: '',
  water_price: '',
});
```

### Auto-fill giá từ phòng:
```jsx
useEffect(() => {
  if (selectedRoom) {
    setFormData(prev => ({
      ...prev,
      electricity_price: selectedRoom.electricity_unit_price,
      water_price: selectedRoom.water_unit_price,
    }));
  }
}, [selectedRoom]);
```

## 6. ExpenseListScreen

### Pattern: Giống `TenantListScreen.jsx`

### Cần implement:
- FlatList với expenses
- Card hiển thị:
  - Tên chi phí
  - Số tiền
  - Ngày
  - Số lượng (nếu có)
- Search theo tên
- Filter theo ngày
- Tổng chi phí (header)

### Card UI:
```jsx
<View style={styles.card}>
  <Text style={styles.name}>{item.name}</Text>
  <Text style={styles.amount}>
    {item.amount.toLocaleString('vi-VN')} đ
  </Text>
  <Text style={styles.date}>
    {new Date(item.date).toLocaleDateString('vi-VN')}
  </Text>
  {item.quantity && (
    <Text>Số lượng: {item.quantity}</Text>
  )}
</View>
```

## 7. ExpenseFormScreen

### Cần implement:
- Input tên chi phí (text)
- Input số tiền (number)
- Input ngày (date picker)
- Input số lượng (number, optional)
- Textarea mô tả (optional)
- Tính tổng: amount * quantity

### Form fields:
```jsx
const [formData, setFormData] = useState({
  name: '',
  amount: '',
  date: new Date().toISOString().split('T')[0],
  quantity: '1',
  description: '',
});
```

### Validation:
```jsx
const handleSubmit = () => {
  if (!formData.name.trim()) {
    Alert.alert('Lỗi', 'Vui lòng nhập tên chi phí');
    return;
  }
  if (!formData.amount || parseFloat(formData.amount) <= 0) {
    Alert.alert('Lỗi', 'Vui lòng nhập số tiền hợp lệ');
    return;
  }
  if (!formData.date) {
    Alert.alert('Lỗi', 'Vui lòng chọn ngày');
    return;
  }
  // Submit...
};
```

## Components có thể tái sử dụng

### 1. DatePicker Component
```jsx
// src/components/DatePicker.jsx
import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

export const DatePicker = ({ value, onChange, label }) => {
  // Implement date picker logic
  // Có thể dùng @react-native-community/datetimepicker
};
```

### 2. Dropdown/Picker Component
```jsx
// src/components/Picker.jsx
import React from 'react';
import { View, Text, TouchableOpacity, Modal, FlatList } from 'react-native';

export const Picker = ({ label, options, value, onChange }) => {
  // Implement picker logic
};
```

### 3. StatusBadge Component
```jsx
// src/components/StatusBadge.jsx
export const StatusBadge = ({ status, type }) => {
  const getColor = () => {
    // Return color based on status
  };
  
  return (
    <View style={[styles.badge, { backgroundColor: getColor() }]}>
      <Text style={styles.text}>{status}</Text>
    </View>
  );
};
```

## Testing checklist

Khi hoàn thiện mỗi màn hình, test:

- ✅ Load data thành công
- ✅ Loading state hiển thị đúng
- ✅ Empty state khi không có data
- ✅ Error handling
- ✅ Form validation
- ✅ Create/Update/Delete hoạt động
- ✅ Navigation đúng
- ✅ Refresh data
- ✅ Search/Filter (nếu có)
- ✅ UI responsive

## Dependencies bổ sung có thể cần

```bash
# Date picker
npm install @react-native-community/datetimepicker

# Dropdown/Select
npm install react-native-picker-select

# Charts (cho statistics)
npm install react-native-chart-kit

# PDF export (cho bill)
npm install react-native-html-to-pdf
```

## Tips

1. **Copy pattern từ màn hình tương tự**: Tất cả screens đều follow cùng pattern
2. **Reuse styles**: Nhiều styles có thể extract thành shared styles
3. **Error handling**: Luôn có try-catch và Alert.alert
4. **Loading states**: Luôn có loading indicator khi fetch data
5. **Validation**: Validate trước khi submit
6. **User feedback**: Alert sau mỗi action (success/error)

## Thứ tự ưu tiên hoàn thiện

1. **Priority 1** (Critical):
   - BillFormScreen - Để tạo hóa đơn
   - UtilityFormScreen - Để nhập chỉ số điện nước
   
2. **Priority 2** (Important):
   - BillDetailScreen - Để xem chi tiết hóa đơn
   - UtilityListScreen - Để quản lý tiện ích
   
3. **Priority 3** (Nice to have):
   - TenantDetailScreen - Chi tiết khách thuê
   - ExpenseListScreen - Danh sách chi phí
   - ExpenseFormScreen - Form chi phí

## Kết luận

Với pattern và structure đã có, việc hoàn thiện các màn hình còn lại rất straightforward. Mỗi màn hình chỉ cần:

1. Copy pattern từ màn hình tương tự
2. Thay đổi API calls
3. Điều chỉnh UI theo yêu cầu
4. Test kỹ

Estimated time: 2-3 ngày để hoàn thiện tất cả.
