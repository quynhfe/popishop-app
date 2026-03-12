import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Bell, MoreVertical } from 'lucide-react-native';
import { clsx } from 'clsx';

interface TopAppBarProps {
  title?: string;
  showBack?: boolean;
  showNotification?: boolean;
  showMore?: boolean;
  transparent?: boolean;
  onBack?: () => void;
  rightAction?: React.ReactNode;
}

export default function TopAppBar({
  title,
  showBack = false,
  showNotification = false,
  showMore = false,
  transparent = false,
  onBack,
  rightAction,
}: TopAppBarProps) {
  const router = useRouter();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      if (router.canGoBack()) {
        router.back();
      } else {
        router.push('/(tabs)/home' as any);
      }
    }
  };

  return (
    <View
      className={clsx(
        'z-10 flex-row items-center justify-between p-4',
        transparent ? 'bg-transparent' : 'border-b border-gray-100 bg-white/90'
      )}>
      <View className="w-12 flex-row items-center">
        {showBack && (
          <TouchableOpacity
            onPress={handleBack}
            className="h-10 w-10 items-center justify-center rounded-full">
            <ArrowLeft size={24} color="#111" />
          </TouchableOpacity>
        )}
      </View>

      <Text className="flex-1 text-center text-lg font-bold" numberOfLines={1}>
        {title}
      </Text>

      <View className="w-12 flex-row items-center justify-end gap-2">
        {rightAction}
        {showNotification && (
          <TouchableOpacity className="relative h-10 w-10 items-center justify-center rounded-full">
            <Bell size={24} color="#374151" />
            <View className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-coral" />
          </TouchableOpacity>
        )}
        {showMore && (
          <TouchableOpacity className="h-10 w-10 items-center justify-center rounded-full">
            <MoreVertical size={24} color="#374151" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
