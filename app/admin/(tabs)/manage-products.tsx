import { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, TextInput, Alert } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { Plus, Search, Edit, Trash2, Camera } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import TopAppBar from '../../../components/TopAppBar';
import { getAllProducts, deleteProduct, DBProduct } from '../../../services/database';
import { getImageSource } from '../../../utils/image';

export default function ManageProductsScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState<DBProduct[]>([]);

  const loadProducts = useCallback(() => {
    const data = getAllProducts();
    setProducts(data);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadProducts();
    }, [loadProducts])
  );

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (product: DBProduct) => {
    Alert.alert('Delete Product', `Are you sure you want to delete "${product.name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteProduct(product.id);
          loadProducts();
        },
      },
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <TopAppBar title="Manage Products" />

      <View className="px-4 py-3">
        <View className="flex-row items-center gap-3 rounded-full border border-gray-100 bg-white px-4 py-3 shadow-sm">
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
              <Text className="text-base text-gray-400">No products found</Text>
            </View>
          ) : (
            filteredProducts.map((product) => {
              // Lấy source ảnh, nếu null sẽ hiển thị Icon Camera
              const imageSource = getImageSource(product.image_url);

              return (
                <View
                  key={product.id}
                  className="flex-row gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                  {/* Khung hiển thị Ảnh hoặc Icon Camera */}
                  <View className="h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-50 p-2">
                    {imageSource ? (
                      <Image source={imageSource} className="h-full w-full" resizeMode="contain" />
                    ) : (
                      <Camera size={32} color="#9CA3AF" />
                    )}
                  </View>

                  <View className="flex-1 justify-center">
                    <View className="flex-row items-start justify-between">
                      <Text className="flex-1 pr-4 text-sm font-bold text-dark" numberOfLines={1}>
                        {product.name}
                      </Text>
                    </View>
                    <Text className="mt-1 text-xs text-gray-500">
                      Status: {(product as any).stock > 0 ? 'In Stock' : 'Out of Stock'}
                    </Text>
                    <View className="mt-2 flex-row items-center justify-between">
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
                  <View className="items-end justify-between border-l border-gray-100 pl-3">
                    <TouchableOpacity
                      onPress={() => router.push(`/admin/product/${product.id}` as any)}
                      className="h-8 w-8 items-center justify-center rounded-full bg-blue-50">
                      <Edit size={16} color="#3B82F6" />
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => handleDelete(product)}
                      className="h-8 w-8 items-center justify-center rounded-full bg-red-50">
                      <Trash2 size={16} color="#EF4444" />
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })
          )}
        </View>
      </ScrollView>

      <View className="absolute bottom-6 right-6">
        <TouchableOpacity
          onPress={() => router.push('/admin/product/new' as any)}
          className="h-14 w-14 items-center justify-center rounded-full bg-primary shadow-lg">
          <Plus size={24} color="white" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
