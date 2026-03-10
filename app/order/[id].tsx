import { View, Text, TouchableOpacity, Image, ScrollView } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { MapPin, CreditCard, CheckCircle2 } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TopAppBar from "../../components/TopAppBar";
import { MOCK_ORDERS } from "../../data/mockData";

export default function OrderDetailScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();

    // Mock order data from mockData.ts
    const order = MOCK_ORDERS.find((o) => o.id === id) ?? MOCK_ORDERS[0];

    const timeline = [
        { status: "Order Placed", date: "Oct 24, 10:00 AM", completed: true },
        { status: "Processing", date: "Oct 24, 11:30 AM", completed: true },
        { status: "Shipped", date: "Pending", completed: order.status === "Shipped" || order.status === "Delivered" },
        { status: "Delivered", date: "Pending", completed: order.status === "Delivered" },
    ];

    return (
        <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
            <TopAppBar title="Order Details" showBack={true} />

            <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
                {/* Order Status Card */}
                <View className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4">
                    <View className="flex-row justify-between items-center mb-4">
                        <Text className="font-bold text-dark text-lg">{order.id}</Text>
                        <View
                            className={`px-3 py-1.5 rounded-md ${order.status === "Processing"
                                    ? "bg-blue-100"
                                    : order.status === "Delivered"
                                        ? "bg-green-100"
                                        : "bg-gray-100"
                                }`}
                        >
                            <Text
                                className={`text-xs font-bold ${order.status === "Processing"
                                        ? "text-blue-700"
                                        : order.status === "Delivered"
                                            ? "text-green-700"
                                            : "text-gray-700"
                                    }`}
                            >
                                {order.status}
                            </Text>
                        </View>
                    </View>
                    <Text className="text-sm text-gray-500 mb-6">Placed on {order.date}</Text>

                    {/* Tracking Timeline */}
                    <View className="relative pl-6 gap-6">
                        <View className="absolute left-2.5 top-2 bottom-2 w-0.5 bg-gray-100" />
                        {timeline.map((step, index) => (
                            <View key={index} className="relative">
                                <View
                                    className={`absolute -left-[26px] w-5 h-5 rounded-full items-center justify-center z-10 ${step.completed ? "bg-primary" : "bg-gray-200"
                                        }`}
                                >
                                    {step.completed ? (
                                        <CheckCircle2 size={12} color="white" />
                                    ) : (
                                        <View className="w-2 h-2 rounded-full bg-white" />
                                    )}
                                </View>
                                <View>
                                    <Text
                                        className={`text-sm font-bold ${step.completed ? "text-dark" : "text-gray-400"}`}
                                    >
                                        {step.status}
                                    </Text>
                                    <Text className="text-xs text-gray-500 mt-0.5">
                                        {step.date}
                                    </Text>
                                </View>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Items */}
                <View className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4">
                    <Text className="font-bold text-dark mb-4">Items ({order.items.length})</Text>
                    <View className="gap-4">
                        {order.items.map((item, index) => (
                            <View key={index} className="flex-row gap-3">
                                <View className="w-16 h-16 bg-gray-50 rounded-xl p-2 shrink-0 items-center justify-center">
                                    <Image
                                        source={{ uri: item.image_url }}
                                        className="w-full h-full"
                                        resizeMode="contain"
                                    />
                                </View>
                                <View className="flex-1 justify-center">
                                    <Text
                                        className="font-bold text-sm text-dark"
                                        numberOfLines={1}
                                    >
                                        {item.name}
                                    </Text>
                                    <Text className="text-xs text-gray-500 mt-1">
                                        Qty: {item.qty}
                                    </Text>
                                    <Text className="font-bold text-primary mt-1">
                                        ${item.price.toFixed(2)}
                                    </Text>
                                </View>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Shipping & Payment */}
                <View className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4 gap-4">
                    <View>
                        <View className="flex-row items-center gap-2 mb-2">
                            <MapPin size={18} color="#9CA3AF" />
                            <Text className="font-bold text-dark text-sm">Shipping Address</Text>
                        </View>
                        <Text className="text-sm text-gray-600 pl-6 leading-5">
                            {order.address}
                        </Text>
                    </View>
                    <View className="h-px bg-gray-100" />
                    <View>
                        <View className="flex-row items-center gap-2 mb-2">
                            <CreditCard size={18} color="#9CA3AF" />
                            <Text className="font-bold text-dark text-sm">Payment Method</Text>
                        </View>
                        <Text className="text-sm text-gray-600 pl-6">{order.paymentMethod}</Text>
                    </View>
                </View>

                {/* Order Summary */}
                <View className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-8">
                    <Text className="font-bold text-dark mb-4">Order Summary</Text>
                    <View className="gap-3">
                        <View className="flex-row justify-between">
                            <Text className="text-sm text-gray-500">Subtotal</Text>
                            <Text className="text-sm font-medium text-dark">
                                ${order.subtotal.toFixed(2)}
                            </Text>
                        </View>
                        <View className="flex-row justify-between">
                            <Text className="text-sm text-gray-500">Shipping</Text>
                            <Text className="text-sm font-medium text-dark">
                                ${order.shipping.toFixed(2)}
                            </Text>
                        </View>
                        <View className="flex-row justify-between">
                            <Text className="text-sm text-gray-500">Tax</Text>
                            <Text className="text-sm font-medium text-dark">
                                ${order.tax.toFixed(2)}
                            </Text>
                        </View>
                        <View className="h-px bg-gray-100 my-2" />
                        <View className="flex-row justify-between">
                            <Text className="text-base font-bold text-dark">Total</Text>
                            <Text className="text-lg font-bold text-primary">
                                ${order.total.toFixed(2)}
                            </Text>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
