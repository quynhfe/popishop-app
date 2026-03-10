import { Tabs } from "expo-router";
import { Home, Compass, ShoppingCart, Receipt, User } from "lucide-react-native";

export default function TabsLayout() {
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
