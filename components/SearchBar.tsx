import React from 'react';
import { View, TextInput, TouchableOpacity, Platform } from 'react-native';
import { Search, SlidersHorizontal, X } from 'lucide-react-native';

interface SearchBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSubmit?: () => void;
  onFilterPress?: () => void;
  hasActiveFilters?: boolean;
  placeholder?: string;
  containerClassName?: string;
}

export default function SearchBar({
  searchQuery,
  setSearchQuery,
  onSubmit,
  onFilterPress,
  hasActiveFilters = false,
  placeholder = 'Search for your next camera...',
  containerClassName = 'flex-row items-center gap-3 rounded-full border border-gray-100 bg-white px-4 py-2 shadow-sm',
}: SearchBarProps) {
  return (
    <View className={containerClassName}>
      <Search size={20} color="#9CA3AF" />
      <TextInput
        className="flex-1 items-center text-sm text-dark"
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        value={searchQuery}
        onChangeText={setSearchQuery}
        onSubmitEditing={onSubmit}
        returnKeyType="search"
        autoFocus={false}
        style={{
          textAlignVertical: 'center',
          paddingTop: 0,
          paddingBottom: 0,
          includeFontPadding: false,
          lineHeight: Platform.OS === 'ios' ? 0 : undefined,
        }}
      />
      {!!searchQuery && (
        <TouchableOpacity onPress={() => setSearchQuery('')}>
          <X size={16} color="#9CA3AF" />
        </TouchableOpacity>
      )}
      {onFilterPress && (
        <TouchableOpacity onPress={onFilterPress}>
          <SlidersHorizontal size={20} color={hasActiveFilters ? '#3B82F6' : '#9CA3AF'} />
        </TouchableOpacity>
      )}
    </View>
  );
}
