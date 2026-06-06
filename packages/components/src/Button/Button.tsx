import React from 'react'
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  type ViewStyle,
  type TextStyle,
} from 'react-native'
import { Color, Size, Typography } from '@yoma-ds/tokens'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps {
  label: string
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  disabled?: boolean
  fullWidth?: boolean
  onPress?: () => void
}

export const Button: React.FC<ButtonProps> = ({
  label,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  onPress,
}) => {
  const isDisabled = disabled || loading

  return (
    <TouchableOpacity
      style={[
        styles.base,
        styles[`variant_${variant}`],
        styles[`size_${size}`],
        fullWidth && styles.fullWidth,
        isDisabled && styles.disabled,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.75}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? Color.Text.Brand.On_Brand : Color.Text.Brand.Default}
        />
      ) : (
        <Text style={[styles.label, styles[`label_${variant}`], styles[`labelSize_${size}`]]}>
          {label}
        </Text>
      )}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Size.Radius['200'],
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  fullWidth: { width: '100%' } as ViewStyle,
  disabled: { opacity: 0.4 } as ViewStyle,

  // Variants
  variant_primary: {
    backgroundColor: Color.Background.Brand.Default,
  } as ViewStyle,
  variant_secondary: {
    backgroundColor: 'transparent',
    borderWidth: Size.Stroke.Border,
    borderColor: Color.Border.Brand.Default,
  } as ViewStyle,
  variant_ghost: {
    backgroundColor: 'transparent',
  } as ViewStyle,
  variant_danger: {
    backgroundColor: Color.Background.Danger.Default,
  } as ViewStyle,

  // Sizes
  size_sm: {
    paddingVertical: Size.Space['200'],
    paddingHorizontal: Size.Space['300'],
    minHeight: 32,
  } as ViewStyle,
  size_md: {
    paddingVertical: Size.Space['300'],
    paddingHorizontal: Size.Space['400'],
    minHeight: 40,
  } as ViewStyle,
  size_lg: {
    paddingVertical: Size.Space['400'],
    paddingHorizontal: Size.Space['600'],
    minHeight: 48,
  } as ViewStyle,

  // Label base
  label: {
    fontFamily: Typography.Body.Font_Family,
    fontWeight: String(Typography.Body.Font_Weight_Regular) as TextStyle['fontWeight'],
  } as TextStyle,

  // Label variant colours
  label_primary:   { color: Color.Text.Brand.On_Brand } as TextStyle,
  label_secondary: { color: Color.Text.Brand.Default } as TextStyle,
  label_ghost:     { color: Color.Text.Brand.Default } as TextStyle,
  label_danger:    { color: Color.Text.Danger.On_Danger } as TextStyle,

  // Label sizes
  labelSize_sm: { fontSize: Typography.Body.Size_Small } as TextStyle,
  labelSize_md: { fontSize: Typography.Body.Size_Medium } as TextStyle,
  labelSize_lg: { fontSize: Typography.Body.Size_Large } as TextStyle,
})
