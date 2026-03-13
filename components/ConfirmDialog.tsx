import { Modal, View, Text, TouchableOpacity, TouchableWithoutFeedback } from 'react-native';

interface ConfirmDialogProps {
  visible: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  visible,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <TouchableWithoutFeedback onPress={onCancel}>
        <View className="flex-1 items-center justify-center bg-black/50 px-4">
          <TouchableWithoutFeedback>
            <View className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-xl">
              <Text className="mb-2 text-xl font-bold text-dark">{title}</Text>
              <Text className="mb-6 leading-5 text-gray-500">{message}</Text>
              <View className="flex-row gap-3">
                <TouchableOpacity
                  onPress={onCancel}
                  className="flex-1 items-center rounded-xl bg-gray-100 py-3.5">
                  <Text className="font-bold text-gray-700">{cancelText}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={onConfirm}
                  className="flex-1 items-center rounded-xl bg-primary py-3.5">
                  <Text className="font-bold text-white">{confirmText}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}
