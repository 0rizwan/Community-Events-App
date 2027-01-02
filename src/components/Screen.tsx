import type { PropsWithChildren } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { theme } from "@/constants/theme";

export function Screen({
    children,
    scroll = true,
    contentStyle,
}: PropsWithChildren<{
    scroll?: boolean;
    contentStyle?: StyleProp<ViewStyle>;
}>) {
    return (
        <SafeAreaView
            style={styles.safe}
            edges={["top", "left", "right"]}
        >
            {scroll ? (
                <ScrollView
                    contentContainerStyle={[styles.content, contentStyle]}
                    showsVerticalScrollIndicator={false}
                >
                    {children}
                </ScrollView>
            ) : (
                <View style={[styles.content, contentStyle]}>{children}</View>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    content: {
        flexGrow: 1,
        paddingHorizontal: 22,
        paddingTop: 18,
        paddingBottom: 36,
        width: "100%",
        maxWidth: 1120,
        alignSelf: "center",
    },
});