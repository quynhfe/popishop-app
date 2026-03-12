import { useState } from "react";
import { View, Text, TouchableOpacity, Image, ScrollView } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Heart, Star, Share2, ShoppingBag } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MOCK_PRODUCTS } from "../../data/mockData";
import { getImageSource } from "~/utils/image";

const colors = ["Black", "Silver", "White"];

export default function ProductDetailScreen() {
    const router = useRouter();
    // useParams() → useLocalSearchParams() từ expo-router
    const { id } = useLocalSearchParams<{ id: string }>();
    const [selectedColor, setSelectedColor] = useState("Black");
    const [isWishlisted, setIsWishlisted] = useState(false);

    // Thay fetch /api/products/:id bằng mock data
    const product = MOCK_PRODUCTS.find((p) => p.id === id) ?? MOCK_PRODUCTS[0];

    return (
        <SafeAreaView className="flex-1 bg-background">
            {/* Absolute header overlay */}
            <View className="absolute top-0 left-0 right-0 z-10 flex-row items-center justify-between px-4 pt-12 pb-4">
                <TouchableOpacity
                    onPress={() => router.back()}
                    className="w-10 h-10 rounded-full bg-white/80 shadow-sm items-center justify-center"
                >
                    <Text className="text-dark text-xl">‹</Text>
                </TouchableOpacity>
                <View className="flex-row gap-3">
                    <TouchableOpacity className="w-10 h-10 rounded-full bg-white/80 shadow-sm items-center justify-center">
                        <Share2 size={20} color="#1A1A2E" />
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => setIsWishlisted(!isWishlisted)}
                        className="w-10 h-10 rounded-full bg-white/80 shadow-sm items-center justify-center"
                    >
                        <Heart size={20} color="#FF6B6B" fill={isWishlisted ? "#FF6B6B" : "none"} />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                {/* Product Image */}
                <View className="w-full h-96 bg-gray-100 items-center justify-center p-8 pt-24 rounded-b-[40px] shadow-sm">
                    <Image
                        source={getImageSource(product.image_url)}
                        className="w-full h-full"
                        resizeMode="contain"
                    />
                </View>

                {/* Product Info */}
                <View className="p-6">
                    <View className="flex-row justify-between items-start mb-2">
                        <Text className="text-2xl font-bold text-dark leading-tight flex-1 pr-4">
                            {product.name}
                        </Text>
                        <View className="flex-row items-center gap-1 bg-yellow-100 px-2 py-1 rounded-lg">
                            <Star size={16} color="#EAB308" fill="#EAB308" />
                            <Text className="font-bold text-sm text-yellow-700">{product.rating}</Text>
                        </View>
                    </View>

                    <Text className="text-sm text-gray-500 mb-6">{product.category}</Text>

                    {/* Price */}
                    <View className="flex-row items-end gap-3 mb-8">
                        <Text className="text-3xl font-extrabold text-primary">
                            ${(product.sale_price ?? product.price).toFixed(2)}
                        </Text>
                        {product.sale_price && (
                            <Text className="text-lg text-gray-400 line-through mb-1">
                                ${product.price.toFixed(2)}
                            </Text>
                        )}
                    </View>

                    {/* Colors */}
                    <View className="mb-8">
                        <Text className="text-sm font-bold text-dark mb-3">Select Color</Text>
                        <View className="flex-row gap-3">
                            {colors.map((color) => (
                                <TouchableOpacity
                                    key={color}
                                    onPress={() => setSelectedColor(color)}
                                    className={`px-4 py-2 rounded-xl border-2 ${selectedColor === color ? "border-primary bg-primary/5" : "border-gray-200 bg-white"}`}
                                >
                                    <Text
                                        className={`text-sm font-medium ${selectedColor === color ? "text-primary" : "text-gray-600"}`}
                                    >
                                        {color}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    {/* Description */}
                    <View className="mb-24">
                        <Text className="text-sm font-bold text-dark mb-2">Description</Text>
                        <Text className="text-gray-600 text-sm leading-relaxed">
                            {product.description}
                        </Text>
                    </View>
                </View>
            </ScrollView>

            {/* Bottom Action Bar — absolute to stay above ScrollView */}
            <View className="absolute bottom-0 left-0 right-0 bg-white px-4 py-4 rounded-t-3xl shadow-lg flex-row items-center gap-4">
                <View>
                    <Text className="text-xs text-gray-500 font-medium">Total Price</Text>
                    <Text className="text-xl font-bold text-dark">
                        ${(product.sale_price ?? product.price).toFixed(2)}
                    </Text>
                </View>
                <TouchableOpacity
                    className="flex-1 bg-dark py-4 rounded-2xl flex-row items-center justify-center gap-2 shadow-lg"
                    activeOpacity={0.8}
                >
                    <ShoppingBag size={20} color="white" />
                    <Text className="text-white font-bold text-lg">Add to Cart</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
