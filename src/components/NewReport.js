import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import styles from '../styles/NewReportStyles';
import MapView, { Marker } from 'react-native-maps';
import { useData } from '../data/DataContext';


const categories = ['Pothole', 'Lighting', 'Garbage', 'Water leak', 'Other'];

export default function NewReport({ navigation }) {
    const [photo, setPhoto] = useState(null); 
    const [category, setCategory] = useState(''); 
    const [description, setDescription] = useState('');
    const [title, setTitle] = useState('');
    const [place, setPlace] = useState('No location selected'); // State to hold the detected location
    const [coords, setCoords] = useState(null); // State to hold the coordinates
    const [showMap, setShowMap] = useState(false); // State to control the visibility of the map
    const { addReport } = useData();                 // saves a report in Firebase
    const [area, setArea] = useState('');            // neighborhood (for the admin filters)
    const [sending, setSending] = useState(false);   // true while the report is being sent

    const getAddress = async (c) => {
        try {
            const [address] = await Location.reverseGeocodeAsync(c);
            setPlace(`${address.street || ''} ${address.city || ''}`.trim());
            setArea(address.district || address.subregion || address.city || '');   // ← add
        } catch {
            setPlace(`${c.latitude.toFixed(4)}, ${c.longitude.toFixed(4)}`);
        }
    };

    const useMyLocation = async () => { //async function to get the user's location
        const { status } = await Location.requestForegroundPermissionsAsync(); // Request permission to access the location
        if (status !== 'granted')  return Alert.alert('Location not allowed');  // Alert if permission is denied
        const position = await Location.getCurrentPositionAsync({}); // Get the current position
        const c = { latitude: position.coords.latitude, longitude: position.coords.longitude }; // Create a coordinates object
        setCoords(c); // Set the coords state to the current coordinates
        getAddress(c); // Get the address for the current coordinates
        setShowMap(false); // Hide the map after selecting the location
    };

    const openMap = async () => { //async function to open the map
        await Location.requestForegroundPermissionsAsync(); // Request permission to access the location
        setShowMap(true); // Show the map
    };

    const onMapPress = (e) => { //function to handle the press event on the map
        const c = e.nativeEvent.coordinate; // Get the coordinates of the pressed location
        setCoords(c); // Set the coords state to the selected coordinates
        getAddress(c); // Get the address for the selected coordinates
    };

    const takePhoto = async () => { //async function to take a photo
        await ImagePicker.requestCameraPermissionsAsync(); // Request permission to access the camera
        const result = await ImagePicker.launchCameraAsync({}); // Launch the camera
        if (!result.canceled) {
            setPhoto(result.assets[0].uri); // Set the photo state to the photo taken
        }
    };

    const pickPhoto = async () => { //async function to pick an image from the gallery
        const result = await ImagePicker.launchImageLibraryAsync({}); // Launch the image library
        if (!result.canceled) {
            setPhoto(result.assets[0].uri); // Set the photo state to the image picked
        }
    };

    const handleSubmit = async () => {
    // Check the form
    if (!photo) return Alert.alert('Please add a photo');
    if (!coords) return Alert.alert('Please choose a location');
    if (!category) return Alert.alert('Please select a category');
    if (!title) return Alert.alert('Please enter a title');

    setSending(true);
    try {
        // Send the report to Firebase (see addReport() in DataContext.js)
        await addReport({
            title,
            description,
            category,
            place,
            area,
            latitude: coords.latitude,
            longitude: coords.longitude,
            photoUri: photo,
        });
        Alert.alert('Report submitted', 'Thank you for your report!');
        navigation.goBack();   // back to HomePage
    } catch (e) {
        Alert.alert('Error', e.message);
    }
        setSending(false);
    };

    return(
        <ScrollView style={styles.container} contentContainerStyle={styles.content}> 

            <Text style={styles.label}>Add a photo of the problem</Text>
            <View style={styles.photoButtons}>
                <TouchableOpacity style={styles.cameraButton} onPress={takePhoto}>
                    <Ionicons name="camera-outline" size={18} color="#fff" />
                    <Text style={styles.cameraText}>Take photo</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.galleryButton} onPress={pickPhoto}>
                    <Ionicons name="images-outline" size={18} color="#AF6DDB" />
                    <Text style={styles.galleryText}>Pick from gallery</Text>
                </TouchableOpacity>

                {photo && <Image source={{ uri: photo }} style={styles.preview} />} 
                {/* Show the photo preview if a photo is selected */}
            </View>


            <Text style={styles.label}>Location</Text>
            <View style={styles.photoButtons}>
                <TouchableOpacity style={styles.cameraButton} onPress={useMyLocation}>
                    <Ionicons name="navigate-outline" size={18} color="#fff" />
                    <Text style={styles.cameraText}>My location</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.galleryButton} onPress={openMap}>
                    <Ionicons name="map-outline" size={18} color="#AF6DDB" />
                    <Text style={styles.galleryText}>Choose on map</Text>
                </TouchableOpacity>
            </View>

            {/* Show the map if showMap is true */}
            {showMap && (
                <MapView
                    style={styles.map}
                    initialRegion={{ latitude: 36.8065, longitude: 10.1815, latitudeDelta: 0.05, longitudeDelta: 0.05 }}
                    onPress={onMapPress}
                >
                    {coords && <Marker coordinate={coords} pinColor="#AF6DDB" />}
                </MapView>
            )}

            <View style={[styles.placeBox, { marginTop: 10 }]}>
                <View style={styles.placeIcon}>
                    <Ionicons name="location-outline" size={18} color="#AF6DDB" />
                </View>
                <Text style={styles.placeText}>{place}</Text>
            </View>


            <Text style={styles.label}>Category</Text>
            <View style={styles.chips}>
            {/* Map through the categories and create a chip for each */}
                {categories.map((c) => (
                    <TouchableOpacity
                        key={c}
                        style={[styles.chip, category === c && styles.chipActive]}
                        onPress={() => setCategory(c)}
                    >
                        <Text style={[styles.chipText, category === c && styles.chipTextActive]}>{c}</Text>
                        {/* Text for the category chip */}
                    </TouchableOpacity>
                ))}
            </View>


            <Text style={styles.label}>Title</Text>
            <TextInput
                style={styles.input}
                placeholder="Pothole near the school"
                placeholderTextColor="#8E8E93"
                value={title}
                onChangeText={setTitle}
            />


            <Text style={styles.label}>Description</Text>
            <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Describe the problem..."
                placeholderTextColor="#8E8E93"
                multiline
                value={description}
                onChangeText={setDescription}
            />

            <TouchableOpacity style={styles.submitButton} onPress={handleSubmit} disabled={sending}>
                <Text style={styles.submitText}>{sending ? 'SENDING...' : 'SUBMIT REPORT'}</Text>
            </TouchableOpacity>

        </ScrollView>
    )
}
