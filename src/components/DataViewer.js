import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useData } from '../data/DataContext';
import { load } from '../data/storage';
import styles from '../styles/AdminStyles';

// The keys saved in AsyncStorage
const TABLES = ['users', 'reports', 'categories', 'departments'];

export default function DataViewer({ navigation }) {
    const { currentUser } = useData();
    const [table, setTable] = useState('users');
    const [rows, setRows] = useState([]);

    // Read the selected key each time it changes
    useEffect(() => {
        let isActive = true;
        load(table).then((data) => {
            if (isActive) setRows(data);
        });
        return () => {
            isActive = false;
        };
    }, [table]);

    // Only admins can see this screen (after the hooks!)
    if (currentUser?.role !== 'admin') {
        return <Text style={styles.emptyText}>Access denied</Text>;
    }

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
                <Ionicons name="arrow-back" size={22} color="#1C1C1E" />
                <Text style={styles.backText}>Back</Text>
            </TouchableOpacity>

            <Text style={styles.title}>Database ({rows.length} in {table})</Text>

            {/* Choose what to look at */}
            <View style={styles.wrapRow}>
                {TABLES.map((t) => (
                    <TouchableOpacity
                        key={t}
                        onPress={() => setTable(t)}
                        style={[styles.chip, styles.chipInRow, table === t && styles.chipActive]}
                    >
                        <Text style={[styles.chipText, table === t && styles.chipTextActive]}>{t}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* The saved data, as text */}
            <ScrollView contentContainerStyle={{ paddingVertical: 12 }}>
                <View style={styles.card}>
                    <Text selectable style={styles.cardSub}>{JSON.stringify(rows, null, 2)}</Text>
                </View>
            </ScrollView>
        </View>
    );
}