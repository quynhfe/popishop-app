import { useState } from "react";
import { View, Text, TouchableOpacity, Image, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { Heart, Star, Plus } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TopAppBar from "../components/TopAppBar";
import { MOCK_PRODUCTS, Product } from "../data/mockData";
import { getImageSource } from "~/utils/image";

export default function WishlistScreen() {
    const router = useRouter();
    // Thay fetch /api/products bằng mock data
    const [wishlist, setWishlist] = useState<Product[]>(MOCK_PRODUCTS.slice(0, 4));

    const removeFromWishlist = (id: string) => {
        setWishlist(wishlist.filter((item) => item.id !== id));
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <TopAppBar title="My Wishlist" showBack={true} />

            <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
                {wishlist.length > 0 ? (
                    <View className="flex-row flex-wrap gap-4">
                        {wishlist.map((product) => (
                            <View
                                key={product.id}
                                className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100"
                                style={{ width: "47%" }}
                            >
                                {/* Remove from wishlist */}
                                <TouchableOpacity
                                    onPress={() => removeFromWishlist(product.id)}
                                    className="absolute top-3 right-3 z-10 w-8 h-8 bg-white/80 rounded-full items-center justify-center"
                                >
                                    <Heart size={18} color="#FF6B6B" fill="#FF6B6B" />
                                </TouchableOpacity>

                                <TouchableOpacity
                                    onPress={() => router.push(`/product/${product.id}` as any)}
                                >
                                    <View className="h-32 bg-gray-50 rounded-xl mb-3 items-center justify-center p-2">
                                        <Image
                                            source={getImageSource(product.image_url)}
                                            className="w-full h-full"
                                            resizeMode="contain"
                                        />
                                    </View>
                                    <View className="flex-row items-center gap-1 mb-1">
                                        <Star size={14} color="#EAB308" fill="#EAB308" />
                                        <Text className="text-xs font-medium text-gray-700">
                                            {product.rating}
                                        </Text>
                                    </View>
                                    <Text
                                        className="font-medium text-sm mb-1 leading-tight text-dark"
                                        numberOfLines={2}
                                    >
                                        {product.name}
                                    </Text>
                                </TouchableOpacity>

                                <View className="flex-row items-center justify-between mt-2">
                                    <Text className="font-bold text-lg text-dark">
                                        ${(product.sale_price ?? product.price).toFixed(2)}
                                    </Text>
                                    <TouchableOpacity className="w-8 h-8 bg-primary rounded-full items-center justify-center">
                                        <Plus size={18} color="white" />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        ))}
                    </View>
                ) : (
                    <View className="flex-1 items-center justify-center py-20">
                        <View className="w-24 h-24 bg-gray-100 rounded-full items-center justify-center mb-6">
                            <Heart size={40} color="#9CA3AF" />
                        </View>
                        <Text className="text-xl font-bold text-dark mb-2">
                            Your wishlist is empty
                        </Text>
                        <Text className="text-gray-500 mb-8 text-center px-8">
                            Tap the heart icon on any product to save it for later.
                        </Text>
                        <TouchableOpacity
                            onPress={() => router.push("/(tabs)/home" as any)}
                            activeOpacity={0.8}
                            className="bg-primary px-8 py-3.5 rounded-2xl shadow-lg"
                        >
                            <Text className="text-white font-bold">Explore Products</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}
