import { useEffect } from "react";
import { View, Text } from "react-native";
import { useRouter } from "expo-router";
import { Camera } from "lucide-react-native";
import Animated, {
    useSharedValue,
    withTiming,
    useAnimatedStyle,
    withSequence,
    withDelay,
} from "react-native-reanimated";

export default function SplashScreen() {
    const router = useRouter();
    const opacity = useSharedValue(0);
    const scale = useSharedValue(0.8);
    const barWidth = useSharedValue(0);

    const animStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
        transform: [{ scale: scale.value }],
    }));

    const barStyle = useAnimatedStyle(() => ({
        width: `${barWidth.value}%` as any,
    }));

    useEffect(() => {
        opacity.value = withTiming(1, { duration: 800 });
        scale.value = withTiming(1, { duration: 800 });
        barWidth.value = withTiming(100, { duration: 2000 });

        const timer = setTimeout(() => {
            router.replace("/(onboarding)/onboarding");
        }, 2200);
        return () => clearTimeout(timer);
    }, []);

    return (
        <View className="flex-1 items-center justify-center bg-background">
            {/* Decorative blurs — solid colors in RN (no CSS blur) */}
            <View className="absolute top-12 left-8 w-16 h-16 bg-pink/20 rounded-full" />
            <View className="absolute bottom-32 right-12 w-24 h-24 bg-primary/20 rounded-full" />
            <View className="absolute top-1/3 right-8 w-12 h-12 bg-coral/20 rounded-lg" />
            <View className="absolute bottom-1/4 left-10 w-10 h-10 bg-green/20 rounded-full" />

            {/* Main Content */}
            <Animated.View style={animStyle} className="items-center gap-6 z-10">
                <View className="w-48 h-48 bg-white rounded-full shadow-2xl items-center justify-center border-4 border-primary">
                    <Camera size={64} color="#3B82F6" />
                </View>

                <View className="items-center gap-3">
                    <Text className="text-5xl font-extrabold tracking-tight">
                        <Text className="text-primary">P</Text>
                        <Text className="text-coral">o</Text>
                        <Text className="text-green">p</Text>
                        <Text className="text-dark">iDigicam</Text>
                    </Text>
                    <Text className="text-xl font-bold text-gray-500">Capture Every Moment 🐾</Text>
                </View>
            </Animated.View>

            {/* Loading Bar */}
            <View className="absolute bottom-16 w-full px-8 items-center">
                <View className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <Animated.View className="h-full bg-coral rounded-full" style={barStyle} />
                </View>
            </View>
        </View>
    );
}
