import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { CheckCircle2 } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function OrderSuccessScreen() {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="flex-1 items-center justify-center p-6">
                <View className="w-24 h-24 bg-green-100 rounded-full items-center justify-center mb-8">
                    <CheckCircle2 size={48} color="#22C55E" />
                </View>

                <Text className="text-3xl font-extrabold text-dark mb-4 text-center">
                    Order Placed{"\n"}Successfully!
                </Text>
                <Text className="text-gray-500 text-lg mb-12 px-4 text-center">
                    Your order has been placed and is being processed. You will receive an email
                    confirmation shortly.
                </Text>

                <View className="w-full gap-4 mt-auto">
                    <TouchableOpacity
                        onPress={() => router.push("/(tabs)/orders" as any)}
                        activeOpacity={0.8}
                        className="w-full bg-primary py-4 rounded-2xl items-center shadow-lg"
                    >
                        <Text className="text-white font-bold text-lg">Track Order</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => router.replace("/(tabs)/home" as any)}
                        activeOpacity={0.8}
                        className="w-full bg-white py-4 rounded-2xl items-center shadow-sm border border-gray-200"
                    >
                        <Text className="text-dark font-bold text-lg">Continue Shopping</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}
