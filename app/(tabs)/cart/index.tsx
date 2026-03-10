import { useState } from "react";
import { View, Text, TouchableOpacity, Image, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { Trash2, Minus, Plus, ShoppingBag } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface CartItem {
    id: number;
    name: string;
    price: number;
    quantity: number;
    image: string;
}

const initialCartItems: CartItem[] = [
    {
        id: 1,
        name: "Polaroid Now+ Gen 2",
        price: 149.99,
        quantity: 1,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAgyMWMTqsO9d875a6Ljd7BZBEARyk2-23S7RS27K0BUrTQeJqdTukirIaa2MFzteTP9YV2M4InQVoDGS5_DYpOm9pNbt9Rge8GmldfDo2SHIE_5iuqlrWClVDstWopHEM8UlTZR2KnS8XzNuQrEolFdxoONdMbu0VUqMCKmO9BFPvhtaZhbwVj3J5JwM2CWviHmjzWcVpeMce_m5edBPMqBsnbQpHOlwRyOLZspjH-ysoRgJOUlzX3EneM9QjmsNVBe9Hu8Ixbf6E",
    },
    {
        id: 2,
        name: "Fujifilm Instax Mini 12",
        price: 79.95,
        quantity: 2,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMQ3c4GeitT5g2_x61VrnEWeIBjPvNc_pPv5wK10xpg01wmeRq3eAUsGuSNCwvxrkM9njmkat3gUzM0tV10iapyVr1dlAeuMdcTdXmDz2Ab2Ozv2WNgti-ELwdXzpw4b43hoLwQI5caxdDCCGqXWZ4JecI3sFjOMsXse00Hcq7vfG9rZ6oeLdwi8dnvRKmDY7i0y1k18QtQAn9NQxdFObkyZyxjIGFSibjxMCCJqVPOReYrUN8Qjhg6GwY2_VkOZLO5rIGGnIyUMA",
    },
];

export default function CartScreen() {
    const router = useRouter();
    const [cartItems, setCartItems] = useState<CartItem[]>(initialCartItems);

    const updateQuantity = (id: number, delta: number) => {
        setCartItems((items) =>
            items.map((item) => {
                if (item.id === id) {
                    const newQuantity = Math.max(1, item.quantity + delta);
                    return { ...item, quantity: newQuantity };
                }
                return item;
            }),
        );
    };

    const removeItem = (id: number) => {
        setCartItems((items) => items.filter((item) => item.id !== id));
    };

    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = 10.0;
    const total = subtotal + shipping;

    return (
        <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
            {/* Header — fixed, outside ScrollView */}
            <View className="flex-row items-center justify-between px-4 py-3 bg-background/90">
                <TouchableOpacity
                    onPress={() => router.back()}
                    className="w-10 h-10 rounded-full bg-white shadow-sm items-center justify-center"
                >
                    <Text className="text-dark text-xl">‹</Text>
                </TouchableOpacity>
                <Text className="text-lg font-bold text-dark">My Cart</Text>
                <View className="w-10 h-10" />
            </View>

            {cartItems.length === 0 ? (
                <View className="flex-1 items-center justify-center p-6">
                    <View className="w-24 h-24 bg-gray-100 rounded-full items-center justify-center mb-4">
                        <ShoppingBag size={40} color="#9CA3AF" />
                    </View>
                    <Text className="text-xl font-bold text-dark mb-2">Your cart is empty</Text>
                    <Text className="text-gray-500 mb-6 text-center">
                        Looks like you haven&#39;t added anything yet.
                    </Text>
                    <TouchableOpacity
                        onPress={() => router.push("/(tabs)/home" as any)}
                        className="bg-primary px-6 py-3 rounded-xl shadow-md"
                        activeOpacity={0.8}
                    >
                        <Text className="text-white font-bold">Start Shopping</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
                    <View className="gap-4">
                        {/* Cart Items */}
                        {cartItems.map((item) => (
                            <View
                                key={item.id}
                                className="bg-white rounded-2xl p-3 shadow-sm flex-row gap-4 border border-gray-100"
                            >
                                <View className="w-24 h-24 bg-gray-50 rounded-xl items-center justify-center p-2">
                                    <Image
                                        source={{ uri: item.image }}
                                        className="w-full h-full"
                                        resizeMode="contain"
                                    />
                                </View>
                                <View className="flex-1 justify-between py-1">
                                    <View className="flex-row justify-between items-start">
                                        <Text
                                            className="font-bold text-sm text-dark leading-tight pr-2 flex-1"
                                            numberOfLines={2}
                                        >
                                            {item.name}
                                        </Text>
                                        <TouchableOpacity onPress={() => removeItem(item.id)}>
                                            <Trash2 size={18} color="#9CA3AF" />
                                        </TouchableOpacity>
                                    </View>
                                    <View className="flex-row items-center justify-between mt-2">
                                        <Text className="font-extrabold text-primary">
                                            ${item.price.toFixed(2)}
                                        </Text>
                                        <View className="flex-row items-center bg-gray-100 rounded-lg p-1 gap-1">
                                            <TouchableOpacity
                                                onPress={() => updateQuantity(item.id, -1)}
                                                className="w-6 h-6 bg-white rounded items-center justify-center shadow-sm"
                                            >
                                                <Minus size={14} color="#1A1A2E" />
                                            </TouchableOpacity>
                                            <Text className="w-8 text-center text-sm font-bold text-dark">
                                                {item.quantity}
                                            </Text>
                                            <TouchableOpacity
                                                onPress={() => updateQuantity(item.id, 1)}
                                                className="w-6 h-6 bg-primary rounded items-center justify-center shadow-sm"
                                            >
                                                <Plus size={14} color="white" />
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        ))}

                        {/* Order Summary */}
                        <View className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mt-2">
                            <Text className="font-bold text-dark mb-4">Order Summary</Text>
                            <View className="gap-3">
                                <View className="flex-row justify-between">
                                    <Text className="text-sm text-gray-500">Subtotal</Text>
                                    <Text className="text-sm font-medium text-dark">
                                        ${subtotal.toFixed(2)}
                                    </Text>
                                </View>
                                <View className="flex-row justify-between">
                                    <Text className="text-sm text-gray-500">Shipping</Text>
                                    <Text className="text-sm font-medium text-dark">
                                        ${shipping.toFixed(2)}
                                    </Text>
                                </View>
                                {/* Divider */}
                                <View className="h-px bg-gray-100" />
                                <View className="flex-row justify-between">
                                    <Text className="font-bold text-dark">Total</Text>
                                    <Text className="font-bold text-primary">${total.toFixed(2)}</Text>
                                </View>
                            </View>
                        </View>

                        {/* Checkout Button */}
                        <TouchableOpacity
                            onPress={() => router.push("/checkout" as any)}
                            activeOpacity={0.8}
                            className="w-full bg-dark py-4 rounded-2xl items-center shadow-lg mb-4"
                        >
                            <Text className="text-white font-bold text-lg">Proceed to Checkout</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            )}
        </SafeAreaView>
    );
}
