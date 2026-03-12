// components/FilterModal.tsx
import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Modal,
  Dimensions,
} from 'react-native';
import { Heart, Check, ArrowRight } from 'lucide-react-native';
import { GestureHandlerRootView, GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  runOnJS,
  withTiming,
} from 'react-native-reanimated';

interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
  onReset: () => void;
  categories: string[];
  colors: string[];
  brands: string[];
  selectedCategory: string | null;
  setSelectedCategory: (cat: string | null) => void;
  selectedColor: string | null;
  setSelectedColor: (color: string | null) => void;
  selectedBrands: string[];
  toggleBrand: (brand: string) => void;
  minPrice: string;
  setMinPrice: (val: string) => void;
  maxPrice: string;
  setMaxPrice: (val: string) => void;
}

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

const SCREEN_WIDTH = Dimensions.get('window').width;
const TRACK_WIDTH = SCREEN_WIDTH - 48; // Chiều rộng màn hình trừ đi padding 2 bên (px-6 = 24 * 2)
const MAX_PRICE_LIMIT = 1000;
const THUMB_SIZE = 32; // Kích thước nút kéo

// Component con: Thanh trượt giá (Price Slider) sử dụng RNGH + Reanimated
function PriceRangeSlider({ minPrice, maxPrice, setMinPrice, setMaxPrice }: any) {
  // Parsing an toàn để tránh lỗi NaN khi reset về chuỗi rỗng
  const minVal = parseInt(minPrice) || 0;
  const maxVal = parseInt(maxPrice) || MAX_PRICE_LIMIT;

  const minPos = useSharedValue((minVal / MAX_PRICE_LIMIT) * TRACK_WIDTH);
  const maxPos = useSharedValue((maxVal / MAX_PRICE_LIMIT) * TRACK_WIDTH);

  const minOffset = useSharedValue(0);
  const maxOffset = useSharedValue(0);

  // Animate nút trượt khi nhập số trực tiếp bằng bàn phím hoặc nhấn Reset
  useEffect(() => {
    minPos.value = withTiming((minVal / MAX_PRICE_LIMIT) * TRACK_WIDTH, { duration: 200 });
    maxPos.value = withTiming((maxVal / MAX_PRICE_LIMIT) * TRACK_WIDTH, { duration: 200 });
  }, [minVal, maxVal]);

  const updateMinState = (val: number) => setMinPrice(val.toString());
  const updateMaxState = (val: number) => setMaxPrice(val.toString());

  // Xử lý kéo mốc Nhỏ nhất (Min)
  const minPan = Gesture.Pan()
    .onBegin(() => {
      minOffset.value = minPos.value;
    })
    .onUpdate((e) => {
      let newPos = minOffset.value + e.translationX;
      // Không cho kéo vượt mốc Max (trừ đi 1 khoảng bằng THUMB_SIZE để không đè lên nhau)
      newPos = Math.max(0, Math.min(newPos, maxPos.value - THUMB_SIZE));
      minPos.value = newPos;
    })
    .onEnd(() => {
      const val = Math.round((minPos.value / TRACK_WIDTH) * MAX_PRICE_LIMIT);
      runOnJS(updateMinState)(val);
    });

  // Xử lý kéo mốc Lớn nhất (Max)
  const maxPan = Gesture.Pan()
    .onBegin(() => {
      maxOffset.value = maxPos.value;
    })
    .onUpdate((e) => {
      let newPos = maxOffset.value + e.translationX;
      // Không cho kéo lùi qua mốc Min
      newPos = Math.max(minPos.value + THUMB_SIZE, Math.min(newPos, TRACK_WIDTH));
      maxPos.value = newPos;
    })
    .onEnd(() => {
      const val = Math.round((maxPos.value / TRACK_WIDTH) * MAX_PRICE_LIMIT);
      runOnJS(updateMaxState)(val);
    });

  // Reanimated Styles
  const minThumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: minPos.value - THUMB_SIZE / 2 }],
  }));

  const maxThumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: maxPos.value - THUMB_SIZE / 2 }],
  }));

  const trackHighlightStyle = useAnimatedStyle(() => ({
    left: minPos.value,
    width: maxPos.value - minPos.value,
  }));

  return (
    <View className="relative h-12 w-full justify-center">
      <View className="relative h-2 w-full rounded-full bg-gray-200">
        <Animated.View
          className="absolute h-full rounded-full bg-primary"
          style={trackHighlightStyle}
        />

        <GestureDetector gesture={minPan}>
          <Animated.View
            className="absolute top-1/2 z-10 items-center justify-center rounded-full border-2 border-primary bg-white shadow-md"
            style={[
              { width: THUMB_SIZE, height: THUMB_SIZE, marginTop: -THUMB_SIZE / 2 },
              minThumbStyle,
            ]}
            hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}>
            <Heart size={14} color="#5B9BD5" fill="#5B9BD5" />
          </Animated.View>
        </GestureDetector>

        <GestureDetector gesture={maxPan}>
          <Animated.View
            className="absolute top-1/2 z-20 items-center justify-center rounded-full border-2 border-primary bg-white shadow-md"
            style={[
              { width: THUMB_SIZE, height: THUMB_SIZE, marginTop: -THUMB_SIZE / 2 },
              maxThumbStyle,
            ]}
            hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}>
            <Heart size={14} color="#5B9BD5" fill="#5B9BD5" />
          </Animated.View>
        </GestureDetector>
      </View>
    </View>
  );
}

