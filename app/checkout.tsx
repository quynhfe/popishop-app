// app/checkout.tsx
import { useCallback, useState } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { MapPin, CreditCard, ChevronRight } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import TopAppBar from '../components/TopAppBar';
import { useCart } from '~/contexts/CartContext';
import { useToast } from '~/contexts/ToastContext';
import { getImageSource } from '~/utils/image';
import BottomSheetPicker from '~/components/BottomSheetPicker';
import { DBAddress, getAddresses } from '~/services/db/addressRepository';
import { DBPaymentMethod, getPaymentMethods } from '~/services/db/paymentRepository';
import { createOrder } from '~/services/db/orderRepository'; // Import hàm tạo order
import { useAuth } from '~/contexts/AuthContext';

export default function CheckoutScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const { cartItems, subtotal, clearCart } = useCart();
  const { showToast } = useToast();

  const [addresses, setAddresses] = useState<DBAddress[]>([]);
  const [payments, setPayments] = useState<DBPaymentMethod[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [selectedPaymentId, setSelectedPaymentId] = useState<string | null>(null);

  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  useFocusEffect(
    useCallback(() => {
      if (user) {
        const dbAddresses = getAddresses(user.id);
        const dbPayments = getPaymentMethods(user.id);

        setAddresses(dbAddresses);
        setPayments(dbPayments);

        if (!selectedAddressId && dbAddresses.length > 0) {
          setSelectedAddressId(dbAddresses[0].id.toString());
        }
        if (!selectedPaymentId && dbPayments.length > 0) {
          setSelectedPaymentId(dbPayments[0].id.toString());
        }
      }
    }, [user])
  );

  const tax = subtotal * 0.08;
  const shipping = cartItems.length > 0 ? 10.0 : 0; // Đừng tính shipping nếu giỏ hàng rỗng
  const total = subtotal + tax + shipping;

  const handleAddressPress = () => {
    if (addresses.length === 0) {
      router.push('/shipping-addresses' as any);
    } else {
      setShowAddressModal(true);
    }
  };

  const handlePaymentPress = () => {
    if (payments.length === 0) {
      router.push('/payment-methods' as any);
    } else {
      setShowPaymentModal(true);
    }
  };

  const selectedAddress = addresses.find((a) => a.id.toString() === selectedAddressId);
  const selectedPayment = payments.find((p) => p.id.toString() === selectedPaymentId);

  const handlePlaceOrder = () => {
    if (!selectedAddress) {
      showToast({ message: 'Please select a shipping address', type: 'warning' });
      return;
    }
    if (!selectedPayment) {
      showToast({ message: 'Please select a payment method', type: 'warning' });
      return;
    }
    if (!user) {
      showToast({ message: 'Please log in to place an order', type: 'error' });
      return;
    }

    try {
      const orderItemsForDb = cartItems.map((item) => ({
        product_id: parseInt(item.id),
        quantity: item.quantity,
        price: item.price,
      }));

      const orderId = createOrder({
        user_id: user.id,
        subtotal: subtotal,
        shipping: shipping,
        tax: tax,
        total: total,
        address: selectedAddress.detail,
        payment_method: selectedPayment.label,
        items: orderItemsForDb,
      });

      showToast({ message: 'Order Placed Successfully! 🎉', type: 'success' });
      clearCart();
      router.push('/order-success');
    } catch (error) {
      console.error('Lỗi khi lưu order:', error);
      showToast({ message: 'Failed to place order. Please try again.', type: 'error' });
    }
  };

  const mappedAddresses = addresses.map((a) => ({
    id: a.id.toString(),
    label: a.label,
    detail: a.detail,
    iconType: 'address' as const,
  }));

  const mappedPayments = payments.map((p) => ({
    id: p.id.toString(),
    label: p.label,
    detail: p.detail,
    iconType: (p.icon === 'apple' || p.icon === 'card' || p.icon === 'paypal'
      ? p.icon
      : 'card') as any,
  }));

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <TopAppBar title="Checkout" showBack={true} />

      <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
        <View className="gap-6 pb-28">
          {/* Shipping Address */}
          <View>
            <Text className="mb-3 text-base font-bold text-dark">Shipping Address</Text>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={handleAddressPress}
              className="w-full flex-row items-center gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <View className="h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-50">
                <MapPin size={24} color="#3B82F6" />
              </View>
              <View className="flex-1">
                {selectedAddress ? (
                  <>
                    <Text className="mb-1 text-sm font-bold text-dark">
                      {selectedAddress.label}
                    </Text>
                    <Text className="text-xs leading-relaxed text-gray-500">
                      {selectedAddress.detail}
                    </Text>
                  </>
                ) : (
                  <Text className="font-bold text-gray-500">Tap to add address</Text>
                )}
              </View>
              <ChevronRight size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          {/* Payment Method */}
          <View>
            <Text className="mb-3 text-base font-bold text-dark">Payment Method</Text>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={handlePaymentPress}
              className="w-full flex-row items-center gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <View className="bg-green-50 h-12 w-12 shrink-0 items-center justify-center rounded-full">
                <CreditCard size={24} color="#16A34A" />
              </View>
              <View className="flex-1">
                {selectedPayment ? (
                  <>
                    <Text className="mb-1 text-sm font-bold text-dark">
                      {selectedPayment.label}
                    </Text>
                    <Text className="text-xs text-gray-500">{selectedPayment.detail}</Text>
                  </>
                ) : (
                  <Text className="font-bold text-gray-500">Tap to add payment</Text>
                )}
              </View>
              <ChevronRight size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          {/* Order Items Summary */}
          <View>
            <Text className="mb-3 text-base font-bold text-dark">
              Order Items ({cartItems.length})
            </Text>
            <View className="gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              {cartItems.map((item) => (
                <View key={item.id} className="flex-row gap-4">
                  <View className="h-16 w-16 items-center justify-center rounded-xl bg-gray-50 p-2">
                    <Image
                      source={getImageSource(item.image_url)}
                      className="h-full w-full"
                      resizeMode="contain"
                    />
                  </View>
                  <View className="flex-1 justify-center">
                    <Text className="text-sm font-bold text-dark" numberOfLines={1}>
                      {item.name}
                    </Text>
                    <View className="mt-1 flex-row items-center justify-between">
                      <Text className="text-xs text-gray-500">Qty: {item.quantity}</Text>
                      <Text className="font-bold text-primary">
                        ${(item.price * item.quantity).toFixed(2)}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* Order Summary */}
          <View className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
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
              <View className="flex-row justify-between">
                <Text className="text-sm text-gray-500">Tax (8%)</Text>
                <Text className="text-sm font-medium text-dark">${tax.toFixed(2)}</Text>
              </View>
              <View className="my-2 h-px bg-gray-100" />
              <View className="flex-row justify-between">
                <Text className="text-lg font-bold text-dark">Total</Text>
                <Text className="text-lg font-bold text-primary">${total.toFixed(2)}</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View className="absolute bottom-0 left-0 right-0 rounded-t-3xl bg-white p-4 shadow-[0_-10px_20px_rgba(0,0,0,0.05)]">
        <TouchableOpacity
          onPress={handlePlaceOrder}
          activeOpacity={0.8}
          className={`w-full flex-row items-center justify-center gap-2 rounded-2xl py-4 shadow-lg ${cartItems.length === 0 ? 'bg-gray-400' : 'bg-dark'}`}
          disabled={cartItems.length === 0}>
          <Text className="text-lg font-bold text-white">Place Order - ${total.toFixed(2)}</Text>
          <ChevronRight size={20} color="white" />
        </TouchableOpacity>
      </View>

      {/* Modals */}
      <BottomSheetPicker
        visible={showAddressModal}
        title="Select Address"
        items={mappedAddresses}
        selectedId={selectedAddressId}
        onSelect={setSelectedAddressId}
        onClose={() => setShowAddressModal(false)}
        onAddPress={() => {
          setShowAddressModal(false);
          router.push('/shipping-addresses' as any);
        }}
        addLabel="Add New Address"
      />

      <BottomSheetPicker
        visible={showPaymentModal}
        title="Select Payment"
        items={mappedPayments}
        selectedId={selectedPaymentId}
        onSelect={setSelectedPaymentId}
        onClose={() => setShowPaymentModal(false)}
        onAddPress={() => {
          setShowPaymentModal(false);
          router.push('/payment-methods' as any);
        }}
        addLabel="Add Payment Method"
      />
    </SafeAreaView>
  );
}
