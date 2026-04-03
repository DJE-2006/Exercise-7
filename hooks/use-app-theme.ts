import { Colors } from '@/constants/theme';
import { useTheme as useThemeContext } from '@/contexts/theme-context';

export function useTheme() {
  const themeContext = useThemeContext();
  const colors = Colors[themeContext.effectiveTheme];

  return {
    ...themeContext,
    colors,
    isDark: themeContext.effectiveTheme === 'dark',
  };
}
