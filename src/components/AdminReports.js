import { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useData, STATUSES, statusColors } from '../data/DataContext';
import styles from '../styles/AdminStyles';

const ChipRow = ({ options, selected, onSelect }) => (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0, marginBottom: 10 }}>
        {['All', ...options].map((opt) => (
            <TouchableOpacity
                key={opt}
                onPress={() => onSelect(opt)}
                style={[styles.chip, selected === opt && styles.chipActive]}
            >
                <Text style={{ color: selected === opt ? '#fff' : '#111' }}>{opt}</Text>
            </TouchableOpacity>
        ))}
    </ScrollView>
);

export default function AdminReports({ navigation }) {
    // reports = ALL reports (admin), categories = list of categories
    const { reports, categories } = useData();

    // Selected filters ('All' = no filter)
    const [statusFilter, setStatusFilter] = useState('All');
    const [categoryFilter, setCategoryFilter] = useState('All');

    // Keep only the reports that match both filters
    const shown = reports.filter((r) =>
        (statusFilter === 'All' || r.status === statusFilter) &&
        (categoryFilter === 'All' || r.category === categoryFilter)
    );

    return (
        <View style={styles.container}>
            {/* Back button */}
            <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
                <Ionicons name="arrow-back" size={22} />
                <Text style={{ marginLeft: 6 }}>Back</Text>
            </TouchableOpacity>

            <Text style={styles.title}>All reports ({shown.length})</Text>

            {/* Filters */}
            <ChipRow options={STATUSES} selected={statusFilter} onSelect={setStatusFilter} />
            <ChipRow options={categories} selected={categoryFilter} onSelect={setCategoryFilter} />

            {/* List of reports */}
            <FlatList
                data={shown}
                keyExtractor={(r) => r.id}
                ListEmptyComponent={<Text style={{ color: '#666' }}>No reports</Text>}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={[styles.card, { flexDirection: 'row', gap: 12 }]}
                        onPress={() => navigation.navigate('AdminReportDetail', { id: item.id })}
                    >
                        {/* Small photo */}
                        {item.photo ? (
                            <Image source={{ uri: item.photo }} style={{ width: 70, height: 70, borderRadius: 8 }} />
                        ) : null}

                        <View style={{ flex: 1 }}>
                            <Text style={styles.cardTitle}>{item.title}</Text>
                            <Text style={styles.cardSub}>{item.category} · {item.area}</Text>
                            <Text style={styles.cardSub}>by {item.citizen} · {item.date}</Text>

                            {/* Status badge */}
                            <View style={[styles.badge, { backgroundColor: statusColors[item.status] || '#999' }]}>
                                <Text style={styles.badgeText}>{item.status}</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}