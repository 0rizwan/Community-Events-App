import { Image } from "expo-image";
import { useEffect, useState, type ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import type { ImageStyle, StyleProp, ViewStyle } from "react-native";

interface FallbackImageProps {
    uri?: string;
    style: StyleProp<ImageStyle>;
    fallbackStyle?: StyleProp<ViewStyle>;
    fallback?: ReactNode;
    glyph?: string;
}

export function FallbackImage({
    uri,
    style,
    fallbackStyle,
    fallback,
    glyph = "✦",
}: FallbackImageProps) {
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        setFailed(false);
    }, [uri]);

    if (!uri || failed) {
        return (
            <View style={[styles.fallback, fallbackStyle]}>
                {fallback ?? <Text style={styles.glyph}>{glyph}</Text>}
            </View>
        );
    }

    return (
        <Image
            source={{ uri }}
            style={style}
            contentFit="cover"
            transition={160}
            onError={() => setFailed(true)}
        />
    );
}

const styles = StyleSheet.create({
    fallback: {
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#EEEEFF",
    },
    glyph: {
        color: "#5B5CE2",
        fontSize: 38,
        fontWeight: "700",
    },
});
