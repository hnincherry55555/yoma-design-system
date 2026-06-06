import React, { type ReactNode } from 'react'
import { Pressable, StyleSheet, Text } from 'react-native'
import { Color, Size, Typography } from '@yoma-ds/tokens'

export type ButtonHierarchy = 'Primary' | 'Neutral' | 'Subtle' | 'Danger' | 'DangerSubtle'
export type ButtonSize = 'Medium' | 'Small'

export type ButtonProps = {
  hierarchy?: ButtonHierarchy
  size?: ButtonSize
  hasIconStart?: boolean
  hasIconEnd?: boolean
  iconStart?: ReactNode
  iconEnd?: ReactNode
  label?: string
  disabled?: boolean
  onPress?: () => void
}

export function Button({
  hierarchy = 'Primary',
  size = 'Medium',
  hasIconStart = false,
  hasIconEnd = false,
  iconStart = null,
  iconEnd = null,
  label = 'Button',
  disabled = false,
  onPress,
}: ButtonProps) {
  const sizeStyle = size === 'Medium' ? styles.paddingMedium : styles.paddingSmall

  const getContainerStyle = (pressed: boolean) => {
    if (disabled) return [styles.base, sizeStyle, styles.disabled]
    switch (hierarchy) {
      case 'Primary':
        return [styles.base, sizeStyle, styles.primary, pressed && styles.primaryPressed]
      case 'Neutral':
        return [styles.base, sizeStyle, styles.neutral, pressed && styles.neutralPressed]
      case 'Subtle':
        return [styles.base, sizeStyle, styles.subtle, pressed && styles.subtlePressed]
      case 'Danger':
        return [styles.base, sizeStyle, styles.danger, pressed && styles.dangerPressed]
      case 'DangerSubtle':
        return [styles.base, sizeStyle, styles.dangerSubtle, pressed && styles.dangerSubtlePressed]
    }
  }

  const getTextStyle = (pressed: boolean) => {
    if (disabled) {
      return hierarchy === 'DangerSubtle'
        ? [styles.label, styles.labelDangerSubtleDisabled]
        : [styles.label, styles.labelDisabled]
    }
    switch (hierarchy) {
      case 'Primary':
        return [styles.label, styles.labelPrimary]
      case 'Neutral':
        return [styles.label, styles.labelNeutral]
      case 'Subtle':
        if (pressed) return [styles.label, styles.labelSubtlePressed]
        return size === 'Medium'
          ? [styles.label, styles.labelSubtleMedium]
          : [styles.label, styles.labelSubtleSmall]
      case 'Danger':
        return [styles.label, styles.labelDanger]
      case 'DangerSubtle':
        return [styles.label, styles.labelDangerSubtle]
    }
  }

  return (
    <Pressable
      style={({ pressed }) => getContainerStyle(pressed)}
      disabled={disabled}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
    >
      {({ pressed }) => (
        <>
          {hasIconStart && iconStart}
          <Text style={getTextStyle(pressed)}>{label}</Text>
          {hasIconEnd && iconEnd}
        </>
      )}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
    borderRadius: Size.Radius['200'],
    borderWidth: Size.Stroke.Border,
    gap: Size.Space['200'],
  },
  paddingMedium: { padding: Size.Space['300'] },
  paddingSmall: { padding: Size.Space['200'] },

  // — Primary (Figma node 4185:3778, variant=Primary)
  primary: {
    backgroundColor: Color.Background.Brand.Default,
    borderColor: Color.Border.Brand.Default,
  },
  primaryPressed: {
    backgroundColor: Color.Background.Brand.Hover,
  },

  // — Neutral (Figma node 4185:3778, variant=Neutral)
  neutral: {
    backgroundColor: Color.Background.Neutral.Tertiary,
    borderColor: Color.Border.Neutral.Secondary,
  },
  neutralPressed: {
    backgroundColor: Color.Background.Neutral.Tertiary_Hover,
  },

  // — Subtle (Figma node 4185:3778, variant=Subtle)
  // Default state has no background or border in Figma; 'transparent' is a React Native named color with no design token
  subtle: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
    borderWidth: 0,
  },
  subtlePressed: {
    borderColor: Color.Border.Default.Default,
    borderWidth: Size.Stroke.Border,
  },

  // — Danger (Figma node 185:852, variant=Primary)
  danger: {
    backgroundColor: Color.Background.Danger.Default,
    borderColor: Color.Border.Danger.Secondary,
  },
  dangerPressed: {
    backgroundColor: Color.Background.Danger.Hover,
    borderColor: Color.Border.Danger.Default,
  },

  // — DangerSubtle (Figma node 185:852, variant=Subtle)
  // Default state has no background or border in Figma; 'transparent' is a React Native named color with no design token
  dangerSubtle: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
    borderWidth: 0,
  },
  dangerSubtlePressed: {
    backgroundColor: Color.Background.Danger.Tertiary_Hover,
    borderColor: Color.Border.Danger.Default,
    borderWidth: Size.Stroke.Border,
  },

  // — Disabled (shared across all hierarchies)
  disabled: {
    backgroundColor: Color.Background.Disabled.Default,
    borderColor: Color.Border.Disabled.default,
    borderWidth: Size.Stroke.Border,
  },

  // — Label
  label: {
    fontFamily: Typography.Body.Font_Family,
    fontSize: Typography.Body.Size_Medium,
    fontWeight: String(Typography.Body.Font_Weight_Regular) as '400',
    lineHeight: Typography.Body.Size_Medium,
  },
  labelPrimary: { color: Color.Text.Brand.On_Brand },
  labelNeutral: { color: Color.Text.Default.Default },
  // Figma quirk: Subtle/Default text color differs by size (Medium uses Neutral.Default, Small uses Default.Default)
  labelSubtleMedium: { color: Color.Text.Neutral.Default },
  labelSubtleSmall: { color: Color.Text.Default.Default },
  labelSubtlePressed: { color: Color.Text.Default.Default },
  labelDanger: { color: Color.Text.Danger.On_Danger },
  labelDangerSubtle: { color: Color.Text.Danger.Default },
  labelDisabled: { color: Color.Text.Disabled.On_Disabled },
  labelDangerSubtleDisabled: { color: Color.Text.Disabled.Default },
})
