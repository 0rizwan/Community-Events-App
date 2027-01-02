
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { EventsProvider } from "@/features/events/context/EventsContext";

export default function RootLayout() {
    return (
        <EventsProvider>
            <StatusBar style="dark" />

            <Stack
                screenOptions={{
                    headerShown: false,
                    contentStyle: {
                        backgroundColor: "#F7F8FA",
                    },
                }}
            >
                <Stack.Screen name="(tabs)" />
                <Stack.Screen name="event/[id]" />
                <Stack.Screen name="host/[id]" />
            </Stack>
        </EventsProvider>
    );
}
