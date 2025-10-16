import React, { useEffect, useState } from 'react';
import { View, Text, Dimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BarChart } from 'react-native-chart-kit';

export default function SessionChart() {
    const [data, setData] = useState([0, 0, 0, 0, 0, 0, 0]);
    useEffect(() => {
        const fetchHistory = async () => {
            const raw = await AsyncStorage.getItem('sessions');
            const sessions = raw ? JSON.parse(raw) : [];
            const today = new Date();
            let week = Array(7).fill(0);
            sessions.forEach((s) => {
                const d = new Date(s.time);
                const diff = (today.getTime() - d.getTime()) / (1000 * 60 * 60 * 24);
                if (diff >= 0 && diff < 7) {
                    week[6 - Math.floor(diff)] += 1;
                }
            });
            setData(week);
        };
        fetchHistory();
    }, []);
    return (
        <View>
            <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>Thống kê số phiên (7 ngày gần nhất)</Text>
            <BarChart
                data={{
                    labels: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
                    datasets: [{ data }]
                }}
                width={Dimensions.get('window').width - 40}
                height={220}
                chartConfig={{
                    backgroundColor: '#fff',
                    backgroundGradientFrom: '#fff',
                    backgroundGradientTo: '#fff',
                    color: (opacity = 1) => `rgba(40,100,200,${opacity})`,
                }}
            />
        </View>
    );
}