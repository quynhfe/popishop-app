// app/admin/product/[id].tsx
import { useState, useEffect } from 'react';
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
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Camera, DollarSign, Tag, AlignLeft, Layers, Upload } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Picker } from '@react-native-picker/picker';

import TopAppBar from '../../../components/TopAppBar';
import { getProductById, insertProduct, updateProduct } from '../../../services/database';
import { getImageSource } from '../../../utils/image';
// IMPORT NEW HOOK
import { useImagePicker } from '../../../hooks/useImagePicker';

export default function AddEditProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const isEditing = id && id !== 'new';
  const router = useRouter();

  // Get pickImage function from the hook
  const { pickImage } = useImagePicker();

  // State
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [salePrice, setSalePrice] = useState('');
  const [category, setCategory] = useState('');
  const [brand, setBrand] = useState('');
  const [stock, setStock] = useState('0');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditing) {
      const product = getProductById(Number(id));
      if (product) {
        setName(product.name);
        setPrice(product.price.toString());
        setSalePrice(product.sale_price ? product.sale_price.toString() : '');
        setCategory(product.category || '');
        setBrand(product.brand || '');
        setStock(product.stock.toString());
        setDescription(product.description || '');
        setImageUrl(product.image_url || '');
      }
    }
  }, [id, isEditing]);

  // Handle image selection button press
  const handleSelectImage = async () => {
    const uri = await pickImage();
    if (uri) {
      setImageUrl(uri);
    }
  };

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter the product name');
      return;
    }
    if (!price || isNaN(Number(price)) || Number(price) <= 0) {
      Alert.alert('Error', 'Invalid product price');
      return;
    }

    setLoading(true);

    try {
      const productData = {
        name: name.trim(),
        brand: brand.trim() || undefined,
        category: category || undefined,
        description: description.trim() || undefined,
        price: Number(price),
        sale_price: salePrice ? Number(salePrice) : null,
        stock: Number(stock) || 0,
        image_url: imageUrl.trim() || undefined,
      };

      if (isEditing) {
        updateProduct(Number(id), productData);
        Alert.alert('Success', 'Product updated successfully!', [
          { text: 'OK', onPress: () => router.back() },
        ]);
      } else {
        insertProduct(productData);
        Alert.alert('Success', 'New product added successfully!', [
          { text: 'OK', onPress: () => router.back() },
        ]);
      }
    } catch (error) {
      console.error('Save product error:', error);
      Alert.alert('Error', 'An error occurred while saving to the database.');
    } finally {
      setLoading(false);
    }
  };

  const renderImage = () => {
    if (!imageUrl) return null;
    if (imageUrl.startsWith('file://') || imageUrl.startsWith('http')) {
      return <Image source={{ uri: imageUrl }} className="h-full w-full" resizeMode="contain" />;
    }
    return (
      <Image source={getImageSource(imageUrl)} className="h-full w-full" resizeMode="contain" />
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <TopAppBar title={isEditing ? 'Edit Product' : 'Add Product'} showBack={true} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1">
        <ScrollView
          className="flex-1 p-6"
          contentContainerStyle={{ paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}>
          {/* IMAGE PICKER BUTTON USING HOOK */}
          <View className="mb-6">
            <Text className="mb-2 text-sm font-bold text-dark">Product Image</Text>
            <TouchableOpacity
              onPress={handleSelectImage}
              activeOpacity={0.8}
              className="h-40 w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-gray-200 bg-white">
              {imageUrl ? (
                renderImage()
              ) : (
                <View className="items-center">
                  <Upload size={32} color="#9CA3AF" />
                  <Text className="mt-2 text-sm font-medium text-gray-400">
                    Tap to upload image
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>

          {/* Form Input fields */}
          <View className="gap-5">
            <View>
              <Text className="mb-2 text-sm font-bold text-dark">Product Name *</Text>
              <View className="flex-row items-center rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
                <Camera size={20} color="#9CA3AF" />
                <TextInput
                  className="ml-3 flex-1 text-dark"
                  value={name}
                  onChangeText={setName}
                  placeholder="e.g. Canon PowerShot"
                />
              </View>
            </View>

            <View>
              <Text className="mb-2 text-sm font-bold text-dark">Brand</Text>
              <View className="flex-row items-center rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
                <Tag size={20} color="#9CA3AF" />
                <TextInput
                  className="ml-3 flex-1 text-dark"
                  value={brand}
                  onChangeText={setBrand}
                  placeholder="e.g. Canon, Nikon..."
                />
              </View>
            </View>

            <View className="flex-row gap-4">
              <View className="flex-1">
                <Text className="mb-2 text-sm font-bold text-dark">Price *</Text>
                <View className="flex-row items-center rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
                  <DollarSign size={20} color="#9CA3AF" />
                  <TextInput
                    className="ml-3 flex-1 text-dark"
                    value={price}
                    onChangeText={setPrice}
                    keyboardType="decimal-pad"
                    placeholder="0.00"
                  />
                </View>
              </View>
              <View className="flex-1">
                <Text className="mb-2 text-sm font-bold text-dark">Sale Price</Text>
                <View className="flex-row items-center rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
                  <DollarSign size={20} color="#9CA3AF" />
                  <TextInput
                    className="ml-3 flex-1 text-dark"
                    value={salePrice}
                    onChangeText={setSalePrice}
                    keyboardType="decimal-pad"
                    placeholder="Optional"
                  />
                </View>
              </View>
            </View>

            <View className="flex-row gap-4">
              <View className="flex-1">
                <Text className="mb-2 text-sm font-bold text-dark">Category</Text>
                <View className="h-[54px] justify-center overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                  <Picker
                    selectedValue={category}
                    onValueChange={(itemValue) => setCategory(itemValue)}
                    style={{ marginLeft: 8 }}>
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
                <Text className="mb-2 text-sm font-bold text-dark">Stock</Text>
                <View className="flex-row items-center rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
                  <Layers size={20} color="#9CA3AF" />
                  <TextInput
                    className="ml-3 flex-1 text-dark"
                    value={stock}
                    onChangeText={setStock}
                    keyboardType="number-pad"
                    placeholder="0"
                  />
                </View>
              </View>
            </View>

            <View>
              <Text className="mb-2 text-sm font-bold text-dark">Description</Text>
              <View className="flex-row items-start rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
                <AlignLeft size={20} color="#9CA3AF" style={{ marginTop: 4 }} />
                <TextInput
                  className="ml-3 min-h-[100px] flex-1 text-dark"
                  value={description}
                  onChangeText={setDescription}
                  multiline={true}
                  numberOfLines={4}
                  placeholder="Product description..."
                  textAlignVertical="top"
                />
              </View>
            </View>

            <TouchableOpacity
              onPress={handleSave}
              activeOpacity={0.8}
              disabled={loading}
              className={`mt-4 w-full items-center rounded-2xl py-4 shadow-lg ${loading ? 'bg-gray-400' : 'bg-primary'}`}>
              <Text className="text-lg font-bold text-white">
                {loading ? 'Saving...' : isEditing ? 'Update Product' : 'Add Product'}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
