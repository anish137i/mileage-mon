# Mileage Mon - AI Agent Guide

This file provides guidance for AI coding agents working on the Mileage Mon Expo project.

## Project Overview

**Mileage Mon** is a React Native application built with Expo that tracks fuel efficiency and mileage. It uses file-based routing via `expo-router` and React Navigation for tab navigation.

### Key Technologies
- **Expo** (SDK 58) with React Native 0.88.1
- **TypeScript** with strict mode
- **expo-router** for file-based routing
- **React Navigation** (bottom tabs, modals, stack navigation)
- **React Native Reanimated** for animations
- **AsyncStorage** for local persistence

### Project Structure

```
app/                    # Expo router screens
  _layout.tsx           # Root tab navigator
  (tabs)/              # Tab navigator screens
    index.tsx           # Home screen
    stats.tsx           # Efficiency stats
    settings.tsx        # App settings
    explore.tsx         # Explore page
    add-entry.tsx       # Add trip entry
    modal.tsx           # Modal screen
components/            # Reusable UI components
  themed-text.tsx       # Themed text component (light/dark)
  themed-view.tsx       # Themed view component (light/dark)
  collapsible.tsx       # Collapsible section component
  external-link.tsx     # In-app browser link component
  haptic-tab.tsx        # Tab with haptic feedback
  hello-wave.tsx        # Animated wave component
  parallax-scroll-view.tsx  # Parallax scroll view
  ui/                   # UI icon symbols
context/               # React context
  MileageContext.tsx    # Global state management
hooks/                  # Custom React hooks
  use-color-scheme.ts   # Color scheme detection
  use-theme-color.ts    # Theme-aware color selection
  use-color-scheme.web.ts  # Web-specific color scheme
constants/             # App constants
  theme.ts              # Colors and fonts for light/dark mode
```

## Conventions & Patterns

### File-Based Routing
- Screens are defined in `app/` following Expo router conventions
- Tab navigator is in `app/(tabs)/_layout.tsx`
- Screen names match file paths (e.g., `app/(tabs)/index.tsx` → route `/(tabs)/index`)

### Theming (Light/Dark Mode)
- Color scheme is detected via `useColorScheme()` hook
- All UI components support light/dark modes via `useThemeColor` helper
- Theme colors defined in `constants/theme.ts`
- `ThemedText`, `ThemedView` components automatically adapt to current theme

### Navigation Patterns
- Bottom tabs: `app/(tabs)/_layout.tsx` configures tab navigator
- Modals use `presentation: 'modal'` option
- Stack navigation with `headerShown: false` where appropriate
- Use `expo-router` `Link` component for navigation

### State Management
- Global state via `MileageContext.tsx` with AsyncStorage persistence
- Context provides: entries, currency, themeMode, and CRUD operations
- Use `useMileage()` hook to access context values

### Custom Components
- **`ThemedText`**: Takes `lightColor`/`darkColor` props, uses `useThemeColor` hook
- **`ThemedView`**: Takes `lightColor`/`darkColor` props for background color
- **`Collapsible`**: Section with expand/collapse and chevron icon
- **`HapticTab`**: Tab button with iOS haptic feedback on press
- **`ExternalLink`**: Opens links in in-app browser (native) or new tab (web)

### Styling
- Colors from `constants/theme.ts` (Colors.light/Colors.dark)
- Fonts from same constants file (Platform-specific selections)
- Use `useColorScheme()` to determine current theme when needed
- Background colors often use `rgba()` with opacity for semi-transparency

### Common Patterns

```typescript
// Checking color scheme
const colorScheme = useColorScheme(); // or useMileage().colorScheme
const isDark = colorScheme === 'dark';

// Using themed components
<ThemedText type="title">Title Text</ThemedText>
<ThemedView lightColor="#fff" darkColor="#000">Content</ThemedView>

// Using theme colors from constants
import { Colors } from '@/constants/theme';
const tintColor = Colors[theme].tint;
```

### Navigation Links
Use `expo-router` Link component for internal navigation:
```typescript
<Link href="/(tabs)/stats">Stats</Link>
```

For external links, use the `ExternalLink` component which handles platform differences.

### Adding New Screens
1. Create file in `app/` or `app/(tabs)/` directory
2. Export default function component
3. Follow existing patterns for theming and navigation
4. Add route to tab navigator in `app/(tabs)/_layout.tsx` if it's a tab screen

### Testing
- No formal test setup currently
- Manual testing on iOS, Android, and web recommended
- Use `npx expo start` for development

### Build Commands
- `npx expo start` - Start development server
- `npx expo run:android` - Run on Android
- `npx expo run:ios` - Run on iOS
- `npx expo start --web` - Start web version
- `npm run lint` - Run ESLint