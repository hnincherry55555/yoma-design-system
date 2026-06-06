// Figma source reference — do not edit manually
export const FIGMA_NODE_ID = '4185:3778'
export const FIGMA_DANGER_NODE_ID = '185:852'
export const FIGMA_FILE_KEY = 'CcEZvvXKRJDTzVLs5xhfKF'
export const FIGMA_LAST_SYNCED = '2026-06-06'

export const TOKEN_MAP = {
  // Layout
  borderRadius: 'Size.Radius["200"]',
  borderWidth: 'Size.Stroke.Border',
  paddingMedium: 'Size.Space["300"]',
  paddingSmall: 'Size.Space["200"]',
  gap: 'Size.Space["200"]',
  // iconSizePx: 16 — no token in variables.json; caller is responsible for sizing the icon ReactNode

  // Typography
  fontFamily: 'Typography.Body.Font_Family',
  fontSize: 'Typography.Body.Size_Medium',
  fontWeight: 'Typography.Body.Font_Weight_Regular',

  // Primary (node 4185:3778, variant=Primary)
  primaryBg: 'Color.Background.Brand.Default',
  primaryBgPressed: 'Color.Background.Brand.Hover',
  primaryBorder: 'Color.Border.Brand.Default',
  primaryText: 'Color.Text.Brand.On_Brand',

  // Neutral (node 4185:3778, variant=Neutral)
  neutralBg: 'Color.Background.Neutral.Tertiary',
  neutralBgPressed: 'Color.Background.Neutral.Tertiary_Hover',
  neutralBorder: 'Color.Border.Neutral.Secondary',
  neutralText: 'Color.Text.Default.Default',

  // Subtle (node 4185:3778, variant=Subtle)
  // Default state: no bg, no border — 'transparent' is a React Native named color with no design token
  subtleBorderPressed: 'Color.Border.Default.Default',
  // Figma quirk: Subtle/Default text differs by size
  subtleTextMedium: 'Color.Text.Neutral.Default',
  subtleTextSmall: 'Color.Text.Default.Default',
  subtleTextPressed: 'Color.Text.Default.Default',

  // Danger (node 185:852, variant=Primary)
  dangerBg: 'Color.Background.Danger.Default',
  dangerBgPressed: 'Color.Background.Danger.Hover',
  dangerBorder: 'Color.Border.Danger.Secondary',
  dangerBorderPressed: 'Color.Border.Danger.Default',
  dangerText: 'Color.Text.Danger.On_Danger',

  // DangerSubtle (node 185:852, variant=Subtle)
  // Default state: no bg, no border — 'transparent' is a React Native named color with no design token
  dangerSubtleBgPressed: 'Color.Background.Danger.Tertiary_Hover',
  dangerSubtleBorderPressed: 'Color.Border.Danger.Default',
  dangerSubtleText: 'Color.Text.Danger.Default',

  // Disabled — shared across all hierarchies
  disabledBg: 'Color.Background.Disabled.Default',
  disabledBorder: 'Color.Border.Disabled.default', // lowercase 'd' in generated token
  disabledText: 'Color.Text.Disabled.On_Disabled',
  disabledTextDangerSubtle: 'Color.Text.Disabled.Default',
}
