import type { Config } from 'tailwindcss'

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0A3D91',
          blueAlt: '#0F57C2',
          red: '#B00020',
          redAlt: '#D61F2B',
          ink: '#111317',
          slate: '#646B74',
          line: '#E6E8EB',
          bg: '#FFFFFF',
          bgAlt: '#FAFBFC',
        },
      },
      fontFamily: {
        serif: ['"Source Serif 4"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
