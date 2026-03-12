import { useState, useEffect } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Image,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Alert,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Camera, Image as ImageIcon, DollarSign, Tag, AlignLeft, Layers } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Picker } from "@react-native-picker/picker";
import TopAppBar from "../../../components/TopAppBar";
import { MOCK_PRODUCTS, Product } from "~/data/mockData";
import { getImageSource } from "~/utils/image";

export default function AddEditProductScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const isEditing = id && id !== "new";
    const router = useRouter();

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [salePrice, setSalePrice] = useState("");
    const [category, setCategory] = useState("");
    const [brand, setBrand] = useState("");
    const [stock, setStock] = useState("");
    const [description, setDescription] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [loading, setLoading] = useState(false);

    // Load product data from MOCK_PRODUCTS when editing
    useEffect(() => {
        if (isEditing) {
            const product = MOCK_PRODUCTS.find((p) => p.id === id);
            if (product) {
                setName(product.name);
                setPrice(product.price.toString());
                setSalePrice(product.sale_price?.toString() ?? "");
                setCategory(product.category ?? "");
                setBrand(product.brand ?? "");
                setStock(product.inStock ? "100" : "0");
                setDescription(product.description ?? "");
                // Handle local vs remote image
                if (typeof product.image_url === "number") {
                    setImageUrl(""); // Local assets can't easily be converted to string URLs for editing
                } else {
                    setImageUrl(product.image_url ?? "");
                }
            }
        }
    }, [id, isEditing]);

    const handleSave = () => {
        // Validation
        if (!name.trim()) {
            Alert.alert("Error", "Product name is required");
            return;
        }
        if (!price || isNaN(Number(price)) || Number(price) <= 0) {
            Alert.alert("Error", "Please enter a valid price");
            return;
        }

        setLoading(true);

        try {
            const productData: Product = {
                id: isEditing ? id : Date.now().toString(),
                name: name.trim(),
                brand: brand.trim() || undefined,
                category: category || "Uncategorized",
                description: description.trim() || undefined,
                price: Number(price),
                sale_price: salePrice ? Number(salePrice) : null,
                inStock: stock ? Number(stock) > 0 : true,
                image_url: imageUrl.trim() || require("../../../assets/CanonIXY.jpg"), // default static image
                rating: 5.0,
                reviews: 0,
                colors: ["Black"],
            };

            if (isEditing) {
                const idx = MOCK_PRODUCTS.findIndex((p) => p.id === id);
                if (idx !== -1) {
                    productData.rating = MOCK_PRODUCTS[idx].rating;
                    productData.reviews = MOCK_PRODUCTS[idx].reviews;
                    productData.image_url = imageUrl.trim() ? imageUrl.trim() : MOCK_PRODUCTS[idx].image_url;
                    MOCK_PRODUCTS[idx] = productData;
                }
                Alert.alert("Success", "Product updated successfully!", [
                    { text: "OK", onPress: () => router.back() },
                ]);
            } else {
                MOCK_PRODUCTS.unshift(productData);
                Alert.alert("Success", "Product added successfully!", [
                    { text: "OK", onPress: () => router.back() },
                ]);
            }
        } catch (error) {
            console.error("Save product error:", error);
            Alert.alert("Error", "Failed to save product. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
            <TopAppBar title={isEditing ? "Edit Product" : "Add Product"} showBack={true} />

            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                className="flex-1"
            >
                <ScrollView
                    className="flex-1 p-6"
                    contentContainerStyle={{ paddingBottom: 100 }}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Image Preview / Upload */}
                    <View className="mb-6">
                        <Text className="text-sm font-bold text-dark mb-2">Product Image</Text>
                        <View className="w-full h-40 bg-white border-2 border-dashed border-gray-200 rounded-2xl items-center justify-center overflow-hidden">
                            {imageUrl ? (
                                <Image
                                    source={getImageSource(imageUrl)}
                                    className="w-full h-full"
                                    resizeMode="contain"
                                />
                            ) : (
                                <View className="items-center">
                                    <ImageIcon size={32} color="#9CA3AF" />
                                    <Text className="text-sm font-medium text-gray-400 mt-2">
                                        Enter image URL below
                                    </Text>
                                    {isEditing && (
                                        <Text className="text-xs text-gray-400 mt-1">
                                            (Using original static image)
                                        </Text>
                                    )}
                                </View>
                            )}
                        </View>
                        {/* Image URL Input */}
                        <View className="flex-row items-center bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm mt-3">
                            <ImageIcon size={20} color="#9CA3AF" />
                            <TextInput
                                className="flex-1 ml-3 text-dark"
                                value={imageUrl}
                                onChangeText={setImageUrl}
                                placeholder="Image URL (e.g. https://...)"
                                placeholderTextColor="#9CA3AF"
                                autoCapitalize="none"
                            />
                        </View>
                    </View>

                    <View className="gap-5">
                        {/* Name */}
                        <View>
                            <Text className="text-sm font-bold text-dark mb-2">Product Name *</Text>
                            <View className="flex-row items-center bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
                                <Camera size={20} color="#9CA3AF" />
                                <TextInput
                                    className="flex-1 ml-3 text-dark"
                                    value={name}
                                    onChangeText={setName}
                                    placeholder="e.g. Canon PowerShot"
                                    placeholderTextColor="#9CA3AF"
                                />
                            </View>
                        </View>

                        {/* Brand */}
                        <View>
                            <Text className="text-sm font-bold text-dark mb-2">Brand</Text>
                            <View className="flex-row items-center bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
                                <Tag size={20} color="#9CA3AF" />
                                <TextInput
                                    className="flex-1 ml-3 text-dark"
                                    value={brand}
                                    onChangeText={setBrand}
                                    placeholder="e.g. Canon, Nikon..."
                                    placeholderTextColor="#9CA3AF"
                                />
                            </View>
                        </View>

                        {/* Prices */}
                        <View className="flex-row gap-4">
                            <View className="flex-1">
                                <Text className="text-sm font-bold text-dark mb-2">Price *</Text>
                                <View className="flex-row items-center bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
                                    <DollarSign size={20} color="#9CA3AF" />
                                    <TextInput
                                        className="flex-1 ml-3 text-dark"
                                        value={price}
                                        onChangeText={setPrice}
                                        keyboardType="decimal-pad"
                                        placeholder="0.00"
                                        placeholderTextColor="#9CA3AF"
                                    />
                                </View>
                            </View>
                            <View className="flex-1">
                                <Text className="text-sm font-bold text-dark mb-2">Sale Price</Text>
                                <View className="flex-row items-center bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
                                    <DollarSign size={20} color="#9CA3AF" />
                                    <TextInput
                                        className="flex-1 ml-3 text-dark"
                                        value={salePrice}
                                        onChangeText={setSalePrice}
                                        keyboardType="decimal-pad"
                                        placeholder="Optional"
                                        placeholderTextColor="#9CA3AF"
                                    />
                                </View>
                            </View>
                        </View>

                        {/* Category & Stock */}
                        <View className="flex-row gap-4">
                            <View className="flex-1">
                                <Text className="text-sm font-bold text-dark mb-2">Category</Text>
                                <View className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden h-[54px] justify-center">
                                    <Picker
                                        selectedValue={category}
                                        onValueChange={(itemValue) => setCategory(itemValue)}
                                        style={{ marginLeft: 8 }}
                                    >
                                        <Picker.Item label="Select" value="" color="#9CA3AF" />
                                        <Picker.Item label="Canon" value="Canon" />
                                        <Picker.Item label="Nikon" value="Nikon" />
                                        <Picker.Item label="Casio" value="Casio" />
                                        <Picker.Item label="Panasonic" value="Panasonic" />
                                        <Picker.Item label="Fujifilm" value="Fujifilm" />
                                        <Picker.Item label="Other" value="Other" />
                                    </Picker>
                                </View>
                            </View>
                            <View className="flex-1">
                                <Text className="text-sm font-bold text-dark mb-2">Stock</Text>
                                <View className="flex-row items-center bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
                                    <Layers size={20} color="#9CA3AF" />
                                    <TextInput
                                        className="flex-1 ml-3 text-dark"
                                        value={stock}
                                        onChangeText={setStock}
                                        keyboardType="number-pad"
                                        placeholder="0"
                                        placeholderTextColor="#9CA3AF"
                                    />
                                </View>
                            </View>
                        </View>

                        {/* Description */}
                        <View>
                            <Text className="text-sm font-bold text-dark mb-2">Description</Text>
                            <View className="flex-row items-start bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
                                <AlignLeft size={20} color="#9CA3AF" style={{ marginTop: 4 }} />
                                <TextInput
                                    className="flex-1 ml-3 text-dark min-h-[100px]"
                                    value={description}
                                    onChangeText={setDescription}
                                    multiline={true}
                                    numberOfLines={4}
                                    placeholder="Product description..."
                                    placeholderTextColor="#9CA3AF"
                                    textAlignVertical="top"
                                />
                            </View>
                        </View>

                        {/* Save Button */}
                        <TouchableOpacity
                            onPress={handleSave}
                            activeOpacity={0.8}
                            disabled={loading}
                            className={`w-full py-4 rounded-2xl items-center shadow-lg mt-4 ${loading ? "bg-gray-400" : "bg-primary"}`}
                        >
                            <Text className="text-white font-bold text-lg">
                                {loading
                                    ? "Saving..."
                                    : isEditing
                                      ? "Update Product"
                                      : "Add Product"}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
