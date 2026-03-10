import { useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    TextInput,
    Image,
    ScrollView,
    FlatList,
} from "react-native";
import { useRouter } from "expo-router";
import { Bell, Search, SlidersHorizontal, Zap, Heart, Star, Plus } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MOCK_PRODUCTS, Product } from "../../../data/mockData";

const categories = ["All", "Instant", "DSLR", "Mirrorless", "Accessories", "Used"];

export default function HomeScreen() {
    const router = useRouter();
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");

    const saleProducts = MOCK_PRODUCTS.filter((p: Product) => p.sale_price);
    const displayProducts =
        activeCategory === "All"
            ? MOCK_PRODUCTS
            : MOCK_PRODUCTS.filter((p: Product) => p.category === activeCategory);

    return (
        <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
            {/* Header — fixed outside ScrollView (no sticky in RN) */}
            <View className="flex-row items-center justify-between px-4 py-3 bg-background/90">
                <View className="flex-row items-center gap-3">
                    <View className="w-10 h-10 rounded-full bg-primary/20 items-center justify-center">
                        <Text className="text-base">👤</Text>
                    </View>
                    <View>
                        <Text className="text-xs text-gray-500">Good Morning,</Text>
                        <Text className="text-lg font-bold text-dark">Hi, Alex 👋</Text>
                    </View>
                </View>
                <TouchableOpacity
                    onPress={() => router.push("/notifications")}
                    className="w-10 h-10 rounded-full bg-white shadow-sm items-center justify-center relative"
                >
                    <Bell size={20} color="#374151" />
                    <View className="absolute top-2 right-2 w-2 h-2 bg-coral rounded-full" />
                </TouchableOpacity>
            </View>

            {/* Search Bar — also fixed above scroll */}
            <View className="px-4 py-2">
                <View className="flex-row items-center bg-white rounded-full shadow-sm px-4 py-3 gap-3 border border-gray-100">
                    <Search size={20} color="#9CA3AF" />
                    <TextInput
                        className="flex-1 text-sm text-dark"
                        placeholder="Search for your next camera..."
                        placeholderTextColor="#9CA3AF"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    <TouchableOpacity>
                        <SlidersHorizontal size={20} color="#3B82F6" />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                {/* Banner */}
                <View className="px-4 py-4">
                    <View className="rounded-2xl bg-primary p-6 overflow-hidden">
                        <View className="w-2/3">
                            <View className="bg-white/20 px-2 py-1 rounded-md self-start mb-2">
                                <Text className="text-white text-xs font-semibold">NEW ARRIVALS 📸</Text>
                            </View>
                            <Text className="text-xl font-bold text-white mb-1">Polaroid Now+</Text>
                            <Text className="text-sm text-white/90 mb-3">Connect to create more.</Text>
                            <TouchableOpacity className="bg-white px-4 py-2 rounded-full self-start">
                                <Text className="text-primary text-sm font-bold">Shop Now</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                {/* Category Chips */}
                <View className="px-4 py-2">
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        <View className="flex-row gap-3 pb-2">
                            {categories.map((cat) => (
                                <TouchableOpacity
                                    key={cat}
                                    onPress={() => setActiveCategory(cat)}
                                    className={`px-5 py-2 rounded-full shadow-sm ${activeCategory === cat ? "bg-primary" : "bg-white border border-gray-100"}`}
                                >
                                    <Text
                                        className={`text-sm font-medium ${activeCategory === cat ? "text-white" : "text-gray-700"}`}
                                    >
                                        {cat}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </ScrollView>
                </View>

                {/* Flash Sale */}
                <View className="py-4">
                    <View className="px-4 flex-row justify-between items-end mb-4">
                        <View>
                            <View className="flex-row items-center gap-2">
                                <Text className="text-lg font-bold text-dark">Flash Sale</Text>
                                <Zap size={20} color="#EAB308" fill="#EAB308" />
                            </View>
                            <View className="flex-row gap-1 mt-1">
                                <Text className="text-xs font-medium text-gray-600">Ends in:</Text>
                                <View className="bg-red-100 px-1.5 py-0.5 rounded">
                                    <Text className="text-coral text-xs font-medium">02</Text>
                                </View>
                                <Text className="text-xs text-gray-600">:</Text>
                                <View className="bg-red-100 px-1.5 py-0.5 rounded">
                                    <Text className="text-coral text-xs font-medium">45</Text>
                                </View>
                                <Text className="text-xs text-gray-600">:</Text>
                                <View className="bg-red-100 px-1.5 py-0.5 rounded">
                                    <Text className="text-coral text-xs font-medium">12</Text>
                                </View>
                            </View>
                        </View>
                        <TouchableOpacity onPress={() => router.push("/(tabs)/explore" as any)}>
                            <Text className="text-primary text-sm font-medium">See All</Text>
                        </TouchableOpacity>p vào antigravity hoặc visual studio để
                    </View>

                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        <View className="flex-row gap-4 px-4 pb-4">
                            {saleProducts.map((product: Product) => (
                                <TouchableOpacity
                                    key={product.id}
                                    onPress={() => router.push(`/product/${product.id}` as any)}
                                    className="w-40 bg-white rounded-2xl p-3 shadow-sm border border-gray-100"
                                >
                                    <View className="absolute top-2 left-2 bg-coral px-2 py-1 rounded-md z-10">
                                        <Text className="text-white text-[10px] font-bold">
                                            -{Math.round((1 - product.sale_price! / product.price) * 100)}%
                                        </Text>
                                    </View>
                                    <View className="h-28 bg-gray-50 rounded-xl mb-3 items-center justify-center p-2">
                                        <Image
                                            source={{ uri: product.image_url }}
                                            className="h-full w-full"
                                            resizeMode="contain"
                                        />
                                    </View>
                                    <Text className="font-medium text-sm mb-1 text-dark" numberOfLines={1}>
                                        {product.name}
                                    </Text>
                                    <View className="flex-row items-center gap-2 mb-3">
                                        <Text className="font-bold text-primary">
                                            ${product.sale_price!.toFixed(2)}
                                        </Text>
                                        <Text className="text-xs text-gray-400 line-through">
                                            ${product.price.toFixed(2)}
                                        </Text>
                                    </View>
                                    <TouchableOpacity className="w-full bg-dark rounded-xl py-2 items-center">
                                        <Text className="text-white text-sm font-semibold">Add to Cart</Text>
                                    </TouchableOpacity>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </ScrollView>
                </View>

                {/* Featured Products — 2-column grid */}
                <View className="px-4 py-2 pb-8">
                    <Text className="text-lg font-bold mb-4 text-dark">Featured for You</Text>
                    <View className="flex-row flex-wrap gap-4">
                        {displayProducts.map((product: Product) => (
                            <TouchableOpacity
                                key={product.id}
                                onPress={() => router.push(`/product/${product.id}` as any)}
                                className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100"
                                style={{ width: "47%" }}
                            >
                                <TouchableOpacity className="absolute top-3 right-3 z-10 w-8 h-8 bg-white/80 rounded-full items-center justify-center">
                                    <Heart size={18} color="#9CA3AF" />
                                </TouchableOpacity>
                                <View className="h-32 bg-gray-50 rounded-xl mb-3 items-center justify-center p-2">
                                    <Image
                                        source={{ uri: product.image_url }}
                                        className="h-full w-full"
                                        resizeMode="contain"
                                    />
                                </View>
                                <View className="flex-row items-center gap-1 mb-1">
                                    <Star size={14} color="#EAB308" fill="#EAB308" />
                                    <Text className="text-xs font-medium text-gray-700">
                                        {product.rating}{" "}
                                        <Text className="text-gray-400">({product.reviews})</Text>
                                    </Text>
                                </View>
                                <Text className="font-medium text-sm mb-1 leading-tight text-dark" numberOfLines={2}>
                                    {product.name}
                                </Text>
                                <View className="flex-row items-center justify-between mt-2">
                                    <Text className="font-bold text-lg text-dark">
                                        ${(product.sale_price ?? product.price).toFixed(2)}
                                    </Text>
                                    <TouchableOpacity className="w-8 h-8 bg-primary rounded-full items-center justify-center">
                                        <Plus size={18} color="white" />
                                    </TouchableOpacity>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
