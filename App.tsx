import React, { useState } from 'react';
import {
  FlatList,
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import EventHeader from './src/components/EventHeader';
import StatBadge from './src/components/StatBadge';
import RundownItemCard from './src/components/RundownItemCard';

export default function App() {
  // State 1: counter penonton yang sudah check-in
  const [checkInCount, setCheckInCount] = useState(0);

  // State 2: array rundown
  const [rundown, setRundown] = useState([
    { id: '1', performerName: 'Hindia', timeSlot: '16:00', stageName: 'Main Stage' },
    { id: '2', performerName: 'Sheila on 7', timeSlot: '18:30', stageName: 'Main Stage' },
  ]);

  // State 3: isi TextInput
  const [bandName, setBandName] = useState('');

  const handleCheckIn = () => {
    setCheckInCount(checkInCount + 1); // +1 setiap tombol ditekan
  };

  const handleAddRundown = () => {
    if (bandName.trim() === '') return; // abaikan input kosong

    const newItem = {
      id: Date.now().toString(),
      performerName: bandName.trim(),
      timeSlot: 'TBA',
      stageName: 'Main Stage',
    };

    // Immutable: buat array baru, jangan push() ke array lama
    setRundown([...rundown, newItem]);
    setBandName('');
  };

  const renderHeader = () => (
    <View>
      <EventHeader
        eventName="Pekan Musik Indie 2026"
        venue="Lapangan Karang Menjangan, Surabaya"
        eventDate="14 Des 2026"
        posterUrl="https://picsum.photos/200/300"
      />

      <StatBadge
        label="Check-In Kehadiran"
        count={checkInCount}
        onPress={handleCheckIn}
      />

      <Text style={styles.sectionTitle}>Susunan Rundown</Text>
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Nama band / performer"
          value={bandName}
          onChangeText={setBandName}
        />
        <Pressable style={styles.addButton} onPress={handleAddRundown}>
          <Text style={styles.addButtonText}>Tambah Rundown</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe}>
        <FlatList
          data={rundown}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={renderHeader}
          contentContainerStyle={styles.content}
          renderItem={({ item }) => (
            <RundownItemCard
              performerName={item.performerName}
              timeSlot={item.timeSlot}
              stageName={item.stageName}
            />
          )}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1f2a44', marginBottom: 10 },
  form: { marginBottom: 14 },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    marginBottom: 8,
  },
  addButton: {
    backgroundColor: '#1f2a44',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  addButtonText: { color: '#ffffff', fontWeight: '600', fontSize: 15 },
});