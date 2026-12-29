import {useState} from 'react';
import {TextInput, TouchableOpacity, View, Text} from 'react-native';
import styles from '../styles/LoginStyles';
import { Ionicons } from '@expo/vector-icons';
import { useData, errorMessage } from '../data/DataContext';

export default function Login({navigation}) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const { login } = useData();

    /*const handleLogin = () => {
        if (!email.includes('@')) {
            setError('Email must contain @');
            return;
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters long');
            return;
        }
        if (email === 'rihem@rihem.tn' && password === '123456') {
            navigation.navigate('Home');
        }else{
            setError('Invalid email or password');
        }
    };*/

    const handleLogin = async () => {
        // Check the fields before calling Firebase
        if (!email.includes('@')) return setError('Email must contain @');
        if (password.length < 6) return setError('Password must be at least 6 characters long');

        try {
            // Ask Firebase to check the email and password (login() in DataContext.js)
            const user = await login(email.trim(), password);

            // Both roles currently use the available reports screen.
            navigation.replace(user.role === 'admin' ? 'AdminHome' : 'Home');
        } catch (e) {
            // Wrong password, unknown email, blocked account, no internet...
            setError(errorMessage(e));
        }
    };

    return (
        <View style={styles.container}>


            <Text style={styles.appName}>Citizen Report</Text>
                <Text style={styles.appSubtitle}>Report problems in your city</Text>

            {/* Email */}
            <View style={styles.inputRow}>
                <Ionicons name="person-outline" size={20} color="#9A9A9A" />
                <TextInput
                    style={styles.input}
                    placeholder="Username or Email"
                    placeholderTextColor="#9A9A9A"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                />
            </View>

            {/* Password */}
            <View style={styles.inputRow}>
                <Ionicons name="lock-closed-outline" size={20} color="#9A9A9A" />
                <TextInput
                    style={styles.input}
                    placeholder="Password"
                    placeholderTextColor="#9A9A9A"
                    secureTextEntry={!showPassword}
                    value={password}
                    onChangeText={setPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color="#AF6DDB"
        />
                </TouchableOpacity>
            </View>
            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <TouchableOpacity onPress={handleLogin} style={styles.button}>
                <Text style={styles.buttonText}>LOGIN</Text>
            </TouchableOpacity>
            
            <TouchableOpacity>
                <Text style={styles.forgot}>Forgot Password?</Text>
            </TouchableOpacity>

            <View style={styles.signupRow}>
                <Text style={styles.signupText}>Don&apos;t have an account?</Text>
                <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text style={styles.signupLink}>Sign Up</Text>
            </TouchableOpacity>
            </View>

        </View>
    );
}