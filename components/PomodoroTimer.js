import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import * as Notifications from 'expo-notifications';
import * as Haptics from 'expo-haptics';
import { useKeepAwake } from 'expo-keep-awake';
import AsyncStorage from '@react-native-async-storage/async-storage';

const DEFAULT_WORK = 25 * 60;
const DEFAULT_BREAK = 5 * 60;

export default function PomodoroTimer() {
    useKeepAwake();
    const [mode, setMode] = useState('work');
    const [secondsLeft, setSecondsLeft] = useState(DEFAULT_WORK);
    const [running, setRunning] = useState(false);
    const intervalRef = useRef(null);

    useEffect(() => {
        if (running) {
            intervalRef.current = setInterval(() => {
                setSecondsLeft(sec => {
                    if (sec <= 1) {
                        handleSessionEnd();
                        return 0;
                    }
                    return sec - 1;
                });
            }, 1000);
            return () => {
                if (intervalRef.current) clearInterval(intervalRef.current);
            };
        }
        return undefined;
    }, [running]);

    const handleSessionEnd = async () => {
        setRunning(false);
        await Notifications.scheduleNotificationAsync({
            content: {
                title: 'Pomodoro',
                body: mode === 'work' ? 'Đã hết phiên làm việc!' : 'Đã hết giờ nghỉ!',
            },
            trigger: null,
        });
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        saveSessionHistory(mode);
        const nextMode = mode === 'work' ? 'break' : 'work';
        setMode(nextMode);
        setSecondsLeft(nextMode === 'work' ? DEFAULT_WORK : DEFAULT_BREAK);
    };

    const saveSessionHistory = async (mode) => {
        const session = { type: mode, time: Date.now() };
        const raw = await AsyncStorage.getItem('sessions');
        const sessions = raw ? JSON.parse(raw) : [];
        sessions.push(session);
        await AsyncStorage.setItem('sessions', JSON.stringify(sessions));
    };

    return (
        <View style={styles.timerContainer}>
            <Text style={styles.title}>{mode === 'work' ? 'Work' : 'Break'}</Text>
            <Text style={styles.time}>
                {Math.floor(secondsLeft / 60)}:{('0' + secondsLeft % 60).slice(-2)}
            </Text>
            <View style={styles.buttonRow}>
                <Button title={running ? "Pause" : "Start"} onPress={() => setRunning(!running)} />
                <Button title="Reset" onPress={() => {
                    setRunning(false);
                    setSecondsLeft(mode === 'work' ? DEFAULT_WORK : DEFAULT_BREAK);
                }} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    timerContainer: { alignItems: 'center', marginVertical: 30 },
    title: { fontSize: 28, fontWeight: 'bold', marginBottom: 10 },
    time: { fontSize: 48, marginBottom: 20, letterSpacing: 2 },
    buttonRow: { flexDirection: 'row', gap: 16 }
});