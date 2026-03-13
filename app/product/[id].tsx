// app/product/[id].tsx
import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, Share } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Heart, Star, Share2, ShoppingBag } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getImageSource } from '~/utils/image';
import { useCart } from '~/contexts/CartContext';
import { useWishlist } from '~/contexts/WishlistContext';

// IMPORT TỪ DATABASE THAY VÌ MOCK_PRODUCTS
import { getProductById, DBProduct } from '~/services/database';

const colorCodeMap: Record<string, string> = {
  Blue: '#5B9BD5',
  Red: '#E8524A',
  Green: '#5BAD72',
  Pink: '#E8739A',
  White: '#FFFFFF',
  Black: '#000000',
  Silver: '#C0C0C0',
  Brown: '#8B4513',
  Gold: '#FFD700',
  Purple: '#800080',
};

// Vì SQLite hiện tại không lưu mảng màu sắc, ta tạm dùng 1 mảng mặc định cho UI
const DEFAULT_COLORS = ['Black', 'Silver'];

export default function ProductDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  // State lưu trữ dữ liệu sản phẩm lấy từ DB
  const [product, setProduct] = useState<DBProduct | null>(null);
  const [selectedColor, setSelectedColor] = useState(DEFAULT_COLORS[0]);

  // Lấy dữ liệu từ SQLite khi component mount
  useEffect(() => {
    if (id) {
      const dbProduct = getProductById(Number(id));
      if (dbProduct) {
        setProduct(dbProduct);
      }
    }
  }, [id]);

  if (!product) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-background">
        <Text className="text-gray-500">Loading product...</Text>
      </SafeAreaView>
    );
  }

  const isSaved = isInWishlist(product.id.toString());

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.push('/(tabs)/home' as any);
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out this ${product.name} on PopiDigicam for $${product.sale_price ?? product.price}!`,
      });
    } catch (error) {
      console.log('Error sharing:', error);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      {/* Absolute header overlay */}
      <View className="absolute left-0 right-0 top-10 z-10 flex-row items-center justify-between px-4 pb-4 pt-2">
        <TouchableOpacity
          onPress={handleBack}
          className="h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-sm">
          <Text className="text-xl text-dark">‹</Text>
        </TouchableOpacity>

        <View className="flex-row gap-3">
          <TouchableOpacity
            onPress={handleShare}
            className="h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-sm">
            <Share2 size={20} color="#374151" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => toggleWishlist(product)}
            className="h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-sm">
            <Heart
              size={20}
              color={isSaved ? '#e95149' : '#374151'}
              fill={isSaved ? '#e95149' : 'transparent'}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Image Section */}
        <View className="h-[400px] items-center justify-center rounded-b-[40px] bg-gray-50 px-8 pb-8 pt-16 shadow-sm">
          <Image
            source={getImageSource(product.image_url)}
            className="h-full w-full"
            resizeMode="contain"
          />
        </View>

        {/* Content Section */}
        <View className="px-6 py-6 pb-32">
          <View className="mb-2 flex-row items-start justify-between">
            <View className="flex-1 pr-4">
              <Text className="mb-2 text-2xl font-bold text-dark">{product.name}</Text>
              <View className="flex-row items-center gap-2">
                <View className="flex-row items-center gap-1 rounded-md bg-yellow-50 px-2 py-1">
                  <Star size={14} color="#EAB308" fill="#EAB308" />
                  <Text className="text-sm font-bold text-yellow-700">{product.rating}</Text>
                </View>
                <Text className="text-sm text-gray-500">({product.reviews} reviews)</Text>
              </View>
            </View>
          </View>

          {/* Colors */}
          <View className="mt-6">
            <Text className="mb-3 text-sm font-bold text-dark">Color: {selectedColor}</Text>
            <View className="flex-row gap-3">
              {DEFAULT_COLORS.map((color) => {
                const isSelected = selectedColor === color;
                const hexCode = colorCodeMap[color] || '#333333';
                return (
                  <TouchableOpacity
                    key={color}
                    onPress={() => setSelectedColor(color)}
                    className={`h-12 w-12 items-center justify-center rounded-full ${
                      isSelected ? 'border-2 border-primary' : 'border border-transparent'
                    }`}>
                    <View
                      className="h-9 w-9 rounded-full border border-gray-200 shadow-sm"
                      style={{ backgroundColor: hexCode }}
                    />
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Description */}
          <View className="mb-4 mt-6">
            <Text className="mb-2 text-sm font-bold text-dark">Description</Text>
            <Text className="text-sm leading-relaxed text-gray-600">
              {product.description || 'No description available for this product.'}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action Bar — absolute to stay above ScrollView */}
      <View className="absolute bottom-0 left-0 right-0 flex-row items-center gap-6 rounded-t-[32px] bg-white px-6 py-4 shadow-[0_-10px_20px_rgba(0,0,0,0.05)]">
        <View>
          <Text className="mb-1 text-xs font-medium text-gray-500">Total Price</Text>
          <View className="flex-row items-end gap-2">
            <Text className="text-2xl font-extrabold text-primary">
              ${(product.sale_price ?? product.price).toFixed(2)}
            </Text>
            {product.sale_price != null && product.sale_price > 0 && (
              <Text className="mb-1 text-sm font-medium text-gray-400 line-through">
                ${product.price.toFixed(2)}
              </Text>
            )}
          </View>
        </View>
        <TouchableOpacity
          onPress={() => addToCart(product)}
          className="flex-1 flex-row items-center justify-center gap-2 rounded-2xl bg-dark py-4 shadow-lg"
          activeOpacity={0.8}>
          <ShoppingBag size={20} color="white" />
          <Text className="text-lg font-bold text-white">Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
