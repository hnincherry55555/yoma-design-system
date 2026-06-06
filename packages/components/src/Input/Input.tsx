import React, { useState } from 'react'
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  type TextInputProps,
  type ViewStyle,
} from 'react-native'
import { Color, Size, Typography } from '@yoma-ds/tokens'

export type InputState = 'default' | 'focused' | 'error' | 'disabled'

export interface InputProps extends Omit<TextInputProps, 'style'> {
  label?: string
  hint?: string
  error?: string
  disabled?: boolean
}

export const Input: React.FC<InputProps> = ({
  label,
  hint,
  error,
  disabled = false,
  ...textInputProps
}) => {
  const [focused, setFocused] = useState(false)

  const state: InputState = disabled
    ? 'disabled'
    : error
    ? 'error'
    : focused
    ? 'focused'
    : 'default'

  return (
    <View style={styles.wrapper}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        style={[styles.input, borderStyles[state]]}
        placeholderTextColor={Color.Text.Default.Tertiary}
        editable={!disabled}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        accessibilityLabel={label}
        accessibilityState={{ disabled }}
        {...textInputProps}
      />
      {error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : hint ? (
        <Text style={styles.hintText}>{hint}</Text>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  wrapper: {
    gap: Size.Space['100'],
  } as ViewStyle,
  label: {
    fontFamily: Typography.Body.Font_Family,
    fontSize: Typography.Body.Size_Small,
    fontWeight: String(Typography.Body.Font_Weight_Regular) as any,
    color: Color.Text.Default.Default,
  },
  input: {
    borderWidth: Size.Stroke.Border,
    borderRadius: Size.Radius['200'],
    paddingVertical: Size.Space['300'],
    paddingHorizontal: Size.Space['400'],
    fontFamily: Typography.Body.Font_Family,
    fontSize: Typography.Body.Size_Medium,
    color: Color.Text.Default.Default,
    backgroundColor: Color.Background.Default.Default,
  },
  hintText: {
    fontFamily: Typography.Body.Font_Family,
    fontSize: Typography.Body.Size_Small,
    color: Color.Text.Default.Secondary,
  },
  errorText: {
    fontFamily: Typography.Body.Font_Family,
    fontSize: Typography.Body.Size_Small,
    color: Color.Text.Danger.Default,
  },
})

const borderStyles = StyleSheet.create({
  default:  { borderColor: Color.Border.Default.Default },
  focused:  { borderColor: Color.Border.Brand.Default, borderWidth: Size.Stroke.Focus_Ring },
  error:    { borderColor: Color.Border.Danger.Default },
  disabled: { borderColor: Color.Border.Disabled.default, backgroundColor: Color.Background.Disabled.Default },
})
