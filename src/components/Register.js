import {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity, ActivityIndicator, StyleSheet} from 'react-native';
import {useData, errorMessage} from '../data/DataContext';
import {Ionicons} from '@expo/vector-icons';
import styles from '../styles/LoginStyles';

export default function Register({navigation}) {
    // Get the register function from the data context
    const {register} = useData();

    //what the user types in the input fields
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [accountType, setAccountType] = useState('citizen');

    const [loading, setLoading] = useState(false); // Whether the register request is in progress
    const [error, setError] = useState(''); // Error message to display if registration fails

    const handleRegister = async () => {
        // Check the fields before calling Firebase
        if (!name.trim()) return setError('Please enter your name');
        if (!email.includes('@')) return setError('Email must contain @');
        if (password.length < 6) return setError('Password must be at least 6 characters long');

         setError('');
        setLoading(true);   // show the spinner on the button

        try{
            //create the user in Firebase(see register() in DataContext.js)
            await register(name.trim(), email.trim(), password, accountType);
            
            // Navigate depending on the account type
            if (accountType === 'admin') {
                navigation.replace('AdminHome');
            } else {
                navigation.replace('Home');
            }
        }catch(e){
            setError(errorMessage(e));
        }
        setLoading(false);  // hide the spinner on the button
    };

    return (
        <View style={styles.container}>

            <Text style={styles.appName}>Create an account</Text>
            <Text style={styles.appSubtitle}>Join and help improve your city</Text>

            <View style={styles.inputRow}>
                <Ionicons name="person-outline" size={20} color="#9A9A9A" />
                <TextInput
                    style={styles.input}
                    placeholder="Full Name"
                    placeholderTextColor="#9A9A9A"
                    value={name}
                    onChangeText={setName}
                />
            </View>

            <View style={styles.inputRow}>
                <Ionicons name="mail-outline" size={20} color="#9A9A9A" />
                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor="#9A9A9A"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                />
            </View>

            <View style={styles.inputRow}>
                <Ionicons name="lock-closed-outline" size={20} color="#9A9A9A" />
                <TextInput
                    style={styles.input}
                    placeholder="Password"
                    placeholderTextColor="#9A9A9A"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />
            </View>

            <Text style={roleStyles.label}>I am a:</Text>
            <View style={roleStyles.row}>
                {/* Render buttons for selecting account type */}
                {['citizen', 'admin'].map((type) => ( 
                    <TouchableOpacity
                        key={type}
                        onPress={() => setAccountType(type)}
                        style={[roleStyles.option, accountType === type && roleStyles.optionSelected]}
                    >
                        <Text style={[roleStyles.optionText, accountType === type && {color: '#2563eb'}]}>
                            {type === 'citizen' ? 'Citizen' : 'Admin'}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            {/* Sign up button: shows a spinner while loading */}
            <TouchableOpacity style={styles.button} onPress={handleRegister} disabled={loading}>
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>SIGN UP</Text>}
            </TouchableOpacity>

            {/* Back to login */}
            <View style={styles.signupRow}>
                <Text style={styles.signupText}>Already have an account?</Text>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.signupLink}>Login</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const roleStyles = StyleSheet.create({
    label: {alignSelf: 'flex-start', marginBottom: 8, color: '#555', fontWeight: '500'},
    row: {flexDirection: 'row', gap: 10, width: '100%', marginBottom: 10},
    option: {flex: 1, alignItems: 'center', paddingVertical: 12, borderRadius: 10, borderWidth: 2, borderColor: '#E0E0E0'},
    optionSelected: {borderColor: '#2563eb', backgroundColor: '#EFF6FF'},
    optionText: {fontWeight: '600', color: '#555'},
});