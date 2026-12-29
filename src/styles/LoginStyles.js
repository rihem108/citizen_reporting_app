import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: 'center',
        paddingHorizontal: 30,
    },

    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 54,
        borderWidth: 1.5,
        borderColor: '#D9C8E8',
        borderRadius: 27,
        paddingHorizontal: 18,
        marginBottom: 20,
        backgroundColor: '#fff',
    },
    input: {
        flex: 1,
        fontSize: 15,
        color: '#1C1C1E',
        marginLeft: 10,
    },

    errorText: {
        color: '#FF3B30',
        fontSize: 13,
        marginBottom: 10,
        marginLeft: 10,
    },

    button: {
    height: 54,
    borderRadius: 18,
    backgroundColor: '#AF6DDB',   
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    elevation: 4,
    shadowColor: '#AF6DDB',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
},
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
        letterSpacing: 1,
    },

    forgot: {
        textAlign: 'center',
        color: '#6A2C91',
        fontSize: 13,
        marginTop: 14,
    },

    signupRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 30,
    },
    signupText: {
        color: '#5E5E63',
        fontSize: 14,
    },
    signupLink: {
        color: '#6A2C91',
        fontSize: 14,
        fontWeight: '600',
        marginLeft: 12,
    },
    appName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#AF6DDB',
    textAlign: 'center',
},
appSubtitle: {
    fontSize: 14,
    color: '#5E5E63',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 40,             // space before the inputs
},
});