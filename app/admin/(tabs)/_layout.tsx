import { Tabs } from "expo-router";
import { LayoutDashboard, Package, ShoppingCart, Settings } from "lucide-react-native";

export default function AdminTabsLayout() {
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
                name="dashboard"
                options={{
                    title: "Dashboard",
                    tabBarIcon: ({ color }) => (
                        <LayoutDashboard size={24} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="orders"
                options={{
                    title: "Orders",
                    tabBarIcon: ({ color }) => (
                        <ShoppingCart size={24} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="manage-products"
                options={{
                    title: "Products",
                    tabBarIcon: ({ color }) => (
                        <Package size={24} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="settings"
                options={{
                    title: "Settings",
                    tabBarIcon: ({ color }) => (
                        <Settings size={24} color={color} />
                    ),
                }}
            />
        </Tabs>
    );
}
