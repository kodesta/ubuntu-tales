import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.ubuntutales.app',
  appName: 'Ubuntu Tales',
  webDir: 'dist/ubuntu-tales/browser',
  android: {
    allowMixedContent: false,
    backgroundColor: '#E8820B'
  },
  server: {
    androidScheme: 'https'
  }
};

export default config;
