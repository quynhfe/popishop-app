import { useState } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, Modal } from 'react-native';
import { useRouter } from 'expo-router';
import { Minus, Plus, ShoppingBag } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCart, CartItem } from '~/contexts/CartContext';
import { getImageSource } from '~/utils/image';

export default function CartScreen() {
  const router = useRouter();
  const { cartItems, subtotal, removeFromCart, updateQuantity } = useCart();

  const [deleteTarget, setDeleteTarget] = useState<CartItem | null>(null);

  const shipping = 10.0;
  const total = subtotal + shipping;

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
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      {/* Header */}
      <View className="bg-background/90 flex-row items-center justify-between px-4 py-3">
        <TouchableOpacity
          onPress={() => {
            if (router.canGoBack()) {
              router.back();
            } else {
              router.push('/(tabs)/home' as any);
            }
          }}
          className="h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm">
          <Text className="text-xl text-dark">‹</Text>
        </TouchableOpacity>
        <Text className="text-lg font-bold text-dark">My Cart</Text>
        <View className="h-10 w-10" />
      </View>

      {cartItems.length === 0 ? (
        <View className="flex-1 items-center justify-center p-6">
          <View className="mb-4 h-24 w-24 items-center justify-center rounded-full bg-gray-100">
            <ShoppingBag size={40} color="#9CA3AF" />
          </View>
          <Text className="mb-2 text-xl font-bold text-dark">Your cart is empty</Text>
          <Text className="mb-6 text-center text-gray-500">
            Looks like you haven&#39;t added anything yet.
          </Text>
          <TouchableOpacity
            onPress={() => router.push('/(tabs)/home' as any)}
            className="rounded-xl bg-primary px-6 py-3 shadow-md"
            activeOpacity={0.8}>
            <Text className="font-bold text-white">Start Shopping</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
          <View className="gap-4">
            {/* Cart Items */}
            {cartItems.map((item) => (
              <View
                key={item.id}
                className="flex-row gap-4 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm">
                <View className="h-24 w-24 items-center justify-center rounded-xl bg-gray-50 p-2">
                  <Image
                    source={getImageSource(item.image_url)}
                    className="h-full w-full"
                    resizeMode="contain"
                  />
                </View>
                <View className="flex-1 justify-between py-1">
                  <Text className="text-sm font-bold leading-tight text-dark" numberOfLines={2}>
                    {item.name}
                  </Text>
                  <View className="mt-2 flex-row items-center justify-between">
                    {/* Giá = price * quantity */}
                    <Text className="font-extrabold text-primary">
                      ${(item.price * item.quantity).toFixed(2)}
                    </Text>
                    {/* Quantity controls */}
                    <View className="flex-row items-center gap-1 rounded-lg bg-gray-100 p-1">
                      <TouchableOpacity
                        onPress={() => handleDecrement(item)}
                        className="h-6 w-6 items-center justify-center rounded bg-white shadow-sm">
                        <Minus size={14} color="#1A1A2E" />
                      </TouchableOpacity>
                      <Text className="w-8 text-center text-sm font-bold text-dark">
                        {item.quantity}
                      </Text>
                      <TouchableOpacity
                        onPress={() => updateQuantity(item.id, 1)}
                        className="h-6 w-6 items-center justify-center rounded bg-primary shadow-sm">
                        <Plus size={14} color="white" />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
            ))}

            {/* Order Summary */}
            <View className="mt-2 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <Text className="mb-4 font-bold text-dark">Order Summary</Text>
              <View className="gap-3">
                <View className="flex-row justify-between">
                  <Text className="text-sm text-gray-500">Subtotal</Text>
                  <Text className="text-sm font-medium text-dark">${subtotal.toFixed(2)}</Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-sm text-gray-500">Shipping</Text>
                  <Text className="text-sm font-medium text-dark">${shipping.toFixed(2)}</Text>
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
              onPress={() => router.push('/checkout' as any)}
              activeOpacity={0.8}
              className="mb-4 w-full items-center rounded-2xl bg-dark py-4 shadow-lg">
              <Text className="text-lg font-bold text-white">Proceed to Checkout</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}

      {/* Modal xác nhận xoá sản phẩm */}
      <Modal
        visible={deleteTarget !== null}
        transparent
        animationType="fade"
        onRequestClose={cancelDelete}>
        <View className="flex-1 items-center justify-center bg-black/50 px-8">
          <View className="w-full rounded-2xl bg-white p-6 shadow-2xl">
            <Text className="mb-2 text-center text-lg font-bold text-dark">Delete product?</Text>
            <Text className="mb-6 text-center text-sm text-gray-500">
              Are yo want to remove{' '}
              <Text className="font-semibold text-dark">{deleteTarget?.name}</Text> from your cart?
            </Text>
            <View className="flex-row gap-3">
              <TouchableOpacity
                onPress={cancelDelete}
                className="flex-1 items-center rounded-xl border border-gray-200 py-3"
                activeOpacity={0.8}>
                <Text className="font-semibold text-gray-600">Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={confirmDelete}
                className="flex-1 items-center rounded-xl bg-coral py-3"
                activeOpacity={0.8}>
                <Text className="font-semibold text-white">Yes</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
