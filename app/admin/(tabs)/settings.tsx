import { View, Text, TouchableOpacity, ScrollView, Image } from "react-native";
import { useRouter } from "expo-router";
import {
    Store,
    CreditCard,
    Truck,
    Users,
    Bell,
    Shield,
    LogOut,
    ChevronRight,
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TopAppBar from "../../../components/TopAppBar";

export default function AdminSettingsScreen() {
    const router = useRouter();

    const menuItems = [
        {
            group: "Store Management",
            items: [
                { Icon: Store, label: "Store Details" },
                { Icon: CreditCard, label: "Payment Methods" },
                { Icon: Truck, label: "Shipping Zones" },
            ],
        },
        {
            group: "Team & Security",
            items: [
                { Icon: Users, label: "Staff Accounts" },
                { Icon: Shield, label: "Security" },
                { Icon: Bell, label: "Notifications" },
            ],
        },
    ];

    return (
        <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
            <TopAppBar title="Settings ⚙️" />

            <ScrollView
                className="flex-1 px-4 py-4"
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 96 }}
            >
                {/* Profile Summary */}
                <View className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex-row items-center gap-4 mb-6">
                    <View className="w-16 h-16 rounded-full p-0.5 bg-primary overflow-hidden">
                        <View className="w-full h-full bg-white rounded-full p-0.5 overflow-hidden">
                            <Image
                                source={{
                                    uri: "https://i.pravatar.cc/150?img=11",
                                }}
                                className="w-full h-full rounded-full"
                                resizeMode="cover"
                            />
                        </View>
                    </View>
                    <View className="flex-1">
                        <Text className="font-bold text-dark">Admin User</Text>
                        <Text className="text-sm text-gray-500">
                            admin@popidigicam.com
                        </Text>
                    </View>
                    <TouchableOpacity className="px-4 py-2 bg-gray-50 rounded-xl">
                        <Text className="text-dark text-sm font-bold">
                            Edit
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Settings Menu */}
                <View className="gap-6">
                    {menuItems.map((group, i) => (
                        <View key={i}>
                            <Text className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 px-2">
                                {group.group}
                            </Text>
                            <View className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                                {group.items.map((item, j) => (
                                    <TouchableOpacity
                                        key={j}
                                        className={`flex-row items-center px-4 py-4 ${
                                            j < group.items.length - 1
                                                ? "border-b border-gray-50"
                                                : ""
                                        }`}
                                        activeOpacity={0.7}
                                    >
                                        <View className="w-10 h-10 bg-gray-50 rounded-xl items-center justify-center mr-4">
                                            <item.Icon
                                                size={20}
                                                color="#374151"
                                            />
                                        </View>
                                        <Text className="font-bold text-dark text-sm flex-1">
                                            {item.label}
                                        </Text>
                                        <ChevronRight
                                            size={20}
                                            color="#D1D5DB"
                                        />
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    ))}
                </View>

                {/* Logout */}
                <View className="mt-8 mb-6">
                    <TouchableOpacity
                        onPress={() => router.replace("/(onboarding)/login" as any)}
                        activeOpacity={0.8}
                        className="w-full py-4 bg-red-50 border border-red-100 rounded-2xl flex-row items-center justify-center gap-2"
                    >
                        <LogOut size={20} color="#EF4444" />
                        <Text className="text-red-500 font-bold text-lg">
                            Log Out
                        </Text>
                    </TouchableOpacity>
                    <Text className="text-center text-xs text-gray-400 mt-4 font-medium">
                        PopiDigicam Admin v1.0.0
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
