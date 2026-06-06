import React from 'react'
import { Text as RNText, StyleSheet, type TextProps as RNTextProps } from 'react-native'
import { Color, Typography } from '@yoma-ds/tokens'

export type TextVariant =
  | 'titleHero'
  | 'titlePage'
  | 'subtitle'
  | 'heading'
  | 'subheading'
  | 'bodyLg'
  | 'bodyMd'
  | 'bodySm'
  | 'code'

export type TextColor =
  | 'default'
  | 'secondary'
  | 'tertiary'
  | 'brand'
  | 'positive'
  | 'warning'
  | 'danger'
  | 'disabled'

export interface TextProps extends Omit<RNTextProps, 'style'> {
  variant?: TextVariant
  color?: TextColor
  children: React.ReactNode
}

export const Text: React.FC<TextProps> = ({
  variant = 'bodyMd',
  color = 'default',
  children,
  ...rest
}) => {
  return (
    <RNText style={[styles[variant], colorStyles[color]]} {...rest}>
      {children}
    </RNText>
  )
}

const styles = StyleSheet.create({
  titleHero: {
    fontFamily: Typography.Title_Hero.Font_Family,
    fontSize: Typography.Title_Hero.Size,
    fontWeight: String(Typography.Title_Hero.Font_Weight) as any,
  },
  titlePage: {
    fontFamily: Typography.Title_Page.Font_Family,
    fontSize: Typography.Title_Page.Size_Base,
    fontWeight: String(Typography.Title_Page.Font_Weight) as any,
  },
  subtitle: {
    fontFamily: Typography.Subtitle.Font_Family,
    fontSize: Typography.Subtitle.Size_Base,
    fontWeight: String(Typography.Subtitle.Font_Weight) as any,
  },
  heading: {
    fontFamily: Typography.Heading.Font_Family,
    fontSize: Typography.Heading.Size_Base,
    fontWeight: String(Typography.Heading.Font_Weight) as any,
  },
  subheading: {
    fontFamily: Typography.Subheading.Font_Family,
    fontSize: Typography.Subheading.Size_Medium,
    fontWeight: String(Typography.Subheading.Font_Weight) as any,
  },
  bodyLg: {
    fontFamily: Typography.Body.Font_Family,
    fontSize: Typography.Body.Size_Large,
    fontWeight: String(Typography.Body.Font_Weight_Regular) as any,
  },
  bodyMd: {
    fontFamily: Typography.Body.Font_Family,
    fontSize: Typography.Body.Size_Medium,
    fontWeight: String(Typography.Body.Font_Weight_Regular) as any,
  },
  bodySm: {
    fontFamily: Typography.Body.Font_Family,
    fontSize: Typography.Body.Size_Small,
    fontWeight: String(Typography.Body.Font_Weight_Regular) as any,
  },
  code: {
    fontFamily: Typography.Code.Font_Family,
    fontSize: Typography.Code.Size_Base,
    fontWeight: String(Typography.Code.Font_Weight) as any,
  },
})

const colorStyles = StyleSheet.create({
  default:   { color: Color.Text.Default.Default },
  secondary: { color: Color.Text.Default.Secondary },
  tertiary:  { color: Color.Text.Default.Tertiary },
  brand:     { color: Color.Text.Brand.Default },
  positive:  { color: Color.Text.Positive.Default },
  warning:   { color: Color.Text.Warning.Default },
  danger:    { color: Color.Text.Danger.Default },
  disabled:  { color: Color.Text.Disabled.Default },
})
