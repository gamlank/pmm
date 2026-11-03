import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Props: performerName (String), timeSlot (String), stageName (String)
export default function RundownItemCard({ performerName, timeSlot, stageName }) {
    return (
        <View style={styles.card}>
            <View style={styles.timeBox}>
                <Text style={styles.time}>{timeSlot}</Text>
            </View>
            <View style={styles.detail}>
                <Text style={styles.performer}>{performerName}</Text>
                <Text style={styles.stage}>{stageName}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        borderRadius: 10,
        padding: 12,
        marginBottom: 10,
        borderLeftWidth: 5,
        borderLeftColor: '#e8590c',
    },
    timeBox: { minWidth: 80 },
    time: { fontSize: 16, fontWeight: 'bold', color: '#1f2a44' },
    detail: { flex: 1 },
    performer: { fontSize: 16, fontWeight: '600', color: '#111827' },
    stage: { fontSize: 13, color: '#6b7280', marginTop: 2 },
});