import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from '../screens/Home';
import AddTaskScreen from '../screens/addTask';
import PomodoroTimer from './PomoComponents/PomodoroTimer';
import PomodoroScreen from '../screens/PomodoroScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Home" component={Home} />
                <Stack.Screen name="AddTask" component={AddTaskScreen} />
                <Stack.Screen name="PomodoroTimer" component={PomodoroTimer} />
                <Stack.Screen name="PomodoroScreen" component={PomodoroScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
