import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Header from '../components/homeComponents/Header';
import DaysOfWeek from '../components/homeComponents/DaysOfTheWeek';
import Icon from 'react-native-vector-icons/Feather';

export default function Home() {
  const groupedTasks: Record<string, any[]> = {
    '12:00': [
      {
        id: '1',
        title: 'Catch up on CMN',
        goal: 120,
        sessions: 5,
        time: '10:00–12:00',
      },
    ],
    '14:00': [
      {
        id: '2',
        title: 'Setting up the database',
        goal: 25,
        sessions: 1,
        time: '14:10–14:35',
      },
      {
        id: '3',
        title: 'Development Software',
        goal: 60,
        sessions: 4,
        time: '14:50–15:50',
      },
    ],
  };

  const totalTaskCount = Object.values(groupedTasks).reduce(
    (sum, tasks) => sum + tasks.length,
    0
  );

  // Generate 24-hour time strings like '00:00', '01:00', ..., '23:00'
  const hours = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}:00`);

  return (
    <View style={styles.container}>
      <Header />
      <DaysOfWeek />

      <ScrollView style={styles.scroll}>
        <View style={styles.tasksheading}>
            <Text style={styles.heading}>Today’s Tasks</Text>
            <Text style={styles.count}>Count: {totalTaskCount}</Text>
        </View>

        {hours.map(time => {
          const tasks = groupedTasks[time] || [];

          return (
            <View key={time} style={styles.timeBlock}>
              <View style={styles.timeDivider}>
                <Text style={styles.timeLabel}>{time}</Text>
                <View style={styles.divider} />
              </View>

              {tasks.map(task => (
                <View key={task.id} style={styles.taskContainer}>
                  <View style={{ flex: 1 }}>
                    <View style={styles.titleRow}>
                      <Text style={styles.taskTitle}>{task.title}</Text>
                      <View style={styles.timeIcon}>
                        <Icon name="clock" size={14} color="#000" />
                        <Text style={styles.timeText}> {task.time}</Text>
                      </View>
                    </View>
                    <View style={styles.bottomRow}>
                      <View style={styles.detail}>
                        <Text style={styles.details}>Goal: {task.goal} min</Text>
                        <Text style={styles.details}>Sessions: {task.sessions}</Text>
                      </View>
                      <View style={styles.radioBTN}>
                        <Icon name="circle" size={20} color="#9D6BCE" />
                      </View>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: '#fff',
  },
  scroll: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  tasksheading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
    alignItems: 'center',
  },
  heading: {
    fontSize: 22,
    fontFamily: 'Poppins-Medium',
  },
  count: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
  },
  timeBlock: {
    //marginBottom: 24,
  },
  timeDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
    //paddingHorizontal: 16,
    justifyContent: 'space-between',
    gap: 10,
  },
  timeLabel: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    marginBottom: 4,
    width: 45
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#ccc'
  },
  taskContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: '#E0E0E0',
    minHeight: 58,
    width: 325,
    alignSelf: 'flex-end',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: '700',
    flexShrink: 1,
    fontFamily: 'Poppins-Medium',
  },
  timeIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 8,
  },
  timeText: {
    fontSize: 12,
    color: '#333',
    fontFamily: 'Poppins-Regular',
  },
  bottomRow: {
    flexDirection: 'row',
    marginTop: 4,
    //backgroundColor: 'green',
    justifyContent: 'space-between'
  },
  detail: {
    flexDirection: 'row',
    //backgroundColor: 'pink',
    width: 190,
    justifyContent: 'space-between'
  },
  radioBTN: {
    width: 20,
    height: 20,
    //backgroundColor: 'blue'
  },
  details: {
    fontSize: 16,
    color: '#444',
    fontFamily: 'Poppins-Regular',
  },
});
