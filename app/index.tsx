import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { Camera, Image as ImageIcon, Briefcase, FileText } from 'lucide-react-native';

const MODES = [
    {
        id: 'passport',
        title: 'Passport Photo',
        description: 'Perfect biometrics & background',
        icon: FileText,
        color: '#3b82f6', // blue-500
    },
    {
        id: 'product',
        title: 'Product Shot',
        description: 'Studio lighting & white background',
        icon: Briefcase,
        color: '#10b981', // emerald-500
    },
    {
        id: 'thumbnail',
        title: 'YouTube Thumbnail',
        description: 'Catchy implementation with text',
        icon: ImageIcon,
        color: '#8b5cf6', // violet-500
    },
];

export default function HomeScreen() {
    const router = useRouter();

    const handleSelectMode = (modeId: string) => {
        // Navigate to camera or picker with mode param
        // For simplicity, let's go straight to an "input" selection (mocked as camera for now)
        router.push({ pathname: '/camera', params: { mode: modeId } });
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>AI Photo Tool</Text>
                <Text style={styles.subtitle}>Create professional photos in seconds</Text>
            </View>

            <ScrollView contentContainerStyle={styles.grid}>
                {MODES.map((mode) => (
                    <TouchableOpacity
                        key={mode.id}
                        style={styles.card}
                        activeOpacity={0.7}
                        onPress={() => handleSelectMode(mode.id)}
                    >
                        <View style={[styles.iconContainer, { backgroundColor: mode.color }]}>
                            <mode.icon color="#fff" size={24} />
                        </View>
                        <View style={styles.cardContent}>
                            <Text style={styles.cardTitle}>{mode.title}</Text>
                            <Text style={styles.cardDesc}>{mode.description}</Text>
                        </View>
                        <View style={styles.arrow}>
                            <Camera color="#64748b" size={20} />
                        </View>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            <View style={styles.footer}>
                <Text style={styles.footerText}>Powered by Agentic AI</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f172a', // Slate 900
        paddingTop: 60,
        paddingHorizontal: 20,
    },
    header: {
        marginBottom: 40,
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: '#f8fafc', // Slate 50
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#94a3b8', // Slate 400
    },
    grid: {
        gap: 16,
        paddingBottom: 40,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1e293b', // Slate 800
        padding: 20,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: '#334155',
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    cardContent: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#f1f5f9',
        marginBottom: 4,
    },
    cardDesc: {
        fontSize: 13,
        color: '#94a3b8',
    },
    arrow: {
        marginLeft: 8,
    },
    footer: {
        position: 'absolute',
        bottom: 40,
        left: 0,
        right: 0,
        alignItems: 'center',
    },
    footerText: {
        color: '#475569',
        fontSize: 12,
    },
});
