import { useState, useCallback } from "react";
import { View, Text, TouchableOpacity, Image, ScrollView, TextInput, Alert } from "react-native";
import { useRouter } from "expo-router";
import { useFocusEffect } from "expo-router";
import { Plus, Search, Edit, Trash2 } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TopAppBar from "../../../components/TopAppBar";
import { MOCK_PRODUCTS, Product } from "~/data/mockData";
import { getImageSource } from "~/utils/image";

export default function ManageProductsScreen() {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState("");
    const [products, setProducts] = useState<Product[]>([]);

    // Reload products from memory array every time the screen focuses
    useFocusEffect(
        useCallback(() => {
            setProducts([...MOCK_PRODUCTS]);
        }, [])
    );

    const filteredProducts = products.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleDelete = (product: Product) => {
        Alert.alert(
            "Delete Product",
            `Are you sure you want to delete "${product.name}"?`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: () => {
                        const idx = MOCK_PRODUCTS.findIndex((p) => p.id === product.id);
                        if (idx !== -1) {
                            MOCK_PRODUCTS.splice(idx, 1);
                        }
                        setProducts([...MOCK_PRODUCTS]);
                    },
                },
            ]
        );
    };

    return (
        <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
            <TopAppBar title="Manage Products" />

            <View className="px-4 py-3">
                <View className="flex-row items-center bg-white rounded-full shadow-sm px-4 py-3 gap-3 border border-gray-100">
                    <Search size={20} color="#9CA3AF" />
                    <TextInput
                        className="flex-1 text-sm text-dark"
                        placeholder="Search products..."
                        placeholderTextColor="#9CA3AF"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>
            </View>

            <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false}>
                <View className="gap-4 pb-24">
                    {filteredProducts.length === 0 ? (
                        <View className="items-center py-12">
                            <Text className="text-gray-400 text-base">No products found</Text>
                        </View>
                    ) : (
                        filteredProducts.map((product) => (
                            <View
                                key={product.id}
                                className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex-row gap-4"
                            >
                                <View className="w-20 h-20 bg-gray-50 rounded-xl p-2 shrink-0 items-center justify-center">
                                    <Image
                                        source={getImageSource(product.image_url)}
                                        className="w-full h-full"
                                        resizeMode="contain"
                                    />
                                </View>
                                <View className="flex-1 justify-center">
                                    <View className="flex-row justify-between items-start">
                                        <Text
                                            className="font-bold text-sm text-dark flex-1 pr-4"
                                            numberOfLines={1}
                                        >
                                            {product.name}
                                        </Text>
                                    </View>
                                    <Text className="text-xs text-gray-500 mt-1">
                                        Status: {product.inStock ? "In Stock" : "Out of Stock"}
                                    </Text>
                                    <View className="flex-row items-center justify-between mt-2">
                                        <View className="flex-row items-center gap-2">
                                            <Text className="font-bold text-primary">
                                                ${(product.sale_price ?? product.price).toFixed(2)}
                                            </Text>
                                            {product.sale_price != null && (
                                                <Text className="text-xs text-gray-400 line-through">
                                                    ${product.price.toFixed(2)}
                                                </Text>
                                            )}
                                        </View>
                                    </View>
                                </View>
                                <View className="justify-between items-end border-l border-gray-100 pl-3">
                                    <TouchableOpacity
                                        onPress={() => router.push(`/admin/product/${product.id}`)}
                                        className="w-8 h-8 items-center justify-center bg-blue-50 rounded-full"
                                    >
                                        <Edit size={16} color="#3B82F6" />
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        onPress={() => handleDelete(product)}
                                        className="w-8 h-8 items-center justify-center bg-red-50 rounded-full"
                                    >
                                        <Trash2 size={16} color="#EF4444" />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        ))
                    )}
                </View>
            </ScrollView>

            <View className="absolute bottom-6 right-6">
                <TouchableOpacity
                    onPress={() => router.push("/admin/product/new")}
                    className="w-14 h-14 bg-primary rounded-full items-center justify-center shadow-lg"
                >
                    <Plus size={24} color="white" />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
