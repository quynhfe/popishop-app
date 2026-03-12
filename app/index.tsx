import { Redirect } from "expo-router";
import { useAuth } from "../contexts/AuthContext";
import { View, ActivityIndicator } from "react-native";

export default function Index() {
    const { isAuthenticated, user, isLoading } = useAuth();

    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" color="#3B82F6" />
            </View>
        );
    }

    // If authenticated, redirect based on role
    if (isAuthenticated && user) {
        if (user.role === "admin") {
            return <Redirect href="/admin/(tabs)/dashboard" />;
        }
        return <Redirect href="/(tabs)/home" />;
    }

    // Not authenticated → onboarding/splash
    return <Redirect href="/(onboarding)/splash" />;
}
