import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    Platform,
    Image,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useNavigation } from '@react-navigation/native';
import Slider from '@react-native-community/slider';

export default function AddTaskScreen() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState(new Date());
    const [show, setShow] = useState(false);
    const [mode, setMode] = useState<'date' | 'time'>('date');
    const [sessions, setSessions] = useState(5);
    const [shortBreak, setShortBreak] = useState('');
    const [longBreak, setLongBreak] = useState('');
    const [category, setCategory] = useState('');

    const navigation = useNavigation();

    const handleCreateTask = () => {
        console.log({
            title,
            description,
            date,
            category,
            sessions,
            shortBreak,
            longBreak,
        });
        //navigation.navigate('Tasks');
    };

    const showPicker = (selectedMode: 'date' | 'time') => {
        setMode(selectedMode);
        setShow(true);
    };

    const onChange = (event: any, selectedDate?: Date) => {
        if (event.type === 'dismissed') {
            setShow(false);
            return;
        }

        if (selectedDate) {
            setDate(selectedDate);
        }

        setShow(false);
    };


    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Image
                        source={require('../assets/Icons/left-arrow.png')}
                        style={styles.backIcon}
                    />
                </TouchableOpacity>
                <Text style={styles.headerlabel}>Add New Task</Text>
            </View>
            <TextInput
                placeholder="Task Title"
                placeholderTextColor="#999"
                style={styles.input}
                value={title}
                onChangeText={setTitle}
            />

            <TextInput
                placeholder="Description"
                placeholderTextColor="#999"
                style={[styles.input, { height: 80, textAlignVertical: 'top' }]}
                multiline
                value={description}
                onChangeText={setDescription}
            />

            <TouchableOpacity onPress={() => showPicker('date')} style={styles.input}>
                <Text style={styles.inputText}>{date.toDateString()}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => showPicker('time')} style={styles.input}>
                <Text style={styles.inputText}>
                    {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </Text>
            </TouchableOpacity>

            {show && (
                <DateTimePicker
                    value={date}
                    mode={mode}
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    onChange={onChange}
                />
            )}

            <TextInput
                placeholder="Category"
                placeholderTextColor="#999"
                style={styles.input}
                value={category}
                onChangeText={setCategory}
            />

            <View style={styles.sliderRow}>
                <Text style={styles.label}>Sessions</Text>
                <Text style={styles.label}>{sessions}</Text>
            </View>

            <View style={{ marginBottom: 14 }}>
                <Slider
                    style={{ width: '100%', height: 40 }}
                    minimumValue={1}
                    maximumValue={10}
                    step={1}
                    value={sessions}
                    onValueChange={setSessions}
                    minimumTrackTintColor="#9D6BCE"
                    maximumTrackTintColor="#ccc"
                    thumbTintColor="#9D6BCE"
                />
                {/*<Text style={styles.sessionsCount}>Sessions: {sessions}</Text>*/}
            </View>

            <TextInput
                placeholder="Short Break (min)"
                placeholderTextColor="#999"
                style={styles.input}
                value={shortBreak}
                onChangeText={setShortBreak}
                keyboardType="numeric"
            />

            <TextInput
                placeholder="Long Break (min)"
                placeholderTextColor="#999"
                style={styles.input}
                value={longBreak}
                onChangeText={setLongBreak}
                keyboardType="numeric"
            />

            <TouchableOpacity onPress={handleCreateTask} style={styles.button}>
                <Text style={styles.buttonText}>Create Task</Text>
            </TouchableOpacity>
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        height: 60,
        width: '100%',
    },
    backIcon: {
        width: 30,
        height: 30,
        marginRight: 20,
    },
    headerlabel: {
        fontSize: 22,
        fontFamily: 'Poppins-Medium',
        color: '#333',
        //flex: 1,
        //textAlign: 'center',
        //alignSelf: 'center',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 10,
        padding: 14,
        marginBottom: 12,
        fontSize: 16,
        fontFamily: 'Poppins-Regular',
        color: '#333',
    },
    inputText: {
        fontFamily: 'Poppins-Regular',
        color: '#333',
    },
    label: {
        fontSize: 16,
        fontFamily: 'Poppins-Medium',
        marginBottom: 4,
    },
    sliderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 6,
    },
    sliderBar: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 14,
    },
    circleButton: {
        backgroundColor: '#E0E0E0',
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 20,
    },
    circleText: {
        fontSize: 20,
        fontWeight: '600',
        color: '#333',
    },
    sessionsCount: {
        fontSize: 16,
        fontFamily: 'Poppins-Medium',
        textAlign: 'center',
        marginTop: 8,
    },
    button: {
        backgroundColor: '#9D6BCE',
        padding: 16,
        borderRadius: 12,
        marginTop: 20,
    },
    buttonText: {
        fontSize: 16,
        color: '#fff',
        fontFamily: 'Poppins-Medium',
        textAlign: 'center',
    },
});
