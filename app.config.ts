import { ExpoConfig, ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'food-label-scanner',
  slug: 'food-label-scanner',
  version: '0.7.5',
  orientation: 'portrait',
  icon: './assets/images/icon.png',
  scheme: 'foodlabelscanner',
  userInterfaceStyle: 'automatic',
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.anonymous.foodlabelscanner',
    infoPlist: {
      NSCameraUsageDescription: '我哋需要使用相機嚟掃描食品標籤同條碼 / We need camera access to scan food labels and barcodes',
      NSLocalNetworkUsageDescription: '需要連接本機網絡上嘅 Metro bundler 同 Windows Ollama LLM 伺服器 / Needs local network for Metro bundler and Ollama LLM server',
      NSAppTransportSecurity: {
        NSAllowsLocalNetworking: true,
      },
    },
  },
  android: {
    package: 'com.anonymous.foodlabelscanner',
    adaptiveIcon: {
      backgroundColor: '#E6F4FE',
      foregroundImage: './assets/images/android-icon-foreground.png',
      backgroundImage: './assets/images/android-icon-background.png',
      monochromeImage: './assets/images/android-icon-monochrome.png',
    },
    permissions: ['CAMERA'],
    predictiveBackGestureEnabled: false,
  },
  web: {
    bundler: 'metro',
    output: 'static',
    favicon: './assets/images/favicon.png',
  },
  plugins: [
    'expo-router',
    [
      'expo-splash-screen',
      {
        image: './assets/images/splash-icon.png',
        resizeMode: 'contain',
        backgroundColor: '#ffffff',
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
  },
});
