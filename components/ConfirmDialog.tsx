import React from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';

interface ConfirmDialogProps {
  visible: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  visible,
  title,
  message,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View className="flex-1 items-center justify-center bg-black/50 px-8">
        <View className="w-full rounded-3xl bg-white p-6 shadow-2xl">
          <Text className="mb-2 text-center text-xl font-bold text-dark">{title}</Text>
          <Text className="mb-6 text-center text-sm text-gray-500">{message}</Text>
          <View className="flex-row gap-3">
            <TouchableOpacity
              onPress={onCancel}
              className="flex-1 items-center rounded-xl border border-gray-200 py-3"
              activeOpacity={0.8}>
              <Text className="font-semibold text-gray-600">Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={onConfirm}
              className="flex-1 items-center rounded-xl bg-coral py-3"
              activeOpacity={0.8}>
              <Text className="font-semibold text-white">Remove</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
