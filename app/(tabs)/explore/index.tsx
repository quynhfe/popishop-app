import { useState } from "react";
import { View, Text, TouchableOpacity, TextInput, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { Search, SlidersHorizontal, Clock, X } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const categories = [
    { id: 1, name: "Instant Cameras", icon: "📸", color: "bg-pink-100" },
    { id: 2, name: "DSLR", icon: "📷", color: "bg-blue-100" },
    { id: 3, name: "Mirrorless", icon: "🎥", color: "bg-purple-100" },
    { id: 4, name: "Canon", icon: "📸", color: "bg-red-100" },
    { id: 5, name: "Nikon", icon: "📷", color: "bg-orange-100" },
    { id: 6, name: "Casio", icon: "🎞️", color: "bg-green-100" },
    { id: 7, name: "Panasonic", icon: "🎥", color: "bg-cyan-100" },
    { id: 8, name: "Accessories", icon: "🎒", color: "bg-yellow-100" },
];

const recentSearches = ["Canon IXY", "Nikon Coolpix A100", "Panasonic Lumix", "Casio Exilim"];

export default function ExploreScreen() {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState("");

    return (
        <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
            {/* Header outside ScrollView — sticky equiv */}
            <View className="flex-row items-center gap-3 px-4 py-3 bg-background/90">
                <TouchableOpacity
                    onPress={() => router.back()}
                    className="w-10 h-10 rounded-full bg-white shadow-sm items-center justify-center"
                >
                    <Text className="text-dark text-xl">‹</Text>
                </TouchableOpacity>
                <View className="flex-1 flex-row items-center bg-white rounded-full shadow-sm px-4 py-2.5 gap-3 border border-gray-100">
                    <Search size={20} color="#9CA3AF" />
                    <TextInput
                        className="flex-1 text-sm text-dark"
                        placeholder="Search products..."
                        placeholderTextColor="#9CA3AF"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        autoFocus={false}
                    />
                    {!!searchQuery && (
                        <TouchableOpacity onPress={() => setSearchQuery("")}>
                            <X size={16} color="#9CA3AF" />
                        </TouchableOpacity>
                    )}
                </View>
                <TouchableOpacity className="w-10 h-10 rounded-full bg-white shadow-sm items-center justify-center">
                    <SlidersHorizontal size={20} color="#3B82F6" />
                </TouchableOpacity>
            </View>

            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                {/* Recent Searches */}
                {!searchQuery && (
                    <View className="px-4 py-4">
                        <View className="flex-row justify-between items-center mb-4">
                            <Text className="text-base font-bold text-dark">Recent Searches</Text>
                            <TouchableOpacity>
                                <Text className="text-sm font-medium text-coral">Clear All</Text>
                            </TouchableOpacity>
                        </View>
                        <View className="flex-row flex-wrap gap-2">
                            {recentSearches.map((search, index) => (
                                <TouchableOpacity
                                    key={index}
                                    onPress={() => setSearchQuery(search)}
                                    className="flex-row items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full"
                                >
                                    <Clock size={14} color="#9CA3AF" />
                                    <Text className="text-sm text-gray-600">{search}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                )}

                {/* Categories Grid */}
                {!searchQuery && (
                    <View className="px-4 py-6">
                        <Text className="text-base font-bold text-dark mb-4">Browse Categories</Text>
                        <View className="flex-row flex-wrap gap-4">
                            {categories.map((category) => (
                                <TouchableOpacity
                                    key={category.id}
                                    className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 items-center gap-3"
                                    style={{ width: "47%" }}
                                >
                                    <View
                                        className={`w-16 h-16 rounded-full ${category.color} items-center justify-center`}
                                    >
                                        <Text className="text-3xl">{category.icon}</Text>
                                    </View>
                                    <Text className="font-bold text-sm text-dark text-center">
                                        {category.name}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                )}

                {/* Search Results placeholder */}
                {!!searchQuery && (
                    <View className="px-4 py-8 items-center justify-center">
                        <View className="w-20 h-20 bg-gray-100 rounded-full items-center justify-center mb-4">
                            <Search size={32} color="#9CA3AF" />
                        </View>
                        <Text className="text-lg font-bold text-dark mb-2">
                            Searching for &quot;{searchQuery}&quot;
                        </Text>
                        <Text className="text-sm text-gray-500">Results will appear here...</Text>
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}
