import { theme } from "@/constants/theme";
import { Tabs } from "expo-router";
import { Text } from "react-native";

function TabIcon({ name, color }: { name: "discover" | "events"; color: unknown }) {
    const iconColor = typeof color === "string" ? color : theme.colors.text;

    return (
        <Text
            accessibilityElementsHidden
            importantForAccessibility="no"
            style={{ color: iconColor, fontSize: 22, lineHeight: 25, fontWeight: "700" }}
        >
            {name === "discover" ? "⌕" : "▤"}
        </Text>
    );
}

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: theme.colors.primary,
                tabBarInactiveTintColor: theme.colors.textMuted,
                tabBarStyle: {
                    height: 68,
                    paddingTop: 8,
                    paddingBottom: 10,
                    borderTopColor: theme.colors.border,
                    backgroundColor: theme.colors.surface,
                },
                tabBarLabelStyle: {
                    fontSize: 11,
                    fontWeight: "600",
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: "Discover",
                    tabBarLabel: "Discover",
                    tabBarIcon: ({ color }) => <TabIcon name="discover" color={color ?? theme.colors.text} />,
                }}
            />
            <Tabs.Screen
                name="my-events"
                options={{
                    title: "My Events",
                    tabBarLabel: "My Events",
                    tabBarIcon: ({ color }) => <TabIcon name="events" color={color ?? theme.colors.text} />,
                }}
            />
        </Tabs>
    );
}
