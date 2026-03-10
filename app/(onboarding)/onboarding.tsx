import { useState } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { useRouter } from "expo-router";
import { clsx } from "clsx";

const slides = [
    {
        id: 1,
        title: "Discover Amazing Cameras",
        subtitle: "Explore hundreds of digital cameras for every style",
        theme: "bg-primary/10",
        dotColor: "bg-primary",
        activeDotHex: "#3B82F6",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMQ3c4GeitT5g2_x61VrnEWeIBjPvNc_pPv5wK10xpg01wmeRq3eAUsGuSNCwvxrkM9njmkat3gUzM0tV10iapyVr1dlAeuMdcTdXmDz2Ab2Ozv2WNgti-ELwdXzpw4b43hoLwQI5caxdDCCGqXWZ4JecI3sFjOMsXse00Hcq7vfG9rZ6oeLdwi8dnvRKmDY7i0y1k18QtQAn9NQxdFObkyZyxjIGFSibjxMCCJqVPOReYrUN8Qjhg6GwY2_VkOZLO5rIGGnIyUMA",
    },
    {
        id: 2,
        title: "Shop With Ease",
        subtitle: "Add to cart, compare, and checkout in seconds",
        theme: "bg-coral/10",
        dotColor: "bg-coral",
        activeDotHex: "#FF6B6B",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMQ3c4GeitT5g2_x61VrnEWeIBjPvNc_pPv5wK10xpg01wmeRq3eAUsGuSNCwvxrkM9njmkat3gUzM0tV10iapyVr1dlAeuMdcTdXmDz2Ab2Ozv2WNgti-ELwdXzpw4b43hoLwQI5caxdDCCGqXWZ4JecI3sFjOMsXse00Hcq7vfG9rZ6oeLdwi8dnvRKmDY7i0y1k18QtQAn9NQxdFObkyZyxjIGFSibjxMCCJqVPOReYrUN8Qjhg6GwY2_VkOZLO5rIGGnIyUMA",
    },
    {
        id: 3,
        title: "Track Your Orders",
        subtitle: "Follow every order and see your purchase history",
        theme: "bg-green/10",
        dotColor: "bg-green",
        activeDotHex: "#4ECDC4",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMQ3c4GeitT5g2_x61VrnEWeIBjPvNc_pPv5wK10xpg01wmeRq3eAUsGuSNCwvxrkM9njmkat3gUzM0tV10iapyVr1dlAeuMdcTdXmDz2Ab2Ozv2WNgti-ELwdXzpw4b43hoLwQI5caxdDCCGqXWZ4JecI3sFjOMsXse00Hcq7vfG9rZ6oeLdwi8dnvRKmDY7i0y1k18QtQAn9NQxdFObkyZyxjIGFSibjxMCCJqVPOReYrUN8Qjhg6GwY2_VkOZLO5rIGGnIyUMA",
    },
];

// NativeWind cần class names tĩnh: dùng map thay vì template string động
const dotColorMap: Record<string, string> = {
    "bg-primary": "bg-primary",
    "bg-coral": "bg-coral",
    "bg-green": "bg-green",
};

export default function OnboardingScreen() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const router = useRouter();

    const handleNext = () => {
        if (currentSlide < slides.length - 1) {
            setCurrentSlide(currentSlide + 1);
        } else {
            router.replace("/(onboarding)/register");
        }
    };

    const handleSkip = () => {
        router.replace("/(onboarding)/login");
    };

    const slide = slides[currentSlide];

    return (
        <View className="flex-1 flex-col bg-background">
            {/* Header */}
            <View className="flex-row items-center justify-end p-6 pt-12 min-h-[88px]">
                <TouchableOpacity onPress={handleSkip} activeOpacity={0.7}>
                    <Text className="text-primary font-bold text-base tracking-wide">Skip</Text>
                </TouchableOpacity>
            </View>

            {/* Slide Content */}
            <View className="flex-1 items-center justify-center px-6 gap-8">
                <View
                    className={clsx(
                        "w-72 h-72 rounded-full items-center justify-center overflow-hidden mb-8",
                        slide.theme,
                    )}
                >
                    <Image
                        source={{ uri: slide.image }}
                        className="w-full h-full"
                        resizeMode="contain"
                    />
                </View>
                <View className="items-center gap-3">
                    <Text className="text-3xl font-extrabold text-center text-dark">
                        {slide.title}
                    </Text>
                    <Text className="text-gray-500 text-lg text-center px-4">
                        {slide.subtitle}
                    </Text>
                </View>
            </View>

            {/* Footer */}
            <View className="p-6 pb-12 items-center gap-8">
                {/* Dots */}
                <View className="flex-row gap-3">
                    {slides.map((_, index) => (
                        <View
                            key={index}
                            className={clsx(
                                "h-2.5 rounded-full",
                                currentSlide === index
                                    ? `w-8 ${dotColorMap[slide.dotColor]}`
                                    : "w-2.5 bg-gray-300",
                            )}
                        />
                    ))}
                </View>

                {/* Button */}
                <TouchableOpacity
                    onPress={handleNext}
                    activeOpacity={0.8}
                    className={clsx("w-full py-4 px-8 rounded-xl shadow-lg items-center", dotColorMap[slide.dotColor])}
                >
                    <Text className="text-white text-lg font-bold">
                        {currentSlide === slides.length - 1 ? "Get Started" : "Next"}
                    </Text>
                </TouchableOpacity>

                <Text className="text-gray-500 text-sm">
                    Already have an account?{" "}
                    <Text
                        onPress={() => router.push("/(onboarding)/login")}
                        className="text-primary font-bold"
                    >
                        Log In
                    </Text>
                </Text>
            </View>
        </View>
    );
}
