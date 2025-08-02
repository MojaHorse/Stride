import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Easing, useSharedValue, useAnimatedProps, withTiming } from 'react-native-reanimated';

import ProgressRing from './ProgressRing';
import BreakCircle from './BreakCircle';

// Fixed square size
const SIZE = 340;
const PADDING = 24;
const INNER_SIZE = SIZE - PADDING * 2;
const STROKE_WIDTH = 10;
const RADIUS = (INNER_SIZE - STROKE_WIDTH) / 2;
const RADIUS2 = RADIUS - 20;

const SEGMENTS = 60;
const SESSION_DURATION = 0.1 * 60;
const BREAK_DURATION = 0.3 * 60;

export default function PomodoroTimer() {
    const [isBreak, setIsBreak] = useState(false);
    const [session, setSession] = useState(1);
    const [time, setTime] = useState(0);

    const breakProgress = useSharedValue(1);
    const totalDuration = isBreak ? BREAK_DURATION : SESSION_DURATION;

    useEffect(() => {
        breakProgress.value = withTiming(1, { duration: 0 });
        breakProgress.value = withTiming(0, {
            duration: totalDuration * 1000,
            easing: Easing.linear,
        });
        setTime(0);
    }, [isBreak]);

    useEffect(() => {
        const interval = setInterval(() => {
            setTime((prev) => {
                if (prev >= totalDuration) {
                    clearInterval(interval);
                    setIsBreak((prevBreak) => !prevBreak);
                    if (!isBreak) {
                        setSession((s) => Math.min(s + 1, 4));
                    }
                    return prev;
                }
                return prev + 1;
            });
        }, 1000);
        return () => clearInterval(interval);
    }, [isBreak]);

    const animatedProps = useAnimatedProps(() => ({
        strokeDashoffset: 2 * Math.PI * RADIUS2 * breakProgress.value,
    }));

    const progress = isBreak ? 0 : Math.min(time / SESSION_DURATION, 1);

    return (
        <View style={styles.container}>
            <View style={styles.svgWrapper}>
                <Svg width={SIZE} height={SIZE}>
                    <Circle
                        cx={SIZE / 2}
                        cy={SIZE / 2}
                        r={RADIUS}
                        stroke="#eee"
                        strokeWidth={STROKE_WIDTH}
                        fill="none"
                    />

                    <ProgressRing
                        radius={RADIUS}
                        size={SIZE}
                        segments={SEGMENTS}
                        progress={progress}
                    />

                    {isBreak && (
                        <BreakCircle
                            radius={RADIUS2}
                            center={SIZE / 2}
                            animatedProps={animatedProps}
                        />
                    )}
                </Svg>
            </View>

            <View style={styles.center}>
                <Text style={styles.time}>
                    {Math.floor(time / 60).toString().padStart(2, '0')}:
                    {(time % 60).toString().padStart(2, '0')}
                </Text>
                <Text style={styles.sessionText}>
                    {isBreak ? 'Break' : `${session} of 4 sessions`}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
    },
    svgWrapper: {
        width: SIZE,
        height: SIZE,
        alignItems: 'center',
        justifyContent: 'center',
    },
    center: {
        position: 'absolute',
        alignItems: 'center',
        justifyContent: 'center',
    },
    time: {
        fontSize: 58,
        fontWeight: '700',
        marginBottom: 4,
        fontFamily: 'DaysOne-Regular',
    },
    sessionText: {
        marginTop: 10,
        fontSize: 16,
        color: 'gray',
    },
});
