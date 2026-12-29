import { useState } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useData, errorMessage } from '../data/DataContext';
import styles from '../styles/AdminStyles';   // import it the same way as in AdminHome.js

export default function AdminUsers({ navigation }) {
    const { currentUser, users, toggleBlock, addAdmin } = useData();

    // Fields of the "create admin" form
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Only admins can see this screen (after the hooks!)
    if (currentUser?.role !== 'admin') {
        return <Text style={{ padding: 20 }}>Access denied</Text>;
    }

    // Block or unblock a user
    const handleBlock = async (user) => {
        try {
            await toggleBlock(user);
        } catch (error) {
            Alert.alert('Error', errorMessage(error));
        }
    };

    // Create a new admin account
    const handleAddAdmin = async () => {
        if (!name.trim() || !email.trim() || password.length < 6) {
            Alert.alert('Error', 'Fill all fields (password: 6 characters minimum)');
            return;
        }
        try {
            await addAdmin(name.trim(), email.trim(), password);
            setName('');
            setEmail('');
            setPassword('');
            Alert.alert('Done', 'Admin account created');
        } catch (error) {
            Alert.alert('Error', errorMessage(error));
        }
    };

    return (
        <View style={styles.usersContainer}>
            {/* Back button */}
            <TouchableOpacity style={styles.iconButton} onPress={() => navigation.goBack()}>
                <Ionicons name="arrow-back" size={22} color="#1C1C1E" />
            </TouchableOpacity>

            <Text style={styles.usersTitle}>Users</Text>

            {/* Form: create an admin */}
            <View style={styles.userCard}>
                <Text style={styles.userName}>Create an admin account</Text>
                <TextInput style={styles.usersInput} placeholder="Name" value={name} onChangeText={setName} />
                <TextInput style={styles.usersInput} placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" />
                <TextInput style={styles.usersInput} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
                <TouchableOpacity style={styles.usersButton} onPress={handleAddAdmin}>
                    <Text style={styles.usersButtonText}>Create admin</Text>
                </TouchableOpacity>
            </View>

            {/* List of users */}
            <FlatList
                data={users}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                    <View style={styles.userCard}>
                        <Text style={styles.userName}>{item.name} ({item.role})</Text>
                        <Text style={styles.userEmail}>{item.email}</Text>

                        {/* No block button on admin accounts */}
                        {item.role !== 'admin' && (
                            <TouchableOpacity style={styles.usersButton} onPress={() => handleBlock(item)}>
                                <Text style={styles.usersButtonText}>
                                    {item.blocked ? 'Unblock' : 'Block'}
                                </Text>
                            </TouchableOpacity>
                        )}
                    </View>
                )}
            />
        </View>
    );
}