# Milage Mon application 👋

## Project Overview

**Mileage Mon** is a React Native application built with Expo that tracks fuel efficiency and mileage. It uses file-based routing via `expo-router` and React Navigation for tab navigation.

#### Short description (80 char)

Simple fuel & mileage tracker: monitor km/L efficiency, distance & costs.

#### Full description (3500 Char)

Take control of your vehicle's fuel economy and running costs with Mileage Mon—a clean, fast, and offline-first mileage and fuel tracker built for everyday drivers and riders.

Whether you commute daily, manage personal travel expenses, or simply want to keep an eye on your vehicle's health, Mileage Mon turns every fill-up into clear, actionable efficiency insights—without complicated forms, accounts, or clutter.

KEY FEATURES

• Quick Fill-Up & Odometer Logging
Record your current odometer reading (km), fuel added (liters), and fuel cost in seconds. Built-in validation checks new odometer entries against your latest reading to help prevent typos, and you can tap any logged entry to edit or delete it at any time.

• Automatic KM/L Fuel Efficiency Calculation
Once you log two or more fill-ups, Mileage Mon automatically calculates your vehicle's average fuel efficiency in Kilometers per Litre (KM/L) across your recorded distance and fuel intervals.

• Clear Dashboard & Recent Activity
See your Total Distance Tracked, Last Odometer reading, and total Trips Logged right on the Home screen, along with your 5 most recent fill-up entries showing date, odometer, fuel added, and cost.

• Detailed Efficiency Stats & Cost Breakdown
Switch to the Stats tab for a complete overview of your driving metrics:
  - Average Efficiency (KM/L)
  - Total Distance (km)
  - Total Fuel Consumed (L)
  - Total Fuel Cost
  - Average Cost per Kilometer
  - Efficiency Insights summarizing your vehicle's consistency

• Multi-Currency Support
Track fuel expenses in your preferred currency. Choose from 13 built-in currencies in Settings: USD ($$), EUR (€), GBP (£), INR (₹), JPY (¥), AUD (A$), CAD (C$), CHF, CNY (CN¥), ZAR (R), BRL (R$), RUB (₽), and SEK (kr).

• Light, Dark & System Themes
Switch seamlessly between Light mode, Dark mode, or follow your device's System theme for comfortable viewing day or night.

• 100% Offline & Private
Your mileage logs, currency preference, and theme settings are stored locally on your device. No sign-up, login, or internet connection is required to log trips or view your stats.

HOW IT WORKS
1. Tap the "+" button on the Home screen after a fill-up.
2. Enter your current odometer reading (km), fuel added (L), and total fuel cost.
3. Log at least two entries to unlock your average KM/L efficiency, cost per km, and performance insights in the Stats tab.

Stay on top of your fuel expenses, monitor changes in your vehicle's mileage, and keep every kilometer accounted for with Mileage Mon.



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

#### Build Android for App

```bash
npx eas build --platform android

```
