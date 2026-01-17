import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Camera, Image as ImageIcon, ArrowLeft } from 'lucide-react-native';

export default function CameraScreen() {
    const router = useRouter();
    const params = useLocalSearchParams();
    const { mode } = params;

    const [permission, requestPermission] = ImagePicker.useCameraPermissions();
    const [mediaPermission, requestMediaPermission] = ImagePicker.useMediaLibraryPermissions();

    const pickImage = async (useCamera: boolean) => {
        if (useCamera) {
            if (!permission?.granted) {
                const result = await requestPermission();
                if (!result.granted) {
                    Alert.alert('Permission needed', 'Camera permission is required to take photos.');
                    return;
                }
            }
        } else {
            if (!mediaPermission?.granted) {
                const result = await requestMediaPermission();
                if (!result.granted) {
                    Alert.alert('Permission needed', 'Library permission is required to select photos.');
                    return;
                }
            }
        }

        let result;
        if (useCamera) {
            result = await ImagePicker.launchCameraAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true, // Native basic crop
                quality: 1,
            });
        } else {
            result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                quality: 1,
            });
        }

        if (!result.canceled) {
            // Navigate to Editor with the URI
            router.push({
                pathname: '/editor',
                params: { uri: result.assets[0].uri, mode },
            });
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                    <ArrowLeft color="#fff" size={24} />
                </TouchableOpacity>
                <Text style={styles.title}>Select Source</Text>
            </View>

            <Text style={styles.subtitle}>
                Choose how you want to import your photo for {String(mode).toUpperCase()} mode.
            </Text>

            <View style={styles.actions}>
                <TouchableOpacity
                    style={[styles.btn, styles.primaryBtn]}
                    onPress={() => pickImage(true)}
                >
                    <Camera color="#fff" size={32} />
                    <Text style={styles.btnText}>Take Photo</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.btn, styles.secondaryBtn]}
                    onPress={() => pickImage(false)}
                >
                    <ImageIcon color="#fff" size={32} />
                    <Text style={styles.btnText}>Choose from Library</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f172a',
        padding: 20,
        justifyContent: 'center',
    },
    header: {
        position: 'absolute',
        top: 60,
        left: 20,
        flexDirection: 'row',
        alignItems: 'center',
    },
    backBtn: {
        padding: 8,
        marginRight: 16,
        backgroundColor: '#1e293b',
        borderRadius: 12,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
    },
    subtitle: {
        textAlign: 'center',
        color: '#94a3b8',
        marginBottom: 40,
        fontSize: 16,
    },
    actions: {
        gap: 20,
    },
    btn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        borderRadius: 24,
        gap: 16,
    },
    primaryBtn: {
        backgroundColor: '#3b82f6',
    },
    secondaryBtn: {
        backgroundColor: '#334155',
    },
    btnText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
});
