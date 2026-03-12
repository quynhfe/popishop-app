import { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CreditCard, Plus, X } from 'lucide-react-native';
import { useFocusEffect } from 'expo-router';
import TopAppBar from '~/components/TopAppBar';
import {
  getPaymentMethods,
  addPaymentMethod,
  DBPaymentMethod,
} from '~/services/db/paymentRepository';
import { useAuth } from '~/contexts/AuthContext';
import { useToast } from '~/contexts/ToastContext';

export default function PaymentMethodsScreen() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [payments, setPayments] = useState<DBPaymentMethod[]>([]);
  const [isAddModalVisible, setAddModalVisible] = useState(false);

  const [label, setLabel] = useState('');
  const [cardNumber, setCardNumber] = useState('');

  const loadPayments = useCallback(() => {
    if (user) {
      setPayments(getPaymentMethods(user.id));
    }
  }, [user]);

  useFocusEffect(loadPayments);

  const handleSavePayment = () => {
    if (!label.trim() || !cardNumber.trim()) {
      showToast({ message: 'Please fill all fields', type: 'warning' });
      return;
    }
    if (user) {
      const maskedCard = `**** **** **** ${cardNumber.slice(-4)}`;
      addPaymentMethod(user.id, label, maskedCard, 'card', payments.length === 0);
      showToast({ message: 'Payment method saved!', type: 'success' });
      Keyboard.dismiss();
      setAddModalVisible(false);
      setLabel('');
      setCardNumber('');
      loadPayments();
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <TopAppBar title="Payment Methods" showBack={true} />

      <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
        {payments.length === 0 ? (
          <Text className="mb-4 mt-10 text-center text-gray-500">No payment methods saved.</Text>
        ) : (
          payments.map((pay) => (
            <View
              key={pay.id}
              className="mb-4 flex-row items-center gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <View className="bg-green-50 h-12 w-12 shrink-0 items-center justify-center rounded-full">
                <CreditCard size={24} color="#16A34A" />
              </View>
              <View className="flex-1">
                <View className="mb-1 flex-row items-center gap-2">
                  <Text className="text-sm font-bold text-dark">{pay.label}</Text>
                  {pay.is_default === 1 && (
                    <View className="bg-primary/10 rounded px-2 py-0.5 text-[10px]">
                      <Text className="text-[10px] font-bold text-primary">Default</Text>
                    </View>
                  )}
                </View>
                <Text className="text-xs leading-relaxed text-gray-500">{pay.detail}</Text>
              </View>
            </View>
          ))
        )}

        <TouchableOpacity
          onPress={() => setAddModalVisible(true)}
          className="mt-2 w-full flex-row items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-gray-300 py-4">
          <Plus size={20} color="#6B7280" />
          <Text className="font-bold text-gray-600">Add Payment Method</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal visible={isAddModalVisible} animationType="slide" transparent>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}>
          <View className="flex-1 justify-end">
            <Pressable
              style={StyleSheet.absoluteFillObject}
              className="bg-black/40"
              onPress={() => {
                Keyboard.dismiss();
                setAddModalVisible(false);
              }}
            />

            <View className="z-10 h-[75%] rounded-t-3xl bg-white p-6">
              <View className="mb-6 flex-row items-center justify-between">
                <Text className="text-xl font-bold text-dark">Add Card</Text>
                <TouchableOpacity
                  onPress={() => {
                    Keyboard.dismiss();
                    setAddModalVisible(false);
                  }}>
                  <X size={24} color="#1A1A2E" />
                </TouchableOpacity>
              </View>

              <ScrollView
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 40 }}>
                <View className="gap-4">
                  <View>
                    <Text className="mb-2 text-sm font-bold text-dark">
                      Card Name (e.g. Visa, Master)
                    </Text>
                    <TextInput
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-dark"
                      placeholder="Visa"
                      value={label}
                      onChangeText={setLabel}
                    />
                  </View>
                  <View>
                    <Text className="mb-2 text-sm font-bold text-dark">Card Number</Text>
                    <TextInput
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-dark"
                      placeholder="1234 5678 9101 1121"
                      keyboardType="numeric"
                      value={cardNumber}
                      onChangeText={setCardNumber}
                      maxLength={16}
                    />
                  </View>
                </View>

                <TouchableOpacity
                  onPress={handleSavePayment}
                  className="mt-8 w-full items-center rounded-2xl bg-dark py-4 shadow-lg">
                  <Text className="text-lg font-bold text-white">Save Card</Text>
                </TouchableOpacity>
              </ScrollView>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}
