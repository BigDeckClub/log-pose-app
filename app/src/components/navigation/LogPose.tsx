import React from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  interpolate,
  useSharedValue,
  useDerivedValue,
} from 'react-native-reanimated';

import { LogPoseNeedle } from './LogPoseNeedle';
import { colors } from '@/theme/colors';

interface LogPoseProps {
  /** Current device heading from magnetometer (0-360 degrees) */
  heading: number | null;
  /** Target bearing to destination (0-360 degrees, optional) */
  targetBearing?: number;
  /** Size of the compass (default: 250) */
  size?: number;
}

/**
 * LogPose - The main navigation compass component
 * 
 * Inspired by the Log Pose from One Piece, this compass points
 * to the next destination on your bar crawl journey.
 * 
 * Uses device magnetometer for real heading and calculates
 * the relative bearing to the target destination.
 */
export function LogPose({ heading, targetBearing, size = 250 }: LogPoseProps) {
  // Calculate needle rotation
  // When we have a target, the needle should point to it
  // The needle rotation = targetBearing - heading (to account for device orientation)
  const needleRotation = useDerivedValue(() => {
    if (heading === null) return 0;
    
    if (targetBearing !== undefined) {
      // Calculate relative bearing
      let relative = targetBearing - heading;
      // Normalize to -180 to 180
      while (relative > 180) relative -= 360;
      while (relative < -180) relative += 360;
      return relative;
    }
    
    // If no target, point north (heading = 0)
    return -heading;
  }, [heading, targetBearing]);

  // Compass frame rotation (counter-rotate to keep cardinal directions fixed)
  const frameRotation = useDerivedValue(() => {
    if (heading === null) return 0;
    return -heading;
  }, [heading]);

  const frameAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          rotate: withSpring(`${frameRotation.value}deg`, {
            damping: 15,
            stiffness: 100,
          }),
        },
      ],
    };
  });

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {/* Outer ring - glass sphere effect */}
      <View style={[styles.outerRing, { width: size, height: size, borderRadius: size / 2 }]}>
        {/* Inner compass body */}
        <View
          style={[
            styles.compassBody,
            { width: size - 20, height: size - 20, borderRadius: (size - 20) / 2 },
          ]}
        >
          {/* Rotating compass face with cardinal directions */}
          <Animated.View
            style={[
              styles.compassFace,
              { width: size - 40, height: size - 40, borderRadius: (size - 40) / 2 },
              frameAnimatedStyle,
            ]}
          >
            {/* Cardinal direction markers */}
            <View style={[styles.cardinalMarker, styles.north]}>
              <View style={styles.northMarker} />
            </View>
            <View style={[styles.cardinalMarker, styles.east]}>
              <View style={styles.cardinalDot} />
            </View>
            <View style={[styles.cardinalMarker, styles.south]}>
              <View style={styles.cardinalDot} />
            </View>
            <View style={[styles.cardinalMarker, styles.west]}>
              <View style={styles.cardinalDot} />
            </View>

            {/* Compass rose lines */}
            {[0, 45, 90, 135].map((angle) => (
              <View
                key={angle}
                style={[
                  styles.roseLine,
                  { transform: [{ rotate: `${angle}deg` }] },
                ]}
              />
            ))}
          </Animated.View>

          {/* The needle - always on top */}
          <LogPoseNeedle
            rotation={needleRotation}
            hasTarget={targetBearing !== undefined}
            size={size - 60}
          />

          {/* Center pivot */}
          <View style={styles.centerPivot} />
        </View>
      </View>

      {/* Glass reflection effect */}
      <View style={[styles.glassReflection, { width: size * 0.6, height: size * 0.3 }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  outerRing: {
    backgroundColor: '#8B4513', // Wood brown
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  compassBody: {
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#D4A574', // Brass color
  },
  compassFace: {
    position: 'absolute',
    backgroundColor: '#FFF8E7', // Parchment
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardinalMarker: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  north: {
    top: 10,
  },
  east: {
    right: 10,
  },
  south: {
    bottom: 10,
  },
  west: {
    left: 10,
  },
  northMarker: {
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 16,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: colors.primary,
  },
  cardinalDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#8B4513',
  },
  roseLine: {
    position: 'absolute',
    width: '100%',
    height: 1,
    backgroundColor: 'rgba(139, 69, 19, 0.3)',
  },
  centerPivot: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#D4A574',
    borderWidth: 2,
    borderColor: '#8B4513',
  },
  glassReflection: {
    position: 'absolute',
    top: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 100,
    transform: [{ rotate: '-20deg' }],
  },
});
