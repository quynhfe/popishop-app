import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { Mail, KeyRound } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TopAppBar from "../../components/TopAppBar";

export default function ForgotPasswordScreen() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = () => {
        if (email) {
            setIsSubmitted(true);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <TopAppBar title="Forgot Password" showBack={true} />

            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                className="flex-1"
            >
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1 }}
                    keyboardShouldPersistTaps="handled"
                >
                    <View className="flex-1 p-6 flex-col">
                        {/* Icon */}
                        <View className="flex justify-center items-center mb-6 mt-4">
                            <View className="w-24 h-24 bg-primary/10 rounded-full items-center justify-center">
                                <KeyRound size={48} color="#3B82F6" />
                            </View>
                        </View>

                        <Text className="text-2xl font-extrabold text-dark text-center mb-2">
                            Reset Password
                        </Text>

                        {!isSubmitted ? (
                            <>
                                <Text className="text-gray-500 text-center mb-8 px-4">
                                    Enter the email associated with your account and we&#39;ll send an
                                    email with instructions to reset your password.
                                </Text>

                                {/* Email Field */}
                                <View className="mb-6">
                                    <Text className="text-sm font-bold text-dark mb-2">
                                        Email Address
                                    </Text>
                                    <View className="flex-row items-center bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
                                        <Mail size={20} color="#9CA3AF" />
                                        <TextInput
                                            className="flex-1 ml-3 text-dark"
                                            placeholder="Enter your email"
                                            placeholderTextColor="#9CA3AF"
                                            keyboardType="email-address"
                                            autoCapitalize="none"
                                            value={email}
                                            onChangeText={setEmail}
                                        />
                                    </View>
                                </View>

                                <TouchableOpacity
                                    onPress={handleSubmit}
                                    activeOpacity={0.8}
                                    className="w-full bg-primary py-4 rounded-2xl items-center shadow-lg mt-auto"
                                >
                                    <Text className="text-white font-bold text-lg">
                                        Send Reset Link
                                    </Text>
                                </TouchableOpacity>
                            </>
                        ) : (
                            <View className="flex-1 flex-col items-center justify-center text-center">
                                <Text className="text-gray-600 mb-8 px-4 text-center">
                                    We have sent a password reset link to{" "}
                                    <Text className="font-bold text-dark">{email}</Text>. Please check
                                    your inbox.
                                </Text>
                                <TouchableOpacity
                                    onPress={() => router.replace("/(onboarding)/login")}
                                    activeOpacity={0.8}
                                    className="w-full bg-primary py-4 rounded-2xl items-center shadow-lg"
                                >
                                    <Text className="text-white font-bold text-lg">Back to Login</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
