import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { ArrowLeft, Bell, MoreVertical } from "lucide-react-native";
import { clsx } from "clsx";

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
        if (onBack) onBack();
        else router.back();
    };

    return (
        <View
            className={clsx(
                "flex-row items-center justify-between p-4 z-10",
                transparent ? "bg-transparent" : "bg-white/90 border-b border-gray-100",
            )}
        >
            <View className="flex-row items-center w-12">
                {showBack && (
                    <TouchableOpacity
                        onPress={handleBack}
                        className="w-10 h-10 rounded-full items-center justify-center"
                    >
                        <ArrowLeft size={24} color="#111" />
                    </TouchableOpacity>
                )}
            </View>

            <Text className="text-lg font-bold flex-1 text-center" numberOfLines={1}>
                {title}
            </Text>

            <View className="flex-row items-center justify-end w-12 gap-2">
                {rightAction}
                {showNotification && (
                    <TouchableOpacity className="relative w-10 h-10 rounded-full items-center justify-center">
                        <Bell size={24} color="#374151" />
                        <View className="absolute top-2 right-2 w-2 h-2 bg-coral rounded-full border-2 border-white" />
                    </TouchableOpacity>
                )}
                {showMore && (
                    <TouchableOpacity className="w-10 h-10 rounded-full items-center justify-center">
                        <MoreVertical size={24} color="#374151" />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
}
