import React from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import {
  variants,
  TypographyVariant,
  families,
  weights,
} from '../theme/typography';

interface TextProps extends RNTextProps {
  variant?: TypographyVariant;
  color?: string;
  weight?: keyof typeof weights;
  align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
}

export const Text: React.FC<TextProps> = ({
  variant = 'body',
  color,
  weight,
  align,
  style,
  children,
  ...props
}) => {
  const { theme } = useTheme();

  const variantStyle = variants[variant];
  const customStyle: any = {
    color: color || theme.text,
    textAlign: align,
    fontFamily: families.sans,
    ...(weight ? { fontWeight: weights[weight] } : {}),
  };

  return (
    <RNText style={[variantStyle, customStyle, style]} {...props}>
      {children}
    </RNText>
  );
};
