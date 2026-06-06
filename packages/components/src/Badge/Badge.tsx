import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { Color, Size, Typography } from '@yoma-ds/tokens'

export type BadgeVariant = 'default' | 'brand' | 'positive' | 'warning' | 'danger'

export interface BadgeProps {
  label: string
  variant?: BadgeVariant
}

export const Badge: React.FC<BadgeProps> = ({ label, variant = 'default' }) => {
  return (
    <View style={[styles.base, bgStyles[variant]]}>
      <Text style={[styles.label, textStyles[variant]]}>{label}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Size.Radius.Full,
    paddingVertical: Size.Space['050'],
    paddingHorizontal: Size.Space['200'],
    alignSelf: 'flex-start',
  },
  label: {
    fontFamily: Typography.Body.Font_Family,
    fontSize: Typography.Body.Size_Small,
    fontWeight: String(Typography.Body.Font_Weight_Strong) as any,
  },
})

const bgStyles = StyleSheet.create({
  default:  { backgroundColor: Color.Background.Default.Secondary },
  brand:    { backgroundColor: Color.Background.Brand.Secondary },
  positive: { backgroundColor: Color.Background.Positive.Secondary },
  warning:  { backgroundColor: Color.Background.Warning.Secondary },
  danger:   { backgroundColor: Color.Background.Danger.Secondary },
})

const textStyles = StyleSheet.create({
  default:  { color: Color.Text.Default.Default },
  brand:    { color: Color.Text.Brand.Default },
  positive: { color: Color.Text.Positive.Default },
  warning:  { color: Color.Text.Warning.Default },
  danger:   { color: Color.Text.Danger.Default },
})
