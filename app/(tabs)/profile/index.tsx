import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Package,
  Heart,
  CreditCard,
  MapPin,
  Settings,
  HelpCircle,
  LogOut,
  ChevronRight,
  LucideIcon,
} from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../../contexts/AuthContext';

interface MenuItem {
  IconComponent: LucideIcon;
  label: string;
  path: string;
}

const menuItems: MenuItem[] = [
  { IconComponent: Package, label: 'My Orders', path: '/(tabs)/orders' },
  { IconComponent: Heart, label: 'Wishlist', path: '/wishlist' },
  { IconComponent: CreditCard, label: 'Payment Methods', path: '/payment-methods' },
  { IconComponent: MapPin, label: 'Shipping Addresses', path: '/shipping-address' },
  { IconComponent: Settings, label: 'Settings', path: '#' },
  { IconComponent: HelpCircle, label: 'Help Center', path: '#' },
];

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleNavigation = (path: string) => {
    if (path === '#') return;
    router.push(path as any);
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      {/* Header */}
      <View className="bg-background/90 flex-row items-center justify-between px-4 py-3">
        <View className="h-10 w-10" />
        <Text className="text-lg font-bold text-dark">Profile</Text>
        <View className="h-10 w-10" />
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* User Info */}
        <View className="items-center px-6 py-6">
          <View className="relative mb-4">
            <Image
              source={{
                uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOzmzf64Qda9V29eEdqRIl9Mpg3ipez_SPLZDCvVjPxkd9oIAQqY5qwaB2KkbBG8FJ0GtT9iW7QYaS7GdPwkLOV7i-x8-WlITN2mUSTTAcGsoI31Zi8Pir46VsXjswHbblJw0UhskukAee4dspzIV-wNjGgA3cWU7BTzKfGfk5nBaQ44213KrydcrBFNkEfuQRx_ip2BmV7IKEayBVsGWjUrtv4JgaTnpi9NetvTQvQeYj9eGRCPsxUrskXUynX0mlaJ_X692Z3Ws',
              }}
              className="h-24 w-24 rounded-full border-4 border-white shadow-md"
              resizeMode="cover"
            />
            <TouchableOpacity className="absolute bottom-0 right-0 h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-primary shadow-sm">
              <Settings size={14} color="white" />
            </TouchableOpacity>
          </View>
          <Text className="mb-1 text-xl font-bold text-dark">{user?.name ?? 'Guest'}</Text>
          <Text className="mb-4 text-sm text-gray-500">{user?.email ?? ''}</Text>
          <TouchableOpacity
            onPress={() => router.push('/edit-profile' as any)}
            className="rounded-full border border-gray-200 bg-white px-6 py-2 shadow-sm">
            <Text className="text-sm font-bold text-dark">Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Menu Items */}
        <View className="gap-2 px-4 pb-4">
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.label}
              onPress={() => handleNavigation(item.path)}
              className="w-full flex-row items-center justify-between rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
              activeOpacity={0.7}>
              <View className="flex-row items-center gap-4">
                <View className="h-10 w-10 items-center justify-center rounded-full bg-gray-50">
                  <item.IconComponent size={20} color="#3B82F6" />
                </View>
                <Text className="font-bold text-dark">{item.label}</Text>
              </View>
              <ChevronRight size={20} color="#9CA3AF" />
            </TouchableOpacity>
          ))}

          {/* Log Out */}
          <TouchableOpacity
            onPress={async () => {
              await logout();
              router.replace('/(onboarding)/login');
            }}
            className="mt-2 w-full flex-row items-center justify-between rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
            activeOpacity={0.7}>
            <View className="flex-row items-center gap-4">
              <View className="h-10 w-10 items-center justify-center rounded-full bg-red-50">
                <LogOut size={20} color="#FF6B6B" />
              </View>
              <Text className="font-bold text-coral">Log Out</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
