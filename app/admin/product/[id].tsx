import { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Image,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Camera, Image as ImageIcon, DollarSign, Tag, AlignLeft, Layers } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Picker } from "@react-native-picker/picker";
import TopAppBar from "../../../components/TopAppBar";

export default function AddEditProductScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const isEditing = id && id !== "new";
    const router = useRouter();

    const [name, setName] = useState(isEditing ? "Polaroid Now+ Gen 2" : "");
    const [price, setPrice] = useState(isEditing ? "149.99" : "");
    const [salePrice, setSalePrice] = useState(isEditing ? "129.99" : "");
    const [category, setCategory] = useState(isEditing ? "Instant" : "");
    const [stock, setStock] = useState(isEditing ? "24" : "");
    const [description, setDescription] = useState(
        isEditing
            ? "Connect to create more. The Polaroid Now+ Generation 2 analog instant camera connects to the Polaroid App via Bluetooth®."
            : ""
    );

    const handleSave = () => {
        // Mock save
        console.log("Saved product", {
            name,
            price,
            salePrice,
            category,
            stock,
            description,
        });
        router.back();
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
                    {/* Image Upload */}
                    <View className="mb-6">
                        <Text className="text-sm font-bold text-dark mb-2">Product Image</Text>
                        <TouchableOpacity
                            activeOpacity={0.7}
                            className="w-full h-40 bg-white border-2 border-dashed border-gray-200 rounded-2xl items-center justify-center"
                        >
                            {isEditing ? (
                                <Image
                                    source={{
                                        uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuAgyMWMTqsO9d875a6Ljd7BZBEARyk2-23S7RS27K0BUrTQeJqdTukirIaa2MFzteTP9YV2M4InQVoDGS5_DYpOm9pNbt9Rge8GmldfDo2SHIE_5iuqlrWClVDstWopHEM8UlTZR2KnS8XzNuQrEolFdxoONdMbu0VUqMCKmO9BFPvhtaZhbwVj3J5JwM2CWviHmjzWcVpeMce_m5edBPMqBsnbQpHOlwRyOLZspjH-ysoRgJOUlzX3EneM9QjmsNVBe9Hu8Ixbf6E",
                                    }}
                                    className="w-full h-full"
                                    resizeMode="contain"
                                />
                            ) : (
                                <View className="items-center">
                                    <ImageIcon size={32} color="#9CA3AF" />
                                    <Text className="text-sm font-medium text-gray-400 mt-2">
                                        Tap to upload image
                                    </Text>
                                </View>
                            )}
                        </TouchableOpacity>
                    </View>

                    <View className="gap-5">
                        {/* Name */}
                        <View>
                            <Text className="text-sm font-bold text-dark mb-2">Product Name</Text>
                            <View className="flex-row items-center bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
                                <Camera size={20} color="#9CA3AF" />
                                <TextInput
                                    className="flex-1 ml-3 text-dark"
                                    value={name}
                                    onChangeText={setName}
                                    placeholder="e.g. Polaroid Now+"
                                />
                            </View>
                        </View>

                        {/* Prices */}
                        <View className="flex-row gap-4">
                            <View className="flex-1">
                                <Text className="text-sm font-bold text-dark mb-2">Price</Text>
                                <View className="flex-row items-center bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
                                    <DollarSign size={20} color="#9CA3AF" />
                                    <TextInput
                                        className="flex-1 ml-3 text-dark"
                                        value={price}
                                        onChangeText={setPrice}
                                        keyboardType="decimal-pad"
                                        placeholder="0.00"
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
                                        <Picker.Item label="Instant" value="Instant" />
                                        <Picker.Item label="DSLR" value="DSLR" />
                                        <Picker.Item label="Mirrorless" value="Mirrorless" />
                                        <Picker.Item label="Accessories" value="Accessories" />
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
                                    textAlignVertical="top"
                                />
                            </View>
                        </View>

                        {/* Save Button */}
                        <TouchableOpacity
                            onPress={handleSave}
                            activeOpacity={0.8}
                            className="w-full bg-primary py-4 rounded-2xl items-center shadow-lg mt-4"
                        >
                            <Text className="text-white font-bold text-lg">
                                {isEditing ? "Update Product" : "Add Product"}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
