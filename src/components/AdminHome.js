import { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles/AdminStyles';        
import { useData, STATUSES, statusColors } from '../data/DataContext';

const categoryIcons = {
    'Pothole': 'construct-outline',
    'Lighting': 'bulb-outline',
    'Garbage': 'trash-outline',
    'Water leak': 'water-outline',
};

export default function AdminHome({ navigation }) {
    // reports = ALL reports (because the user is an admin)
    const { currentUser, reports, users, logout } = useData();

    // Selected status filter ('All' = show everything)
    const [filter, setFilter] = useState('All');
    const shown = filter === 'All' ? reports : reports.filter((r) => r.status === filter);

    return (
        <View style={styles.container}>

            {/* Greeting + buttons */}
            <View style={styles.topBar}>
                <View>
                    <Text style={styles.hello}>Hello, {currentUser?.name}</Text>
                    <Text style={styles.subtitle}>{reports.length} reports · {users.length} users</Text>
                </View>

                <View style={styles.topButtons}>
                    {/* Users */}
                    <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('AdminUsers')}>
                        <Ionicons name="people-outline" size={22} color="#AF6DDB" />
                    </TouchableOpacity>

                    {/* Database (admins only) */}
                    <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('DataViewer')}>
                        <Ionicons name="server-outline" size={22} color="#AF6DDB" />
                    </TouchableOpacity>

                    {/* Logout */}
                    <TouchableOpacity
                        style={styles.iconButton}
                        onPress={async () => {
                            await logout();
                            navigation.replace('Login');
                        }}
                    >
                        <Ionicons name="log-out-outline" size={22} color="#1C1C1E" />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Status filters */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
                {['All', ...STATUSES].map((s) => (
                    <TouchableOpacity
                        key={s}
                        onPress={() => setFilter(s)}
                        style={[styles.chip, filter === s && styles.chipActive]}
                    >
                        <Text style={[styles.chipText, filter === s && styles.chipTextActive]}>{s}</Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            {/* All reports */}
            <FlatList
                data={shown}
                keyExtractor={(item) => String(item.id)}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={<Text style={styles.emptyText}>No reports</Text>}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={[styles.card, styles.cardRow]}
                        onPress={() => navigation.navigate('AdminReportDetail', { id: item.id })}
                    >
                        <View style={styles.thumb}>
                            <Ionicons name={categoryIcons[item.category] || 'alert-circle-outline'} size={30} color="#AF6DDB" />
                        </View>

                        <View style={styles.cardBody}>
                            <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
                            <Text style={styles.cardSub} numberOfLines={1}>{item.category} · {item.date} · by {item.citizen}</Text>

                            <View style={styles.placeRow}>
                                <Ionicons name="location-outline" size={13} color="#5E5E63" />
                                <Text style={[styles.cardSub, { flex: 1 }]} numberOfLines={1}>{item.place}</Text>
                            </View>

                            <View style={[styles.badge, { backgroundColor: statusColors[item.status] || '#999' }]}>
                                <Text style={styles.badgeText}>{item.status}</Text>
                            </View>
                        </View>

                        <View style={styles.arrow}>
                            <Ionicons name="chevron-forward" size={20} color="#D1D5DB" />
                        </View>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}