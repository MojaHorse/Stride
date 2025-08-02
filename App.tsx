// App.tsx
import React from 'react';
import { StatusBar } from 'react-native';
import { useFonts } from 'expo-font';

import AppNavigator from './components/AppNavigator';

export default function App() {
    const [fontsLoaded] = useFonts({
        'Poppins-Regular': require('./assets/Poppins/Poppins-Regular.ttf'),
        'Poppins-Bold': require('./assets/Poppins/Poppins-Bold.ttf'),
        'Poppins-Medium': require('./assets/Poppins/Poppins-Medium.ttf'),
        'DaysOne-Regular': require('./assets/Days_One/DaysOne-Regular.ttf'),
    });

    if (!fontsLoaded) return null;

    return (
        <>
            {/*<StatusBar barStyle="dark-content" />*/}
            <AppNavigator />
        </>
    );
}
