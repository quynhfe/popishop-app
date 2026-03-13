import { useState, useCallback } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { DollarSign, Package, Users } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import TopAppBar from '../../components/TopAppBar';
import {
  getTotalRevenue,
  getOrderCount,
  getCustomerCount,
  getRecentOrdersForAdmin,
  AdminOrder,
} from '../../services/database';

export default function RevenueDashboardScreen() {
  const [revenue, setRevenue] = useState(0);
  const [orderCount, setOrderCount] = useState(0);
  const [customerCount, setCustomerCount] = useState(0);
  const [recentOrders, setRecentOrders] = useState<AdminOrder[]>([]);

  const loadData = useCallback(() => {
    setRevenue(getTotalRevenue() || 0);
    setOrderCount(getOrderCount() || 0);
    setCustomerCount(getCustomerCount() || 0);
    setRecentOrders(getRecentOrdersForAdmin(10) || []);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const formatDate = (dateStr: string) => {
    if (!dateStr) return 'N/A';
    try {
      const safeDateStr = dateStr.includes('T') ? dateStr : dateStr.replace(' ', 'T') + 'Z';
      const date = new Date(safeDateStr);
      if (isNaN(date.getTime())) return dateStr;

      const now = new Date();
      const d1 = new Date(date.getFullYear(), date.getMonth(), date.getDate());
      const d2 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const diffDays = (d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24);

      const timeStr = date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      });

      if (diffDays === 0) return `Today, ${timeStr}`;
      if (diffDays === 1) return `Yesterday, ${timeStr}`;

      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + `, ${timeStr}`;
    } catch {
      return dateStr;
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <TopAppBar title="Revenue Dashboard" showBack={true} />

      <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
        <View className="mb-4">
          <Text className="text-lg font-bold text-dark">Overall Statistics</Text>
        </View>

        <View className="mb-6 flex-row flex-wrap gap-4">
          <View className="w-full rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <View className="mb-2 flex-row items-start justify-between">
              <View className="bg-green-100 h-10 w-10 items-center justify-center rounded-full">
                <DollarSign size={20} color="#22C55E" />
              </View>
            </View>
            <Text className="text-sm font-medium text-gray-500">Total Revenue</Text>
            <Text className="mt-1 text-2xl font-extrabold text-dark">
              $
              {(revenue || 0).toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </Text>
          </View>

          <View
            className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
            style={{ width: '47%' }}>
            <View className="mb-3 h-8 w-8 items-center justify-center rounded-full bg-blue-100">
              <Package size={18} color="#3B82F6" />
            </View>
            <Text className="text-xs font-medium text-gray-500">Total Orders</Text>
            <View className="mt-1 flex-row items-end justify-between">
              <Text className="text-lg font-extrabold text-dark">{orderCount || 0}</Text>
            </View>
          </View>

          <View
            className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
            style={{ width: '47%' }}>
            <View className="mb-3 h-8 w-8 items-center justify-center rounded-full bg-purple-100">
              <Users size={18} color="#A855F7" />
            </View>
            <Text className="text-xs font-medium text-gray-500">Total Customers</Text>
            <View className="mt-1 flex-row items-end justify-between">
              <Text className="text-lg font-extrabold text-dark">{customerCount || 0}</Text>
            </View>
          </View>
        </View>

        <View className="pb-24">
          <View className="mb-4 flex-row items-center justify-between">
            <Text className="text-lg font-bold text-dark">Recent Orders</Text>
          </View>
          {!recentOrders || recentOrders.length === 0 ? (
            <View className="items-center rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
              <Text className="text-gray-400">No orders yet</Text>
            </View>
          ) : (
            <View className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
              {recentOrders.map((order, index) => {
                const isLast = index === recentOrders.length - 1;
                const isSuccess = order.status === 'Completed' || order.status === 'Delivered';
                const isCancel = order.status === 'Cancelled';

                return (
                  <View
                    key={order.id}
                    className={
                      isLast
                        ? 'flex-row items-center justify-between p-4'
                        : 'flex-row items-center justify-between border-b border-gray-50 p-4'
                    }>
                    <View>
                      <Text className="text-sm font-bold text-dark">
                        {order.customer_name || 'Guest'}
                      </Text>
                      <View className="mt-1 flex-row items-center gap-2">
                        <Text className="text-xs font-bold text-gray-500">
                          ORD-{String(order.id).padStart(6, '0')}
                        </Text>
                        <View className="h-1 w-1 rounded-full bg-gray-300" />
                        <Text className="text-xs text-gray-500">
                          {formatDate(order.created_at)}
                        </Text>
                      </View>
                    </View>
                    <View className="items-end">
                      <Text className="font-bold text-primary">
                        ${(order.total || 0).toFixed(2)}
                      </Text>
                      <View
                        className={
                          isSuccess
                            ? 'bg-green-100 mt-1 rounded-md px-2 py-0.5'
                            : isCancel
                              ? 'mt-1 rounded-md bg-red-100 px-2 py-0.5'
                              : 'mt-1 rounded-md bg-blue-100 px-2 py-0.5'
                        }>
                        <Text
                          className={
                            isSuccess
                              ? 'text-green-700 text-[10px] font-bold'
                              : isCancel
                                ? 'text-[10px] font-bold text-red-700'
                                : 'text-[10px] font-bold text-blue-700'
                          }>
                          {order.status || 'Pending'}
                        </Text>
                      </View>
                    </View>
                  </View>
                );
              })}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
