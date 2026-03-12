// app/orders/[id].tsx
import { useEffect, useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import {
  MapPin,
  CreditCard,
  CheckCircle2,
  Clock,
  Package,
  Truck,
  Check,
} from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import TopAppBar from '~/components/TopAppBar';
import { useAuth } from '~/contexts/AuthContext';
import { useToast } from '~/contexts/ToastContext';
import {
  getUserOrdersWithItems,
  updateOrderStatus,
  OrderWithItems,
} from '~/services/db/orderRepository';
import { getImageSource } from '~/utils/image';
import ConfirmDialog from '~/components/ConfirmDialog';

export default function OrderDetailScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { showToast } = useToast();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [order, setOrder] = useState<OrderWithItems | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const fetchOrderDetail = useCallback(() => {
    if (user && id) {
      const allOrders = getUserOrdersWithItems(user.id);
      const foundOrder = allOrders.find((o) => o.id.toString() === id);
      if (foundOrder) {
        setOrder(foundOrder);
      }
    }
  }, [user, id]);

  useEffect(() => {
    fetchOrderDetail();
  }, [fetchOrderDetail]);

  const handleConfirmReceived = () => {
    if (order) {
      updateOrderStatus(order.id, 'Completed');
      showToast({ message: 'Order completed! Thank you for shopping. ❤️', type: 'success' });
      setShowConfirmDialog(false);
      fetchOrderDetail(); // Reload dữ liệu tại chỗ
    }
  };

  if (!order) {
    return (
      <SafeAreaView className="flex-1 bg-background" edges={['top']}>
        <TopAppBar title="Order Details" showBack={true} />
        <View className="flex-1 items-center justify-center">
          <Text className="text-gray-500">Loading order details...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const timeline = [
    {
      status: 'Order Placed',
      icon: Clock,
      completed: true,
      date: new Date(order.created_at + 'Z').toLocaleDateString(),
    },
    {
      status: 'Processing',
      icon: Package,
      completed: ['Processing', 'Shipped', 'Completed'].includes(order.status),
    },
    { status: 'Shipped', icon: Truck, completed: ['Shipped', 'Completed'].includes(order.status) },
    { status: 'Delivered', icon: CheckCircle2, completed: order.status === 'Completed' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <TopAppBar title="Order Details" showBack={true} />

      <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
        {/* Order Status Card */}
        <View className="mb-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <View className="mb-4 flex-row items-center justify-between">
            <Text className="text-lg font-bold text-dark">
              ORD-#{order.id.toString().padStart(4, '0')}
            </Text>
            <View
              className={`rounded-md px-3 py-1.5 ${order.status === 'Completed' ? 'bg-green-100' : 'bg-blue-100'}`}>
              <Text
                className={`text-xs font-bold ${order.status === 'Completed' ? 'text-green-700' : 'text-blue-700'}`}>
                {order.status}
              </Text>
            </View>
          </View>
          <Text className="mb-6 text-sm text-gray-500">
            Placed on {new Date(order.created_at + 'Z').toLocaleString()}
          </Text>

          {/* Tracking Timeline */}
          <View className="relative gap-6 pl-6">
            <View className="absolute bottom-2 left-2.5 top-2 w-0.5 bg-gray-100" />
            {timeline.map((step, index) => (
              <View key={index} className="relative flex-row items-center gap-4">
                <View
                  className={`absolute -left-[26px] z-10 h-5 w-5 items-center justify-center rounded-full ${
                    step.completed ? 'bg-primary' : 'bg-gray-200'
                  }`}>
                  {step.completed ? (
                    <CheckCircle2 size={12} color="white" />
                  ) : (
                    <View className="h-2 w-2 rounded-full bg-white" />
                  )}
                </View>
                <View>
                  <Text
                    className={`text-sm font-bold ${step.completed ? 'text-dark' : 'text-gray-400'}`}>
                    {step.status}
                  </Text>
                  {step.date && <Text className="text-[10px] text-gray-400">{step.date}</Text>}
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Nút Confirm - Chỉ hiện khi Shipped */}
        {order.status === 'Shipped' && (
          <TouchableOpacity
            onPress={() => setShowConfirmDialog(true)}
            activeOpacity={0.8}
            className="mb-4 flex-row items-center justify-center gap-2 rounded-2xl bg-primary py-4 shadow-md">
            <Check size={20} color="white" strokeWidth={3} />
            <Text className="text-lg font-bold text-white">Confirm Received</Text>
          </TouchableOpacity>
        )}

        {/* Items */}
        <View className="mb-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <Text className="mb-4 font-bold text-dark">Items ({order.items.length})</Text>
          <View className="gap-4">
            {order.items.map((item, index) => (
              <View key={index} className="flex-row gap-3">
                <View className="h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gray-50 p-2">
                  <Image
                    source={getImageSource(item.image_url)}
                    className="h-full w-full"
                    resizeMode="contain"
                  />
                </View>
                <View className="flex-1 justify-center">
                  <Text className="text-sm font-bold text-dark" numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text className="mt-1 text-xs text-gray-500">Qty: {item.quantity}</Text>
                  <Text className="mt-1 font-bold text-primary">${item.price.toFixed(2)}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Shipping & Payment */}
        <View className="mb-4 gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <View>
            <View className="mb-2 flex-row items-center gap-2">
              <MapPin size={18} color="#9CA3AF" />
              <Text className="text-sm font-bold text-dark">Shipping Address</Text>
            </View>
            <Text className="pl-6 text-sm leading-5 text-gray-600">{order.address}</Text>
          </View>
          <View className="h-px bg-gray-100" />
          <View>
            <View className="mb-2 flex-row items-center gap-2">
              <CreditCard size={18} color="#9CA3AF" />
              <Text className="text-sm font-bold text-dark">Payment Method</Text>
            </View>
            <Text className="pl-6 text-sm text-gray-600">{order.payment_method}</Text>
          </View>
        </View>

        {/* Order Summary */}
        <View className="mb-8 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <Text className="mb-4 font-bold text-dark">Order Summary</Text>
          <View className="gap-3">
            <View className="flex-row justify-between">
              <Text className="text-sm text-gray-500">Subtotal</Text>
              <Text className="text-sm font-medium text-dark">${order.subtotal.toFixed(2)}</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-sm text-gray-500">Shipping</Text>
              <Text className="text-sm font-medium text-dark">${order.shipping.toFixed(2)}</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-sm text-gray-500">Tax</Text>
              <Text className="text-sm font-medium text-dark">${order.tax.toFixed(2)}</Text>
            </View>
            <View className="my-2 h-px bg-gray-100" />
            <View className="flex-row justify-between">
              <Text className="text-base font-bold text-dark">Total</Text>
              <Text className="text-lg font-bold text-primary">${order.total.toFixed(2)}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <ConfirmDialog
        visible={showConfirmDialog}
        title="Confirm Delivery"
        message="Are you sure you have received your order? This will mark the order as completed."
        onConfirm={handleConfirmReceived}
        onCancel={() => setShowConfirmDialog(false)}
      />
    </SafeAreaView>
  );
}
