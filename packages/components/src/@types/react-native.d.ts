// Minimal React Native type shim for monorepo builds.
// The consuming React Native app provides the full package at runtime.
declare module 'react-native' {
  import type { ReactNode } from 'react'

  export interface ViewStyle {
    [key: string]: any
  }
  export interface TextStyle {
    [key: string]: any
    fontWeight?:
      | 'normal' | 'bold'
      | '100' | '200' | '300' | '400' | '500'
      | '600' | '700' | '800' | '900'
  }
  export interface ImageStyle { [key: string]: any }

  export type StyleProp<T> = T | T[] | null | undefined

  export interface ViewProps {
    style?: StyleProp<ViewStyle>
    children?: ReactNode
    accessibilityRole?: string
    accessibilityLabel?: string
    accessibilityState?: Record<string, unknown>
  }
  export interface TextProps extends ViewProps {
    numberOfLines?: number
    ellipsizeMode?: 'head' | 'middle' | 'tail' | 'clip'
  }
  export interface TextInputProps extends ViewProps {
    value?: string
    defaultValue?: string
    placeholder?: string
    placeholderTextColor?: string
    onChangeText?: (text: string) => void
    onFocus?: () => void
    onBlur?: () => void
    editable?: boolean
    secureTextEntry?: boolean
    keyboardType?: string
    autoCapitalize?: string
    accessibilityLabel?: string
    accessibilityState?: Record<string, unknown>
  }
  export interface TouchableOpacityProps extends ViewProps {
    onPress?: () => void
    disabled?: boolean
    activeOpacity?: number
    accessibilityRole?: string
    accessibilityState?: Record<string, unknown>
  }
  export interface PressableStateCallbackType {
    pressed: boolean
  }
  export interface PressableProps {
    style?: StyleProp<ViewStyle> | ((state: PressableStateCallbackType) => StyleProp<ViewStyle>)
    children?: ReactNode | ((state: PressableStateCallbackType) => ReactNode)
    onPress?: () => void
    disabled?: boolean
    accessibilityRole?: string
    accessibilityLabel?: string
    accessibilityState?: Record<string, unknown>
    hitSlop?: number | { top?: number; bottom?: number; left?: number; right?: number }
  }
  export interface ActivityIndicatorProps {
    size?: 'small' | 'large' | number
    color?: string
    animating?: boolean
  }

  export class View extends React.Component<ViewProps> {}
  export class Text extends React.Component<TextProps> {}
  export class TextInput extends React.Component<TextInputProps> {}
  export class TouchableOpacity extends React.Component<TouchableOpacityProps> {}
  export class Pressable extends React.Component<PressableProps> {}
  export class ActivityIndicator extends React.Component<ActivityIndicatorProps> {}

  export const StyleSheet: {
    create<T extends Record<string, ViewStyle | TextStyle | ImageStyle>>(styles: T): T
    flatten(style: any): any
    hairlineWidth: number
  }

  export const Platform: {
    OS: 'ios' | 'android' | 'web' | 'macos' | 'windows'
    Version: string | number
    select<T>(spec: Partial<Record<string, T>> & { default?: T }): T
  }
}
