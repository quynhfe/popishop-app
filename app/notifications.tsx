import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { Bell, ShoppingBag, Tag } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TopAppBar from "../components/TopAppBar";
import { MOCK_NOTIFICATIONS } from "../data/mockData";

const typeIconMap: Record<string, { IconComponent: typeof Bell; color: string; bg: string }> = {
    order: { IconComponent: ShoppingBag, color: "#3B82F6", bg: "bg-blue-100" },
    promo: { IconComponent: Tag, color: "#FF6B6B", bg: "bg-red-100" },
};

export default function NotificationsScreen() {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-background">
            <TopAppBar title="Notifications" showBack={true} />

            <ScrollView className="flex-1 px-4 py-2" showsVerticalScrollIndicator={false}>
                {MOCK_NOTIFICATIONS.map((notif, index) => {
                    const iconInfo = typeIconMap[notif.type] ?? typeIconMap["order"];
                    const IconComp = iconInfo.IconComponent;

                    return (
                        <View key={notif.id}>
                            <TouchableOpacity
                                className={`flex-row gap-4 p-4 rounded-2xl mb-2 ${notif.read ? "bg-white" : "bg-primary/5"}`}
                                activeOpacity={0.7}
                            >
                                <View
                                    className={`w-12 h-12 rounded-full ${iconInfo.bg} items-center justify-center shrink-0`}
                                >
                                    <IconComp size={22} color={iconInfo.color} />
                                </View>
                                <View className="flex-1">
                                    <View className="flex-row items-center justify-between mb-1">
                                        <Text className="font-bold text-dark text-sm" numberOfLines={1}>
                                            {notif.title}
                                        </Text>
                                        {!notif.read && (
                                            <View className="w-2 h-2 bg-primary rounded-full" />
                                        )}
                                    </View>
                                    <Text className="text-gray-500 text-xs mb-1" numberOfLines={2}>
                                        {notif.body}
                                    </Text>
                                    <Text className="text-xs text-gray-400">{notif.time}</Text>
                                </View>
                            </TouchableOpacity>
                        </View>
                    );
                })}
            </ScrollView>
        </SafeAreaView>
    );
}
