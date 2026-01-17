import { Stack } from 'expo-router';
import { View, StyleSheet, StatusBar } from 'react-native';

export default function Layout() {
  return (
    <>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        <Stack
          screenOptions={{
            headerStyle: {
              backgroundColor: '#0f172a', // Slate 900
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
            contentStyle: {
              backgroundColor: '#0f172a',
            },
            headerShown: false,
          }}
        >
          <Stack.Screen name="index" options={{ title: 'AI Photo Tool' }} />
          <Stack.Screen name="camera" options={{ title: 'Camera', presentation: 'fullScreenModal' }} />
          <Stack.Screen name="editor" options={{ title: 'Edit Photo' }} />
          <Stack.Screen name="result" options={{ title: 'Your Photo' }} />
        </Stack>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
});
