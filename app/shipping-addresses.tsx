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
import { MapPin, Plus, X } from 'lucide-react-native';
import { useFocusEffect } from 'expo-router';
import TopAppBar from '~/components/TopAppBar';
import { getAddresses, addAddress, DBAddress } from '~/services/db/addressRepository';
import { useAuth } from '~/contexts/AuthContext';
import { useToast } from '~/contexts/ToastContext';

export default function ShippingAddressesScreen() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [addresses, setAddresses] = useState<DBAddress[]>([]);
  const [isAddModalVisible, setAddModalVisible] = useState(false);

  const [label, setLabel] = useState('');
  const [detail, setDetail] = useState('');

  const loadAddresses = useCallback(() => {
    if (user) {
      setAddresses(getAddresses(user.id));
    }
  }, [user]);

  useFocusEffect(loadAddresses);

  const handleSaveAddress = () => {
    if (!label.trim() || !detail.trim()) {
      showToast({ message: 'Please fill all fields', type: 'warning' });
      return;
    }
    if (user) {
      addAddress(user.id, label, detail, addresses.length === 0);
      showToast({ message: 'Address saved successfully!', type: 'success' });
      Keyboard.dismiss();
      setAddModalVisible(false);
      setLabel('');
      setDetail('');
      loadAddresses();
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <TopAppBar title="Shipping Addresses" showBack={true} />

      <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
        {addresses.length === 0 ? (
          <Text className="mb-4 mt-10 text-center text-gray-500">You have no saved addresses.</Text>
        ) : (
          addresses.map((addr) => (
            <View
              key={addr.id}
              className="mb-4 flex-row items-center gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <View className="h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-50">
                <MapPin size={24} color="#3B82F6" />
              </View>
              <View className="flex-1">
                <View className="mb-1 flex-row items-center gap-2">
                  <Text className="text-sm font-bold text-dark">{addr.label}</Text>
                  {addr.is_default === 1 && (
                    <View className="bg-primary/10 rounded px-2 py-0.5 text-[10px]">
                      <Text className="text-[10px] font-bold text-primary">Default</Text>
                    </View>
                  )}
                </View>
                <Text className="text-xs leading-relaxed text-gray-500">{addr.detail}</Text>
              </View>
            </View>
          ))
        )}

        <TouchableOpacity
          onPress={() => setAddModalVisible(true)}
          className="mt-2 w-full flex-row items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-gray-300 py-4">
          <Plus size={20} color="#6B7280" />
          <Text className="font-bold text-gray-600">Add New Address</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Add Address Modal with Keyboard Handling */}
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
                <Text className="text-xl font-bold text-dark">Add Address</Text>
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
                      Label (e.g. Home, Office)
                    </Text>
                    <TextInput
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-dark"
                      placeholder="Home"
                      value={label}
                      onChangeText={setLabel}
                    />
                  </View>
                  <View>
                    <Text className="mb-2 text-sm font-bold text-dark">Full Address</Text>
                    <TextInput
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-dark"
                      placeholder="123 Street Name, City"
                      multiline
                      numberOfLines={3}
                      style={{ textAlignVertical: 'top', minHeight: 100 }}
                      value={detail}
                      onChangeText={setDetail}
                    />
                  </View>
                </View>

                <TouchableOpacity
                  onPress={handleSaveAddress}
                  className="mt-8 w-full items-center rounded-2xl bg-dark py-4 shadow-lg">
                  <Text className="text-lg font-bold text-white">Save Address</Text>
                </TouchableOpacity>
              </ScrollView>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}
