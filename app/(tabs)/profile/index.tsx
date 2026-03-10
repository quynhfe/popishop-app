import { View, Text, TouchableOpacity, Image, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import {
    Package,
    Heart,
    CreditCard,
    MapPin,
    Settings,
    HelpCircle,
    LogOut,
    ChevronRight,
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LucideIcon } from "lucide-react-native";
import { useAuth } from "../../../contexts/AuthContext";

// Pattern từ step.md 3.12: dùng IconComponent thay vì JSX element trực tiếp trong array
interface MenuItem {
    IconComponent: LucideIcon;
    label: string;
    path: string;
}

const menuItems: MenuItem[] = [
    { IconComponent: Package, label: "My Orders", path: "/(tabs)/orders" },
    { IconComponent: Heart, label: "Wishlist", path: "/wishlist" },
    { IconComponent: CreditCard, label: "Payment Methods", path: "#" },
    { IconComponent: MapPin, label: "Shipping Addresses", path: "#" },
    { IconComponent: Settings, label: "Settings", path: "#" },
    { IconComponent: HelpCircle, label: "Help Center", path: "#" },
];

export default function ProfileScreen() {
    const router = useRouter();
    const { user, logout } = useAuth();

    const handleNavigation = (path: string) => {
        if (path === "#") return;
        router.push(path as any);
    };

    return (
        <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
            {/* Header */}
            <View className="flex-row items-center justify-between px-4 py-3 bg-background/90">
                <View className="w-10 h-10" />
                <Text className="text-lg font-bold text-dark">Profile</Text>
                <View className="w-10 h-10" />
            </View>

            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                {/* User Info */}
                <View className="px-6 py-6 items-center">
                    <View className="relative mb-4">
                        <Image
                            source={{
                                uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOzmzf64Qda9V29eEdqRIl9Mpg3ipez_SPLZDCvVjPxkd9oIAQqY5qwaB2KkbBG8FJ0GtT9iW7QYaS7GdPwkLOV7i-x8-WlITN2mUSTTAcGsoI31Zi8Pir46VsXjswHbblJw0UhskukAee4dspzIV-wNjGgA3cWU7BTzKfGfk5nBaQ44213KrydcrBFNkEfuQRx_ip2BmV7IKEayBVsGWjUrtv4JgaTnpi9NetvTQvQeYj9eGRCPsxUrskXUynX0mlaJ_X692Z3Ws",
                            }}
                            className="w-24 h-24 rounded-full border-4 border-white shadow-md"
                            resizeMode="cover"
                        />
                        <TouchableOpacity className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full items-center justify-center border-2 border-white shadow-sm">
                            <Settings size={14} color="white" />
                        </TouchableOpacity>
                    </View>
                    <Text className="text-xl font-bold text-dark mb-1">{user?.name ?? "Guest"}</Text>
                    <Text className="text-sm text-gray-500 mb-4">{user?.email ?? ""}</Text>
                    <TouchableOpacity
                        onPress={() => router.push("/edit-profile" as any)}
                        className="px-6 py-2 bg-white border border-gray-200 rounded-full shadow-sm"
                    >
                        <Text className="text-sm font-bold text-dark">Edit Profile</Text>
                    </TouchableOpacity>
                </View>

                {/* Menu Items */}
                <View className="px-4 pb-4 gap-2">
                    {menuItems.map((item) => (
                        <TouchableOpacity
                            key={item.label}
                            onPress={() => handleNavigation(item.path)}
                            className="w-full flex-row items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-gray-100"
                            activeOpacity={0.7}
                        >
                            <View className="flex-row items-center gap-4">
                                <View className="w-10 h-10 rounded-full bg-gray-50 items-center justify-center">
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
                            router.replace("/(onboarding)/login");
                        }}
                        className="w-full flex-row items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-gray-100 mt-2"
                        activeOpacity={0.7}
                    >
                        <View className="flex-row items-center gap-4">
                            <View className="w-10 h-10 rounded-full bg-red-50 items-center justify-center">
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
