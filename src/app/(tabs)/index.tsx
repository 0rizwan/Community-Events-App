import { router } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from "react-native";

import { EmptyState } from "@/components/EmptyState";
import { EventCard } from "@/components/EventCard";
import { Screen } from "@/components/Screen";
import { theme } from "@/constants/theme";
import { useEvents } from "@/features/events/context/EventsContext";
import { EVENT_CATEGORIES, type EventCategory } from "@/types/event";

const FILTERS: Array<EventCategory | "All"> = ["All", ...EVENT_CATEGORIES];

export default function DiscoverScreen() {
    const { width } = useWindowDimensions(),
        columns = width >= 768 ? 2 : 1;

    const [category, setCategory] = useState<EventCategory | "All">("All");

    const {
        events,
        status,
        error,
        refreshEvents,
        rsvpedEventIds,
        toggleRsvp,
        getEventsByCategory,
        sourceName,
        storageError,
    } = useEvents();

    const handleRetry = useCallback(() => {
        if (status === "loading") return;
        void refreshEvents();
    }, [refreshEvents, status]);

    const visible = useMemo(
        () => getEventsByCategory(category),
        [getEventsByCategory, category, events]
    );

    return (
        <Screen contentStyle={styles.screen}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.eyebrow}>YOUR COMMUNITY, TOGETHER</Text>
                    <Text style={styles.heading}>Discover events</Text>
                    <Text style={styles.subtitle}>
                        Find your next favourite thing to do.
                    </Text>
                </View>

                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>Y</Text>
                </View>
            </View>

            <View style={styles.filters}>
                {FILTERS.map((item) => (
                    <Pressable
                        key={item}
                        onPress={() => setCategory(item)}
                        style={[
                            styles.filter,
                            category === item && styles.filterActive,
                        ]}
                    >
                        <Text
                            style={[
                                styles.filterText,
                                category === item && styles.filterTextActive,
                            ]}
                        >
                            {item}
                        </Text>
                    </Pressable>
                ))}
            </View>

            {storageError && (
                <Text style={styles.storageWarning}>
                    RSVP saving is unavailable: {storageError}
                </Text>
            )}

            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                    {category === "All" ? "Community events" : category}
                </Text>

                <Text style={styles.source}>{sourceName}</Text>
            </View>

            {(status === "idle" || status === "loading") && (
                <View style={styles.loading}>
                    <ActivityIndicator color={theme.colors.primary} />
                    <Text style={styles.subtitle}>{status === "loading" && error ? "Retrying events…" : "Finding events…"}</Text>
                </View>
            )}

            {status === "error" && (
                <EmptyState
                    title="We couldn't load events"
                    message={error ?? "Please try again."}
                    action={
                        <Pressable
                            onPress={handleRetry}
                            disabled={status === "loading"}
                            accessibilityRole="button"
                            accessibilityLabel="Retry loading events"
                            testID="retry-events-button"
                            hitSlop={10}
                            style={[styles.retry, status === "loading" && styles.retryDisabled]}
                        >
                            <Text style={styles.retryText}>{status === "loading" ? "Retrying…" : "Try again"}</Text>
                        </Pressable>
                    }
                    icon="!"
                />
            )}

            {status === "empty" && (
                <EmptyState
                    title="Your next event is waiting"
                    message="Events will appear here once the community event data is connected."
                />
            )}

            {status === "success" &&
                (visible.length ? (
                    <View
                        style={[
                            styles.grid,
                            columns === 2 && styles.gridTwo,
                        ]}
                    >
                        {visible.map((event) => (
                            <View
                                key={event.id}
                                style={columns === 2 ? styles.gridItem : undefined}
                            >
                                <EventCard
                                    event={event}
                                    isRsvped={rsvpedEventIds.includes(event.id)}
                                    onToggleRsvp={() => toggleRsvp(event.id)}
                                    onPress={() =>
                                        router.push({
                                            pathname: "/event/[id]",
                                            params: { id: event.id, from: "discover" },
                                        })
                                    }
                                />
                            </View>
                        ))}
                    </View>
                ) : (
                    <EmptyState
                        title="No events in this category"
                        message="Try another category to see what's happening."
                    />
                ))}
        </Screen>
    );
}

const styles = StyleSheet.create({
    screen: {
        paddingTop: 28,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 26,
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
        letterSpacing: -0.8,
    },
    subtitle: {
        color: theme.colors.textMuted,
        fontSize: 14,
        marginTop: 5,
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 16,
        backgroundColor: theme.colors.primarySoft,
        alignItems: "center",
        justifyContent: "center",
    },
    avatarText: {
        color: theme.colors.primary,
        fontWeight: "800",
        fontSize: 16,
    },
    filters: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
        marginBottom: 28,
    },
    filter: {
        paddingHorizontal: 15,
        paddingVertical: 9,
        borderRadius: 99,
        backgroundColor: theme.colors.surface,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    filterActive: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
    },
    filterText: {
        fontSize: 12,
        fontWeight: "600",
        color: theme.colors.textMuted,
    },
    filterTextActive: {
        color: theme.colors.white,
    },
    sectionHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: theme.colors.text,
    },
    source: {
        fontSize: 10,
        color: theme.colors.textMuted,
    },
    storageWarning: {
        color: theme.colors.danger,
        fontSize: 12,
        marginBottom: 12,
    },
    loading: {
        paddingVertical: 60,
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
    retryDisabled: {
        opacity: 0.65,
    },
    grid: {
        width: "100%",
    },
    gridTwo: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 16,
    },
    gridItem: {
        width: "48%",
    },
});
