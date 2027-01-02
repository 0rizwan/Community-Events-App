import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { EmptyState } from "@/components/EmptyState";
import { EventCard } from "@/components/EventCard";
import { Screen } from "@/components/Screen";
import { theme } from "@/constants/theme";
import { useEvents } from "@/features/events/context/EventsContext";

export default function MyEventsScreen() {
    const [tab, setTab] = useState<"upcoming" | "past">("upcoming");

    const {
        myEvents,
        rsvpedEventIds,
        toggleRsvp,
        status,
        error,
        refreshEvents,
        storageError,
    } = useEvents();

    const sorted = useMemo(
        () =>
            myEvents
                .filter((event) =>
                    tab === "upcoming"
                        ? new Date(event.startsAt).getTime() >= Date.now()
                        : new Date(event.startsAt).getTime() < Date.now()
                )
                .sort(
                    (a, b) =>
                        new Date(a.startsAt).getTime() -
                        new Date(b.startsAt).getTime()
                ),
        [myEvents, tab]
    );

    return (
        <Screen contentStyle={styles.screen}>
            <Text style={styles.eyebrow}>YOUR PLANS</Text>
            <Text style={styles.heading}>My Events</Text>
            <Text style={styles.subtitle}>
                All the moments you've said yes to.
            </Text>

            <ViewTabs tab={tab} setTab={setTab} />

            {storageError && (
                <Text style={styles.warning}>
                    RSVP saving is unavailable: {storageError}
                </Text>
            )}

            {(status === "idle" || status === "loading") ? (
                <View style={styles.loading}>
                    <ActivityIndicator color={theme.colors.primary} />
                    <Text style={styles.subtitle}>Loading your events…</Text>
                </View>
            ) : status === "error" ? (
                <EmptyState
                    title="Your events could not load"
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
            ) : sorted.length ? (
                sorted.map((event) => (
                    <EventCard
                        key={event.id}
                        event={event}
                        isRsvped={rsvpedEventIds.includes(event.id)}
                        onToggleRsvp={() => toggleRsvp(event.id)}
                        onPress={() =>
                            router.push({
                                pathname: "/event/[id]",
                                params: { id: event.id, from: "my-events" },
                            })
                        }
                    />
                ))
            ) : (
                <EmptyState
                    title={tab === "upcoming" ? "Nothing planned yet" : "No past events"}
                    message={
                        tab === "upcoming"
                            ? "RSVP to an event and it will show up here."
                            : "Events you've attended will be collected here."
                    }
                />
            )}
        </Screen>
    );
}

function ViewTabs({
    tab,
    setTab,
}: {
    tab: "upcoming" | "past";
    setTab: (v: "upcoming" | "past") => void;
}) {
    return (
        <View style={styles.tabs}>
            <Pressable
                onPress={() => setTab("upcoming")}
                style={[styles.tab, tab === "upcoming" && styles.tabActive]}
            >
                <Text
                    style={[
                        styles.tabText,
                        tab === "upcoming" && styles.tabTextActive,
                    ]}
                >
                    Upcoming
                </Text>
            </Pressable>

            <Pressable
                onPress={() => setTab("past")}
                style={[styles.tab, tab === "past" && styles.tabActive]}
            >
                <Text
                    style={[
                        styles.tabText,
                        tab === "past" && styles.tabTextActive,
                    ]}
                >
                    Past
                </Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        paddingTop: 28,
    },
    eyebrow: {
        fontSize: 10,
        letterSpacing: 1.3,
        fontWeight: "800",
        color: theme.colors.primary,
    },
    heading: {
        fontSize: 30,
        fontWeight: "800",
        color: theme.colors.text,
        marginTop: 8,
    },
    subtitle: {
        color: theme.colors.textMuted,
        fontSize: 14,
        marginTop: 5,
    },
    tabs: {
        flexDirection: "row",
        backgroundColor: theme.colors.surfaceMuted,
        padding: 4,
        borderRadius: 99,
        marginTop: 26,
        marginBottom: 20,
    },
    tab: {
        flex: 1,
        paddingVertical: 10,
        alignItems: "center",
        borderRadius: 99,
    },
    tabActive: {
        backgroundColor: theme.colors.surface,
    },
    tabText: {
        color: theme.colors.textMuted,
        fontSize: 13,
        fontWeight: "600",
    },
    tabTextActive: {
        color: theme.colors.text,
        fontWeight: "800",
    },
    warning: {
        color: theme.colors.danger,
        fontSize: 12,
        marginTop: 12,
    },
    loading: {
        paddingVertical: 50,
        alignItems: "center",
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
