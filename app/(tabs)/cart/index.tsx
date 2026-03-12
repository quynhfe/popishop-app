import { useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    Image,
    ScrollView,
    Modal,
} from "react-native";
import { useRouter } from "expo-router";
import { Minus, Plus, ShoppingBag } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCart } from "~/contexts/CartContext";
import { CartItem } from "~/contexts/CartContext";
import { getImageSource } from "~/utils/image";

export default function CartScreen() {
    const router = useRouter();
    const { cartItems, subtotal, removeFromCart, updateQuantity } = useCart();

    // Modal xác nhận xoá
    const [deleteTarget, setDeleteTarget] = useState<CartItem | null>(null);

    const shipping = 10.0;
    const total = subtotal + shipping;

    /**
     * Khi nhấn nút trừ:
     * - Nếu qty > 1 → giảm bình thường
     * - Nếu qty === 1 → hiện modal xác nhận xoá
     */
    const handleDecrement = (item: CartItem) => {
        if (item.quantity === 1) {
            setDeleteTarget(item);
        } else {
            updateQuantity(item.id, -1);
        }
    };

    const confirmDelete = () => {
        if (deleteTarget) {
            removeFromCart(deleteTarget.id);
            setDeleteTarget(null);
        }
    };

    const cancelDelete = () => {
        setDeleteTarget(null);
    };

    return (
        <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
            {/* Header */}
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
                                        source={getImageSource(item.image_url)}
                                        className="w-full h-full"
                                        resizeMode="contain"
                                    />
                                </View>
                                <View className="flex-1 justify-between py-1">
                                    <Text
                                        className="font-bold text-sm text-dark leading-tight"
                                        numberOfLines={2}
                                    >
                                        {item.name}
                                    </Text>
                                    <View className="flex-row items-center justify-between mt-2">
                                        {/* Giá = price * quantity */}
                                        <Text className="font-extrabold text-primary">
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </Text>
                                        {/* Quantity controls */}
                                        <View className="flex-row items-center bg-gray-100 rounded-lg p-1 gap-1">
                                            <TouchableOpacity
                                                onPress={() => handleDecrement(item)}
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

            {/* Modal xác nhận xoá sản phẩm */}
            <Modal
                visible={deleteTarget !== null}
                transparent
                animationType="fade"
                onRequestClose={cancelDelete}
            >
                <View className="flex-1 bg-black/50 items-center justify-center px-8">
                    <View className="bg-white rounded-2xl p-6 w-full shadow-2xl">
                        <Text className="text-lg font-bold text-dark mb-2 text-center">
                            Xoá sản phẩm?
                        </Text>
                        <Text className="text-sm text-gray-500 text-center mb-6">
                            Bạn có muốn xoá{" "}
                            <Text className="font-semibold text-dark">
                                {deleteTarget?.name}
                            </Text>{" "}
                            khỏi giỏ hàng không?
                        </Text>
                        <View className="flex-row gap-3">
                            <TouchableOpacity
                                onPress={cancelDelete}
                                className="flex-1 py-3 rounded-xl border border-gray-200 items-center"
                                activeOpacity={0.8}
                            >
                                <Text className="font-semibold text-gray-600">Huỷ</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={confirmDelete}
                                className="flex-1 py-3 rounded-xl bg-coral items-center"
                                activeOpacity={0.8}
                            >
                                <Text className="font-semibold text-white">Có</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}
