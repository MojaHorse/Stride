// components/Header.tsx
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { RootStackParamList } from '../../types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;


export default function Header() {
    const navigation = useNavigation<NavigationProp>();

    return (
        <View style={styles.container}>
            <Text style={styles.month}>jan <Text style={styles.year}>2025</Text></Text>
            <View style={styles.icons}>
                <TouchableOpacity style={styles.icon} onPress={() => navigation.navigate('AddTask')}>
                    <Image source={require('../../assets/Icons/pen.png')} style={styles.iconImage} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.icon} onPress={() => navigation.navigate('PomodoroTimer')}>
                    <Image source={require('../../assets/Icons/calendar.png')} style={styles.iconImage} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.icon} onPress={() => navigation.navigate('PomodoroScreen')}>
                    <Image source={require('../../assets/Icons/notification.png')} style={styles.iconImage} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.icon}>
                    <Image source={require('../../assets/Icons/setting (2).png')} style={styles.iconImage} />
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        paddingTop: 20,
        //paddingBottom: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
    },
    month: {
        fontSize: 40,
        fontFamily: 'Poppins-Regular',
        fontWeight: 'semibold',
        textTransform: 'lowercase',
    },
    year: {
        fontSize: 20,
        fontFamily: 'Poppins-Regular',
        color: 'gray',
    },
    icons: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: 180,
    },
    icon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        //backgroundColor: 'lightgray',
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconImage: {
        width: 28,
        height: 28,
    },
});
