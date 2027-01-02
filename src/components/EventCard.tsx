
import { Image } from "expo-image";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { theme } from "@/constants/theme";
import type { CommunityEvent } from "@/types/event";

function formatDate(value: string) {
    const d = new Date(value);

    return Number.isNaN(d.getTime())
        ? "Date to be announced"
        : new Intl.DateTimeFormat(undefined, {
            weekday: "short",
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
        }).format(d);
}

export function EventCard({
    event,
    isRsvped,
    onToggleRsvp,
    onPress,
}: {
    event: CommunityEvent;
    isRsvped: boolean;
    onToggleRsvp: () => void;
    onPress: () => void;
}) {
    const [imageFailed, setImageFailed] = useState(false);

    return (
        <View style={styles.card}>
            <Pressable
                accessibilityRole="button"
                accessibilityLabel={`View ${event.title} details`}
                onPress={onPress}
            >
                <View style={styles.imageWrap}>
                    {event.imageUrl && !imageFailed ? (
                        <Image
                            source={{ uri: event.imageUrl }}
                            style={styles.image}
                            contentFit="cover"
                            transition={180}
                            onError={() => setImageFailed(true)}
                        />
                    ) : (
                        <View style={styles.fallback}>
                            <Text style={styles.glyph}>✦</Text>
                        </View>
                    )}

                    <View style={styles.category}>
                        <Text style={styles.categoryText}>{event.category}</Text>
                    </View>
                </View>

                <View style={styles.content}>
                    <Text style={styles.date}>{formatDate(event.startsAt)}</Text>

                    <Text style={styles.title} numberOfLines={2}>
                        {event.title}
                    </Text>

                    <Text style={styles.meta} numberOfLines={1}>
                        ⌖  {event.location}
                    </Text>

                    <Text style={styles.meta}>
                        ◉  {event.attendeeCount.toLocaleString()} attending
                    </Text>
                </View>
            </Pressable>

            <View style={styles.footer}>
                <Text style={styles.host} numberOfLines={1}>
                    {event.host?.name ?? "Community host"}
                </Text>

                <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={isRsvped ? "Cancel RSVP" : "RSVP to event"}
                    accessibilityState={{ selected: isRsvped }}
                    onPress={onToggleRsvp}
                    style={[styles.button, isRsvped && styles.buttonActive]}
                >
                    <Text
                        style={[
                            styles.buttonText,
                            isRsvped && styles.buttonTextActive,
                        ]}
                    >
                        {isRsvped ? "✓ Going" : "＋ RSVP"}
                    </Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.lg,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: theme.colors.border,
        marginBottom: 18,
    },
    imageWrap: {
        height: 176,
        backgroundColor: theme.colors.surfaceMuted,
    },
    image: {
        width: "100%",
        height: "100%",
    },
    fallback: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#E9EAFE",
    },
    glyph: {
        fontSize: 42,
        color: theme.colors.primary,
    },
    category: {
        position: "absolute",
        top: 12,
        left: 12,
        backgroundColor: "rgba(255,255,255,0.94)",
        borderRadius: 99,
        paddingHorizontal: 12,
        paddingVertical: 6,
    },
    categoryText: {
        fontSize: 11,
        fontWeight: "700",
        color: theme.colors.primary,
    },
    content: {
        paddingHorizontal: 16,
        paddingTop: 15,
        paddingBottom: 13,
    },
    date: {
        fontSize: 11,
        color: theme.colors.primary,
        fontWeight: "700",
        textTransform: "uppercase",
        letterSpacing: 0.5,
    },
    title: {
        fontSize: 18,
        lineHeight: 24,
        fontWeight: "700",
        color: theme.colors.text,
        marginTop: 7,
    },
    meta: {
        color: theme.colors.textMuted,
        fontSize: 13,
        marginTop: 7,
    },
    footer: {
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
        paddingHorizontal: 16,
        paddingVertical: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
    },
    host: {
        flex: 1,
        fontSize: 12,
        color: theme.colors.textMuted,
        fontWeight: "600",
    },
    button: {
        borderRadius: 99,
        backgroundColor: theme.colors.primary,
        paddingHorizontal: 16,
        paddingVertical: 9,
    },
    buttonActive: {
        backgroundColor: theme.colors.primarySoft,
    },
    buttonText: {
        color: theme.colors.white,
        fontSize: 12,
        fontWeight: "700",
    },
    buttonTextActive: {
        color: theme.colors.primary,
    },
});
