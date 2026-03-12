import { useState, useCallback } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useFocusEffect } from "expo-router";
import { DollarSign, TrendingUp, Package, Users, Calendar } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Picker } from "@react-native-picker/picker";
import TopAppBar from "../../components/TopAppBar";
import {
    getRevenueByRange,
    getOrderCountByRange,
    getCustomerCountByRange,
    getRecentOrdersForAdmin,
    getDailyRevenueForWeek,
    AdminOrder,
} from "../../services/database";

type TimeRange = "today" | "week" | "month" | "year";

const TIME_LABELS: Record<TimeRange, string> = {
    today: "Today",
    week: "This Week",
    month: "This Month",
    year: "This Year",
};

const DAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"];

export default function RevenueDashboardScreen() {
    const [timeRange, setTimeRange] = useState<TimeRange>("week");
    const [revenue, setRevenue] = useState(0);
    const [orderCount, setOrderCount] = useState(0);
    const [customerCount, setCustomerCount] = useState(0);
    const [recentOrders, setRecentOrders] = useState<AdminOrder[]>([]);
    const [chartData, setChartData] = useState<number[]>([0, 0, 0, 0, 0, 0, 0]);

    const loadData = useCallback((range: TimeRange) => {
        setRevenue(getRevenueByRange(range));
        setOrderCount(getOrderCountByRange(range));
        setCustomerCount(getCustomerCountByRange(range));
        setRecentOrders(getRecentOrdersForAdmin(4));

        // Build chart data for the week
        const dailyData = getDailyRevenueForWeek();
        const weekChart = [0, 0, 0, 0, 0, 0, 0];
        for (const entry of dailyData) {
            const dayIndex = parseInt(entry.day);
            if (dayIndex >= 0 && dayIndex <= 6) {
                weekChart[dayIndex] = entry.revenue;
            }
        }
        setChartData(weekChart);
    }, []);

    useFocusEffect(
        useCallback(() => {
            loadData(timeRange);
        }, [timeRange])
    );

    const handleTimeRangeChange = (range: TimeRange) => {
        setTimeRange(range);
    };

    const maxChart = Math.max(...chartData, 1);

    const stats = [
        {
            title: "Total Revenue",
            value: `$${revenue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
            Icon: DollarSign,
            bgColor: "bg-green-100",
            color: "#22C55E",
        },
        {
            title: "Total Orders",
            value: orderCount.toString(),
            Icon: Package,
            bgColor: "bg-blue-100",
            color: "#3B82F6",
        },
        {
            title: "New Customers",
            value: customerCount.toString(),
            Icon: Users,
            bgColor: "bg-purple-100",
            color: "#A855F7",
        },
    ];

    const formatDate = (dateStr: string) => {
        try {
            const date = new Date(dateStr);
            const now = new Date();
            const diffMs = now.getTime() - date.getTime();
            const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
            const timeStr = date.toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
            });
            if (diffDays === 0) return `Today, ${timeStr}`;
            if (diffDays === 1) return "Yesterday";
            return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
        } catch {
            return dateStr;
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
            <TopAppBar title="Revenue Dashboard" showBack={true} />

            <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
                {/* Time Range Selector */}
                <View className="flex-row justify-between items-center mb-6">
                    <Text className="font-bold text-dark text-lg">Overview</Text>
                    <View className="flex-row items-center bg-white px-2 rounded-lg border border-gray-200 shadow-sm h-10 w-40 overflow-hidden">
                        <Calendar size={14} color="#6B7280" />
                        <Picker
                            selectedValue={timeRange}
                            onValueChange={(v) => handleTimeRangeChange(v as TimeRange)}
                            style={{ flex: 1, marginLeft: -8 }}
                        >
                            <Picker.Item label="Today" value="today" />
                            <Picker.Item label="This Week" value="week" />
                            <Picker.Item label="This Month" value="month" />
                            <Picker.Item label="This Year" value="year" />
                        </Picker>
                    </View>
                </View>

                {/* Stats Grid */}
                <View className="flex-row flex-wrap gap-4 mb-6">
                    {/* Main Stat - Revenue */}
                    <View className="w-full bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                        <View className="flex-row justify-between items-start mb-2">
                            <View
                                className={`w-10 h-10 rounded-full items-center justify-center ${stats[0].bgColor}`}
                            >
                                {(() => {
                                    const MainIcon = stats[0].Icon;
                                    return <MainIcon size={20} color={stats[0].color} />;
                                })()}
                            </View>
                        </View>
                        <Text className="text-sm text-gray-500 font-medium">{stats[0].title}</Text>
                        <Text className="text-2xl font-extrabold text-dark mt-1">
                            {stats[0].value}
                        </Text>
                    </View>

                    {/* Secondary Stats */}
                    {stats.slice(1).map((stat, index) => (
                        <View
                            key={index}
                            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
                            style={{ width: "47%" }}
                        >
                            <View
                                className={`w-8 h-8 rounded-full items-center justify-center mb-3 ${stat.bgColor}`}
                            >
                                <stat.Icon size={18} color={stat.color} />
                            </View>
                            <Text className="text-xs text-gray-500 font-medium">{stat.title}</Text>
                            <View className="flex-row items-end justify-between mt-1">
                                <Text className="text-lg font-extrabold text-dark">
                                    {stat.value}
                                </Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Revenue Chart */}
                <View className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
                    <Text className="font-bold text-dark mb-4">Revenue Chart (Week)</Text>
                    <View className="h-40 flex-row items-end justify-between px-2 pt-4 border-b border-gray-100 pb-2">
                        {chartData.map((value, i) => {
                            const heightPercent = maxChart > 0 ? (value / maxChart) * 100 : 0;
                            return (
                                <View key={i} className="flex-1 items-center px-1">
                                    <View
                                        className={`w-full rounded-t-sm ${heightPercent > 0 ? "bg-primary" : "bg-primary/20"}`}
                                        style={{ height: `${Math.max(heightPercent, 2)}%` }}
                                    />
                                </View>
                            );
                        })}
                    </View>
                    <View className="flex-row justify-between mt-2 px-1">
                        {DAY_LABELS.map((day, i) => (
                            <Text
                                key={i}
                                className="text-[10px] text-gray-400 font-medium flex-1 text-center"
                            >
                                {day}
                            </Text>
                        ))}
                    </View>
                </View>

                {/* Recent Orders */}
                <View className="pb-24">
                    <View className="flex-row justify-between items-center mb-4">
                        <Text className="font-bold text-dark">Recent Orders</Text>
                    </View>
                    {recentOrders.length === 0 ? (
                        <View className="bg-white rounded-2xl p-8 items-center shadow-sm border border-gray-100">
                            <Text className="text-gray-400">No orders yet</Text>
                        </View>
                    ) : (
                        <View className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            {recentOrders.map((order, index) => (
                                <View
                                    key={order.id}
                                    className={`p-4 flex-row justify-between items-center ${index < recentOrders.length - 1 ? "border-b border-gray-50" : ""}`}
                                >
                                    <View>
                                        <Text className="font-bold text-sm text-dark">
                                            {order.customer_name}
                                        </Text>
                                        <View className="flex-row items-center gap-2 mt-1">
                                            <Text className="text-xs text-gray-500">
                                                ORD-{String(order.id).padStart(6, "0")}
                                            </Text>
                                            <View className="w-1 h-1 rounded-full bg-gray-300" />
                                            <Text className="text-xs text-gray-500">
                                                {formatDate(order.created_at)}
                                            </Text>
                                        </View>
                                    </View>
                                    <View className="items-end">
                                        <Text className="font-bold text-primary">
                                            ${order.total.toFixed(2)}
                                        </Text>
                                        <View
                                            className={`px-2 py-0.5 rounded-md mt-1 ${
                                                order.status === "Completed" ||
                                                order.status === "Delivered"
                                                    ? "bg-green-100"
                                                    : "bg-blue-100"
                                            }`}
                                        >
                                            <Text
                                                className={`text-[10px] font-bold ${
                                                    order.status === "Completed" ||
                                                    order.status === "Delivered"
                                                        ? "text-green-700"
                                                        : "text-blue-700"
                                                }`}
                                            >
                                                {order.status}
                                            </Text>
                                        </View>
                                    </View>
                                </View>
                            ))}
                        </View>
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
