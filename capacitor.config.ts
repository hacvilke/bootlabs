import type { CapacitorConfig } from "@capacitor/cli";

/**
 * Capacitor wraps the deployed mobile-first web app for Android/iOS.
 * The native shell loads the production site, so content updates ship
 * without store releases. See docs/ANDROID-IOS.md for build steps.
 */
const config: CapacitorConfig = {
  appId: "app.jamlearn.student",
  appName: "JamLearn",
  webDir: "public", // placeholder — the app loads server.url below
  server: {
    url: "https://jamlearn-studyapp6.vercel.app",
    androidScheme: "https",
    cleartext: false,
  },
  backgroundColor: "#fafaf8",
  android: {
    allowMixedContent: false,
  },
  ios: {
    contentInset: "automatic",
  },
};

export default config;
