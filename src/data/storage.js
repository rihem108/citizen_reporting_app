import AsyncStorage from '@react-native-async-storage/async-storage';

// Read what is saved under a key (like getUsers() in the lab example).
// If nothing is saved yet, give back "fallback" (an empty list by default).
export const load = async (key, fallback = []) => {
    try {
        const data = await AsyncStorage.getItem(key);
        return data ? JSON.parse(data) : fallback;
    } catch (e) {
        console.log('Error reading', key, e);
        return fallback;
    }
};

// Save a list (or object) under a key. JSON.stringify turns it into text.
export const save = async (key, value) => {
    try {
        await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.log('Error saving', key, e);
    }
};

// Save the value only if this key doesn't exist yet
const saveIfMissing = async (key, value) => {
    const existing = await AsyncStorage.getItem(key);
    if (existing === null) await save(key, value);
};

// First launch of the app: create the starting data
export const initStorage = async () => {
    await saveIfMissing('users', [
        { id: 1, name: 'Admin', email: 'admin@city.tn', password: 'admin123', role: 'admin', blocked: false },
    ]);
    await saveIfMissing('categories', ['Pothole', 'Lighting', 'Garbage', 'Water leak', 'Other']);
    await saveIfMissing('departments', ['Roads', 'Public lighting', 'Cleaning', 'Water']);
    await saveIfMissing('reports', []);
};