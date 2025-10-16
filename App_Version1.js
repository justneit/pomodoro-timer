import React from 'react';
import { View, StyleSheet } from 'react-native';
import PomodoroTimer from './components/PomodoroTimer';
import SessionChart from './components/SessionChart';

export default function App() {
  return (
    <View style={styles.container}>
      <PomodoroTimer />
      <SessionChart />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
});