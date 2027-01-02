
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { EmptyState } from "@/components/EmptyState";
import { Screen } from "@/components/Screen";
import { theme } from "@/constants/theme";
import { useEvents } from "@/features/events/context/EventsContext";

export default function HostProfileScreen() {
    const { id } = useLocalSearchParams<{ id: string }>(),
        { events, status, error, refreshEvents } = useEvents(),
        host = events.find((event) => event.host?.id === id)?.host;

    if (status === "idle" || status === "loading") {
        return (
            <Screen>
                <View style={styles.loading}>
                    <ActivityIndicator color={theme.colors.primary} />
                    <Text style={styles.bio}>Loading host…</Text>
                </View>
            </Screen>
        );
    }

    if (status === "error") {
        return (
            <Screen>
                <Pressable onPress={() => router.back()}>
                    <Text style={styles.back}>← Back</Text>
                </Pressable>

                <EmptyState
                    title="Host profile could not load"
                    message={error ?? "Please try again."}
                    action={
                        <Pressable
                            onPress={() => void refreshEvents()}
                            style={styles.retry}
                        >
                            <Text style={styles.retryText}>Try again</Text>
                        </Pressable>
                    }
                />
            </Screen>
        );
    }

    if (!host) {
        return (
            <Screen>
                <Pressable onPress={() => router.back()}>
                    <Text style={styles.back}>← Back</Text>
                </Pressable>

                <EmptyState
                    title="Host profile unavailable"
                    message="Host details haven't been provided for this event source."
                />
            </Screen>
        );
    }

    return (
        <Screen>
            <Pressable onPress={() => router.back()}>
                <Text style={styles.back}>← Back</Text>
            </Pressable>

            <View style={styles.profile}>
                {host.avatarUrl ? (
                    <Image
                        source={{ uri: host.avatarUrl }}
                        style={styles.avatar}
                        contentFit="cover"
                    />
                ) : (
                    <View style={styles.avatarFallback}>
                        <Text style={styles.initial}>
                            {host.name.slice(0, 1).toUpperCase()}
                        </Text>
                    </View>
                )}

                <Text style={styles.name}>{host.name}</Text>

                <Text style={styles.bio}>
                    {host.bio || "This host hasn't added a profile description yet."}
                </Text>
            </View>

            <Text style={styles.section}>Events by this host</Text>

            {events
                .filter((event) => event.host?.id === id)
                .map((event) => (
                    <Pressable
                        key={event.id}
                        style={styles.event}
                        onPress={() => router.push(`/event/${event.id}`)}
                    >
                        <Text style={styles.eventTitle}>{event.title}</Text>

                        <Text style={styles.eventMeta}>
                            {event.location} · {new Date(event.startsAt).toLocaleDateString()}
                        </Text>
                    </Pressable>
                ))}
        </Screen>
    );
}

const styles = StyleSheet.create({
    back: {
        color: theme.colors.primary,
        fontWeight: "700",
        marginBottom: 24,
    },
    profile: {
        alignItems: "center",
        paddingVertical: 24,
    },
    avatar: {
        width: 104,
        height: 104,
        borderRadius: 36,
    },
    avatarFallback: {
        width: 104,
        height: 104,
        borderRadius: 36,
        backgroundColor: theme.colors.primarySoft,
        alignItems: "center",
        justifyContent: "center",
    },
    initial: {
        fontSize: 36,
        fontWeight: "800",
        color: theme.colors.primary,
    },
    name: {
        fontSize: 24,
        fontWeight: "800",
        color: theme.colors.text,
        marginTop: 18,
    },
    bio: {
        fontSize: 14,
        lineHeight: 22,
        color: theme.colors.textMuted,
        textAlign: "center",
        marginTop: 8,
        maxWidth: 420,
    },
    section: {
        fontSize: 18,
        fontWeight: "800",
        color: theme.colors.text,
        marginBottom: 12,
    },
    event: {
        padding: 16,
        borderRadius: 14,
        backgroundColor: theme.colors.surface,
        borderWidth: 1,
        borderColor: theme.colors.border,
        marginBottom: 10,
    },
    eventTitle: {
        fontWeight: "700",
        color: theme.colors.text,
    },
    eventMeta: {
        color: theme.colors.textMuted,
        fontSize: 12,
        marginTop: 5,
    },
    loading: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
    },
    retry: {
        backgroundColor: theme.colors.primary,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 99,
        marginTop: 18,
    },
    retryText: {
        color: theme.colors.white,
        fontWeight: "700",
    },
});
