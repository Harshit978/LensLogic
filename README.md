# AI Photo Tool

A cross-platform mobile application built with **Expo (React Native)**.
This app provides tools for creating Passport photos, Product shots, and YouTube thumbnails using simulated AI processing.

## Folder Structure

```
ai-photo-tool/
├── app/                 # Expo Router file-based navigation
│   ├── _layout.tsx      # Root layout & Theme provider
│   ├── index.tsx        # Home screen (Mode selection)
│   ├── camera.tsx       # Camera & Gallery handling
│   ├── editor.tsx       # Image preview & Mock AI processing
│   └── result.tsx       # Final result & Sharing
├── assets/              # Static assets (images, fonts)
├── components/          # Reusable UI components
├── constants/           # App constants (Colors, config)
└── package.json         # Dependencies and scripts
```

## Getting Started

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Run the App**
    ```bash
    npx expo start
    ```
    - Press `i` for iOS Simulator.
    - Press `a` for Android Emulator.
    - Scan QR code with Expo Go for physical device.

## Features
- **Dark Mode UI**: Sleek, modern interface.
- **Native Integrations**: Camera, Photo Library, and Share Sheet.
- **Mock AI**: Simulated processing workflow for demonstration.
