import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Dimensions,
} from 'react-native';

type DayItem = {
  date: Date;
  label: string;
};

const SCREEN_WIDTH = Dimensions.get('window').width;
const ITEM_WIDTH = SCREEN_WIDTH / 7;

function getStartOfWeek(date: Date, startFromMonday = true): Date {
  const day = date.getDay();
  const diff = startFromMonday ? (day === 0 ? -6 : 1 - day) : -day;
  const start = new Date(date);
  start.setDate(date.getDate() + diff);
  return start;
}

function getWeekDays(): DayItem[] {
  const startOfWeek = getStartOfWeek(new Date());
  const week: DayItem[] = [];

  for (let i = 0; i < 7; i++) {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + i);

    const dayLabel = date.toLocaleDateString('en-US', {
      weekday: 'short',
    });

    week.push({
      date,
      label: dayLabel,
    });
  }

  return week;
}

export default function DaysOfWeek() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [weekDays, setWeekDays] = useState<DayItem[]>([]);
  const lastTap = useRef<number | null>(null);
  const flatListRef = useRef<FlatList>(null);
  const todayIndexRef = useRef<number | null>(null);

  useEffect(() => {
    const days = getWeekDays();
    setWeekDays(days);

    const today = new Date().toDateString();
    const todayIndex = days.findIndex(d => d.date.toDateString() === today);
    todayIndexRef.current = todayIndex;
    setSelectedIndex(todayIndex);
  }, []);

  const handleTap = (index: number) => {
    const now = Date.now();
    if (lastTap.current && now - lastTap.current < 300) {
      // Double tap detected
      if (todayIndexRef.current !== null) {
        setSelectedIndex(todayIndexRef.current);
        flatListRef.current?.scrollToIndex({
          index: todayIndexRef.current,
          animated: true,
        });
      }
    } else {
      lastTap.current = now;
      setSelectedIndex(index);
    }
  };

  return (
    <FlatList
      data={weekDays}
      horizontal
      contentContainerStyle={styles.list}
      ref={flatListRef}
      keyExtractor={(_, index) => index.toString()}
      showsHorizontalScrollIndicator={false}
      scrollEnabled={false}
      style={{ flexGrow: 0 }}
      renderItem={({ item, index }) => {
        const selected = selectedIndex === index;
        const dayNumber = item.date.getDate().toString().padStart(2, '0');

        return (
          <TouchableOpacity
            onPress={() => handleTap(index)}
            style={[styles.item, { width: ITEM_WIDTH }]}
          >
            <View style={styles.dayContainer}>
              <Text style={[styles.date, selected && styles.selectedText]}>
                {dayNumber}
              </Text>
              <Text style={[styles.day, selected && styles.selectedText]}>
                {item.label}
              </Text>
              {selected && <View style={styles.underline} />}
            </View>
          </TouchableOpacity>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: 0,
    paddingTop: 6,
    width: '100%',
    justifyContent: 'flex-end',
  },
  item: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    height: 60,
  },
  date: {
    fontSize: 24,
    color: 'black',
    fontFamily: 'Poppins-Regular',
  },
  day: {
    fontSize: 14,
    color: 'black',
    fontFamily: 'Poppins-Regular',
  },
  selectedText: {
    color: '#834BDD',
    fontFamily: 'Poppins-Regular',
  },
  underline: {
    height: 3,
    width: 24,
    backgroundColor: '#834BDD',
    marginTop: 4,
    borderRadius: 2,
  },
});
