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
import { SAMPLE_ATTENDEES } from "@/constants/mockAttendees";
import { theme } from "@/constants/theme";
import { useEvents } from "@/features/events/context/EventsContext";
import { getEventAttendeePreviews } from "@/utils/getEventAttendeePreviews";

export default function EventDetailScreen() {
    const { id, from } = useLocalSearchParams<{
        id: string;
        from?: string;
    }>();
    const {
        getEvent,
        rsvpedEventIds,
        toggleRsvp,
        status,
        error,
        refreshEvents,
    } = useEvents();
    const event = getEvent(id);
    const backLabel =
        from === "my-events" ? "← Back to My Events" : "← Back to Discover";
    const attendeePreviews = event
        ? getEventAttendeePreviews(event.id, SAMPLE_ATTENDEES)
        : [];

    const handleBack = () => {
        if (router.canGoBack()) {
            router.back();
            return;
        }

        router.replace(from === "my-events" ? "/my-events" : "/");
    };

    if (status === "idle" || status === "loading") {
        return (
            <Screen>
                <View style={styles.loading}>
                    <ActivityIndicator color={theme.colors.primary} />
                    <Text style={styles.body}>Loading event…</Text>
                </View>
            </Screen>
        );
    }

    if (status === "error") {
        return (
            <Screen>
                <Pressable onPress={handleBack}>
                    <Text style={styles.back}>{backLabel}</Text>
                </Pressable>

                <EmptyState
                    title="Event could not load"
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

    if (!event) {
        return (
            <Screen>
                <Pressable onPress={handleBack}>
                    <Text style={styles.back}>{backLabel}</Text>
                </Pressable>

                <EmptyState
                    title="Event not found"
                    message="This event may no longer be available."
                />
            </Screen>
        );
    }

    const joined = rsvpedEventIds.includes(event.id);

    return (
        <Screen>
            <Pressable
                accessibilityRole="button"
                accessibilityLabel={backLabel.replace("← ", "")}
                onPress={handleBack}
            >
                <Text style={styles.back}>{backLabel}</Text>
            </Pressable>

            {event.imageUrl ? (
                <Image
                    source={{ uri: event.imageUrl }}
                    style={styles.hero}
                    contentFit="cover"
                />
            ) : (
                <View style={styles.heroFallback}>
                    <Text style={styles.glyph}>✦</Text>
                </View>
            )}

            <Text style={styles.category}>{event.category}</Text>
            <Text style={styles.title}>{event.title}</Text>

            <Text style={styles.meta}>
                ◷  {new Date(event.startsAt).toLocaleString()}
            </Text>

            <Text style={styles.meta}>⌖  {event.location}</Text>

            <View style={styles.countCard}>
                <Text style={styles.count}>
                    {event.attendeeCount.toLocaleString()}
                </Text>
                <Text style={styles.meta}>people going</Text>
            </View>

            <Pressable
                onPress={() => toggleRsvp(event.id)}
                style={[styles.rsvp, joined && styles.rsvpActive]}
            >
                <Text
                    style={[
                        styles.rsvpText,
                        joined && styles.rsvpTextActive,
                    ]}
                >
                    {joined ? "✓  You're going" : "＋  RSVP to this event"}
                </Text>
            </Pressable>

            <Text style={styles.section}>About this event</Text>
            <Text style={styles.body}>
                {event.description || "The host hasn't added a description yet."}
            </Text>

            <Text style={styles.section}>Hosted by</Text>

            <Pressable
                onPress={() => event.host && router.push(`/host/${event.host.id}`)}
                style={styles.hostCard}
            >
                {event.host?.avatarUrl ? (
                    <Image
                        source={{ uri: event.host.avatarUrl }}
                        style={styles.hostAvatar}
                        contentFit="cover"
                    />
                ) : (
                    <View style={styles.hostAvatar}>
                        <Text style={styles.hostInitial}>
                            {(event.host?.name ?? "C").slice(0, 1).toUpperCase()}
                        </Text>
                    </View>
                )}

                <View>
                    <Text style={styles.hostName}>
                        {event.host?.name ?? "Community host"}
                    </Text>
                    <Text style={styles.bodySmall}>View host profile</Text>
                </View>

                <Text style={styles.chevron}>›</Text>
            </Pressable>

            <Text style={styles.section}>Attendee previews</Text>
            <Text style={styles.bodySmall}>
                Illustrative community profiles, not live attendee records.
            </Text>
            <View
                style={styles.attendeeList}
                accessibilityLabel="Sample attendee previews"
            >
                {attendeePreviews.map((person) => (
                    <View key={person.id} style={styles.person}>
                        <Image
                            source={{ uri: person.avatarUrl }}
                            style={styles.personAvatar}
                            contentFit="cover"
                            transition={150}
                        />
                        <Text style={styles.personName}>{person.name}</Text>
                    </View>
                ))}
            </View>
        </Screen>
    );
}

const styles = StyleSheet.create({
    back: {
        color: theme.colors.primary,
        fontWeight: "700",
        fontSize: 14,
        marginBottom: 18,
    },
    hero: {
        width: "100%",
        height: 230,
        borderRadius: 22,
        backgroundColor: theme.colors.surfaceMuted,
        marginBottom: 20,
    },
    heroFallback: {
        height: 190,
        borderRadius: 22,
        backgroundColor: theme.colors.primarySoft,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 20,
    },
    glyph: {
        color: theme.colors.primary,
        fontSize: 54,
    },
    category: {
        color: theme.colors.primary,
        fontWeight: "800",
        fontSize: 11,
        textTransform: "uppercase",
        letterSpacing: 1,
    },
    title: {
        color: theme.colors.text,
        fontSize: 28,
        lineHeight: 34,
        fontWeight: "800",
        marginTop: 8,
        marginBottom: 14,
    },
    meta: {
        color: theme.colors.textMuted,
        fontSize: 14,
        marginTop: 8,
    },
    countCard: {
        backgroundColor: theme.colors.surface,
        borderRadius: 16,
        padding: 18,
        marginTop: 22,
        alignItems: "center",
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    count: {
        fontSize: 26,
        fontWeight: "800",
        color: theme.colors.text,
    },
    rsvp: {
        backgroundColor: theme.colors.primary,
        borderRadius: 99,
        padding: 15,
        alignItems: "center",
        marginTop: 12,
        marginBottom: 28,
    },
    rsvpActive: {
        backgroundColor: theme.colors.primarySoft,
    },
    rsvpText: {
        color: theme.colors.white,
        fontWeight: "800",
    },
    rsvpTextActive: {
        color: theme.colors.primary,
    },
    section: {
        color: theme.colors.text,
        fontSize: 18,
        fontWeight: "800",
        marginTop: 24,
        marginBottom: 10,
    },
    body: {
        color: theme.colors.textMuted,
        fontSize: 14,
        lineHeight: 22,
    },
    hostCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: theme.colors.surface,
        padding: 14,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    hostAvatar: {
        width: 42,
        height: 42,
        borderRadius: 14,
        backgroundColor: theme.colors.primarySoft,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },
    hostInitial: {
        color: theme.colors.primary,
        fontWeight: "800",
    },
    hostName: {
        color: theme.colors.text,
        fontWeight: "700",
    },
    bodySmall: {
        color: theme.colors.textMuted,
        fontSize: 12,
        marginTop: 3,
    },
    chevron: {
        marginLeft: "auto",
        fontSize: 24,
        color: theme.colors.textMuted,
    },
    attendeeList: {
        marginTop: 10,
    },
    person: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 7,
    },
    personAvatar: {
        width: 36,
        height: 36,
        borderRadius: 18,
        marginRight: 11,
        backgroundColor: theme.colors.surfaceMuted,
    },
    personName: {
        color: theme.colors.text,
        fontSize: 13,
        fontWeight: "600",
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
