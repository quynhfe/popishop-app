import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Pressable,
  StyleSheet,
  ScrollView,
  Keyboard,
} from 'react-native';
import { Check, Plus, MapPin, CreditCard } from 'lucide-react-native';

interface PickerItem {
  id: string;
  label: string;
  detail: string;
  iconType?: 'address' | 'apple' | 'card' | 'paypal';
}

interface BottomSheetPickerProps {
  visible: boolean;
  title: string;
  items: PickerItem[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onClose: () => void;
  onAddPress: () => void;
  addLabel: string;
}

export default function BottomSheetPicker({
  visible,
  title,
  items,
  selectedId,
  onSelect,
  onClose,
  onAddPress,
  addLabel,
}: BottomSheetPickerProps) {
  const renderIcon = (type?: string) => {
    switch (type) {
      case 'address':
        return <MapPin size={24} color="#3B82F6" />;
      case 'apple':
        return <CreditCard size={24} color="#16A34A" />;
      case 'card':
        return <CreditCard size={24} color="#F59E0B" />;
      default:
        return <MapPin size={24} color="#9CA3AF" />;
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View className="flex-1 justify-end">
        <Pressable
          style={StyleSheet.absoluteFillObject}
          className="bg-black/40"
          onPress={() => {
            Keyboard.dismiss();
            onClose();
          }}
        />

        <View className="z-10 max-h-[80%] rounded-t-[28px] bg-[#F5F3EE] pb-8 shadow-2xl">
          <View className="flex h-8 w-full items-center justify-center">
            <View className="h-1.5 w-12 rounded-full bg-gray-300" />
          </View>

          <View className="px-6 pb-4">
            <Text className="mb-6 text-2xl font-extrabold text-dark">{title}</Text>

            <ScrollView
              showsVerticalScrollIndicator={false}
              className="mb-4 max-h-[60%]"
              keyboardShouldPersistTaps="handled">
              {items.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => {
                    Keyboard.dismiss();
                    onSelect(item.id);
                    onClose();
                  }}
                  className={`mb-3 flex-row items-center gap-4 rounded-2xl border p-4 shadow-sm ${
                    selectedId === item.id
                      ? 'bg-primary/5 border-primary'
                      : 'border-gray-100 bg-white'
                  }`}>
                  <View
                    className={`h-12 w-12 items-center justify-center rounded-full ${selectedId === item.id ? 'bg-primary/10' : 'bg-gray-50'}`}>
                    {renderIcon(item.iconType)}
                  </View>
                  <View className="flex-1">
                    <Text className="mb-1 text-sm font-bold text-dark">{item.label}</Text>
                    <Text className="text-xs leading-relaxed text-gray-500">{item.detail}</Text>
                  </View>
                  <View
                    className={`h-6 w-6 items-center justify-center rounded-full border-2 ${selectedId === item.id ? 'border-primary bg-primary' : 'border-gray-300 bg-white'}`}>
                    {selectedId === item.id && <Check size={14} color="white" />}
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <TouchableOpacity
              onPress={() => {
                Keyboard.dismiss();
                onClose();
                onAddPress();
              }}
              className="mb-4 w-full flex-row items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-gray-300 bg-white/50 py-4">
              <Plus size={20} color="#6B7280" />
              <Text className="font-bold text-gray-600">{addLabel}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
