import { useState, useRef, useCallback } from 'react';
import { Platform, View, Text, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { Bell, Search, SlidersHorizontal, Zap } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '~/contexts/AuthContext';
import ProductCard from '~/components/ProductCard';
import { getAllProducts, DBProduct } from '~/services/database';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const scrollViewRef = useRef<ScrollView>(null);

  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredY, setFeaturedY] = useState(0);

  // State lưu danh sách sản phẩm từ SQLite
  const [products, setProducts] = useState<DBProduct[]>([]);

  // Lấy dữ liệu từ SQLite mỗi khi màn hình Home được focus
  useFocusEffect(
    useCallback(() => {
      const data = getAllProducts();
      setProducts(data);
    }, [])
  );

  // Tính toán linh động các danh mục và danh sách từ 'products'
  const categories = [
    'All',
    ...Array.from(new Set(products.map((p) => p.category).filter(Boolean))),
  ];
  const saleProducts = products.filter((p) => p.sale_price != null && p.sale_price > 0);
  const displayProducts =
    activeCategory === 'All' ? products : products.filter((p) => p.category === activeCategory);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push({ pathname: '/(tabs)/explore', params: { q: searchQuery } });
      setSearchQuery('');
    }
  };

  const handleShopNow = () => {
    if (scrollViewRef.current && featuredY > 0) {
      scrollViewRef.current.scrollTo({ y: featuredY, animated: true });
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      {/* Header */}
      <View className="bg-background/90 flex-row items-center justify-between px-4 py-3">
        <View className="flex-row items-center gap-3">
          <View className="bg-primary/20 h-10 w-10 items-center justify-center rounded-full">
            <Text className="text-base">👤</Text>
          </View>
          <View>
            <Text className="text-xs text-gray-500">Welcome,</Text>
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

      {/* Search Bar */}
      <View className="mx-4 mb-2 flex-row items-center gap-3 rounded-full border border-gray-100 bg-white px-4 py-2 shadow-sm">
        <Search size={20} color="#9CA3AF" />
        <TextInput
          className="flex-1 items-center text-sm text-dark"
          placeholder="Search for your next camera..."
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
          style={{
            textAlignVertical: 'center',
            paddingTop: 0,
            paddingBottom: 0,
            includeFontPadding: false,
            lineHeight: Platform.OS === 'ios' ? 0 : undefined,
          }}
        />
        <TouchableOpacity
          onPress={() =>
            router.push({ pathname: '/(tabs)/explore', params: { openFilter: 'true' } })
          }>
          <SlidersHorizontal size={20} color="#3B82F6" />
        </TouchableOpacity>
      </View>

      <ScrollView ref={scrollViewRef} className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Banner */}
        <View className="px-4 py-4">
          <View className="overflow-hidden rounded-2xl bg-primary p-6">
            <View className="w-2/3">
              <View className="mb-2 self-start rounded-md bg-white/20 px-2 py-1">
                <Text className="text-xs font-semibold text-white">NEW ARRIVALS 📸</Text>
              </View>
              <Text className="mb-1 text-xl font-bold text-white">Polaroid Now+</Text>
              <TouchableOpacity
                onPress={handleShopNow}
                className="mt-3 self-start rounded-full bg-white px-4 py-2">
                <Text className="text-sm font-bold text-primary">Shop Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Flash Sale */}
        <View className="py-4">
          <View className="mb-4 flex-row items-end justify-between px-4">
            <View className="flex-row items-center gap-2">
              <Text className="text-lg font-bold text-dark">Flash Sale</Text>
              <Zap size={20} color="#EAB308" fill="#EAB308" />
            </View>
            <TouchableOpacity onPress={() => router.push('/(tabs)/explore' as any)}>
              <Text className="text-sm font-medium text-primary">See All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row gap-4 px-4 pb-4">
              {saleProducts.map((product) => (
                <ProductCard key={product.id} product={product as any} isFlashSale={true} />
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Category Chips */}
        <View className="px-4 py-2">
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row gap-3 pb-2">
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat as string}
                  onPress={() => setActiveCategory(cat as string)}
                  className={`rounded-full px-5 py-2 shadow-sm ${activeCategory === cat ? 'bg-primary' : 'border border-gray-100 bg-white'}`}>
                  <Text
                    className={`text-sm font-medium ${activeCategory === cat ? 'text-white' : 'text-gray-700'}`}>
                    {cat as string}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Featured Products */}
        <View className="px-4 py-2 pb-8" onLayout={(e) => setFeaturedY(e.nativeEvent.layout.y)}>
          <Text className="mb-4 text-lg font-bold text-dark">Featured for You</Text>
          <View className="flex-row flex-wrap gap-4">
            {displayProducts.map((product) => (
              <ProductCard key={product.id} product={product as any} />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
