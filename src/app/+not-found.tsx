
import { Link, Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import { theme } from "@/constants/theme";

export default function NotFoundScreen() {
    return (
        <>
            <Stack.Screen options={{ title: "Page not found" }} />

            <View style={styles.container}>
                <Text style={styles.title}>This screen doesn't exist.</Text>

                <Link href="/" style={styles.link}>
                    Return to Discover
                </Link>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        backgroundColor: theme.colors.background,
    },
    title: {
        fontSize: 20,
        fontWeight: "700",
        color: theme.colors.text,
    },
    link: {
        marginTop: 16,
        color: theme.colors.primary,
        fontWeight: "700",
    },
});
