import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#ff6b6b';

export const Colors = {
  light: {
    text: '#11181C',
    textSecondary: '#687076',
    background: '#fff',
    backgroundSecondary: '#f5f5f5',
    backgroundTertiary: '#e8e8e8',
    tint: tintColorLight,
    icon: '#687076',
    iconActive: tintColorLight,
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
    border: '#e0e0e0',
    borderLight: '#f0f0f0',
    success: '#51cf66',
    error: '#ff6b6b',
    warning: '#fcc419',
    info: '#4dabf7',
    accent: '#ff922b',
    card: '#ffffff',
    cardBorder: '#e8e8e8',
    placeholder: '#a6acaf',
  },
  dark: {
    text: '#ECEDEE',
    textSecondary: '#9BA1A6',
    background: '#0a0a0a',
    backgroundSecondary: '#1a1a1a',
    backgroundTertiary: '#2a2a2a',
    tint: tintColorDark,
    icon: '#9BA1A6',
    iconActive: tintColorDark,
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    border: '#333333',
    borderLight: '#1f1f1f',
    success: '#37b24d',
    error: '#ff6b6b',
    warning: '#f59f00',
    info: '#339af0',
    accent: '#ff922b',
    card: '#1a1a1a',
    cardBorder: '#2a2a2a',
    placeholder: '#696d71',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
