import {FlatList,Text,TextInput,View,ActivityIndicator,Pressable,} from 'react-native';
import { EventRow } from '../../src/components/EventRow';
import { router } from 'expo-router';
import { useState } from 'react';
import { useEvents } from '../../src/hooks/useEvents';
import { useSavedIds } from '../../src/hooks/useSavedIds';

function openEvent(id: number) {
  router.push(`/events/${id}`);
}
export default function EventsScreen() {
    const {data,isPending,isError,error,refetch,isRefetching} = useEvents();
    const [query, setQuery] = useState('');
    const { savedIds, toggleSaved } = useSavedIds();

    if (isPending) {
        return (
            <View>
                <ActivityIndicator />
                <Text>Loading events.</Text>
            </View>
        );
    }
    if (isError) {
        return (
            <View>
                <Text>Could not load events</Text>
                <Text>{error.message}</Text>
                <Pressable
                    onPress={() => refetch()}
                    style={{ minHeight: 44 }}>

                    <Text>Try again</Text>
                </Pressable>
            </View>
        );
    }

    const shown = data.filter((e) =>
        e.title.toLowerCase().includes(query.toLowerCase()));

    return (
        <View style={{ flex: 1, paddingTop: 50 }}>
            <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Search events"
            />
            <FlatList
                data={shown}
                extraData={savedIds}
                refreshing={isRefetching}
                onRefresh={() => refetch()}
                ListHeaderComponent={
                    <Text style={{ fontSize: 24, fontWeight: 'bold', margin: 10 }}>
                        Swipe or long-press an event to save it. Saved: {savedIds.length}
                    </Text>
                }
                ListEmptyComponent={
                    <Text style={{ fontSize: 24, fontWeight: 'bold', margin: 10 }}>
                        No events match
                    </Text>
                }
                renderItem={({ item }) => (
                  <EventRow
                    event={item}
                    saved={savedIds.includes(item.id)}
                    onOpen={openEvent}
                    onToggleSaved={toggleSaved}
                  />
                )}
                keyExtractor={item => item.id.toString()}
            />
        </View>
    );
}
