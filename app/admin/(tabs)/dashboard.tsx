import { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { DollarSign, Package, ShoppingCart, Users } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import TopAppBar from '../../../components/TopAppBar';
import {
  getTotalRevenue,
  getOrderCount,
  getCustomerCount,
  getRecentOrdersForAdmin,
  AdminOrder,
} from '../../../services/database';
import { getProductCount } from '../../../services/db/productRepository';

export default function AdminDashboardScreen() {
  const router = useRouter();
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [orderCount, setOrderCount] = useState(0);
  const [productCount, setProductCount] = useState(0);
  const [customerCount, setCustomerCount] = useState(0);
  const [recentOrders, setRecentOrders] = useState<AdminOrder[]>([]);

  useFocusEffect(
    useCallback(() => {
      setTotalRevenue(getTotalRevenue());
      setOrderCount(getOrderCount());
      setProductCount(getProductCount());
      setCustomerCount(getCustomerCount());
      setRecentOrders(getRecentOrdersForAdmin(3));
    }, [])
  );

  // Đã thêm thuộc tính "route" để điều hướng khi nhấn vào
  const stats = [
    {
      label: 'Total Revenue',
      value: `$${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      Icon: DollarSign,
      color: '#22C55E',
      bg: 'bg-green-100',
      route: '/admin/revenue', // Nếu bạn có trang revenue
    },
    {
      label: 'Total Orders',
      value: orderCount.toString(),
      Icon: ShoppingCart,
      color: '#3B82F6',
      bg: 'bg-blue-100',
      route: '/admin/orders', // Chuyển đến trang Orders
    },
    {
      label: 'Total Products',
      value: productCount.toString(),
      Icon: Package,
      color: '#FF6B6B',
      bg: 'bg-red-100',
      route: '/admin/manage-products', // Chuyển đến trang Products
    },
    {
      label: 'Total Customers',
      value: customerCount.toString(),
      Icon: Users,
      color: '#A855F7',
      bg: 'bg-purple-100',
      route: '/admin/customers', // Chuyển đến trang Customer List
    },
  ];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Delivered':
      case 'Completed':
        return { bg: 'bg-green-100', text: 'text-green-700' };
      case 'Processing':
        return { bg: 'bg-blue-100', text: 'text-blue-700' };
      case 'Pending':
        return { bg: 'bg-yellow-100', text: 'text-yellow-700' };
      case 'Shipped':
        return { bg: 'bg-indigo-100', text: 'text-indigo-700' };
      case 'Cancelled':
        return { bg: 'bg-red-100', text: 'text-red-700' };
      default:
        return { bg: 'bg-gray-100', text: 'text-gray-700' };
    }
  };

  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      if (diffDays === 0) return 'Today';
      if (diffDays === 1) return 'Yesterday';
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <TopAppBar title="Dashboard 📊" />

      <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
        {/* Stats Grid - Đã đổi View thành TouchableOpacity */}
        <View className="mb-6 flex-row flex-wrap gap-4">
          {stats.map((stat, i) => (
            <TouchableOpacity
              key={i}
              activeOpacity={0.8}
              onPress={() => {
                if (stat.route) {
                  router.push(stat.route as any);
                }
              }}
              className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
              style={{ width: '47%' }}>
              <View className={`mb-3 h-10 w-10 items-center justify-center rounded-xl ${stat.bg}`}>
                <stat.Icon size={20} color={stat.color} />
              </View>
              <Text className="mb-1 text-xs font-medium text-gray-500">{stat.label}</Text>
              <Text className="text-xl font-bold text-dark">{stat.value}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Recent Orders */}
        <View className="mb-24 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <View className="mb-4 flex-row items-center justify-between">
            <Text className="font-bold text-dark">Recent Orders</Text>
            <TouchableOpacity onPress={() => router.push('/admin/orders' as any)}>
              <Text className="text-sm font-bold text-primary">View All</Text>
            </TouchableOpacity>
          </View>
          {recentOrders.length === 0 ? (
            <View className="items-center py-6">
              <Text className="text-gray-400">No orders yet</Text>
            </View>
          ) : (
            <View className="gap-3">
              {recentOrders.map((order) => {
                const statusStyle = getStatusStyle(order.status);
                return (
                  <View
                    key={order.id}
                    className="flex-row items-center justify-between rounded-xl bg-gray-50 p-3">
                    <View>
                      <Text className="text-sm font-bold text-dark">
                        ORD-{String(order.id).padStart(6, '0')}
                      </Text>
                      <Text className="text-xs text-gray-500">{order.customer_name}</Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-sm font-bold text-primary">
                        ${order.total.toFixed(2)}
                      </Text>
                      <View className={`mt-1 rounded-full px-2 py-0.5 ${statusStyle.bg}`}>
                        <Text className={`text-[10px] font-bold ${statusStyle.text}`}>
                          {order.status}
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
