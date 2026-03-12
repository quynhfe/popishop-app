import React, { createContext, useContext, useState, useRef, useCallback } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import { X } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type ToastType = 'success' | 'warning' | 'error';

interface ToastOptions {
  message: string;
  type?: ToastType;
}

interface ToastContextType {
  showToast: (options: ToastOptions) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

const toastConfig = {
  success: { bg: '#E8F5E9', border: '#5BAD72', icon: '🐱', textColor: '#1b0f0e' },
  warning: { bg: '#FEF3C7', border: '#EAB308', icon: '🙀', textColor: '#1b0f0e' },
  error: { bg: '#FDE8E8', border: '#EF4444', icon: '😿', textColor: '#1b0f0e' },
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<ToastOptions | null>(null);

  const translateY = useRef(new Animated.Value(-150)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const insets = useSafeAreaInsets();

  const hideToast = useCallback(() => {
    Animated.parallel([
      Animated.timing(translateY, { toValue: -150, duration: 300, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start(() => setToast(null));
  }, [translateY, opacity]);

  const showToast = useCallback(
    (options: ToastOptions) => {
      setToast(options);
      if (timerRef.current) clearTimeout(timerRef.current);

      Animated.parallel([
        Animated.timing(translateY, { toValue: 0, duration: 300, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 300, useNativeDriver: true }),
      ]).start();

      timerRef.current = setTimeout(() => {
        hideToast();
      }, 3000);
    },
    [translateY, opacity, hideToast]
  );

  const currentConfig = toastConfig[toast?.type || 'success'];

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <View
          style={{
            position: 'absolute',
            top: insets.top + 10,
            left: 0,
            right: 0,
            zIndex: 99999,
            elevation: 99999,
          }}
          className="flex items-center px-4"
          pointerEvents="box-none">
          <Animated.View
            style={{
              transform: [{ translateY }],
              opacity,
              backgroundColor: currentConfig.bg,
              borderColor: currentConfig.border,
              borderWidth: 1,
            }}
            className="w-full max-w-sm flex-row items-center gap-3 rounded-full px-5 py-3 shadow-xl">
            <View className="h-8 w-8 items-center justify-center rounded-full bg-black">
              <Text className="text-xl leading-none">{currentConfig.icon}</Text>
            </View>
            <View className="flex-1">
              <Text
                style={{ color: currentConfig.textColor }}
                className="text-[15px] font-bold leading-tight"
                numberOfLines={2}>
                {toast.message}
              </Text>
            </View>
            <TouchableOpacity onPress={hideToast} className="rounded-full p-1" activeOpacity={0.6}>
              <X size={16} color={currentConfig.border} />
            </TouchableOpacity>
          </Animated.View>
        </View>
      )}
    </ToastContext.Provider>
  );
}

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within a ToastProvider');
  return context;
};
