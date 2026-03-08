import { View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LandingPage() {
    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="flex-1 items-center justify-center px-6">
                {/* Logo / Brand */}
                <View className="mb-8 items-center">
                    <View className="w-20 h-20 rounded-2xl bg-primary items-center justify-center mb-4">
                        <Text className="text-[36px] text-primary-foreground">🛍️</Text>
                    </View>
                    <Text className="text-h2 text-center">PopiShop</Text>
                    <Text className="text-md text-subheading text-center mt-2">
                        Discover amazing products, curated just for you.
                    </Text>
                </View>

                {/* CTA Buttons */}
                <View className="w-full gap-3">
                    <TouchableOpacity
                        className="w-full bg-primary py-4 rounded-xl items-center"
                        activeOpacity={0.8}
                    >
                        <Text className="text-primary-foreground font-bold text-label-lg">
                            Get Started
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        className="w-full border border-border py-4 rounded-xl items-center"
                        activeOpacity={0.8}
                    >
                        <Text className="text-heading font-bold text-label-lg">
                            Sign In
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Footer text */}
                <Text className="text-label-sm text-subheading mt-8 text-center">
                    By continuing, you agree to our Terms of Service
                </Text>
            </View>
        </SafeAreaView>
    );
}
