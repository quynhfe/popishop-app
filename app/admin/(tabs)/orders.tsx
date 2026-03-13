import { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, Alert } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Search } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { clsx } from 'clsx';
import TopAppBar from '../../../components/TopAppBar';
import { getAllOrders, updateOrderStatus, AdminOrder } from '../../../services/database';

const STATUS_TABS = ['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
const STATUS_OPTIONS = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

export default function AdminOrdersScreen() {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [orders, setOrders] = useState<AdminOrder[]>([]);

  useFocusEffect(
    useCallback(() => {
      const data = getAllOrders();
      setOrders(data);
    }, [])
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
      case 'Completed':
        return { bg: 'bg-green-100', text: 'text-green-700' };
      case 'Processing':
        return { bg: 'bg-blue-100', text: 'text-blue-700' };
      case 'Pending':
        return { bg: 'bg-yellow-100', text: 'text-yellow-700' };
      case 'Cancelled':
        return { bg: 'bg-red-100', text: 'text-red-700' };
      case 'Shipped':
        return { bg: 'bg-indigo-100', text: 'text-indigo-700' };
      default:
        return { bg: 'bg-gray-100', text: 'text-gray-700' };
    }
  };

  const filteredOrders = orders.filter((order) => {
    if (activeTab !== 'All' && order.status !== activeTab) return false;
    if (
      searchQuery &&
      !`ORD-${order.id}`.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !order.customer_name.toLowerCase().includes(searchQuery.toLowerCase())
    )
      return false;
    return true;
  });

  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  const handleUpdateStatus = (order: AdminOrder) => {
    Alert.alert('Update Status', `Current status: ${order.status}`, [
      ...STATUS_OPTIONS.filter((s) => s !== order.status).map((status) => ({
        text: status,
        onPress: () => {
          updateOrderStatus(order.id, status);
          setOrders((prev) => prev.map((o) => (o.id === order.id ? { ...o, status } : o)));
        },
      })),
      { text: 'Cancel', style: 'cancel' as const },
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <TopAppBar title="Manage Orders 📦" />

      {/* Search Bar */}
      <View className="border-b border-gray-100 bg-white px-4 py-3">
        <View className="flex-row gap-2">
          <View className="flex-1 flex-row items-center rounded-2xl border border-gray-100 bg-gray-50 px-4 py-2.5">
            <Search size={20} color="#9CA3AF" />
            <TextInput
              className="ml-2 flex-1 text-sm text-dark"
              placeholder="Search orders..."
              placeholderTextColor="#9CA3AF"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>
      </View>

      {/* Status Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="max-h-12 border-b border-gray-200 bg-white"
        contentContainerStyle={{ paddingHorizontal: 8 }}>
        {STATUS_TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            className={clsx(
              'border-b-2 px-4 py-3',
              activeTab === tab ? 'border-primary' : 'border-transparent'
            )}>
            <Text
              className={clsx(
                'text-sm font-bold',
                activeTab === tab ? 'text-primary' : 'text-gray-400'
              )}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Orders List */}
      <ScrollView
        className="flex-1 px-4 py-4"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 96 }}>
        {filteredOrders.length === 0 ? (
          <View className="items-center py-12">
            <Text className="text-base text-gray-400">No orders found</Text>
          </View>
        ) : (
          <View className="gap-4">
            {filteredOrders.map((order) => {
              const statusStyle = getStatusColor(order.status);
              return (
                <View
                  key={order.id}
                  className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                  {/* Order Header */}
                  <View className="mb-3 flex-row items-center justify-between border-b border-gray-100 pb-3">
                    <View>
                      <Text className="text-sm font-bold text-dark">
                        ORD-{String(order.id).padStart(6, '0')}
                      </Text>
                      <Text className="text-xs text-gray-500">{formatDate(order.created_at)}</Text>
                    </View>
                    <View className={clsx('rounded-full px-3 py-1', statusStyle.bg)}>
                      <Text className={clsx('text-xs font-bold', statusStyle.text)}>
                        {order.status}
                      </Text>
                    </View>
                  </View>

                  {/* Order Details */}
                  <View className="mb-4 flex-row items-center justify-between">
                    <View>
                      <Text className="text-sm font-bold text-dark">{order.customer_name}</Text>
                      <Text className="text-xs text-gray-500">
                        {order.item_count} item{order.item_count !== 1 ? 's' : ''}
                      </Text>
                    </View>
                    <View className="flex-row items-center gap-2">
                      <Text className="font-bold text-primary">${order.total.toFixed(2)}</Text>
                    </View>
                  </View>

                  {/* Action Buttons */}
                  <View className="flex-row gap-3">
                    <TouchableOpacity
                      onPress={() => handleUpdateStatus(order)}
                      className="flex-1 items-center rounded-xl bg-blue-50 py-2.5">
                      <Text className="text-sm font-bold text-primary">Update Status</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
