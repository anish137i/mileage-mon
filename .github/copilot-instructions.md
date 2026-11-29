# Copilot Instructions - Mileage Mon

General guidance for GitHub Copilot when working on this Expo React Native project.

## Project Context

This is a Mileage tracking application built with Expo and React Native. Key areas Copilot should be familiar with:

### Navigation
- Expo router file-based routing in `app/`
- Tab navigator at `app/(tabs)/_layout.tsx`
- Use `Link` from `expo-router` for navigation

### Theming
- Light/dark mode support throughout
- `useThemeColor` hook for selecting colors based on theme
- `Colors` constant from `constants/theme.ts`
- `ThemedText` and `ThemedView` components

### State Management
- `MileageContext` for global state
- AsyncStorage for persistence
- CRUD operations for entries

### Common Components
- `Collapsible` - expandable sections
- `HapticTab` - tabs with iOS haptic feedback
- `ExternalLink` - in-app browser links
- `HelloWave` - animated wave component
- `ParallaxScrollView` - parallax header effect

## Helpful Imports and Path Aliases

Project uses `@/` path alias pointing to `./*` (from tsconfig.json). Common imports:

```typescript
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useThemeColor } from '@/hooks/use-theme-color';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useMileage } from '../context/MileageContext';
import { Colors } from '@/constants/theme';
```

## Development Commands

- `npx expo start` - Development server
- `npx expo run:android` - Android emulator/device
- `npx expo run:ios` - iOS simulator
- `npx expo start --web` - Web version
- `npm run lint` - ESLint check