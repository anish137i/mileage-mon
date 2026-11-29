# Milage Mon application 👋

## Project Overview

**Mileage Mon** is a React Native application built with Expo that tracks fuel efficiency and mileage. It uses file-based routing via `expo-router` and React Navigation for tab navigation.

### Key Technologies
- **Expo** (SDK 58) with React Native 0.88.1
- **TypeScript** with strict mode
- **expo-router** for file-based routing
- **React Navigation** (bottom tabs, modals, stack navigation)
- **React Native Reanimated** for animations
- **AsyncStorage** for local persistence


## Get started
0. Create Env

   ```bash
   cp example.env .env
   ```

1. Install dependencies

   ```bash
   npx expo install
   ```

2. Start dev app

   ```bash
   npx expo start
   ```

## Build for Android

#### check if EAS not installed 

```bash
npx eas -v


```

#### Install EAS
```bash
npm i -g eas-cli

```

#### Check is EAS is login
```bash

npx eas whoami

```

#### Login in EAS (Use Google)

```bash

npx eas login

```

#### Build Android for AAp

```bash
npx eas build --platform android

```
