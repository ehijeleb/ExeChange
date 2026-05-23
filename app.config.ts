import type { ExpoConfig, ConfigContext } from 'expo/config';

// Supabase credentials are read from the environment (see .env.example) and
// surfaced to the app via `extra`. Never hardcode secrets here, and never put
// the service-role key in this file — only the anon (publishable) key is safe
// to ship in a client.
export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'ExeChange',
  slug: 'exechange',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  scheme: 'exechange',
  userInterfaceStyle: 'light',
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'ac.exeter.exechange',
  },
  android: {
    package: 'ac.exeter.exechange',
    adaptiveIcon: {
      backgroundColor: '#00523d',
      foregroundImage: './assets/android-icon-foreground.png',
      monochromeImage: './assets/android-icon-monochrome.png',
    },
  },
  web: {
    favicon: './assets/favicon.png',
    bundler: 'metro',
  },
  plugins: [
    'expo-router',
    'expo-secure-store',
    [
      'expo-splash-screen',
      {
        image: './assets/splash-icon.png',
        resizeMode: 'contain',
        backgroundColor: '#00523d',
      },
    ],
    [
      'expo-font',
      {
        fonts: [
          './assets/fonts/CabinetGrotesk-Regular.ttf',
          './assets/fonts/CabinetGrotesk-Medium.ttf',
          './assets/fonts/CabinetGrotesk-Bold.ttf',
        ],
      },
    ],
    [
      'expo-image-picker',
      {
        photosPermission:
          'ExeChange needs access to your photos so you can add pictures to your listings.',
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
  },
  extra: {
    supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL ?? '',
    supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '',
  },
});
