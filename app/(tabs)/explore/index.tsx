import { useState, useEffect, useCallback, useMemo } from 'react';
import { Platform, View, Text, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams, useFocusEffect } from 'expo-router';
import { Search, SlidersHorizontal, Clock, X } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ProductCard from '~/components/ProductCard';
import FilterModal from '~/components/FilterModal';
import { getAllProducts, DBProduct } from '~/services/database';

const INITIAL_CATEGORIES = [
  { id: 1, name: 'Instant Cameras', icon: '📸', color: 'bg-pink-100', query: 'Instant' },
  { id: 2, name: 'DSLR', icon: '📷', color: 'bg-blue-100', query: 'DSLR' },
  { id: 3, name: 'Mirrorless', icon: '🎥', color: 'bg-purple-100', query: 'Mirrorless' },
  { id: 4, name: 'Canon', icon: '📸', color: 'bg-red-100', query: 'Canon' },
  { id: 5, name: 'Nikon', icon: '📷', color: 'bg-orange-100', query: 'Nikon' },
  { id: 6, name: 'Casio', icon: '🎞️', color: 'bg-green-100', query: 'Casio' },
  { id: 7, name: 'Panasonic', icon: '🎥', color: 'bg-cyan-100', query: 'Panasonic' },
  { id: 8, name: 'Accessories', icon: '🎒', color: 'bg-yellow-100', query: 'Accessories' },
];

