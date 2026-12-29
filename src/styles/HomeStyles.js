import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    // Whole screen
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
    },

    // Greeting + logout button row
    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 8,
    },
    hello: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1C1C1E',
    },
    subtitle: {
        fontSize: 14,
        color: '#5E5E63',
        marginTop: 2,
    },

    // Round icon button (same as the admin screens)
    iconButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: '#D1D5DB',
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
    },

    // Manage button
    manageRow: {
        alignItems: 'flex-end',
        marginRight: 20,
        marginBottom: 12,
    },
    manageButton: {
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: '#D1D5DB',
        backgroundColor: '#fff',
    },
    manageText: {
        color: '#AF6DDB',
        fontWeight: '600',
    },

    // List
    list: {
        padding: 20,
        paddingBottom: 120, // space so the last card isn't hidden behind the button
    },

    // One report card
    card: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 12,
        marginBottom: 12,
        elevation: 2,                       // shadow on Android
        shadowColor: '#000',                // shadow on iPhone
        shadowOpacity: 0.06,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 1 },
    },
    thumb: {
        width: 76,
        height: 76,
        borderRadius: 12,
        backgroundColor: '#F3E8FB',         // light purple
        justifyContent: 'center',
        alignItems: 'center',
    },
    cardInfo: {
        flex: 1,
        marginLeft: 12,
    },
    cardTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1C1C1E',
        marginBottom: 4,
    },
    cardMeta: {
        fontSize: 12,
        color: '#5E5E63',
    },
    placeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginTop: 3,
    },
    badge: {
        alignSelf: 'flex-start',
        color: '#fff',
        fontSize: 12,
        fontWeight: '600',
        paddingVertical: 3,
        paddingHorizontal: 10,
        borderRadius: 12,
        overflow: 'hidden',                 // rounded corners on iPhone
        marginTop: 6,
    },
    trash: {
        justifyContent: 'center',
        paddingLeft: 10,
    },

    // Floating "New report" button
    newButton: {
        position: 'absolute',
        right: 20,
        bottom: 36,
        height: 60,
        paddingHorizontal: 22,
        borderRadius: 30,
        backgroundColor: '#AF6DDB',
        flexDirection: 'row',
        alignItems: 'center',
        elevation: 5,
    },
    newButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
        marginLeft: 8,
    },
});