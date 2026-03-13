import { useState, useMemo, useCallback } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { Heart } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useWishlist } from '~/contexts/WishlistContext';
import ProductCard from '~/components/ProductCard';
import SearchBar from '~/components/SearchBar';
import ConfirmDialog from '~/components/ConfirmDialog';
import FilterModal from '~/components/FilterModal';

// IMPORT DATABASE THAY VÌ
import { getAllProducts, DBProduct } from '~/services/database';

export default function WishlistScreen() {
  const router = useRouter();
  const { wishlist, removeFromWishlist } = useWishlist();

  // State lưu danh sách sản phẩm từ DB để tạo bộ lọc
  const [allProducts, setAllProducts] = useState<DBProduct[]>([]);

  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterVisible, setFilterVisible] = useState(false);
  const [productToRemove, setProductToRemove] = useState<DBProduct | null>(null);

  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

  // Lấy dữ liệu từ SQLite để build các option cho Modal Filter
  useFocusEffect(
    useCallback(() => {
      setAllProducts(getAllProducts());
    }, [])
  );

  // TÍNH TOÁN LINH ĐỘNG TỪ SQLITE
  const AVAILABLE_BRANDS = useMemo(
    () => Array.from(new Set(allProducts.map((p) => p.brand).filter(Boolean))) as string[],
    [allProducts]
  );
  const DYNAMIC_CATEGORIES = useMemo(
    () => Array.from(new Set(allProducts.map((p) => p.category).filter(Boolean))) as string[],
    [allProducts]
  );
  const AVAILABLE_COLORS = ['Black', 'Silver', 'Unknown'];

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const resetFilters = () => {
    setSelectedCategory(null);
    setSelectedColor(null);
    setSelectedBrands([]);
    setMinPrice('');
    setMaxPrice('');
  };

  const filteredWishlist = wishlist.filter((p: any) => {
    const priceToUse = p.sale_price ?? p.price;
    return (
      (!searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (!selectedCategory || p.category === selectedCategory || p.brand === selectedCategory) &&
      (!selectedColor || true) && // Bỏ qua lọc màu vì DB không có trường này
      (selectedBrands.length === 0 || (p.brand && selectedBrands.includes(p.brand))) &&
      (!minPrice || priceToUse >= parseFloat(minPrice)) &&
      (!maxPrice || priceToUse <= parseFloat(maxPrice))
    );
  });

  const handleConfirmRemove = () => {
    if (productToRemove) {
      // Đảm bảo truyền string ID vào context
      removeFromWishlist(productToRemove.id.toString());
      setProductToRemove(null);
    }
  };

  const hasFilters = !!(
    selectedCategory ||
    selectedColor ||
    selectedBrands.length > 0 ||
    minPrice ||
    maxPrice
  );

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      {/* Header & Search */}
      <View className="border-b border-gray-100 bg-white/90 px-4 pb-3 pt-3">
        <View className="mb-4 flex-row items-center gap-3 px-1">
          <TouchableOpacity
            onPress={() => {
              if (router.canGoBack()) {
                router.back();
              } else {
                router.push('/(tabs)/home' as any);
              }
            }}
            className="h-10 w-10 items-center justify-center rounded-full border border-gray-100 bg-gray-50 shadow-sm">
            <Text className="text-xl text-dark">‹</Text>
          </TouchableOpacity>
          <Text className="text-2xl font-bold text-dark">My Wishlist</Text>
        </View>

        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onFilterPress={() => setFilterVisible(true)}
          hasActiveFilters={hasFilters}
          containerClassName="flex-row items-center gap-3 rounded-full border border-gray-100 bg-white px-4 py-2.5 shadow-sm"
        />
      </View>

      <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
        {wishlist.length > 0 ? (
          filteredWishlist.length > 0 ? (
            <View className="flex-row flex-wrap gap-4 pb-8">
              {filteredWishlist.map((product: any) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlistScreen={true}
                  onRemoveRequest={setProductToRemove as any}
                />
              ))}
            </View>
          ) : (
            <View className="items-center justify-center py-20">
              <Text className="text-gray-500">No saved items match your filter.</Text>
              <TouchableOpacity onPress={resetFilters} className="mt-4">
                <Text className="font-bold text-coral">Clear Filters</Text>
              </TouchableOpacity>
            </View>
          )
        ) : (
          <View className="flex-1 items-center justify-center py-32">
            <View className="mb-6 h-24 w-24 items-center justify-center rounded-full bg-gray-100">
              <Heart size={40} color="#9CA3AF" />
            </View>
            <Text className="mb-2 text-xl font-bold text-dark">Your wishlist is empty</Text>
            <Text className="mb-8 px-8 text-center text-gray-500">
              Tap the heart icon on any product to save it for later.
            </Text>
            <TouchableOpacity
              onPress={() => router.push('/(tabs)/home' as any)}
              activeOpacity={0.8}
              className="rounded-2xl bg-primary px-8 py-3.5 shadow-lg">
              <Text className="font-bold text-white">Explore Products</Text>
            </TouchableOpacity>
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

      <ConfirmDialog
        visible={!!productToRemove}
        title="Remove Item?"
        message={`Are you sure you want to remove ${productToRemove?.name} from your wishlist?`}
        onConfirm={handleConfirmRemove}
        onCancel={() => setProductToRemove(null)}
      />
    </SafeAreaView>
  );
}