export default function FilterModal(props: FilterModalProps) {
  return (
    <Modal visible={props.visible} animationType="slide" transparent>
      {/* Bắt buộc phải có GestureHandlerRootView bọc ngoài khi dùng Gesture trong Modal trên Android */}
      <GestureHandlerRootView style={{ flex: 1 }}>
        <View className="flex-1 justify-end bg-black/40">
          {/* Overlay Vùng mờ để nhấn vào đóng modal */}
          <TouchableOpacity
            style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }}
            activeOpacity={1}
            onPress={props.onClose}
          />

          {/* Vùng nội dung Modal (Bottom Sheet) */}
          <View className="z-10 h-[85%] rounded-t-[28px] bg-[#F5F3EE] shadow-2xl">
            {/* Thanh kéo phía trên */}
            <View className="flex h-8 w-full items-center justify-center">
              <View className="h-1.5 w-12 rounded-full bg-gray-300" />
            </View>

            <ScrollView className="px-6 pb-10" showsVerticalScrollIndicator={false}>
              <View className="mb-6 flex-row items-center justify-between">
                <Text className="text-3xl font-extrabold text-dark">Filters</Text>
                <TouchableOpacity onPress={props.onReset}>
                  <Text className="text-sm font-bold uppercase tracking-wider text-coral">
                    Reset
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Categories */}
              <View className="mb-8">
                <Text className="mb-4 text-lg font-bold text-dark">Categories</Text>
                <View className="flex-row flex-wrap gap-2">
                  <TouchableOpacity
                    onPress={() => props.setSelectedCategory(null)}
                    className={`rounded-full px-5 py-2 shadow-sm ${!props.selectedCategory ? 'bg-primary' : 'border border-gray-200 bg-white'}`}>
                    <Text
                      className={`text-sm font-semibold ${!props.selectedCategory ? 'text-white' : 'text-gray-600'}`}>
                      All
                    </Text>
                  </TouchableOpacity>
                  {props.categories.map((cat) => (
                    <TouchableOpacity
                      key={cat}
                      onPress={() => props.setSelectedCategory(cat)}
                      className={`rounded-full border px-5 py-2 ${props.selectedCategory === cat ? 'border-coral/30 bg-coral/10' : 'border-gray-200 bg-white shadow-sm'}`}>
                      <Text
                        className={`text-sm font-semibold ${props.selectedCategory === cat ? 'text-coral' : 'text-gray-600'}`}>
                        {cat}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Price Range with Gesture Slider */}
              <View className="mb-8">
                <Text className="mb-4 text-lg font-bold text-dark">Price Range</Text>

                <PriceRangeSlider
                  minPrice={props.minPrice}
                  maxPrice={props.maxPrice}
                  setMinPrice={props.setMinPrice}
                  setMaxPrice={props.setMaxPrice}
                />

                <View className="mt-4 flex-row gap-4">
                  <View className="flex-1">
                    <Text className="mb-1 text-xs font-bold uppercase text-gray-400">
                      Min Price
                    </Text>
                    <TextInput
                      className="w-full rounded-xl bg-white px-4 py-3 font-semibold text-dark shadow-sm"
                      placeholder="$0"
                      keyboardType="numeric"
                      value={props.minPrice}
                      onChangeText={props.setMinPrice}
                    />
                  </View>
                  <View className="flex-1">
                    <Text className="mb-1 text-xs font-bold uppercase text-gray-400">
                      Max Price
                    </Text>
                    <TextInput
                      className="w-full rounded-xl bg-white px-4 py-3 font-semibold text-dark shadow-sm"
                      placeholder={`$${MAX_PRICE_LIMIT}`}
                      keyboardType="numeric"
                      value={props.maxPrice}
                      onChangeText={props.setMaxPrice}
                    />
                  </View>
                </View>
              </View>

              {/* Color */}
              <View className="mb-8">
                <Text className="mb-4 text-lg font-bold text-dark">Color</Text>
                <View className="flex-row flex-wrap gap-3">
                  {props.colors.map((color) => {
                    const isSelected = props.selectedColor === color;
                    return (
                      <TouchableOpacity
                        key={color}
                        onPress={() => props.setSelectedColor(isSelected ? null : color)}
                        className={`h-10 w-10 items-center justify-center rounded-full ${isSelected ? 'border-2 border-primary' : ''}`}
                        style={{
                          backgroundColor: colorCodeMap[color] || '#CCCCCC',
                          borderWidth: isSelected || color === 'White' ? 2 : 0,
                          borderColor: isSelected ? '#5B9BD5' : '#E2E8F0',
                        }}>
                        {isSelected && (
                          <Check size={16} color={color === 'White' ? 'black' : 'white'} />
                        )}
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              {/* Brand */}
              <View className="mb-10">
                <Text className="mb-4 text-lg font-bold text-dark">Brand</Text>
                <View className="flex-row flex-wrap gap-y-3">
                  {props.brands.map((brand) => {
                    const isChecked = props.selectedBrands.includes(brand);
                    return (
                      <TouchableOpacity
                        key={brand}
                        onPress={() => props.toggleBrand(brand)}
                        className="w-1/2 flex-row items-center gap-3">
                        <View
                          className={`h-6 w-6 items-center justify-center rounded-md border-2 ${isChecked ? 'border-primary bg-primary' : 'border-gray-300 bg-white'}`}>
                          {isChecked && <Check size={14} color="white" />}
                        </View>
                        <Text className="font-medium text-gray-700">{brand}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              {/* CTA Button */}
              <TouchableOpacity
                onPress={props.onClose}
                activeOpacity={0.8}
                className="mb-8 h-16 w-full flex-row items-center justify-center gap-2 rounded-2xl bg-coral shadow-lg">
                <Text className="text-xl font-bold text-white">Apply Filter</Text>
                <ArrowRight size={24} color="white" />
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </GestureHandlerRootView>
    </Modal>
  );
}
