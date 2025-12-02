import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';

import { colors } from '@/theme/colors';

interface LoadingProps {
  message?: string;
  size?: 'small' | 'large';
}

/**
 * Loading - Full screen loading indicator
 */
export function Loading({ message = 'Loading...', size = 'large' }: LoadingProps) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size={size} color={colors.primary} />
      {message && <Text style={styles.message}>{message}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: 20,
  },
  message: {
    marginTop: 16,
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
