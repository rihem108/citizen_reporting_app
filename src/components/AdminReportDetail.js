import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useData, STATUSES, statusColors, errorMessage } from '../data/DataContext';
import styles from '../styles/AdminStyles';

export default function AdminReportDetail({ route, navigation }) {
    const { reports, departments, updateReport, addComment } = useData();

    // The id of the report was sent by the list: navigate('AdminReportDetail', { id })
    const { id } = route.params;
    const report = reports.find((r) => r.id === id);

    // Text of the new comment
    const [comment, setComment] = useState('');

    // Report not found (deleted?)
    if (!report) {
        return <Text style={styles.emptyText}>Report not found</Text>;
    }

    // Other reports, to mark this one as a duplicate of one of them
    const others = reports.filter((r) => r.id !== report.id);

    // Run an action and show the error if there is one
    const run = async (action) => {
        try {
            await action();
        } catch (error) {
            Alert.alert('Error', errorMessage(error));
        }
    };

    // Send the comment to the citizen
    const sendComment = () => {
        if (!comment.trim()) return;
        run(async () => {
            await addComment(report.id, comment.trim());
            setComment('');
        });
    };

    return (
        <View style={styles.container}>
            {/* Back button */}
            <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
                <Ionicons name="arrow-back" size={22} color="#1C1C1E" />
                <Text style={styles.backText}>Back</Text>
            </TouchableOpacity>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

                {/* Photo */}
                {report.photo ? <Image source={{ uri: report.photo }} style={styles.image} /> : null}

                {/* Information about the report */}
                <Text style={styles.title}>{report.title}</Text>
                <Text style={styles.cardSub}>{report.category} · {report.area}</Text>
                {report.place ? <Text style={styles.cardSub}>{report.place}</Text> : null}
                <Text style={styles.cardSub}>by {report.citizenName} · {report.date}</Text>
                <Text style={styles.description}>{report.description}</Text>

                {/* Status */}
                <Text style={styles.sectionTitle}>Status</Text>
                <View style={styles.wrapRow}>
                    {STATUSES.map((s) => {
                        const active = report.status === s;
                        const color = statusColors[s];
                        return (
                            <TouchableOpacity
                                key={s}
                                onPress={() => run(() => updateReport(report.id, { status: s }))}
                                style={[styles.chip, styles.statusChip, { borderColor: color }, active && { backgroundColor: color }]}
                            >
                                <Text style={[styles.chipText, { color: active ? '#fff' : color }]}>{s}</Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {/* Department */}
                <Text style={styles.sectionTitle}>Assigned department</Text>
                {departments.length === 0 ? (
                    <Text style={styles.cardSub}>No departments yet</Text>
                ) : (
                    <View style={styles.wrapRow}>
                        {departments.map((d) => {
                            const active = report.department === d;
                            return (
                                <TouchableOpacity
                                    key={d}
                                    // Tap again on the selected one to remove it
                                    onPress={() => run(() => updateReport(report.id, { department: active ? null : d }))}
                                    style={[styles.chip, styles.chipInRow, active && styles.chipActive]}
                                >
                                    <Text style={[styles.chipText, active && styles.chipTextActive]}>{d}</Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                )}

                {/* Duplicate */}
                <Text style={styles.sectionTitle}>Duplicate of</Text>
                {others.length === 0 ? (
                    <Text style={styles.cardSub}>No other reports</Text>
                ) : (
                    <View style={styles.wrapRow}>
                        {others.map((r) => {
                            const active = report.duplicateOf === r.id;
                            return (
                                <TouchableOpacity
                                    key={r.id}
                                    // Tap again on the selected one to remove the mark
                                    onPress={() => run(() => updateReport(report.id, { duplicateOf: active ? null : r.id }))}
                                    style={[styles.chip, styles.chipInRow, active && styles.chipActive]}
                                >
                                    <Text style={[styles.chipText, active && styles.chipTextActive]}>#{r.id} {r.title}</Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                )}

                {/* Comments for the citizen */}
                <Text style={styles.sectionTitle}>Comments for the citizen</Text>
                {report.comments.length === 0 ? (
                    <Text style={styles.cardSub}>No comments yet</Text>
                ) : (
                    report.comments.map((c) => (
                        <View key={c.id} style={styles.card}>
                            <Text style={styles.cardTitle}>{c.text}</Text>
                            <Text style={styles.commentDate}>{c.date}</Text>
                        </View>
                    ))
                )}

                <TextInput
                    style={styles.input}
                    placeholder="Write a comment..."
                    placeholderTextColor="#9A9A9A"
                    multiline
                    value={comment}
                    onChangeText={setComment}
                />
                <TouchableOpacity style={[styles.bigButton, styles.sendButton]} onPress={sendComment}>
                    <Ionicons name="send-outline" size={20} color="#fff" />
                    <Text style={styles.bigButtonText}>Send comment</Text>
                </TouchableOpacity>

            </ScrollView>
        </View>
    );
}