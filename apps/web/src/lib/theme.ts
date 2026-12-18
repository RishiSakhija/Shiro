export const themeConfig = {
  colors: {
    primary: {
      50: '#f5f3ff',
      100: '#ede9fe',
      200: '#ddd6fe',
      300: '#c4b5fd',
      400: '#a78bfa',
      500: '#8b5cf6',
      600: '#7c3aed',
      700: '#6d28d9',
      800: '#5b21b6',
      900: '#4c1d95',
      950: '#2e1065',
    },
    background: {
      50: '#fafafa',
      100: '#f5f5f5',
      200: '#e5e5e5',
      300: '#d4d4d4',
      400: '#a3a3a3',
      500: '#737373',
      600: '#525252',
      700: '#404040',
      800: '#262626',
      900: '#171717',
      950: '#0a0a0a',
    },
    surface: '#ffffff',
    text: {
      primary: '#171717',
      secondary: '#525252',
      muted: '#a3a3a3',
      inverse: '#fafafa',
    },
    border: '#e5e5e5',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },
  fontFamily: {
    sans: 'var(--font-inter), system-ui, sans-serif',
    display: 'var(--font-figtree), system-ui, sans-serif',
  },
  borderRadius: {
    friendly: '1rem',
    'friendly-sm': '0.5rem',
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
  },
} as const

export type ThemeConfig = typeof themeConfig

export function getThemeCSSVariables(): Record<string, string> {
  const vars: Record<string, string> = {}
  Object.entries(themeConfig.colors).forEach(([key, value]) => {
    if (typeof value === 'object') {
      Object.entries(value).forEach(([shade, hex]) => {
        vars[`--color-${key}-${shade}`] = hex
      })
    } else {
      vars[`--color-${key}`] = value
    }
  })
  return vars
}