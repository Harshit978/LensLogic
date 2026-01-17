import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Home, Share as ShareIcon, Download, Check } from 'lucide-react-native';
import * as MediaLibrary from 'expo-media-library';
import * as Sharing from 'expo-sharing';

export default function ResultScreen() {
    const router = useRouter();
    const params = useLocalSearchParams();
    const { uri, mode } = params;

    const handleSave = async () => {
        const { status } = await MediaLibrary.requestPermissionsAsync();
        if (status === 'granted') {
            try {
                await MediaLibrary.saveToLibraryAsync(String(uri));
                Alert.alert('Saved!', 'Photo has been saved to your gallery.');
            } catch (e) {
                Alert.alert('Error', 'Failed to save photo.');
            }
        } else {
            Alert.alert('Permission needed', 'Library permission is required to save photos.');
        }
    };

    const handleShare = async () => {
        if (await Sharing.isAvailableAsync()) {
            await Sharing.shareAsync(String(uri));
        } else {
            Alert.alert('Not available', 'Sharing is not available on this device');
        }
    };

    const handleHome = () => {
        router.dismissAll();
    };

    return (
        <View style={styles.container}>
            <View style={styles.imageContainer}>
                <Image source={{ uri: String(uri) }} style={styles.image} resizeMode="contain" />
                <View style={styles.badge}>
                    <Check color="#fff" size={12} />
                    <Text style={styles.badgeText}>AI ENHANCED</Text>
                </View>
            </View>

            <View style={styles.footer}>
                <Text style={styles.title}>Here is your {mode} photo</Text>

                <View style={styles.actions}>
                    <TouchableOpacity style={[styles.btn, styles.secondaryBtn]} onPress={handleHome}>
                        <Home color="#fff" size={24} />
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.btn, styles.primaryBtn]} onPress={handleSave}>
                        <Download color="#fff" size={24} />
                        <Text style={styles.primaryBtnText}>Save</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.btn, styles.secondaryBtn]} onPress={handleShare}>
                        <ShareIcon color="#fff" size={24} />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f172a',
    },
    imageContainer: {
        flex: 1,
        backgroundColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    badge: {
        position: 'absolute',
        top: 60,
        backgroundColor: '#10b981',
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 4,
        paddingHorizontal: 12,
        borderRadius: 16,
        gap: 4,
    },
    badgeText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
    },
    footer: {
        padding: 24,
        paddingBottom: 48,
        backgroundColor: '#1e293b',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
    },
    title: {
        color: '#fff',
        fontSize: 18,
        textAlign: 'center',
        marginBottom: 24,
        fontWeight: '600',
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 16,
    },
    btn: {
        height: 56,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
    },
    secondaryBtn: {
        backgroundColor: '#334155',
        width: 56,
    },
    primaryBtn: {
        backgroundColor: '#3b82f6',
        flex: 1,
        gap: 8,
    },
    primaryBtnText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
});
