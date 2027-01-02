
import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

import { theme } from "@/constants/theme";

export function EmptyState({
    title,
    message,
    action,
    icon = "✦",
}: {
    title: string;
    message: string;
    action?: ReactNode;
    icon?: string;
}) {
    return (
        <View style={styles.wrap}>
            <View style={styles.icon}>
                <Text style={styles.glyph}>{icon}</Text>
            </View>

            <Text style={styles.title}>{title}</Text>

            <Text style={styles.message}>{message}</Text>

            {action}
        </View>
    );
}

const styles = StyleSheet.create({
    wrap: {
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 54,
        paddingHorizontal: 24,
    },
    icon: {
        width: 64,
        height: 64,
        borderRadius: 22,
        backgroundColor: theme.colors.primarySoft,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 18,
    },
    glyph: {
        fontSize: 28,
        color: theme.colors.primary,
    },
    title: {
        fontSize: 20,
        fontWeight: "700",
        color: theme.colors.text,
        textAlign: "center",
    },
    message: {
        fontSize: 14,
        lineHeight: 21,
        color: theme.colors.textMuted,
        textAlign: "center",
        marginTop: 8,
        maxWidth: 320,
    },
});
