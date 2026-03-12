import { useState, useCallback } from "react";
import { View, Text, TouchableOpacity, Image, ScrollView, TextInput, Alert } from "react-native";
import { useRouter } from "expo-router";
import { useFocusEffect } from "expo-router";
import { Plus, Search, Edit, Trash2, MoreVertical } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TopAppBar from "../../../components/TopAppBar";
import { getAllProductsAdmin, deleteProduct, DBProduct } from "../../../services/database";
import { getImageSource } from "~/utils/image";

export default function ManageProductsScreen() {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState("");
    const [products, setProducts] = useState<DBProduct[]>([]);

    // Reload products from DB every time the screen focuses
    useFocusEffect(
        useCallback(() => {
            const data = getAllProductsAdmin();
            setProducts(data);
        }, [])
    );

    const filteredProducts = products.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleDelete = (product: DBProduct) => {
        Alert.alert(
            "Delete Product",
            `Are you sure you want to delete "${product.name}"?`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: () => {
                        deleteProduct(product.id);
                        setProducts((prev) => prev.filter((p) => p.id !== product.id));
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
                                        source={getImageSource(product.image_url ?? "")}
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
                                        Stock: {product.stock}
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
                                        <View className="flex-row gap-2">
                                            <TouchableOpacity
                                                onPress={() =>
                                                    router.push(
                                                        `/admin/product/${product.id}` as any
                                                    )
                                                }
                                                className="w-8 h-8 bg-blue-50 rounded-full items-center justify-center"
                                            >
                                                <Edit size={14} color="#3B82F6" />
                                            </TouchableOpacity>
                                            <TouchableOpacity
                                                onPress={() => handleDelete(product)}
                                                className="w-8 h-8 bg-red-50 rounded-full items-center justify-center"
                                            >
                                                <Trash2 size={14} color="#FF6B6B" />
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        ))
                    )}
                </View>
            </ScrollView>

            <TouchableOpacity
                onPress={() => router.push("/admin/product/new" as any)}
                activeOpacity={0.8}
                className="absolute bottom-6 right-6 w-14 h-14 bg-primary rounded-full items-center justify-center shadow-lg"
            >
                <Plus size={24} color="white" />
            </TouchableOpacity>
        </SafeAreaView>
    );
}
