import { createContext, useContext, useEffect, useState } from 'react';
import { load, save, initStorage } from './storage';   // AsyncStorage helpers (step 2)

const DataContext = createContext();

// ===== CONSTANTS =====
export const STATUSES = ['Submitted', 'In review', 'In progress', 'Resolved', 'Rejected'];

export const statusColors = {
    'Submitted': 'gray',
    'In review': '#E8A100',
    'In progress': '#0052AB',
    'Resolved': 'green',
    'Rejected': 'red',
};

// Today's date as text, e.g. "2026-11-28"
const today = () => new Date().toISOString().slice(0, 10);

// A new unique id (the time in milliseconds)
const newId = () => Date.now();

// Read the reports. Citizen: only his own. Admin: all. Newest first.
const fetchReports = async (user) => {
    if (!user) return [];
    const all = await load('reports');
    const visible = user.role === 'admin' ? all : all.filter((r) => r.citizenId === user.id);
    return [...visible].sort((a, b) => b.id - a.id);
};


export function DataProvider({ children }) {
    const [ready, setReady] = useState(false);            // true when the storage is ready
    const [currentUser, setCurrentUser] = useState(null); // who is logged in
    const [reports, setReports] = useState([]);
    const [categories, setCategories] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [users, setUsers] = useState([]);


    // ===== START =====
    // Runs once when the app opens: create the first data, then load the lists
    useEffect(() => {
        const start = async () => {
            await initStorage();
            setCategories(await load('categories'));
            setDepartments(await load('departments'));
            setReady(true);
        };
        start().catch((e) => console.log('Start error:', e));
    }, []);


    // ===== USERS (admin only) =====
    const loadUsers = async () => {
        setUsers(await load('users'));
    };

    // Load the users only when an admin is logged in
    useEffect(() => {
        if (currentUser?.role !== 'admin') return;

        let isActive = true;
        load('users').then((rows) => {
            if (isActive) setUsers(rows);
        });
        return () => {
            isActive = false;
        };
    }, [currentUser]);


    // ===== ACCOUNTS =====

    // Log in: look for a user with this email AND this password
    const login = async (email, password) => {
        const allUsers = await load('users');
        const user = allUsers.find(
            (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        );

        if (!user) throw new Error('Invalid email or password');
        if (user.blocked) throw new Error('This account has been blocked');

        setCurrentUser(user);
        return user;   // Login.js uses user.role to choose Home or AdminHome
    };

    // Create a citizen account
    const register = async (name, email, password) => {
        const cleanEmail = email.toLowerCase();
        const allUsers = await load('users');

        // Is this email already used?
        if (allUsers.some((u) => u.email.toLowerCase() === cleanEmail)) {
            throw new Error('This email is already used');
        }

        const user = { id: newId(), name, email: cleanEmail, password, role: 'citizen', blocked: false };
        await save('users', [...allUsers, user]);

        setCurrentUser(user);
        return user;
    };

    // Log out: forget who is logged in and clear the lists
    const logout = async () => {
        setCurrentUser(null);
        setReports([]);
        setUsers([]);
    };


    // ===== REPORTS =====

    // Read the reports again (called after every change)
    const loadReports = async () => {
        setReports(await fetchReports(currentUser));
    };

    // Load the reports each time someone logs in
    useEffect(() => {
        if (!currentUser) return;

        let isActive = true;
        fetchReports(currentUser).then((rows) => {
            if (isActive) setReports(rows);
        });
        return () => {
            isActive = false;
        };
    }, [currentUser]);

    // Add a new report (the citizen who is logged in is the owner)
    const addReport = async ({ title, description, category, place, area, latitude, longitude, photoUri }) => {
        const all = await load('reports');

        const report = {
            id: newId(),
            title,
            description: description || '',
            category,
            place: place || '',
            area: area || '',
            latitude: latitude ?? null,
            longitude: longitude ?? null,
            photo: photoUri || null,
            status: 'Submitted',
            department: null,
            duplicateOf: null,
            date: today(),
            citizenId: currentUser.id,
            citizenName: currentUser.name,
            comments: [],
        };

        await save('reports', [...all, report]);
        await loadReports();
    };

    // Change a report: status, department or duplicate. Example: updateReport(5, { status: 'Resolved' })
    const updateReport = async (id, changes) => {
        const allowed = ['status', 'department', 'duplicateOf'];   // only these fields can change
        const all = await load('reports');

        const updated = all.map((r) => {
            if (r.id !== id) return r;
            const copy = { ...r };
            for (const field of allowed) {
                if (field in changes) copy[field] = changes[field] ?? null;
            }
            return copy;
        });

        await save('reports', updated);
        await loadReports();
    };

    // Add a comment for the citizen (comments are stored inside the report)
    const addComment = async (reportId, text) => {
        const all = await load('reports');

        const updated = all.map((r) =>
            r.id === reportId
                ? { ...r, comments: [...r.comments, { id: newId(), text, date: today() }] }
                : r
        );

        await save('reports', updated);
        await loadReports();
    };

    // Delete a report (its comments go with it, they are inside)
    const deleteReport = async (id) => {
        const all = await load('reports');
        await save('reports', all.filter((r) => r.id !== id));
        await loadReports();
    };


    // ===== CATEGORIES AND DEPARTMENTS =====

    const addCategory = async (name) => {
        const clean = name.trim();
        if (!clean) throw new Error('Write a name');
        if (categories.includes(clean)) throw new Error('This category already exists');
        const updated = [...categories, clean];
        await save('categories', updated);
        setCategories(updated);
    };

    const removeCategory = async (name) => {
        const updated = categories.filter((c) => c !== name);
        await save('categories', updated);
        setCategories(updated);
    };

    const addDepartment = async (name) => {
        const clean = name.trim();
        if (!clean) throw new Error('Write a name');
        if (departments.includes(clean)) throw new Error('This department already exists');
        const updated = [...departments, clean];
        await save('departments', updated);
        setDepartments(updated);
    };

    const removeDepartment = async (name) => {
        const updated = departments.filter((d) => d !== name);
        await save('departments', updated);
        setDepartments(updated);
    };


    // ===== MANAGE USERS (admin) =====

    // Block / unblock a user
    const toggleBlock = async (user) => {
        const all = await load('users');
        const updated = all.map((u) => (u.id === user.id ? { ...u, blocked: !u.blocked } : u));
        await save('users', updated);
        setUsers(updated);
    };

    // Create an admin account
    const addAdmin = async (name, email, password) => {
        const cleanEmail = email.toLowerCase();
        const all = await load('users');

        if (all.some((u) => u.email.toLowerCase() === cleanEmail)) {
            throw new Error('This email is already used');
        }

        const admin = { id: newId(), name, email: cleanEmail, password, role: 'admin', blocked: false };
        const updated = [...all, admin];
        await save('users', updated);
        setUsers(updated);
    };


    // Don't show the app until the storage is ready
    if (!ready) return null;

    return (
        <DataContext.Provider
            value={{
                currentUser, login, register, logout,
                reports, addReport, updateReport, addComment, deleteReport,
                categories, addCategory, removeCategory,
                departments, addDepartment, removeDepartment,
                users, toggleBlock, addAdmin,
            }}
        >
            {children}
        </DataContext.Provider>
    );
}

export const useData = () => useContext(DataContext);

// Kept so Login.js and Register.js still work (they import it).
export const errorMessage = (error) => error.message;