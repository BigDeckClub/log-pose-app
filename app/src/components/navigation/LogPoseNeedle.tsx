import React from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  SharedValue,
} from 'react-native-reanimated';

import { colors } from '@/theme/colors';

interface LogPoseNeedleProps {
  /** Shared value for needle rotation in degrees */
  rotation: SharedValue<number>;
  /** Whether there is an active target destination */
  hasTarget: boolean;
  /** Size of the needle container */
  size: number;
}

/**
 * LogPoseNeedle - The animated needle component for the Log Pose compass
 * 
 * Features smooth spring animations for natural compass movement.
 * The needle glows when pointing to an active target.
 */
export function LogPoseNeedle({ rotation, hasTarget, size }: LogPoseNeedleProps) {
  const needleAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          rotate: withSpring(`${rotation.value}deg`, {
            damping: 20,
            stiffness: 90,
            mass: 0.5,
          }),
        },
      ],
    };
  });

  const needleLength = size * 0.4;
  const needleWidth = 12;

  return (
    <Animated.View
      style={[
        styles.needleContainer,
        { width: size, height: size },
        needleAnimatedStyle,
      ]}
    >
      {/* Main needle pointing up (forward direction) */}
      <View
        style={[
          styles.needleForward,
          {
            height: needleLength,
            borderLeftWidth: needleWidth / 2,
            borderRightWidth: needleWidth / 2,
            borderBottomWidth: needleLength,
          },
          hasTarget && styles.needleForwardActive,
        ]}
      />
      
      {/* Tail of the needle */}
      <View
        style={[
          styles.needleTail,
          {
            height: needleLength * 0.6,
            width: needleWidth * 0.6,
            bottom: size / 2 - needleLength * 0.6 + 10,
          },
        ]}
      />

      {/* Glow effect when target is active */}
      {hasTarget && (
        <View
          style={[
            styles.needleGlow,
            {
              height: needleLength + 10,
              width: needleWidth + 10,
              top: size / 2 - needleLength - 5,
            },
          ]}
        />
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  needleContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  needleForward: {
    position: 'absolute',
    top: '10%',
    width: 0,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: colors.primary,
  },
  needleForwardActive: {
    borderBottomColor: '#FF6B6B', // Brighter red when active
  },
  needleTail: {
    position: 'absolute',
    backgroundColor: '#333',
    borderRadius: 2,
  },
  needleGlow: {
    position: 'absolute',
    backgroundColor: 'rgba(211, 47, 47, 0.3)',
    borderRadius: 6,
  },
});
