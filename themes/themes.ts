import { createTheme } from "@nextui-org/react"

export const lightTheme = createTheme({
  type: 'light',
  theme: {
    colors: {
      default:'#272727',
      background: '#F9F9EE',
      text: '#272727',
      primaryLight: '$green200',
      primaryLightHover: '$green300',
      primaryLightActive: '$green400',
      primaryLightContrast: '$green600',
      primary: '#B1D3C6',
      secondary:'$pink500',
      primaryBorder: '$green500',
      primaryBorderHover: '$green600',
      primarySolidHover: '$green700',
      primarySolidContrast: '$white',
      primaryShadow: '$green500',
      gradient: 'linear-gradient(112deg, $blue100 -25%, $pink500 -10%, $purple500 80%)',
      link: '#297373',
    },
  }
})

export const darkTheme = createTheme({
  type: 'dark',
  theme: {
    colors: {
      background: '#272727',
      text: '#F9F9EE',
      secondary:'$pink500',
      primaryLight: '$green200',
      primaryLightHover: '$green300',
      primaryLightActive: '$green400',
      primaryLightContrast: '$green600',
      primary: '#6B9E8B',
      primaryBorder: '$green500',
      primaryBorderHover: '$green600',
      primarySolidHover: '#297373',
      primarySolidContrast: '$white',
      primaryShadow: '$green500',
      gradient: 'linear-gradient(112deg, $blue100 -25%, $pink500 -10%, $purple500 80%)',
      link: '#297373',
    },
  }
})