import { useEffect } from 'react';
import { Image, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

const SIZE_MAP = {
  small: 28,
  medium: 68,
  large: 96,
} as const;

export type LoadingIconProps = {
  /** Preset size or explicit pixel diameter of the loading icon. */
  size?: keyof typeof SIZE_MAP | number;
  /** Renders the loading icon centered inside a full-screen themed container. */
  fullScreen?: boolean;
  /** Optional status text displayed below the loading icon. */
  message?: string;
  /** Displays the "Mileage Mon" brand title below the icon. */
  showBrand?: boolean;
  /** Overrides the primary spinner arc color (e.g. '#FFFFFF' inside solid green buttons). */
  color?: string;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
};

/**
 * Branded animated loading icon matching Mileage Mon's emerald (#22C55E) and slate (#0F172A) aesthetic.
 * Combines a smooth rotating speedometer arc with a gently pulsing Mileage Mon emblem.
 */
export function LoadingIcon({
  size = 'medium',
  fullScreen = false,
  message,
  showBrand = false,
  color,
  style,
}: LoadingIconProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const pixelSize = typeof size === 'number' ? size : SIZE_MAP[size];
  const strokeWidth = Math.max(2.5, Math.round(pixelSize * 0.065));
  const emblemSize = Math.round(pixelSize * 0.56);
  const showEmblem = pixelSize >= 36 && !color;

  const accentColor = color ?? '#22C55E';
  const accentHighlight = color ?? '#4ADE80';
  const trackColor = color
    ? 'rgba(255, 255, 255, 0.25)'
    : isDark
      ? 'rgba(148, 163, 184, 0.16)'
      : 'rgba(100, 116, 139, 0.16)';

  const rotation = useSharedValue(0);
  const pulse = useSharedValue(0.94);

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, { duration: 1050, easing: Easing.linear }),
      -1,
      false
    );
    pulse.value = withRepeat(
      withSequence(
        withTiming(1.04, { duration: 750, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.94, { duration: 750, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );

    return () => {
      cancelAnimation(rotation);
      cancelAnimation(pulse);
    };
  }, [pulse, rotation]);

  const spinnerStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const emblemStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
  }));

  const iconNode = (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={message ?? 'Loading'}
      style={[styles.ringWrapper, { width: pixelSize, height: pixelSize }]}>
      <View
        style={[
          styles.track,
          {
            width: pixelSize,
            height: pixelSize,
            borderRadius: pixelSize / 2,
            borderWidth: strokeWidth,
            borderColor: trackColor,
          },
        ]}
      />
      <Animated.View
        style={[
          styles.spinner,
          {
            width: pixelSize,
            height: pixelSize,
            borderRadius: pixelSize / 2,
            borderWidth: strokeWidth,
            borderColor: 'transparent',
            borderTopColor: accentColor,
            borderRightColor: accentHighlight,
          },
          spinnerStyle,
        ]}
      />
      {showEmblem && (
        <Animated.View style={[styles.emblemContainer, emblemStyle]}>
          <Image
            source={require('@/assets/images/splash-icon.png')}
            style={{ width: emblemSize, height: emblemSize }}
            resizeMode="contain"
          />
        </Animated.View>
      )}
    </View>
  );

  if (!fullScreen) {
    return (
      <View style={[styles.inlineContainer, style]}>
        {iconNode}
        {message ? (
          <Text style={[styles.message, { color: isDark ? '#94A3B8' : '#64748B' }]}>{message}</Text>
        ) : null}
      </View>
    );
  }

  return (
    <View
      style={[
        styles.fullScreenContainer,
        { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' },
        style,
      ]}>
      <View
        style={[
          styles.badgeSurface,
          {
            backgroundColor: isDark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(255, 255, 255, 0.9)',
            borderColor: isDark ? 'rgba(51, 65, 85, 0.6)' : 'rgba(226, 232, 240, 0.9)',
          },
        ]}>
        {iconNode}
      </View>
      {showBrand && (
        <Text style={[styles.brandTitle, { color: isDark ? '#FFFFFF' : '#0F172A' }]}>
          Mileage Mon
        </Text>
      )}
      {message ? (
        <Text style={[styles.message, { color: isDark ? '#94A3B8' : '#64748B' }]}>{message}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  inlineContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  fullScreenContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 14,
  },
  badgeSurface: {
    padding: 20,
    borderRadius: 28,
    borderWidth: 1,
    shadowColor: '#22C55E',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 8,
  },
  ringWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  track: {
    position: 'absolute',
  },
  spinner: {
    position: 'absolute',
  },
  emblemContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginTop: 4,
  },
  message: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
});
