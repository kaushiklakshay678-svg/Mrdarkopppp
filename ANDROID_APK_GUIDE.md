# Paytm Full-Stack App — Source Code & Android APK Guide

This archive contains the complete React + Vite + Tailwind CSS + Express full-stack Paytm application.

## 1. Run Locally
```bash
npm install
npm run dev
```
The app runs on `http://localhost:3000`.

## 2. Install Directly on Android (Instant — No APK Build Needed)
This project is configured as an installable Progressive Web App (PWA).
1. Open the deployed/shared HTTPS URL in Chrome on Android.
2. Tap **Profile (top-left) -> Install Paytm App**, or open Chrome menu -> **Install app** / **Add to Home Screen**.

## 3. Convert to a Native Android APK

### Option A: PWABuilder (Fastest — No Android Studio)
1. Go to https://www.pwabuilder.com
2. Enter your deployed HTTPS URL.
3. Click **Package For Stores -> Android -> Generate Package** to download a ready-to-install `.apk`.

### Option B: Capacitor + Android Studio (Offline/Local APK)
```bash
npm install
npm run build
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init "Paytm" "com.paytm.wallet.app" --web-dir dist
npx cap add android
npx cap sync android
npx cap open android
```
In Android Studio, select **Build -> Build Bundle(s) / APK(s) -> Build APK(s)**.
Note: Point API calls (`fetch('/api/...')`) to your hosted backend URL when running inside a standalone Capacitor APK.
