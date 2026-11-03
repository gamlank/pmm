import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';

// Props: label (String), count (Number), onPress (Function)
export default function StatBadge({ label, count, onPress }) {
    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [styles.badge, pressed && styles.pressed]}>
            <Text style={styles.count}>{count}</Text>
            <Text style={styles.label}>{label}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    badge: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#e8590c',
        borderRadius: 12,
        paddingVertical: 14,
        paddingHorizontal: 20,
        marginVertical: 16,
    },
    pressed: { opacity: 0.8 },
    count: { color: '#ffffff', fontSize: 36, fontWeight: 'bold' },
    label: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
});