import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { Camera, Mail, Lock, Eye, EyeOff, User } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../contexts/AuthContext";

export default function RegisterScreen() {
    const router = useRouter();
    const { register } = useAuth();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleRegister = async () => {
        setError("");

        // Validate password match
        if (password !== confirmPassword) {
            setError("Mật khẩu xác nhận không khớp");
            return;
        }

        setIsLoading(true);
        try {
            await register(name, email, password);
            router.replace("/(onboarding)/login");
        } catch (err: any) {
            setError(err.message || "Đăng ký thất bại");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                className="flex-1"
            >
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1 }}
                    keyboardShouldPersistTaps="handled"
                >
                    <View className="flex-1 justify-center items-center p-6">
                        <View className="w-full bg-white rounded-3xl shadow-xl p-8 items-center">
                            {/* Logo */}
                            <View className="flex-row items-center justify-center mb-6">
                                <Camera size={32} color="#3B82F6" />
                                <Text className="text-xl font-bold ml-2 text-dark">PopiDigicam</Text>
                            </View>

                            <Text className="text-3xl font-bold text-center mb-8 text-dark">
                                Create Account 🚀
                            </Text>

                            {/* Full Name */}
                            <View className="w-full mb-5">
                                <Text className="text-sm font-medium mb-2 pl-1 text-gray-700">Full Name</Text>
                                <View className="flex-row items-center bg-gray-50 rounded-xl px-4 py-3">
                                    <User size={20} color="#9CA3AF" />
                                    <TextInput
                                        className="flex-1 ml-3 text-dark"
                                        placeholder="Alex Johnson"
                                        placeholderTextColor="#9CA3AF"
                                        autoCapitalize="words"
                                        value={name}
                                        onChangeText={setName}
                                    />
                                </View>
                            </View>

                            {/* Email */}
                            <View className="w-full mb-5">
                                <Text className="text-sm font-medium mb-2 pl-1 text-gray-700">Email</Text>
                                <View className="flex-row items-center bg-gray-50 rounded-xl px-4 py-3">
                                    <Mail size={20} color="#9CA3AF" />
                                    <TextInput
                                        className="flex-1 ml-3 text-dark"
                                        placeholder="meow@popidigicam.com"
                                        placeholderTextColor="#9CA3AF"
                                        keyboardType="email-address"
                                        autoCapitalize="none"
                                        value={email}
                                        onChangeText={setEmail}
                                    />
                                </View>
                            </View>

                            {/* Password */}
                            <View className="w-full mb-5">
                                <Text className="text-sm font-medium mb-2 pl-1 text-gray-700">Password</Text>
                                <View className="flex-row items-center bg-gray-50 rounded-xl px-4 py-3">
                                    <Lock size={20} color="#9CA3AF" />
                                    <TextInput
                                        className="flex-1 ml-3 text-dark"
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

                            {/* Confirm Password */}
                            <View className="w-full mb-5">
                                <Text className="text-sm font-medium mb-2 pl-1 text-gray-700">Confirm Password</Text>
                                <View className="flex-row items-center bg-gray-50 rounded-xl px-4 py-3">
                                    <Lock size={20} color="#9CA3AF" />
                                    <TextInput
                                        className="flex-1 ml-3 text-dark"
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

                            {/* Error Message */}
                            {error ? (
                                <View className="w-full bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-4">
                                    <Text className="text-red-600 text-sm text-center">{error}</Text>
                                </View>
                            ) : null}

                            {/* Register Button */}
                            <TouchableOpacity
                                onPress={handleRegister}
                                activeOpacity={0.8}
                                disabled={isLoading}
                                className={`w-full py-4 mt-2 bg-primary rounded-xl items-center shadow-md ${isLoading ? "opacity-60" : ""}`}
                            >
                                {isLoading ? (
                                    <ActivityIndicator color="#fff" />
                                ) : (
                                    <Text className="text-white font-bold text-base">Register</Text>
                                )}
                            </TouchableOpacity>

                            {/* Login Link */}
                            <View className="mt-8 flex-row gap-1">
                                <Text className="text-sm text-gray-600">Already have an account? </Text>
                                <TouchableOpacity onPress={() => router.push("/(onboarding)/login")}>
                                    <Text className="text-sm text-green font-bold">Log In</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
