export const colors = {
  background: '#0A0714',
  surface: '#151026',
  tabBar: '#0E0A1C',
  border: '#2A2146',
  outline: '#4A3D75',
  selectedTint: '#1E1640',
  text: '#EEF2FF',
  textMuted: '#B8AEDC',
  primary: '#22D3EE',
  onPrimary: '#0A0714',
  violet: '#8B5CF6',
} as const;
export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { button: 14, card: 16, chip: 20 } as const;
export const typeStyles = {
  display: { fontFamily: 'SpaceGrotesk_700Bold', fontSize: 32, lineHeight: 38 },
  title: { fontFamily: 'SpaceGrotesk_700Bold', fontSize: 24, lineHeight: 30 },
  heading: { fontFamily: 'SpaceGrotesk_600SemiBold', fontSize: 18, lineHeight: 24 },
  body: { fontFamily: 'Inter_400Regular', fontSize: 16, lineHeight: 24 },
  small: { fontFamily: 'Inter_400Regular', fontSize: 14, lineHeight: 20 },
  label: { fontFamily: 'Inter_600SemiBold', fontSize: 14, lineHeight: 20 },
} as const;
export const theme = { colors, spacing, radius, typeStyles } as const;
