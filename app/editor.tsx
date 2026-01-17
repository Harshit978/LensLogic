import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function EditorScreen() {
    const router = useRouter();
    const params = useLocalSearchParams();
    const { uri, mode } = params;
    const [processing, setProcessing] = useState(true);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Simulate AI processing
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    handleFinish();
                    return 100;
                }
                return prev + 2; // finish in ~2.5s (50 ticks * 50ms)
            });
        }, 50);

        return () => clearInterval(interval);
    }, []);

    const handleFinish = () => {
        // Navigate to result with the same URI (mock)
        setTimeout(() => {
            router.replace({
                pathname: '/result',
                params: { uri, mode },
            });
        }, 500);
    };

    return (
        <View style={styles.container}>
            <Image source={{ uri: String(uri) }} style={styles.image} resizeMode="contain" />

            {processing && (
                <View style={styles.overlay}>
                    <View style={styles.card}>
                        <ActivityIndicator size="large" color="#3b82f6" />
                        <Text style={styles.title}>Processing...</Text>
                        <Text style={styles.subtitle}>Applying {mode} enhancements</Text>

                        <View style={styles.barContainer}>
                            <View style={[styles.barFill, { width: `${progress}%` }]} />
                        </View>
                        <Text style={styles.percent}>{progress}%</Text>
                    </View>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.7)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    card: {
        backgroundColor: '#1e293b',
        padding: 32,
        borderRadius: 24,
        width: '100%',
        maxWidth: 320,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#334155',
    },
    title: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
        marginTop: 16,
    },
    subtitle: {
        color: '#94a3b8',
        marginTop: 8,
        marginBottom: 24,
    },
    barContainer: {
        width: '100%',
        height: 8,
        backgroundColor: '#334155',
        borderRadius: 4,
        overflow: 'hidden',
    },
    barFill: {
        height: '100%',
        backgroundColor: '#3b82f6',
    },
    percent: {
        color: '#64748b',
        marginTop: 8,
        fontSize: 12,
    },
});
