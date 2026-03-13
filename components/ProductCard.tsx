import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Heart, Star, Plus, Camera } from 'lucide-react-native'; // Thêm Camera icon
import { useRouter } from 'expo-router';
// Import DBProduct từ database thay vì mockData
import { DBProduct } from '~/services/database';
import { getImageSource } from '~/utils/image';
import { useCart } from '~/contexts/CartContext';
import { useWishlist } from '~/contexts/WishlistContext';

interface ProductCardProps {
  product: DBProduct; // Sửa kiểu dữ liệu ở đây
  width?: any;
  isFlashSale?: boolean;
  isWishlistScreen?: boolean;
  onRemoveRequest?: (product: DBProduct) => void;
}

export default function ProductCard({
  product,
  width = '47%',
  isFlashSale = false,
  isWishlistScreen = false,
  onRemoveRequest,
}: ProductCardProps) {
  const router = useRouter();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  // Chuyển product.id thành string vì context của bạn có thể đang dùng string
  const isSaved = isInWishlist(product.id.toString());

  const handleHeartPress = () => {
    if (isWishlistScreen && onRemoveRequest) {
      onRemoveRequest(product);
    } else {
      if (isSaved) {
        router.push('/wishlist' as any);
      } else {
        toggleWishlist(product as any);
      }
    }
  };

  const imageSrc = getImageSource(product.image_url);

  return (
    <TouchableOpacity
      onPress={() => router.push(`/product/${product.id}` as any)}
      className={`rounded-2xl border border-gray-100 bg-white p-3 shadow-sm ${isFlashSale ? 'w-40' : ''}`}
      style={!isFlashSale ? { width } : {}}>
      {isFlashSale ? (
        <View className="absolute left-2 top-2 z-10 rounded-md bg-coral px-2 py-1">
          <Text className="text-[10px] font-bold text-white">
            -{Math.round((1 - product.sale_price! / product.price) * 100)}%
          </Text>
        </View>
      ) : (
        <TouchableOpacity
          onPress={handleHeartPress}
          className="absolute right-3 top-3 z-10 h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm">
          <Heart
            size={18}
            color={isSaved ? '#e95149' : '#9CA3AF'}
            fill={isSaved ? '#e95149' : 'transparent'}
          />
        </TouchableOpacity>
      )}

      {/* GIỮ NGUYÊN CSS GỐC CỦA BẠN */}
      <View
        className={`mb-3 items-center justify-center rounded-xl bg-gray-50 p-2 ${isFlashSale ? 'h-28' : 'h-32'}`}>
        {imageSrc ? (
          <Image source={imageSrc} className="h-full w-full" resizeMode="contain" />
        ) : (
          <Camera size={32} color="#9CA3AF" />
        )}
      </View>

      {!isFlashSale && (
        <View className="mb-1 flex-row items-center gap-1">
          <Star size={14} color="#EAB308" fill="#EAB308" />
          <Text className="text-xs font-medium text-gray-700">
            {product.rating} <Text className="text-gray-400">({product.reviews})</Text>
          </Text>
        </View>
      )}

      <Text
        className="mb-1 text-sm font-medium leading-tight text-dark"
        numberOfLines={isFlashSale ? 1 : 2}>
        {product.name}
      </Text>

      {isFlashSale ? (
        <View className="mb-3 flex-row items-center gap-2">
          <Text className="font-bold text-primary">${product.sale_price!.toFixed(2)}</Text>
          <Text className="text-xs text-gray-400 line-through">${product.price.toFixed(2)}</Text>
        </View>
      ) : (
        <View className="mt-2 flex-row items-center justify-between">
          <Text className="text-lg font-bold text-dark">
            ${(product.sale_price ?? product.price).toFixed(2)}
          </Text>
          <TouchableOpacity
            className="h-8 w-8 items-center justify-center rounded-full bg-primary"
            onPress={(e) => {
              e.stopPropagation?.();
              addToCart(product as any);
            }}>
            <Plus size={18} color="white" />
          </TouchableOpacity>
        </View>
      )}
    </TouchableOpacity>
  );
}
