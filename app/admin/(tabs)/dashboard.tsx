import { useState, useCallback } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { useFocusEffect } from "expo-router";
import {
    DollarSign,
    Package,
    ShoppingCart,
    TrendingUp,
    Users,
    ArrowUpRight,
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TopAppBar from "../../../components/TopAppBar";
import {
    getTotalRevenue,
    getOrderCount,
    getCustomerCount,
    getRecentOrdersForAdmin,
    AdminOrder,
} from "../../../services/database";
import { getProductCount } from "../../../services/db/productRepository";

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

    const stats = [
        {
            label: "Total Revenue",
            value: `$${totalRevenue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
            Icon: DollarSign,
            color: "#22C55E",
            bg: "bg-green-100",
        },
        {
            label: "Total Orders",
            value: orderCount.toString(),
            Icon: ShoppingCart,
            color: "#3B82F6",
            bg: "bg-blue-100",
        },
        {
            label: "Total Products",
            value: productCount.toString(),
            Icon: Package,
            color: "#FF6B6B",
            bg: "bg-red-100",
        },
        {
            label: "Total Customers",
            value: customerCount.toString(),
            Icon: Users,
            color: "#A855F7",
            bg: "bg-purple-100",
        },
    ];

    const getStatusStyle = (status: string) => {
        switch (status) {
            case "Delivered":
            case "Completed":
                return { bg: "bg-green-100", text: "text-green-700" };
            case "Processing":
                return { bg: "bg-blue-100", text: "text-blue-700" };
            case "Pending":
                return { bg: "bg-yellow-100", text: "text-yellow-700" };
            case "Shipped":
                return { bg: "bg-indigo-100", text: "text-indigo-700" };
            default:
                return { bg: "bg-gray-100", text: "text-gray-700" };
        }
    };

    const formatDate = (dateStr: string) => {
        try {
            const date = new Date(dateStr);
            const now = new Date();
            const diffMs = now.getTime() - date.getTime();
            const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
            if (diffDays === 0) return "Today";
            if (diffDays === 1) return "Yesterday";
            return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
        } catch {
            return dateStr;
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
            <TopAppBar title="Dashboard 📊" />

            <ScrollView
                className="flex-1 px-4 py-4"
                showsVerticalScrollIndicator={false}
            >
                {/* Stats Grid */}
                <View className="flex-row flex-wrap gap-4 mb-6">
                    {stats.map((stat, i) => (
                        <View
                            key={i}
                            className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100"
                            style={{ width: "47%" }}
                        >
                            <View
                                className={`w-10 h-10 rounded-xl items-center justify-center mb-3 ${stat.bg}`}
                            >
                                <stat.Icon size={20} color={stat.color} />
                            </View>
                            <Text className="text-xs text-gray-500 font-medium mb-1">
                                {stat.label}
                            </Text>
                            <Text className="text-xl font-bold text-dark">
                                {stat.value}
                            </Text>
                        </View>
                    ))}
                </View>

                {/* Recent Orders */}
                <View className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-24">
                    <View className="flex-row items-center justify-between mb-4">
                        <Text className="font-bold text-dark">
                            Recent Orders
                        </Text>
                        <TouchableOpacity
                            onPress={() =>
                                router.push("/admin/orders" as any)
                            }
                        >
                            <Text className="text-sm text-primary font-bold">
                                View All
                            </Text>
                        </TouchableOpacity>
                    </View>
                    {recentOrders.length === 0 ? (
                        <View className="py-6 items-center">
                            <Text className="text-gray-400">No orders yet</Text>
                        </View>
                    ) : (
                        <View className="gap-3">
                            {recentOrders.map((order) => {
                                const statusStyle = getStatusStyle(order.status);
                                return (
                                    <View
                                        key={order.id}
                                        className="flex-row items-center justify-between p-3 bg-gray-50 rounded-xl"
                                    >
                                        <View>
                                            <Text className="font-bold text-dark text-sm">
                                                ORD-{String(order.id).padStart(6, "0")}
                                            </Text>
                                            <Text className="text-xs text-gray-500">
                                                {order.customer_name}
                                            </Text>
                                        </View>
                                        <View className="items-end">
                                            <Text className="font-bold text-primary text-sm">
                                                ${order.total.toFixed(2)}
                                            </Text>
                                            <View
                                                className={`px-2 py-0.5 rounded-full mt-1 ${statusStyle.bg}`}
                                            >
                                                <Text
                                                    className={`text-[10px] font-bold ${statusStyle.text}`}
                                                >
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
