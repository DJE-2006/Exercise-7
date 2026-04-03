# Theme System Documentation

## Overview

Your streaming app now includes a comprehensive theme system supporting:
- **Light Mode**: Bright, clean interface for daytime use
- **Dark Mode**: Dark interface optimized for low-light environments  
- **Auto Mode**: Automatically switches based on system settings

## Architecture

### Components

#### 1. **ThemeContext** (`contexts/theme-context.tsx`)
- Manages theme state (light, dark, auto)
- Persists theme preference to AsyncStorage
- Provides `useTheme()` hook for accessing theme data

#### 2. **Theme Constants** (`constants/theme.ts`)
Defines comprehensive color palettes for both modes:
- Primary colors (text, background, tint)
- Secondary colors (borders, icons, placeholders)
- Status colors (success, error, warning, info)
- Component-specific colors (card, button states)

#### 3. **Custom Hooks**

##### `useTheme()` (`hooks/use-app-theme.ts`)
Returns an object with:
```typescript
{
  theme: 'light' | 'dark' | 'auto',           // Current theme setting
  effectiveTheme: 'light' | 'dark',          // Actual theme being used
  colors: { /* all color definitions */ },    // Colors object
  isDark: boolean,                            // Convenience flag
  setTheme: (theme) => void,                 // Change theme
  toggleTheme: () => void,                   // Toggle between light/dark
}
```

## Usage

### Using Theme in Components

```typescript
import { useTheme } from '@/hooks/use-app-theme';
import { View, Text, StyleSheet } from 'react-native';

export function MyComponent() {
  const { colors, isDark } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.text, { color: colors.text }]}>
        This text respects the current theme!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
});
```

### Theme Color Properties

```typescript
colors = {
  // Text colors
  text: string,                  // Primary text
  textSecondary: string,        // Secondary/muted text
  
  // Background colors
  background: string,           // Main background
  backgroundSecondary: string,  // Secondary background
  backgroundTertiary: string,   // Tertiary background
  
  // Component colors
  tint: string,                 // Primary accent color
  card: string,                 // Card backgrounds
  cardBorder: string,          // Card borders
  
  // UI element colors
  icon: string,                // Default icon color
  iconActive: string,          // Active icon color
  border: string,              // Border color
  borderLight: string,         // Light border color
  placeholder: string,         // Placeholder text
  
  // Status colors
  success: string,             // Success state
  error: string,               // Error state
  warning: string,             // Warning state
  info: string,                // Info state
}
```

## Theme Switching

### User-Facing Theme Switcher

Users can change themes in the Profile screen:

1. Open Profile tab
2. Scroll to "Theme Settings" section
3. Select from three options:
   - **Light**: Always use light mode
   - **Dark**: Always use dark mode
   - **Auto**: Follow system settings

4. Theme preference is automatically saved

### Programmatic Theme Switching

```typescript
import { useTheme } from '@/hooks/use-app-theme';

export function MyComponent() {
  const { setTheme, toggleTheme } = useTheme();

  return (
    <>
      <Button onPress={() => setTheme('light')} title="Light Mode" />
      <Button onPress={() => setTheme('dark')} title="Dark Mode" />
      <Button onPress={() => setTheme('auto')} title="Auto Mode" />
      <Button onPress={() => toggleTheme()} title="Toggle Theme" />
    </>
  );
}
```

## Persistence

- Theme preference is saved to AsyncStorage with key `@streaming_app_theme`
- Preference persists across app sessions
- On first launch, defaults to 'auto' mode

## Adding New Theme Modes

To add a new theme (e.g., 'sepia'):

1. **Update theme colors** in `constants/theme.ts`:
```typescript
export const Colors = {
  light: { /* ... */ },
  dark: { /* ... */ },
  sepia: {
    text: '#3E3E3E',
    background: '#F4EFE0',
    // ... etc
  },
};
```

2. **Update ThemeType** in `contexts/theme-context.tsx`:
```typescript
export type ThemeType = 'light' | 'dark' | 'sepia' | 'auto';
```

3. **Update validation** in theme context where it checks valid themes

4. **Add to theme selector** in `app/(tabs)/profile.tsx`

## Customizing Colors

To modify existing theme colors:

1. Open `constants/theme.ts`
2. Locate the color in the `Colors.light` or `Colors.dark` object
3. Update the hex value
4. All components using that color will automatically update

Example - Changing light mode primary text color:
```typescript
export const Colors = {
  light: {
    text: '#11181C',  // Change this value
    // ...
  },
  // ...
};
```

## Best Practices

1. **Always use `useTheme()` hook** instead of hardcoding colors
2. **Prefer theme colors over direct hex values** for consistency
3. **Use semantic color names** (e.g., `colors.error` instead of guessing hex codes)
4. **Test both light and dark modes** when making UI changes
5. **Consider contrast ratios** for accessibility, especially in dark mode

## Testing Themes

### Manual Testing Checklist

- [ ] Light mode renders correctly
- [ ] Dark mode renders correctly
- [ ] Auto mode switches based on system preference
- [ ] Theme persists after app restart
- [ ] All text is readable in both modes
- [ ] Buttons and interactive elements are clearly visible
- [ ] Icons scale appropriately
- [ ] Cards have sufficient contrast from background
- [ ] Status colors (success, error, etc.) are distinguishable

### System Settings (Testing Auto Mode)

**iOS**: Settings → Display & Brightness → Light/Dark
**Android**: Settings → Display → Dark theme

## Troubleshooting

### Theme not persisting
- Check AsyncStorage permissions
- Verify `THEME_STORAGE_KEY` is consistent
- Clear app data and retry

### Colors looking wrong
- Ensure you're using `useTheme()` hook
- Check color contrast in dark mode
- Verify hex values are correct

### Auto mode not working
- System color scheme preference must be set
- On iOS: check Display & Brightness settings
- On Android: check Dark theme setting

## File Structure

```
contexts/
  └── theme-context.tsx          # Theme provider and context
hooks/
  └── use-app-theme.ts           # Custom theme hook
constants/
  └── theme.ts                   # Color definitions
app/
  └── (tabs)/
      └── profile.tsx            # Theme selector UI
```

## Performance Considerations

- Theme context uses React Context API for efficiency
- Color object is memoized to prevent unnecessary re-renders
- AsyncStorage reads are async and non-blocking
- No performance impact on app startup
