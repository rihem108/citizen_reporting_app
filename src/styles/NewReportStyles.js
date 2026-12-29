import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    // Whole screen
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
    },
    content: {
        padding: 20,
        paddingBottom: 40,
    },
    label: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1C1C1E',
        marginTop: 18,
        marginBottom: 8,
    },

    // Photo buttons
    photoButtons: {
        flexDirection: 'row',
        gap: 10,
    },
    cameraButton: {
        flex: 1,
        height: 46,
        borderRadius: 23,
        backgroundColor: '#AF6DDB',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    cameraText: {
        color: '#fff',
        fontWeight: '600',
        marginLeft: 6,
    },
    galleryButton: {
        flex: 1,
        height: 46,
        borderRadius: 23,
        borderWidth: 1.5,
        borderColor: '#AF6DDB',
        backgroundColor: '#fff',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    galleryText: {
        color: '#AF6DDB',
        fontWeight: '600',
        marginLeft: 6,
    },

    // Photo preview (shown after a photo is chosen)
    preview: {
        width: '100%',
        height: 180,
        borderRadius: 16,
        marginTop: 10,
    },

    // Location
    placeBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 14,
    },
    placeIcon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#F3E8FB',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    placeText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1C1C1E',
    },
    placeSub: {
        fontSize: 12,
        color: '#5E5E63',
        marginTop: 2,
    },

    // Category chips
    chips: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    chip: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        borderWidth: 1.5,
        borderColor: '#D9C8E8',
        backgroundColor: '#fff',
    },
    chipActive: {
        backgroundColor: '#AF6DDB',
        borderColor: '#AF6DDB',
    },
    chipText: {
        color: '#1C1C1E',
    },
    chipTextActive: {
        color: '#fff',
        fontWeight: '600',
    },

    // Title and description inputs
    input: {
        height: 52,
        borderRadius: 16,
        borderWidth: 1.5,
        borderColor: '#D9C8E8',
        backgroundColor: '#fff',
        paddingHorizontal: 16,
        fontSize: 15,
        color: '#1C1C1E',
    },
    textArea: {
        height: 100,
        paddingTop: 14,
        textAlignVertical: 'top',
    },

    // Submit button
    submitButton: {
        height: 54,
        borderRadius: 18,
        backgroundColor: '#AF6DDB',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 28,
        elevation: 4,
    },
    submitText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
        letterSpacing: 1,
    },

    // Map
    map: {
    width: '100%',
    height: 250,
    borderRadius: 16,
    marginTop: 10,
    },
});