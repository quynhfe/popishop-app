import { Stack, Redirect } from "expo-router";
import { useAuth } from "../../contexts/AuthContext";

export default function AdminLayout() {
    const { user, isAuthenticated } = useAuth();

    // Route guard: non-admin users cannot access admin screens
    if (!isAuthenticated || user?.role !== "admin") {
        return <Redirect href="/(tabs)/home" />;
    }

    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="product" />
            <Stack.Screen name="revenue" />
        </Stack>
    );
}
