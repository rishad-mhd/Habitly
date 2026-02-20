import React from 'react';
import { Pressable, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { Text } from './Text';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  style?: ViewStyle;
}

export const Button: React.FC<ButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  style,
}) => {
  const { theme } = useTheme();

  const getStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          container: { backgroundColor: theme.primary },
          text: { color: 'white' },
        };
      case 'secondary':
        return {
          container: { backgroundColor: theme.surfaceElevated },
          text: { color: theme.text },
        };
      case 'outline':
        return {
          container: {
            backgroundColor: 'transparent',
            borderWidth: 1,
            borderColor: theme.border,
          },
          text: { color: theme.text },
        };
      case 'ghost':
        return {
          container: { backgroundColor: 'transparent' },
          text: { color: theme.textSecondary },
        };
      default:
        return {
          container: { backgroundColor: theme.primary },
          text: { color: 'white' },
        };
    }
  };

  const { container, text } = getStyles();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        container,
        pressed && styles.pressed,
        style,
      ]}
    >
      <Text variant="body" weight="semibold" style={text}>
        {label}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
});
