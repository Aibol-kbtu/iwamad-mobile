import { memo } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Animated, { FadeIn, FadeOut, LinearTransition, ZoomIn } from 'react-native-reanimated';
import { type CampusEvent } from '../data/events';

const styles = StyleSheet.create({
  box: {
    backgroundColor: 'lightgray',
    padding: 10,
    margin: 5,
    minHeight: 44,
    borderRadius: 10,
  },
  boxPressed: {
    backgroundColor: 'gray',
  },
  action: {
    backgroundColor: 'steelblue',
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 80,
    minHeight: 44,
    margin: 5,
    borderRadius: 10,
  },
  actionText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

type EventRowProps = {
  event: CampusEvent;
  saved: boolean;
  onOpen: (id: number) => void;
  onToggleSaved: (id: number) => void;
};

export const EventRow = memo(function EventRow({ event, saved, onOpen, onToggleSaved }: EventRowProps) {
  console.log('render EventRow', event.id);
  return (
    <Animated.View entering={FadeIn} exiting={FadeOut} layout={LinearTransition}>
      <Swipeable
        friction={2}
        rightThreshold={60}
        renderRightActions={(_progress, _translation, swipeable) => (
          <Pressable
            onPress={() => {
              onToggleSaved(event.id);
              swipeable.close();
            }}
            style={styles.action}
          >
            <Text style={styles.actionText}>{saved ? 'Unsave' : 'Save'}</Text>
          </Pressable>
        )}
      >
        <Pressable
          onPress={() => onOpen(event.id)}
          onLongPress={() => onToggleSaved(event.id)}
          style={({ pressed }) => [styles.box, pressed && styles.boxPressed]}
        >
          <Text>{event.title}</Text>
          <Text>{event.date} · {event.place}</Text>
          {saved && <Animated.Text entering={ZoomIn}>★ Saved</Animated.Text>}
        </Pressable>
      </Swipeable>
    </Animated.View>
  );
});