import { StyleSheet, Dimensions, Platform, StatusBar } from 'react-native';

// Screen size of the phone
const { width } = Dimensions.get('window');

// Space at the top so content isn't hidden under the status bar / notch
const TOP = Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 12 : 54;

// Side margins of every admin screen
const SIDE = 16;

// 3 stat cards visible across the screen
const STAT_WIDTH = (width - SIDE * 2 - 20) / 3;

const PURPLE = '#AF6DDB';
const LIGHT_PURPLE = '#F3E8FB';
const TEXT = '#1C1C1E';
const GRAY = '#5E5E63';
const BORDER = '#D1D5DB';

const shadow = {
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
};

export default StyleSheet.create({
    // ----- Whole screen -----
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
        paddingHorizontal: SIDE,
        paddingTop: TOP,
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: TEXT,
        marginBottom: 14,
    },
    emptyText: {
        color: GRAY,
        textAlign: 'center',
        paddingVertical: 24,
    },

    // ----- Back button -----
    back: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        marginBottom: 12,
    },
    backText: {
        marginLeft: 6,
        fontWeight: '600',
        color: TEXT,
    },

    // ----- Top bar (greeting + logout) -----
    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 18,
    },
    hello: {
        fontSize: 20,
        fontWeight: 'bold',
        color: TEXT,
    },
    subtitle: {
        fontSize: 14,
        color: GRAY,
        marginTop: 2,
    },
    iconButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: BORDER,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
    },

    // ----- Statistics -----
    statsRow: {
        flexGrow: 0,
        marginBottom: 16,
        paddingBottom: 4,               // room for the shadow
    },
    statMini: {
        width: STAT_WIDTH,
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 12,
        marginRight: 10,
        ...shadow,
    },
    statNumber: {
        fontSize: 20,
        fontWeight: '700',
        color: TEXT,
    },
    statLabel: {
        fontSize: 12,
        color: GRAY,
        marginTop: 2,
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        marginBottom: 6,
    },

    // ----- Shortcut cards -----
    actionsRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 24,
    },
    actionCard: {
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 14,
        ...shadow,
    },
    actionIcon: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: LIGHT_PURPLE,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    actionTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: TEXT,
    },
    actionSub: {
        fontSize: 12,
        color: GRAY,
        marginTop: 2,
    },

    // ----- Section title -----
    sectionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: TEXT,
        marginTop: 8,
        marginBottom: 10,
    },
    seeAll: {
        color: PURPLE,
        fontWeight: '600',
    },

    // ----- Cards -----
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 12,
        marginBottom: 12,
        ...shadow,
    },
    cardRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    thumb: {
        width: Math.min(76, width * 0.2),
        height: Math.min(76, width * 0.2),
        borderRadius: 12,
        backgroundColor: LIGHT_PURPLE,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cardBody: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: TEXT,
        marginBottom: 4,
    },
    cardSub: {
        fontSize: 12,
        color: GRAY,
        marginBottom: 2,
    },

    // ----- Status badge -----
    badge: {
        alignSelf: 'flex-start',
        borderRadius: 12,
        paddingVertical: 3,
        paddingHorizontal: 10,
        marginTop: 6,
    },
    badgeText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '600',
    },

    // ----- Filter chips -----
    chipRow: {
        flexGrow: 0,
        marginBottom: 10,
    },
    wrapRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    chip: {
        borderWidth: 1,
        borderColor: BORDER,
        borderRadius: 18,
        paddingHorizontal: 14,
        paddingVertical: 8,
        marginRight: 8,
        backgroundColor: '#fff',
    },
    chipInRow: {
        marginRight: 0,
    },
    chipActive: {
        borderColor: PURPLE,
        backgroundColor: PURPLE,
    },
    chipText: {
        color: PURPLE,
        fontWeight: '600',
    },
    chipTextActive: {
        color: '#fff',
    },
    statusChip: {
        marginRight: 0,
        borderWidth: 2,
        backgroundColor: '#fff',
    },

    // ----- Buttons -----
    bigButton: {
        height: 52,
        paddingHorizontal: 20,
        borderRadius: 26,
        backgroundColor: PURPLE,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginTop: 14,
        elevation: 3,
    },
    bigButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    logoutButton: {
        backgroundColor: GRAY,
    },
    sendButton: {
        marginTop: 0,
        justifyContent: 'center',
    },
    deleteButton: {
        backgroundColor: '#FF3B30',
        justifyContent: 'center',
        marginBottom: 40,
    },
    statusButton: {
        borderRadius: 18,
        padding: 12,
        alignItems: 'center',
        marginBottom: 10,
    },

    // ----- Report detail -----
    image: {
        width: '100%',
        height: width * 0.55,           // photo height follows the phone width
        borderRadius: 16,
        marginBottom: 14,
        backgroundColor: LIGHT_PURPLE,
    },
    description: {
        fontSize: 14,
        color: TEXT,
        lineHeight: 21,
        marginTop: 10,
    },
    commentDate: {
        fontSize: 12,
        color: GRAY,
        marginTop: 4,
    },
    input: {
        backgroundColor: '#fff',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: BORDER,
        padding: 12,
        minHeight: 80,
        marginVertical: 12,
        fontSize: 14,
        textAlignVertical: 'top',
    },

    // ----- AdminHome -----
    topButtons: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    list: {
        paddingTop: 4,
        paddingBottom: 40,
    },
    placeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginTop: 3,
    },
    arrow: {
        justifyContent: 'center',
        paddingLeft: 6,
    },

        // ----- AdminUsers -----
    usersContainer: {
        flex: 1,
        backgroundColor: '#F5F7FA',
        paddingHorizontal: SIDE,
        paddingTop: TOP,
    },
    usersTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: TEXT,
        marginVertical: 12,
    },
    userCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 14,
        marginBottom: 12,
        ...shadow,
    },
    userName: {
        fontSize: 16,
        fontWeight: '600',
        color: TEXT,
    },
    userEmail: {
        color: GRAY,
        marginBottom: 8,
    },
    usersInput: {
        backgroundColor: LIGHT_PURPLE,
        borderRadius: 12,
        padding: 10,
        marginTop: 8,
    },
    usersButton: {
        backgroundColor: PURPLE,
        borderRadius: 18,
        padding: 12,
        alignItems: 'center',
        marginTop: 8,
    },
    usersButtonText: {
        color: '#fff',
        fontWeight: '600',
    },

});