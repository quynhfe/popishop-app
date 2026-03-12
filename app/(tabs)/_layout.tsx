import { Tabs, Redirect } from "expo-router";
import { Home, Compass, ShoppingCart, Receipt, User } from "lucide-react-native";
import { useCart } from "~/contexts/CartContext";
import { useAuth } from "~/contexts/AuthContext";

export default function TabsLayout() {
    const { totalItems } = useCart();
    const { user, isAuthenticated } = useAuth();

    // Route guard: admin users cannot access user tabs
    if (isAuthenticated && user?.role === "admin") {
        return <Redirect href="/admin/(tabs)/dashboard" />;
    }

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: "#3B82F6",
                tabBarInactiveTintColor: "#9CA3AF",
                tabBarStyle: {
                    backgroundColor: "white",
                    borderTopColor: "#F3F4F6",
                    paddingBottom: 8,
                    height: 64,
                },
            }}
        >
            <Tabs.Screen
                name="home/index"
                options={{
                    title: "Home",
                    tabBarIcon: ({ color }) => <Home size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="explore/index"
                options={{
                    title: "Explore",
                    tabBarIcon: ({ color }) => <Compass size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="cart/index"
                options={{
                    title: "Cart",
                    tabBarIcon: ({ color }) => <ShoppingCart size={24} color={color} />,
                    tabBarBadge: totalItems > 0 ? totalItems : undefined,
                    tabBarBadgeStyle: {
                        backgroundColor: "#EF4444",
                        fontSize: 11,
                        minWidth: 18,
                        height: 18,
                        lineHeight: 18,
                    },
                }}
            />
            <Tabs.Screen
                name="orders/index"
                options={{
                    title: "Orders",
                    tabBarIcon: ({ color }) => <Receipt size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="profile/index"
                options={{
                    title: "Profile",
                    tabBarIcon: ({ color }) => <User size={24} color={color} />,
                }}
            />
        </Tabs>
    );
}
