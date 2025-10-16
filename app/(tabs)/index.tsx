import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import PomodoroTimer from '../../components/PomodoroTimer';
import SessionChart from '../../components/SessionChart';

export default function IndexScreen() {
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Pomodoro App</Text>
            <Text style={styles.subtitle}>Chào mừng bạn đến với ứng dụng Pomodoro!</Text>
            <PomodoroTimer />
            <SessionChart />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff', paddingVertical: 32 },
    title: { fontSize: 32, fontWeight: 'bold', marginBottom: 16 },
    subtitle: { fontSize: 18, color: '#222', marginBottom: 24 },
});