import { useState } from 'react';
import { View, Text ,FlatList,TouchableOpacity, Alert} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles/HomeStyles';
import { useData, statusColors } from '../data/DataContext';

/*const initialReports = [
    {
        id: '1',
        title: 'Big pothole on the main road',
        category: 'Pothole',
        date: 'Nov 2, 2026',
        place: 'Avenue Habib Bourguiba, Tunis',
        status: 'In progress',
    },
    {
        id: '2',
        title: 'Streetlight not working',
        category: 'Lighting',
        date: 'Nov 8, 2026',
        place: 'Rue de Marseille, Tunis',
        status: 'Submitted',
    },
    {
        id: '3',
        title: 'Garbage not collected',
        category: 'Garbage',
        date: 'Oct 28, 2026',
        place: 'El Menzah 6, Ariana',
        status: 'Resolved',
    },
    {
        id: '4',
        title: 'Water leaking from a pipe',
        category: 'Water leak',
        date: 'Oct 20, 2026',
        place: 'Rue Ibn Khaldoun, La Marsa',
        status: 'Rejected',
    },
];*/

const categoryIcons = {
    'Pothole': 'construct-outline',
    'Lighting': 'bulb-outline',
    'Garbage': 'trash-outline',
    'Water leak': 'water-outline',
};

/*const statusColors = {
    'Submitted': 'gray',
    'In progress': '#0052AB',
    'Resolved': 'green',
    'Rejected': '#d8362d',
};*/

export default function HomePage({ navigation }) {
    
    const { currentUser, reports, deleteReport, logout } = useData();

    // Manage mode stays the same (shows/hides the trash icons)
    const [manageMode, setManageMode] = useState(false);

    // Ask for confirmation, then delete in Firebase
    const confirmDelete = (id) => {
        Alert.alert('Delete report', 'Are you sure?', [
            { text: 'Cancel' },
            { text: 'Delete', onPress: () => deleteReport(id) },
        ]);
    };

    // Log out, then go back to the login screen
    const handleLogout = async () => {
        await logout();               // forget the user (DataContext.js)
        navigation.replace('Login');  // replace = no way back with the back button
    };

    return (
        <View style={styles.container}>

                        {/* Top bar: greeting + logout (same as the admin screen) */}
            <View style={styles.topBar}>
                <View>
                    <Text style={styles.hello}>Hello , {currentUser?.name}</Text>
                    <Text style={styles.subtitle}>You have {reports.length} reports</Text>
                </View>

                {/* Logout */}
                <TouchableOpacity style={styles.iconButton} onPress={handleLogout}>
                    <Ionicons name="log-out-outline" size={22} color="#1C1C1E" />
                </TouchableOpacity>
            </View>

            {/* Manage button (on its own row, on the right) */}
            <View style={styles.manageRow}>
                <TouchableOpacity style={styles.manageButton} onPress={() => setManageMode(!manageMode)}>
                    <Text style={styles.manageText}>{manageMode ? 'Done' : 'Manage'}</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={reports}
                keyExtractor={(item) => String(item.id)}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <View style={styles.card}>

                        <View style={styles.thumb}>
                            <Ionicons name={categoryIcons[item.category]} size={30} color="#AF6DDB" />
                        </View>

                        <View style={styles.cardInfo}>
                            <Text style={styles.cardTitle}>{item.title}</Text>
                            <Text style={styles.cardMeta}>{item.category} · {item.date}</Text>

                            <View style={styles.placeRow}>
                                <Ionicons name="location-outline" size={13} color="#5E5E63" />
                                <Text style={styles.cardMeta}>{item.place}</Text>
                            </View>

                            <Text style={[styles.badge, { backgroundColor: statusColors[item.status] }]}>
                                {item.status}
                            </Text>
                        </View>

                        {manageMode && (
                            <TouchableOpacity onPress={() => confirmDelete(item.id)} style={styles.trash}>
                                <Ionicons name="trash-outline" size={22} color="red" />
                            </TouchableOpacity>
                        )}
                    </View>
                )}
            />

            <TouchableOpacity style={styles.newButton} onPress={() => navigation.navigate('NewReport')}>
                <Ionicons name="add" size={24} color="#fff" />
                <Text style={styles.newButtonText}>New report</Text>
            </TouchableOpacity>

        </View>
    );
}