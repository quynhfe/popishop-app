import { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { Package, XCircle, CheckCircle2 } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '~/contexts/AuthContext';
import { useToast } from '~/contexts/ToastContext';
import {
  getUserOrdersWithItems,
  OrderWithItems,
  updateOrderStatus,
} from '~/services/db/orderRepository';
import TopAppBar from '~/components/TopAppBar';
import ConfirmDialog from '~/components/ConfirmDialog';
import { getImageSource } from '~/utils/image';

const tabs = ['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Completed', 'Cancelled'];

const statusBadgeColor: Record<string, string> = {
  Pending: 'bg-blue-100 text-blue-700',
  Processing: 'bg-blue-100 text-blue-700',
  Shipped: 'bg-yellow-100 text-yellow-700',
  Delivered: 'bg-teal-100 text-teal-700',
  Completed: 'bg-green-100 text-green-700',
  Cancelled: 'bg-red-100 text-red-700',
};

export default function OrdersScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('All');
  const [orders, setOrders] = useState<OrderWithItems[]>([]);
  const [orderToCancel, setOrderToCancel] = useState<number | null>(null);
  const [orderToComplete, setOrderToComplete] = useState<number | null>(null);

  const loadOrders = useCallback(() => {
    if (!user) return;
    let dbOrders = getUserOrdersWithItems(user.id);
    const now = new Date().getTime();
    let needReload = false;

    dbOrders.forEach((order) => {
      if (['Pending', 'Processing'].includes(order.status)) {
        const orderDate = new Date(order.created_at + 'Z').getTime();
        const hoursDiff = (now - orderDate) / (1000 * 60 * 60);
        if (hoursDiff >= 24) {
          updateOrderStatus(order.id, 'Shipped');
          needReload = true;
        }
      }
    });

    if (needReload) dbOrders = getUserOrdersWithItems(user.id);
    setOrders(dbOrders);
  }, [user]);

  useFocusEffect(
    useCallback(() => {
      loadOrders();
    }, [loadOrders])
  );

  // Logic lọc đơn hàng đã được đơn giản hóa
  const filteredOrders = orders.filter((order) => {
    if (activeTab === 'All') return true;
    return order.status === activeTab;
  });

  const handleConfirmCancel = () => {
    if (orderToCancel) {
      updateOrderStatus(orderToCancel, 'Cancelled');
      showToast({ message: 'Order has been cancelled', type: 'warning' });
      setOrderToCancel(null);
      loadOrders();
    }
  };

  const handleConfirmReceive = () => {
    if (orderToComplete) {
      updateOrderStatus(orderToComplete, 'Completed');
      showToast({ message: 'Order completed! Enjoy your items! 📦', type: 'success' });
      setOrderToComplete(null);
      loadOrders();
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <TopAppBar title="My Orders" showBack={true} />

      {/* Đã thêm ScrollView horizontal cho thanh tabs */}
      <View className="mb-2">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 8 }}>
          <View className="flex-row rounded-xl border border-gray-100 bg-white p-1 shadow-sm">
            {tabs.map((tab) => (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveTab(tab)}
                className={`items-center rounded-lg px-4 py-2 ${activeTab === tab ? 'bg-primary' : ''}`}>
                <Text
                  className={`text-sm font-bold ${activeTab === tab ? 'text-white' : 'text-gray-500'}`}>
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false}>
        {filteredOrders.length === 0 ? (
          <View className="items-center justify-center py-24">
            <View className="mb-6 h-24 w-24 items-center justify-center rounded-full bg-gray-100">
              {activeTab === 'Completed' ? (
                <CheckCircle2 size={40} color="#9CA3AF" />
              ) : activeTab === 'Cancelled' ? (
                <XCircle size={40} color="#9CA3AF" />
              ) : (
                <Package size={40} color="#9CA3AF" />
              )}
            </View>
            <Text className="mb-2 text-xl font-bold text-dark">No {activeTab} Orders</Text>
            <Text className="mb-8 px-8 text-center text-gray-500">
              You don&apos;t have any {activeTab.toLowerCase()} orders yet.
            </Text>
            <TouchableOpacity
              onPress={() => router.push('/(tabs)/home' as any)}
              className="rounded-2xl bg-primary px-8 py-3.5 shadow-lg">
              <Text className="font-bold text-white">Start Shopping</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View className="gap-4 pb-8">
            {filteredOrders.map((order) => (
              <View
                key={order.id}
                className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                <View className="mb-3 flex-row items-center justify-between border-b border-gray-50 pb-3">
                  <View className="flex-row items-center gap-2">
                    <Package size={18} color="#5B9BD5" />
                    <Text className="font-bold text-dark">
                      ORD-{order.id.toString().padStart(4, '0')}
                    </Text>
                  </View>
                  <View
                    className={`rounded-md px-2.5 py-1 ${statusBadgeColor[order.status] || 'bg-gray-100'}`}>
                    <Text className="text-xs font-bold">{order.status}</Text>
                  </View>
                </View>

                {order.items.map((item, idx) => (
                  <View key={idx} className="mb-3 flex-row gap-4">
                    <View className="h-16 w-16 rounded-xl bg-gray-50 p-2">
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
                      <Text className="text-xs text-gray-500">
                        Qty: {item.quantity} • ${item.price}
                      </Text>
                    </View>
                  </View>
                ))}

                <View className="mt-2 flex-row items-center justify-between border-t border-gray-50 pt-3">
                  <Text className="text-sm text-gray-500">Total Amount:</Text>
                  <Text className="text-lg font-bold text-primary">${order.total.toFixed(2)}</Text>
                </View>

                <View className="mt-4 flex-row gap-3">
                  <TouchableOpacity
                    onPress={() => router.push(`/order/${order.id}` as any)}
                    className="flex-1 items-center rounded-xl border border-gray-200 py-3">
                    <Text className="text-sm font-bold text-dark">Details</Text>
                  </TouchableOpacity>

                  {['Pending', 'Processing'].includes(order.status) && (
                    <TouchableOpacity
                      onPress={() => setOrderToCancel(order.id)}
                      className="flex-1 items-center rounded-xl bg-red-50 py-3">
                      <Text className="text-sm font-bold text-red-600">Cancel</Text>
                    </TouchableOpacity>
                  )}

                  {order.status === 'Delivered' && (
                    <TouchableOpacity
                      onPress={() => setOrderToComplete(order.id)}
                      className="flex-1 items-center rounded-xl bg-primary py-3">
                      <Text className="text-sm font-bold text-white">Received</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      <ConfirmDialog
        visible={!!orderToCancel}
        title="Cancel Order?"
        message="Are you sure you want to cancel this order? This action cannot be undone."
        confirmText="Yes, Cancel"
        cancelText="Keep Order"
        onConfirm={handleConfirmCancel}
        onCancel={() => setOrderToCancel(null)}
      />

      <ConfirmDialog
        visible={!!orderToComplete}
        title="Order Received?"
        message="Confirm that you have received your order and everything is okay."
        confirmText="Yes, I Received It"
        cancelText="Not Yet"
        onConfirm={handleConfirmReceive}
        onCancel={() => setOrderToComplete(null)}
      />
    </SafeAreaView>
  );
}
