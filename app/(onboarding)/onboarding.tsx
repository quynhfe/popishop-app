import { useState } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { clsx } from 'clsx';

const slideImage = require('../../assets/logo.png');
const slides = [
  {
    id: 1,
    title: 'Discover Amazing Cameras',
    subtitle: 'Explore hundreds of digital cameras for every style',
    theme: 'bg-primary/10',
    dotColor: 'bg-primary',
    activeDotHex: '#3B82F6',
    image: slideImage,
  },
  {
    id: 2,
    title: 'Shop With Ease',
    subtitle: 'Add to cart, compare, and checkout in seconds',
    theme: 'bg-coral/10',
    dotColor: 'bg-coral',
    activeDotHex: '#FF6B6B',
    image: slideImage,
  },
  {
    id: 3,
    title: 'Track Your Orders',
    subtitle: 'Follow every order and see your purchase history',
    theme: 'bg-green/10',
    dotColor: 'bg-green',
    activeDotHex: '#4ECDC4',
    image: slideImage,
  },
];

const dotColorMap: Record<string, string> = {
  'bg-primary': 'bg-primary',
  'bg-coral': 'bg-coral',
  'bg-green': 'bg-green',
};

export default function OnboardingScreen() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const router = useRouter();

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      router.replace('/(onboarding)/login');
    }
  };

  const handleSkip = () => {
    router.replace('/(onboarding)/login');
  };

  const slide = slides[currentSlide];

  return (
    <View className="flex-1 flex-col bg-background">
      {/* Header */}
      <View className="min-h-[88px] flex-row items-center justify-end p-6 pt-12">
        <TouchableOpacity onPress={handleSkip} activeOpacity={0.7}>
          <Text className="text-base font-bold tracking-wide text-primary">Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Slide Content */}
      <View className="flex-1 items-center justify-center gap-8 px-6">
        <View
          className={clsx(
            'mb-8 h-72 w-72 items-center justify-center overflow-hidden rounded-2xl',
            slide.theme
          )}>
          <Image source={slide.image} className="h-full w-full" resizeMode="contain" />
        </View>
        <View className="items-center gap-3">
          <Text className="text-center text-3xl font-extrabold text-dark">{slide.title}</Text>
          <Text className="px-4 text-center text-lg text-gray-500">{slide.subtitle}</Text>
        </View>
      </View>

      {/* Footer */}
      <View className="items-center gap-8 p-6 pb-12">
        {/* Dots */}
        <View className="flex-row gap-3">
          {slides.map((_, index) => (
            <View
              key={index}
              className={clsx(
                'h-2.5 rounded-full',
                currentSlide === index ? `w-8 ${dotColorMap[slide.dotColor]}` : 'w-2.5 bg-gray-300'
              )}
            />
          ))}
        </View>

        {/* Button */}
        <TouchableOpacity
          onPress={handleNext}
          activeOpacity={0.8}
          className={clsx(
            'w-full items-center rounded-xl px-8 py-4 shadow-lg',
            dotColorMap[slide.dotColor]
          )}>
          <Text className="text-lg font-bold text-white">
            {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
          </Text>
        </TouchableOpacity>

        <Text className="text-sm text-gray-500">
          Already have an account?{' '}
          <Text
            onPress={() => router.push('/(onboarding)/login')}
            className="font-bold text-primary">
            Log In
          </Text>
        </Text>
      </View>
    </View>
  );
}
