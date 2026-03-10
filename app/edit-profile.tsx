import { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Image,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { User, Mail, Phone, Camera } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TopAppBar from "../components/TopAppBar";

export default function EditProfileScreen() {
    const router = useRouter();
    const [name, setName] = useState("Alex Johnson");
    const [email, setEmail] = useState("alex.johnson@example.com");
    const [phone, setPhone] = useState("+1 234 567 8900");

    const handleSave = () => {
        // TODO: save to backend
        console.log("Saved profile", { name, email, phone });
        router.back();
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <TopAppBar title="Edit Profile" showBack={true} />

            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                className="flex-1"
            >
                <ScrollView
                    className="flex-1 p-6"
                    contentContainerStyle={{ flexGrow: 1 }}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    {/* Avatar */}
                    <View className="items-center mb-8">
                        <View className="relative">
                            <Image
                                source={{
                                    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOzmzf64Qda9V29eEdqRIl9Mpg3ipez_SPLZDCvVjPxkd9oIAQqY5qwaB2KkbBG8FJ0GtT9iW7QYaS7GdPwkLOV7i-x8-WlITN2mUSTTAcGsoI31Zi8Pir46VsXjswHbblJw0UhskukAee4dspzIV-wNjGgA3cWU7BTzKfGfk5nBaQ44213KrydcrBFNkEfuQRx_ip2BmV7IKEayBVsGWjUrtv4JgaTnpi9NetvTQvQeYj9eGRCPsxUrskXUynX0mlaJ_X692Z3Ws",
                                }}
                                className="w-28 h-28 rounded-full border-4 border-white shadow-sm"
                                resizeMode="cover"
                            />
                            <TouchableOpacity className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full items-center justify-center shadow-md border-2 border-white">
                                <Camera size={14} color="white" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Form Fields */}
                    <View className="gap-5">
                        {/* Full Name */}
                        <View>
                            <Text className="text-sm font-bold text-dark mb-2">Full Name</Text>
                            <View className="flex-row items-center bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
                                <User size={20} color="#9CA3AF" />
                                <TextInput
                                    className="flex-1 ml-3 text-dark"
                                    value={name}
                                    onChangeText={setName}
                                    autoCapitalize="words"
                                />
                            </View>
                        </View>

                        {/* Email */}
                        <View>
                            <Text className="text-sm font-bold text-dark mb-2">Email Address</Text>
                            <View className="flex-row items-center bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
                                <Mail size={20} color="#9CA3AF" />
                                <TextInput
                                    className="flex-1 ml-3 text-dark"
                                    value={email}
                                    onChangeText={setEmail}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                />
                            </View>
                        </View>

                        {/* Phone */}
                        <View>
                            <Text className="text-sm font-bold text-dark mb-2">Phone Number</Text>
                            <View className="flex-row items-center bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
                                <Phone size={20} color="#9CA3AF" />
                                <TextInput
                                    className="flex-1 ml-3 text-dark"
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
                            className="w-full bg-primary py-4 rounded-2xl items-center shadow-lg mt-2"
                        >
                            <Text className="text-white font-bold text-lg">Save Changes</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
