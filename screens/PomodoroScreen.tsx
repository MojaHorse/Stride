import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Platform,
    Image,
    SafeAreaView,
    ScrollView,
} from 'react-native';
import PomodoroTimer from '../components/PomoComponents/PomodoroTimer';
import { useNavigation } from '@react-navigation/native';

export default function PomodoroScreen() {
    const navigation = useNavigation();

    // Example task data — replace with real props or state
    const task = {
        id: '1',
        title: 'Study React Native',
        sessions: 4,
        goal: 25,
        overallTime: 100,
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Image
                            source={require('../assets/Icons/left-arrow.png')}
                            style={styles.backIcon}
                        />
                    </TouchableOpacity>
                    <Text style={styles.headerLabel}>Pomodoro</Text>
                </View>



                {/* Task Description */}
                <View key={task.id} style={styles.descriptionBox}>
                    <View style={styles.titleRow}>
                        <Text style={styles.taskTitle}>{task.title}</Text>
                        <Text style={styles.details}>Sessions: {task.sessions}</Text>
                    </View>
                    <View style={styles.bottomRow}>
                        <Text style={styles.details}>Goal: {task.goal} min</Text>
                        <Text style={styles.details}>Total: {task.overallTime} min</Text>
                    </View>
                </View>

                {/* Timer */}
                <PomodoroTimer />

                {/* Action Buttons */}
                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.button}>
                        <Text style={styles.buttonText}>Pause</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.Focusbutton}>
                        <Text style={styles.FocusbuttonText}>Focus</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Platform.OS === 'android' ? 20 : 0,
        marginBottom: 20,
    },
    backIcon: {
        width: 24,
        height: 24,
        marginRight: 12,
        resizeMode: 'contain',
    },
    headerLabel: {
        fontSize: 22,
        fontFamily: 'Poppins-Medium',
        color: '#333',
    },
    descriptionBox: {
        marginTop: 40,
        marginBottom: 20,
        padding: 16,
        backgroundColor: '#f9f9f9',
        borderRadius: 12,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 1 },
        shadowRadius: 5,
        elevation: 2,
    },
    titleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    taskTitle: {
        fontSize: 18,
        fontFamily: 'Poppins-Medium',
        color: '#333',
    },
    bottomRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    details: {
        fontSize: 14,
        fontFamily: 'Poppins-Regular',
        color: '#555',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        marginTop: 90,
    },
    button: {
        backgroundColor: '#834BDD',
        paddingVertical: 10,
        paddingHorizontal: 24,
        borderRadius: 20,
        width: 150,
        height: 42,
        justifyContent: 'center',
        alignItems: 'center',
    },
    Focusbutton: {
        backgroundColor: '#fff',
        paddingVertical: 10,
        paddingHorizontal: 24,
        borderRadius: 20,
        borderColor: '#555555',
        borderWidth: 2,
        width: 150,
        height: 42,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        fontSize: 16,
        color: '#fff',
        fontFamily: 'DaysOne-Regular',
    },
    FocusbuttonText: {
        fontSize: 16,
        color: '#555555',
        fontFamily: 'DaysOne-Regular',
    },
});
