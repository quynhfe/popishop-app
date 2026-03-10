import { useState } from "react";
import { View, Text, TouchableOpacity, Image, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { Package, ChevronRight } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MOCK_ORDERS } from "../../../data/mockData";

const tabs = ["Active", "Completed", "Cancelled"];

const statusBadgeColor: Record<string, string> = {
    Processing: "bg-blue-100 text-blue-700",
    Shipped: "bg-yellow-100 text-yellow-700",
    Delivered: "bg-green-100 text-green-700",
    Cancelled: "bg-gray-100 text-gray-700",
};

export default function OrdersScreen() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState("Active");

    const filteredOrders = MOCK_ORDERS.filter((order: any) => {
        if (activeTab === "Active")
            return order.status === "Processing" || order.status === "Shipped";
        if (activeTab === "Completed") return order.status === "Delivered";
        if (activeTab === "Cancelled") return order.status === "Cancelled";
        return true;
    });

    return (
        <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
            {/* Header — fixed outside ScrollView */}
            <View className="flex-row items-center justify-between px-4 py-3 bg-background/90">
                <TouchableOpacity
                    onPress={() => router.back()}
                    className="w-10 h-10 rounded-full bg-white shadow-sm items-center justify-center"
                >
                    <Text className="text-dark text-xl">‹</Text>
                </TouchableOpacity>
                <Text className="text-lg font-bold text-dark">My Orders</Text>
                <View className="w-10 h-10" />
            </View>

            {/* Tabs — also fixed */}
            <View className="px-4 py-2 mb-2">
                <View className="flex-row bg-white rounded-xl p-1 shadow-sm border border-gray-100">
                    {tabs.map((tab) => (
                        <TouchableOpacity
                            key={tab}
                            onPress={() => setActiveTab(tab)}
                            className={`flex-1 py-2 rounded-lg items-center ${activeTab === tab ? "bg-primary shadow-sm" : ""}`}
                            activeOpacity={0.7}
                        >
                            <Text
                                className={`text-sm font-bold ${activeTab === tab ? "text-white" : "text-gray-500"}`}
                            >
                                {tab}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false}>
                {filteredOrders.length === 0 ? (
                    <View className="items-center justify-center py-16">
                        <View className="w-20 h-20 bg-gray-100 rounded-full items-center justify-center mb-4">
                            <Package size={32} color="#9CA3AF" />
                        </View>
                        <Text className="text-lg font-bold text-dark mb-1">
                            No {activeTab.toLowerCase()} orders
                        </Text>
                        <Text className="text-gray-500 text-sm text-center">
                            You don&#39;t have any orders in this status.
                        </Text>
                    </View>
                ) : (
                    <View className="gap-4 pb-8">
                        {filteredOrders.map((order: any) => (
                            <View
                                key={order.id}
                                className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
                            >
                                {/* Order header */}
                                <View className="flex-row justify-between items-center mb-3 pb-3">
                                    <View className="flex-row items-center gap-2">
                                        <Package size={18} color="#3B82F6" />
                                        <Text className="font-bold text-dark">{order.id}</Text>
                                    </View>
                                    <View
                                        className={`px-2.5 py-1 rounded-md ${statusBadgeColor[order.status] ?? "bg-gray-100"}`}
                                    >
                                        <Text className="text-xs font-bold">{order.status}</Text>
                                    </View>
                                </View>
                                {/* Divider */}
                                <View className="h-px bg-gray-100 mb-3" />

                                {/* Order preview */}
                                <View className="flex-row gap-4 mb-4">
                                    <View className="w-20 h-20 bg-gray-50 rounded-xl items-center justify-center p-2">
                                        <Image
                                            source={{ uri: order.items[0]?.image_url }}
                                            className="w-full h-full"
                                            resizeMode="contain"
                                        />
                                    </View>
                                    <View className="flex-1 justify-center gap-1">
                                        <Text className="text-sm text-gray-500">
                                            Date:{" "}
                                            <Text className="text-dark font-medium">{order.date}</Text>
                                        </Text>
                                        <Text className="text-sm text-gray-500">
                                            Items:{" "}
                                            <Text className="text-dark font-medium">
                                                {order.items.length}
                                            </Text>
                                        </Text>
                                        <Text className="text-sm text-gray-500">
                                            Total:{" "}
                                            <Text className="text-primary font-bold">
                                                ${order.total.toFixed(2)}
                                            </Text>
                                        </Text>
                                    </View>
                                </View>

                                {/* Actions */}
                                <View className="flex-row gap-3">
                                    <TouchableOpacity
                                        onPress={() => router.push(`/order/${order.id}` as any)}
                                        className="flex-1 py-2.5 border border-gray-200 rounded-xl items-center"
                                    >
                                        <Text className="text-sm font-bold text-dark">Details</Text>
                                    </TouchableOpacity>
                                    {activeTab === "Active" && (
                                        <TouchableOpacity className="flex-1 py-2.5 bg-primary rounded-xl items-center shadow-sm">
                                            <Text className="text-sm font-bold text-white">
                                                Track Order
                                            </Text>
                                        </TouchableOpacity>
                                    )}
                                </View>
                            </View>
                        ))}
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}
