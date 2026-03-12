import { useState } from 'react';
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
import { Camera, Mail, Lock, Eye, EyeOff, User } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../contexts/AuthContext';

export default function RegisterScreen() {
  const router = useRouter();
  const { register } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setIsLoading(true);
    try {
      await register(name, email, password);
      router.replace('/(onboarding)/login');
    } catch (err: any) {
      setError(err.message || 'Registration failed');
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
                Create Account 🚀
              </Text>

              <View className="mb-5 w-full">
                <Text className="mb-2 pl-1 text-sm font-medium text-gray-700">Full Name</Text>
                <View className="flex-row items-center rounded-xl bg-gray-50 px-4 py-3">
                  <User size={20} color="#9CA3AF" />
                  <TextInput
                    className="ml-3 flex-1 text-dark"
                    placeholder="Alex Johnson"
                    placeholderTextColor="#9CA3AF"
                    autoCapitalize="words"
                    value={name}
                    onChangeText={setName}
                  />
                </View>
              </View>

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

              <View className="mb-5 w-full">
                <Text className="mb-2 pl-1 text-sm font-medium text-gray-700">
                  Confirm Password
                </Text>
                <View className="flex-row items-center rounded-xl bg-gray-50 px-4 py-3">
                  <Lock size={20} color="#9CA3AF" />
                  <TextInput
                    className="ml-3 flex-1 text-dark"
                    placeholder="••••••••"
                    placeholderTextColor="#9CA3AF"
                    secureTextEntry={!showConfirmPassword}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                  />
                  <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                    {showConfirmPassword ? (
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

              <TouchableOpacity
                onPress={handleRegister}
                activeOpacity={0.8}
                disabled={isLoading}
                className={`mt-2 w-full items-center rounded-xl bg-primary py-4 shadow-md ${isLoading ? 'opacity-60' : ''}`}>
                {isLoading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text className="text-base font-bold text-white">Register</Text>
                )}
              </TouchableOpacity>

              <View className="mt-8 flex-row gap-1">
                <Text className="text-sm text-gray-600">Already have an account? </Text>
                <TouchableOpacity onPress={() => router.push('/(onboarding)/login')}>
                  <Text className="text-sm font-bold text-primary">Log In</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
