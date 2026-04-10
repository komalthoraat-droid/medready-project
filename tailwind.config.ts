import type { Config } from 'tailwindcss'

const config = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Outfit', 'Inter', 'sans-serif'],
      },
      colors: {
        border: '#1E2329',
        input: '#1E2329',
        ring: '#00E5FF',
        background: '#07080A',
        foreground: '#F8FAFC',
        card: {
          DEFAULT: '#111318',
          foreground: '#F8FAFC',
        },
        secondaryCard: {
          DEFAULT: '#161920',
          foreground: '#CBD5E1',
        },
        primary: {
          DEFAULT: '#00E5FF',
          foreground: '#040507',
          dim: 'rgba(0, 229, 255, 0.15)',
        },
        secondary: {
          DEFAULT: '#1E2329',
          foreground: '#F8FAFC',
        },
        destructive: {
          DEFAULT: '#FF3366',
          foreground: '#FFFFFF',
          dim: 'rgba(255, 51, 102, 0.1)',
        },
        warning: {
          DEFAULT: '#FFB020',
          foreground: '#FFFFFF',
          dim: 'rgba(255, 176, 32, 0.15)',
        },
        success: {
          DEFAULT: '#00E676',
          foreground: '#040507',
          dim: 'rgba(0, 230, 118, 0.1)',
        },
        muted: {
          DEFAULT: '#191C24',
          foreground: '#94A3B8',
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
