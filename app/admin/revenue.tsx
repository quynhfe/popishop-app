import { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, Dimensions } from "react-native";
import { DollarSign, TrendingUp, Package, Users, Calendar } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Picker } from "@react-native-picker/picker";
import TopAppBar from "../../components/TopAppBar";

const { height: screenHeight } = Dimensions.get("window");

export default function RevenueDashboardScreen() {
    const [timeRange, setTimeRange] = useState("This Week");

    const stats = [
        {
            title: "Total Revenue",
            value: "$4,250.00",
            Icon: DollarSign,
            bgColor: "bg-green-100",
            color: "#22C55E",
            trend: "+12.5%",
        },
        {
            title: "Total Orders",
            value: "124",
            Icon: Package,
            bgColor: "bg-blue-100",
            color: "#3B82F6",
            trend: "+8.2%",
        },
        {
            title: "New Customers",
            value: "45",
            Icon: Users,
            bgColor: "bg-purple-100",
            color: "#A855F7",
            trend: "+15.3%",
        },
    ];

    const recentOrders = [
        {
            id: "ORD-8942",
            customer: "Alex Johnson",
            amount: 215.17,
            status: "Completed",
            date: "Today, 10:30 AM",
        },
        {
            id: "ORD-8941",
            customer: "Sarah Smith",
            amount: 89.99,
            status: "Processing",
            date: "Today, 09:15 AM",
        },
        {
            id: "ORD-8940",
            customer: "Mike Brown",
            amount: 450.0,
            status: "Completed",
            date: "Yesterday",
        },
        {
            id: "ORD-8939",
            customer: "Emily Davis",
            amount: 125.5,
            status: "Completed",
            date: "Yesterday",
        },
    ];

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
                            onValueChange={(v) => setTimeRange(v)}
                            style={{ flex: 1, marginLeft: -8 }}
                        >
                            <Picker.Item label="Today" value="Today" />
                            <Picker.Item label="This Week" value="This Week" />
                            <Picker.Item label="This Month" value="This Month" />
                            <Picker.Item label="This Year" value="This Year" />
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
                            <View className="flex-row items-center gap-1 bg-green-50 px-2 py-1 rounded-md">
                                <TrendingUp size={12} color="#22C55E" />
                                <Text className="text-green-500 text-xs font-bold">
                                    {stats[0].trend}
                                </Text>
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
                                <Text className="text-[10px] font-bold text-green-500 mb-0.5">
                                    {stat.trend}
                                </Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Chart Placeholder */}
                <View className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
                    <Text className="font-bold text-dark mb-4">Revenue Chart</Text>
                    <View className="h-40 flex-row items-end justify-between px-2 pt-4 border-b border-gray-100 pb-2">
                        {[40, 70, 45, 90, 65, 85, 100].map((h, i) => (
                            <View key={i} className="flex-1 items-center px-1">
                                <View
                                    className={`w-full rounded-t-sm ${i === 6 ? "bg-primary" : "bg-primary/20"}`}
                                    style={{ height: `${h}%` }}
                                />
                            </View>
                        ))}
                    </View>
                    <View className="flex-row justify-between mt-2 px-1">
                        {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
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
                        <TouchableOpacity>
                            <Text className="text-primary text-sm font-medium">View All</Text>
                        </TouchableOpacity>
                    </View>
                    <View className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        {recentOrders.map((order, index) => (
                            <View
                                key={index}
                                className={`p-4 flex-row justify-between items-center ${index < recentOrders.length - 1 ? "border-b border-gray-50" : ""}`}
                            >
                                <View>
                                    <Text className="font-bold text-sm text-dark">
                                        {order.customer}
                                    </Text>
                                    <View className="flex-row items-center gap-2 mt-1">
                                        <Text className="text-xs text-gray-500">{order.id}</Text>
                                        <View className="w-1 h-1 rounded-full bg-gray-300" />
                                        <Text className="text-xs text-gray-500">{order.date}</Text>
                                    </View>
                                </View>
                                <View className="items-end">
                                    <Text className="font-bold text-primary">
                                        ${order.amount.toFixed(2)}
                                    </Text>
                                    <View
                                        className={`px-2 py-0.5 rounded-md mt-1 ${order.status === "Completed"
                                            ? "bg-green-100"
                                            : "bg-blue-100"
                                            }`}
                                    >
                                        <Text
                                            className={`text-[10px] font-bold ${order.status === "Completed"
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
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
