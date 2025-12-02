import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import { Link } from 'expo-router';

import { colors } from '@/theme/colors';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  href?: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

/**
 * Button - Reusable button component
 * 
 * Supports multiple variants, sizes, and optional navigation via href.
 */
export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  href,
  style,
  textStyle,
}: ButtonProps) {
  const getVariantStyles = (): { button: ViewStyle; text: TextStyle } => {
    switch (variant) {
      case 'secondary':
        return {
          button: styles.buttonSecondary,
          text: styles.textSecondary,
        };
      case 'outline':
        return {
          button: styles.buttonOutline,
          text: styles.textOutline,
        };
      case 'ghost':
        return {
          button: styles.buttonGhost,
          text: styles.textGhost,
        };
      default:
        return {
          button: styles.buttonPrimary,
          text: styles.textPrimary,
        };
    }
  };

  const getSizeStyles = (): { button: ViewStyle; text: TextStyle } => {
    switch (size) {
      case 'small':
        return {
          button: styles.buttonSmall,
          text: styles.textSmall,
        };
      case 'large':
        return {
          button: styles.buttonLarge,
          text: styles.textLarge,
        };
      default:
        return {
          button: styles.buttonMedium,
          text: styles.textMedium,
        };
    }
  };

  const variantStyles = getVariantStyles();
  const sizeStyles = getSizeStyles();

  const buttonContent = (
    <TouchableOpacity
      style={[
        styles.button,
        variantStyles.button,
        sizeStyles.button,
        disabled && styles.buttonDisabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? colors.surface : colors.primary}
          size="small"
        />
      ) : (
        <Text
          style={[
            styles.text,
            variantStyles.text,
            sizeStyles.text,
            disabled && styles.textDisabled,
            textStyle,
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );

  if (href) {
    return (
      <Link href={href as any} asChild>
        {buttonContent}
      </Link>
    );
  }

  return buttonContent;
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '600',
  },
  // Variant styles
  buttonPrimary: {
    backgroundColor: colors.primary,
  },
  textPrimary: {
    color: colors.surface,
  },
  buttonSecondary: {
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  textSecondary: {
    color: colors.primary,
  },
  buttonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.border,
  },
  textOutline: {
    color: colors.text,
  },
  buttonGhost: {
    backgroundColor: 'transparent',
  },
  textGhost: {
    color: colors.primary,
  },
  // Size styles
  buttonSmall: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  textSmall: {
    fontSize: 14,
  },
  buttonMedium: {
    paddingVertical: 14,
    paddingHorizontal: 24,
  },
  textMedium: {
    fontSize: 16,
  },
  buttonLarge: {
    paddingVertical: 18,
    paddingHorizontal: 32,
  },
  textLarge: {
    fontSize: 18,
  },
  // Disabled styles
  buttonDisabled: {
    opacity: 0.5,
  },
  textDisabled: {
    opacity: 0.7,
  },
});
