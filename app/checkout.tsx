import { View, Text, TouchableOpacity, Image, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { MapPin, CreditCard, ChevronRight } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TopAppBar from "../components/TopAppBar";
import { MOCK_PRODUCTS } from "../data/mockData";

export default function CheckoutScreen() {
    const router = useRouter();

    const handlePlaceOrder = () => {
        router.push("/order-success");
    };

    return (
        <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
            <TopAppBar title="Checkout" showBack={true} />

            <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
                <View className="gap-6 pb-24">
                    {/* Shipping Address */}
                    <View>
                        <Text className="text-base font-bold text-dark mb-3">Shipping Address</Text>
                        <TouchableOpacity
                            activeOpacity={0.7}
                            className="w-full bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex-row items-center gap-4"
                        >
                            <View className="w-12 h-12 bg-blue-50 rounded-full items-center justify-center shrink-0">
                                <MapPin size={24} color="#3B82F6" />
                            </View>
                            <View className="flex-1">
                                <Text className="font-bold text-dark text-sm mb-1">Home</Text>
                                <Text className="text-xs text-gray-500 leading-relaxed">
                                    123 Camera Street, Apt 4B{"\n"}
                                    New York, NY 10001
                                </Text>
                            </View>
                            <ChevronRight size={20} color="#9CA3AF" />
                        </TouchableOpacity>
                    </View>

                    {/* Payment Method */}
                    <View>
                        <Text className="text-base font-bold text-dark mb-3">Payment Method</Text>
                        <TouchableOpacity
                            activeOpacity={0.7}
                            className="w-full bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex-row items-center gap-4"
                        >
                            <View className="w-12 h-12 bg-green-50 rounded-full items-center justify-center shrink-0">
                                <CreditCard size={24} color="#16A34A" />
                            </View>
                            <View className="flex-1">
                                <Text className="font-bold text-dark text-sm mb-1">Apple Pay</Text>
                                <Text className="text-xs text-gray-500">**** **** **** 1234</Text>
                            </View>
                            <ChevronRight size={20} color="#9CA3AF" />
                        </TouchableOpacity>
                    </View>

                    {/* Order Items Summary */}
                    <View>
                        <Text className="text-base font-bold text-dark mb-3">Order Items (2)</Text>
                        <View className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 gap-4">
                            <View className="flex-row gap-4">
                                <View className="w-16 h-16 bg-gray-50 rounded-xl items-center justify-center p-2">
                                    <Image
                                        source={{ uri: MOCK_PRODUCTS[0].image_url }}
                                        className="w-full h-full"
                                        resizeMode="contain"
                                    />
                                </View>
                                <View className="flex-1 justify-center">
                                    <Text className="font-bold text-sm text-dark" numberOfLines={1}>
                                        {MOCK_PRODUCTS[0].name}
                                    </Text>
                                    <View className="flex-row justify-between items-center mt-1">
                                        <Text className="text-xs text-gray-500">Qty: 1</Text>
                                        <Text className="font-bold text-primary">
                                            ${MOCK_PRODUCTS[0].price.toFixed(2)}
                                        </Text>
                                    </View>
                                </View>
                            </View>
                            <View className="flex-row gap-4">
                                <View className="w-16 h-16 bg-gray-50 rounded-xl items-center justify-center p-2">
                                    <Image
                                        source={{ uri: MOCK_PRODUCTS[1].image_url }}
                                        className="w-full h-full"
                                        resizeMode="contain"
                                    />
                                </View>
                                <View className="flex-1 justify-center">
                                    <Text className="font-bold text-sm text-dark" numberOfLines={1}>
                                        {MOCK_PRODUCTS[1].name}
                                    </Text>
                                    <View className="flex-row justify-between items-center mt-1">
                                        <Text className="text-xs text-gray-500">Qty: 2</Text>
                                        <Text className="font-bold text-primary">
                                            ${(MOCK_PRODUCTS[1].price * 2).toFixed(2)}
                                        </Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </View>

                    {/* Order Summary */}
                    <View className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                        <Text className="font-bold text-dark mb-4">Order Summary</Text>
                        <View className="gap-3">
                            <View className="flex-row justify-between">
                                <Text className="text-sm text-gray-500">Subtotal</Text>
                                <Text className="text-sm font-medium text-dark">$309.89</Text>
                            </View>
                            <View className="flex-row justify-between">
                                <Text className="text-sm text-gray-500">Shipping</Text>
                                <Text className="text-sm font-medium text-dark">$10.00</Text>
                            </View>
                            <View className="flex-row justify-between">
                                <Text className="text-sm text-gray-500">Tax</Text>
                                <Text className="text-sm font-medium text-dark">$24.79</Text>
                            </View>
                            <View className="h-px bg-gray-100 my-2" />
                            <View className="flex-row justify-between">
                                <Text className="text-lg font-bold text-dark">Total</Text>
                                <Text className="text-lg font-bold text-primary">$344.68</Text>
                            </View>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Bottom Action Bar — fixed above scroll */}
            <View className="absolute bottom-0 left-0 right-0 bg-white p-4 rounded-t-3xl shadow-lg">
                <TouchableOpacity
                    onPress={handlePlaceOrder}
                    activeOpacity={0.8}
                    className="w-full bg-dark py-4 rounded-2xl flex-row items-center justify-center gap-2 shadow-lg"
                >
                    <Text className="text-white font-bold text-lg">Place Order</Text>
                    <ChevronRight size={20} color="white" />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
