import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { User, Mail, Phone, Camera } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import TopAppBar from '../components/TopAppBar';

export default function EditProfileScreen() {
  const router = useRouter();
  const [name, setName] = useState('Alex Johnson');
  const [email, setEmail] = useState('alex.johnson@example.com');
  const [phone, setPhone] = useState('+1 234 567 8900');

  const handleSave = () => {
    // TODO: save to backend
    console.log('Saved profile', { name, email, phone });
    if (router.canGoBack()) {
      router.back();
    } else {
      router.push('/(tabs)/profile' as any);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <TopAppBar title="Edit Profile" showBack={true} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1">
        <ScrollView
          className="flex-1 p-6"
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          {/* Avatar */}
          <View className="mb-8 items-center">
            <View className="relative">
              <Image
                source={{
                  uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOzmzf64Qda9V29eEdqRIl9Mpg3ipez_SPLZDCvVjPxkd9oIAQqY5qwaB2KkbBG8FJ0GtT9iW7QYaS7GdPwkLOV7i-x8-WlITN2mUSTTAcGsoI31Zi8Pir46VsXjswHbblJw0UhskukAee4dspzIV-wNjGgA3cWU7BTzKfGfk5nBaQ44213KrydcrBFNkEfuQRx_ip2BmV7IKEayBVsGWjUrtv4JgaTnpi9NetvTQvQeYj9eGRCPsxUrskXUynX0mlaJ_X692Z3Ws',
                }}
                className="h-28 w-28 rounded-full border-4 border-white shadow-sm"
                resizeMode="cover"
              />
              <TouchableOpacity className="absolute bottom-0 right-0 h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-primary shadow-md">
                <Camera size={14} color="white" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Form Fields */}
          <View className="gap-5">
            {/* Full Name */}
            <View>
              <Text className="mb-2 text-sm font-bold text-dark">Full Name</Text>
              <View className="flex-row items-center rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
                <User size={20} color="#9CA3AF" />
                <TextInput
                  className="ml-3 flex-1 text-dark"
                  value={name}
                  onChangeText={setName}
                  autoCapitalize="words"
                />
              </View>
            </View>

            {/* Email */}
            <View>
              <Text className="mb-2 text-sm font-bold text-dark">Email Address</Text>
              <View className="flex-row items-center rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
                <Mail size={20} color="#9CA3AF" />
                <TextInput
                  className="ml-3 flex-1 text-dark"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            {/* Phone */}
            <View>
              <Text className="mb-2 text-sm font-bold text-dark">Phone Number</Text>
              <View className="flex-row items-center rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
                <Phone size={20} color="#9CA3AF" />
                <TextInput
                  className="ml-3 flex-1 text-dark"
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            {/* Save Button */}
            <TouchableOpacity
              onPress={handleSave}
              activeOpacity={0.8}
              className="mt-2 w-full items-center rounded-2xl bg-primary py-4 shadow-lg">
              <Text className="text-lg font-bold text-white">Save Changes</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
