import { useState } from 'react';
import { Platform, View, Text, TouchableOpacity, TextInput, Image, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Bell, Search, SlidersHorizontal, Zap, Heart, Star, Plus } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MOCK_PRODUCTS, Product } from '../../../data/mockData';
import { useAuth } from '~/contexts/AuthContext';
import { useCart } from '~/contexts/CartContext';
import { getImageSource } from '~/utils/image';
const categories = ['All', 'Instant', 'DSLR', 'Mirrorless', 'Canon', 'Nikon', 'Casio', 'Panasonic', 'Accessories'];

export default function HomeScreen() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { user } = useAuth();
  const { addToCart } = useCart();

  const saleProducts = MOCK_PRODUCTS.filter((p: Product) => p.sale_price);
  const displayProducts =
    activeCategory === 'All'
      ? MOCK_PRODUCTS
      : MOCK_PRODUCTS.filter((p: Product) => p.category === activeCategory);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      {/* Header — fixed outside ScrollView (no sticky in RN) */}
      <View className="bg-background/90 flex-row items-center justify-between px-4 py-3">
        <View className="flex-row items-center gap-3">
          <View className="bg-primary/20 h-10 w-10 items-center justify-center rounded-full">
            <Text className="text-base">👤</Text>
          </View>
          <View>
            <Text className="text-xs text-gray-500">{getGreeting()},</Text>
            <Text className="text-lg font-bold text-dark">Hi, {user?.name ?? 'Guest'} 👋</Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={() => router.push('/notifications')}
          className="relative h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm">
          <Bell size={20} color="#374151" />
          <View className="absolute right-2 top-2 h-2 w-2 rounded-full bg-coral" />
        </TouchableOpacity>
      </View>

      {/* Search Bar — also fixed above scroll */}
      <View className="mx-4 flex-row items-center gap-3 rounded-full border border-gray-100 bg-white px-4 py-2 shadow-sm">
        <Search size={20} color="#9CA3AF" />
        <TextInput
          className="flex-1 items-center text-sm text-dark"
          placeholder="Search for your next camera..."
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={{
            textAlignVertical: 'center',
            paddingTop: 0,
            paddingBottom: 0,
            includeFontPadding: false,
            lineHeight: Platform.OS === 'ios' ? 0 : undefined,
          }}
        />
        <TouchableOpacity>
          <SlidersHorizontal size={20} color="#3B82F6" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Banner */}
        <View className="px-4 py-4">
          <View className="overflow-hidden rounded-2xl bg-primary p-6">
            <View className="w-2/3">
              <View className="mb-2 self-start rounded-md bg-white/20 px-2 py-1">
                <Text className="text-xs font-semibold text-white">NEW ARRIVALS 📸</Text>
              </View>
              <Text className="mb-1 text-xl font-bold text-white">Polaroid Now+</Text>
              <Text className="mb-3 text-sm text-white/90">Connect to create more.</Text>
              <TouchableOpacity className="self-start rounded-full bg-white px-4 py-2">
                <Text className="text-sm font-bold text-primary">Shop Now</Text>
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
                  className={`rounded-full px-5 py-2 shadow-sm ${activeCategory === cat ? 'bg-primary' : 'border border-gray-100 bg-white'}`}>
                  <Text
                    className={`text-sm font-medium ${activeCategory === cat ? 'text-white' : 'text-gray-700'}`}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Flash Sale */}
        <View className="py-4">
          <View className="mb-4 flex-row items-end justify-between px-4">
            <View>
              <View className="flex-row items-center gap-2">
                <Text className="text-lg font-bold text-dark">Flash Sale</Text>
                <Zap size={20} color="#EAB308" fill="#EAB308" />
              </View>
              <View className="mt-1 flex-row gap-1">
                <Text className="text-xs font-medium text-gray-600">Ends in:</Text>
                <View className="rounded bg-red-100 px-1.5 py-0.5">
                  <Text className="text-xs font-medium text-coral">02</Text>
                </View>
                <Text className="text-xs text-gray-600">:</Text>
                <View className="rounded bg-red-100 px-1.5 py-0.5">
                  <Text className="text-xs font-medium text-coral">45</Text>
                </View>
                <Text className="text-xs text-gray-600">:</Text>
                <View className="rounded bg-red-100 px-1.5 py-0.5">
                  <Text className="text-xs font-medium text-coral">12</Text>
                </View>
              </View>
            </View>
            <TouchableOpacity onPress={() => router.push('/(tabs)/explore' as any)}>
              <Text className="text-sm font-medium text-primary">See All</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row gap-4 px-4 pb-4">
              {saleProducts.map((product: Product) => (
                <TouchableOpacity
                  key={product.id}
                  onPress={() => router.push(`/product/${product.id}` as any)}
                  className="w-40 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm">
                  <View className="absolute left-2 top-2 z-10 rounded-md bg-coral px-2 py-1">
                    <Text className="text-[10px] font-bold text-white">
                      -{Math.round((1 - product.sale_price! / product.price) * 100)}%
                    </Text>
                  </View>
                  <View className="mb-3 h-28 items-center justify-center rounded-xl bg-gray-50 p-2">
                    <Image
                      source={getImageSource(product.image_url)}
                      className="h-full w-full"
                      resizeMode="contain"
                    />
                  </View>
                  <Text className="mb-1 text-sm font-medium text-dark" numberOfLines={1}>
                    {product.name}
                  </Text>
                  <View className="mb-3 flex-row items-center gap-2">
                    <Text className="font-bold text-primary">
                      ${product.sale_price!.toFixed(2)}
                    </Text>
                    <Text className="text-xs text-gray-400 line-through">
                      ${product.price.toFixed(2)}
                    </Text>
                  </View>
                  <TouchableOpacity
                    className="w-full items-center rounded-xl bg-dark py-2"
                    onPress={(e) => { e.stopPropagation?.(); addToCart(product); }}
                  >
                    <Text className="text-sm font-semibold text-white">Add to Cart</Text>
                  </TouchableOpacity>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Featured Products — 2-column grid */}
        <View className="px-4 py-2 pb-8">
          <Text className="mb-4 text-lg font-bold text-dark">Featured for You</Text>
          <View className="flex-row flex-wrap gap-4">
            {displayProducts.map((product: Product) => (
              <TouchableOpacity
                key={product.id}
                onPress={() => router.push(`/product/${product.id}` as any)}
                className="rounded-2xl border border-gray-100 bg-white p-3 shadow-sm"
                style={{ width: '47%' }}>
                <TouchableOpacity className="absolute right-3 top-3 z-10 h-8 w-8 items-center justify-center rounded-full bg-white/80">
                  <Heart size={18} color="#9CA3AF" />
                </TouchableOpacity>
                <View className="mb-3 h-32 items-center justify-center rounded-xl bg-gray-50 p-2">
                  <Image
                    source={getImageSource(product.image_url)}
                    className="h-full w-full"
                    resizeMode="contain"
                  />
                </View>
                <View className="mb-1 flex-row items-center gap-1">
                  <Star size={14} color="#EAB308" fill="#EAB308" />
                  <Text className="text-xs font-medium text-gray-700">
                    {product.rating} <Text className="text-gray-400">({product.reviews})</Text>
                  </Text>
                </View>
                <Text
                  className="mb-1 text-sm font-medium leading-tight text-dark"
                  numberOfLines={2}>
                  {product.name}
                </Text>
                <View className="mt-2 flex-row items-center justify-between">
                  <Text className="text-lg font-bold text-dark">
                    ${(product.sale_price ?? product.price).toFixed(2)}
                  </Text>
                  <TouchableOpacity
                    className="h-8 w-8 items-center justify-center rounded-full bg-primary"
                    onPress={(e) => { e.stopPropagation?.(); addToCart(product); }}
                  >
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
