import { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Camera, Mail, Lock, Eye, EyeOff } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../contexts/AuthContext';
import * as authService from '../../services/authService';

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Auto-fill email if Remember Me is ON
  useEffect(() => {
    (async () => {
      const info = await authService.getRememberedInfo();
      if (info.status) {
        setEmail(info.email);
        setRememberMe(true);
      }
    })();
  }, []);

  const handleLogin = async () => {
    setError('');
    setIsLoading(true);
    try {
      const loggedInUser = await login(email, password);
      // Save remember me status
      await authService.setRememberMeStatus(email, rememberMe);
      
      if (loggedInUser.role === 'admin') {
        router.replace('/admin/(tabs)/dashboard' as any);
      } else {
        router.replace('/(tabs)/home' as any);
      }
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1">
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
          <View className="flex-1 items-center justify-center p-6">
            <View className="w-full items-center rounded-3xl bg-white p-8 shadow-xl">
              <View className="mb-6 flex-row items-center justify-center">
                <Camera size={32} color="#3B82F6" />
                <Text className="ml-2 text-xl font-bold text-dark">PopiDigicam</Text>
              </View>

              <Text className="mb-8 text-center text-3xl font-bold text-dark">
                Welcome Back! 👋
              </Text>

              <View className="mb-5 w-full">
                <Text className="mb-2 pl-1 text-sm font-medium text-gray-700">Email</Text>
                <View className="flex-row items-center rounded-xl bg-gray-50 px-4 py-3">
                  <Mail size={20} color="#9CA3AF" />
                  <TextInput
                    className="ml-3 flex-1 text-dark"
                    placeholder="meow@popidigicam.com"
                    placeholderTextColor="#9CA3AF"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                  />
                </View>
              </View>

              <View className="mb-5 w-full">
                <Text className="mb-2 pl-1 text-sm font-medium text-gray-700">Password</Text>
                <View className="flex-row items-center rounded-xl bg-gray-50 px-4 py-3">
                  <Lock size={20} color="#9CA3AF" />
                  <TextInput
                    className="ml-3 flex-1 text-dark"
                    placeholder="••••••••"
                    placeholderTextColor="#9CA3AF"
                    secureTextEntry={!showPassword}
                    value={password}
                    onChangeText={setPassword}
                  />
                  <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                    {showPassword ? (
                      <EyeOff size={20} color="#9CA3AF" />
                    ) : (
                      <Eye size={20} color="#9CA3AF" />
                    )}
                  </TouchableOpacity>
                </View>
              </View>

              {error ? (
                <View className="mb-4 w-full rounded-xl border border-red-200 bg-red-50 px-4 py-3">
                  <Text className="text-center text-sm text-red-600">{error}</Text>
                </View>
              ) : null}

              <View className="mb-6 w-full flex-row items-center justify-between px-1 pt-2">
                <TouchableOpacity
                  onPress={() => setRememberMe(!rememberMe)}
                  className="flex-row items-center gap-3"
                  activeOpacity={0.7}>
                  <View
                    className={`relative h-6 w-10 items-center justify-center rounded-full ${rememberMe ? 'bg-primary' : 'bg-gray-200'}`}>
                    <View
                      className={`absolute h-4 w-4 rounded-full bg-white ${rememberMe ? 'right-1' : 'left-1'}`}
                    />
                  </View>
                  <Text className="text-sm text-gray-700">Remember me</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => router.push('/(onboarding)/forgot-password')}>
                  <Text className="text-sm font-medium text-primary">Forgot Password?</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                onPress={handleLogin}
                activeOpacity={0.8}
                disabled={isLoading}
                className={`w-full items-center rounded-xl bg-primary py-4 shadow-md ${isLoading ? 'opacity-60' : ''}`}>
                {isLoading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text className="text-base font-bold text-white">Log In</Text>
                )}
              </TouchableOpacity>

              <View className="mt-8 flex-row gap-1">
                <Text className="text-sm text-gray-600">Don&apos;t have an account? </Text>
                <TouchableOpacity onPress={() => router.push('/(onboarding)/register')}>
                  <Text className="text-sm font-bold text-primary">Register</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
