// app/admin/_layout.tsx
import { Stack, Redirect } from 'expo-router';
import { View, ActivityIndicator } from 'react-native'; // Thêm cái này
import { useAuth } from '../../contexts/AuthContext';

export default function AdminLayout() {
  const { user, isAuthenticated, isLoading } = useAuth();

  // BƯỚC 1: Nếu đang nạp dữ liệu từ bộ nhớ, CHẶN đứng ở đây không cho đi tiếp
  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator size="large" color="#5B9BD5" />
      </View>
    );
  }

  if (!isAuthenticated || user?.role !== 'admin') {
    return <Redirect href="/login" />;
    // Nên đá về /login thay vì /home để bắt đăng nhập lại cho chắc chắn
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="revenue" />
    </Stack>
  );
}
