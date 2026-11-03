import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

// Props: eventName, venue, eventDate (String), posterUrl (String)
export default function EventHeader({ eventName, venue, eventDate, posterUrl }) {
    return (
        <View style={styles.container}>
            <Image source={{ uri: posterUrl }} style={styles.poster} />
            <View style={styles.info}>
                <Text style={styles.eventName}>{eventName}</Text>
                <Text style={styles.detail}>{venue}</Text>
                <Text style={styles.detail}>{eventDate}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row', // poster di kiri, teks di kanan
        alignItems: 'center',
        backgroundColor: '#1f2a44',
        borderRadius: 12,
        padding: 12,
    },
    poster: { width: 90, height: 120, borderRadius: 8, backgroundColor: '#3b4a6b' },
    info: { flex: 1, marginLeft: 14 },
    eventName: { color: '#ffffff', fontSize: 20, fontWeight: 'bold', marginBottom: 6 },
    detail: { color: '#cbd5e1', fontSize: 14, marginTop: 2 },
});