export default function ExploreScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [isFilterVisible, setFilterVisible] = useState(false);

  // Dữ liệu SQLite
  const [products, setProducts] = useState<DBProduct[]>([]);

  // Filters State
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

  // Lấy dữ liệu thật từ DB
  useFocusEffect(
    useCallback(() => {
      setProducts(getAllProducts());
    }, [])
  );

  // Xử lý logic Params từ các trang khác truyền qua
  useEffect(() => {
    if (params.q) {
      setSearchQuery(params.q as string);
      saveSearch(params.q as string);
      router.setParams({ q: undefined });
    }
    if (params.openFilter === 'true') {
      setFilterVisible(true);
      router.setParams({ openFilter: undefined });
    }
  }, [params.q, params.openFilter]);

  useEffect(() => {
    loadRecentSearches();
  }, []);

  const loadRecentSearches = async () => {
    const saved = await AsyncStorage.getItem('recent_searches');
    if (saved) setRecentSearches(JSON.parse(saved));
  };

  const saveSearch = async (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    const updated = [trimmed, ...recentSearches.filter((q) => q !== trimmed)].slice(0, 10);
    setRecentSearches(updated);
    await AsyncStorage.setItem('recent_searches', JSON.stringify(updated));
  };

  // TÍNH TOÁN LINH ĐỘNG TỪ SQLITE (Thay vì Mock)
  const AVAILABLE_BRANDS = useMemo(
    () => Array.from(new Set(products.map((p) => p.brand).filter(Boolean))) as string[],
    [products]
  );
  const DYNAMIC_CATEGORIES = useMemo(
    () => Array.from(new Set(products.map((p) => p.category).filter(Boolean))) as string[],
    [products]
  );
  const AVAILABLE_COLORS = ['Black', 'Silver', 'Unknown']; // Fix cứng 3 màu như yêu cầu

  const handleCategoryPress = (query: string) => setSelectedCategory(query);

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const isFilteringOrSearching =
    searchQuery.trim() !== '' ||
    selectedCategory ||
    selectedColor ||
    selectedBrands.length > 0 ||
    minPrice ||
    maxPrice;

  // Lọc sản phẩm
  const filteredProducts = products.filter((p) => {
    const priceToUse = p.sale_price ?? p.price;
    return (
      (!searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (!selectedCategory || p.category === selectedCategory || p.brand === selectedCategory) &&
      (!selectedColor || true) && // Bỏ qua lọc màu sắc vì DB không có
      (selectedBrands.length === 0 || (p.brand && selectedBrands.includes(p.brand))) &&
      (!minPrice || priceToUse >= parseFloat(minPrice)) &&
      (!maxPrice || priceToUse <= parseFloat(maxPrice))
    );
  });

  const resetFilters = () => {
    setSelectedCategory(null);
    setSelectedColor(null);
    setSelectedBrands([]);
    setMinPrice('');
    setMaxPrice('');
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      {/* Search Bar Header */}
      <View className="bg-background/90 flex-row items-center gap-3 px-4 py-3">
        <TouchableOpacity
          onPress={() => {
            if (router.canGoBack()) {
              router.back();
            } else {
              router.push('/(tabs)/home' as any);
            }
          }}
          className="h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm">
          <Text className="text-xl text-dark">‹</Text>
        </TouchableOpacity>
        <View className="flex-1 flex-row items-center gap-3 rounded-full border border-gray-100 bg-white px-4 py-2.5 shadow-sm">
          <Search size={20} color="#9CA3AF" />
          <TextInput
            style={{
              textAlignVertical: 'center',
              paddingTop: 0,
              paddingBottom: 0,
              includeFontPadding: false,
              lineHeight: Platform.OS === 'ios' ? 0 : undefined,
            }}
            className="flex-1 text-sm text-dark"
            placeholder="Search products..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={() => saveSearch(searchQuery)}
            returnKeyType="search"
          />
          {!!searchQuery && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <X size={16} color="#9CA3AF" />
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity
          onPress={() => setFilterVisible(true)}
          className="h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm">
          <SlidersHorizontal size={20} color={isFilteringOrSearching ? '#3B82F6' : '#9CA3AF'} />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {!isFilteringOrSearching ? (
          <>
            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <View className="px-4 py-4">
                <View className="mb-4 flex-row items-center justify-between">
                  <Text className="text-base font-bold text-dark">Recent Searches</Text>
                  <TouchableOpacity
                    onPress={() => {
                      setRecentSearches([]);
                      AsyncStorage.removeItem('recent_searches');
                    }}>
                    <Text className="text-sm font-medium text-coral">Clear All</Text>
                  </TouchableOpacity>
                </View>
                <View className="flex-row flex-wrap gap-2">
                  {recentSearches.map((search, i) => (
                    <TouchableOpacity
                      key={i}
                      onPress={() => {
                        setSearchQuery(search);
                        saveSearch(search);
                      }}
                      className="flex-row items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2">
                      <Clock size={14} color="#9CA3AF" />
                      <Text className="text-sm text-gray-600">{search}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {/* Categories */}
            <View className="px-4 py-6">
              <Text className="mb-4 text-base font-bold text-dark">Browse Categories</Text>
              <View className="flex-row flex-wrap gap-4">
                {INITIAL_CATEGORIES.map((category) => (
                  <TouchableOpacity
                    key={category.id}
                    onPress={() => handleCategoryPress(category.query)}
                    className="items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
                    style={{ width: '47%' }}>
                    <View
                      className={`h-16 w-16 rounded-full ${category.color} items-center justify-center`}>
                      <Text className="text-3xl">{category.icon}</Text>
                    </View>
                    <Text className="text-center text-sm font-bold text-dark">{category.name}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </>
        ) : (
          /* Results View */
          <View className="px-4 py-4 pb-8">
            <View className="mb-4 flex-row items-center justify-between">
              <Text className="text-lg font-bold text-dark">
                Results {searchQuery ? `for "${searchQuery}"` : 'Filtered'} (
                {filteredProducts.length})
              </Text>
              {(selectedCategory ||
                selectedColor ||
                selectedBrands.length > 0 ||
                minPrice ||
                maxPrice) && (
                <TouchableOpacity onPress={resetFilters}>
                  <Text className="text-sm font-medium text-coral">Clear Filters</Text>
                </TouchableOpacity>
              )}
            </View>

            {filteredProducts.length === 0 ? (
              <View className="items-center justify-center py-12">
                <Text className="text-base text-gray-500">No products found.</Text>
              </View>
            ) : (
              <View className="flex-row flex-wrap gap-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </View>
            )}
          </View>
        )}
      </ScrollView>

      <FilterModal
        visible={isFilterVisible}
        onClose={() => setFilterVisible(false)}
        onReset={resetFilters}
        categories={DYNAMIC_CATEGORIES}
        colors={AVAILABLE_COLORS}
        brands={AVAILABLE_BRANDS}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedColor={selectedColor}
        setSelectedColor={setSelectedColor}
        selectedBrands={selectedBrands}
        toggleBrand={toggleBrand}
        minPrice={minPrice}
        setMinPrice={setMinPrice}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
      />
    </SafeAreaView>
  );
}
