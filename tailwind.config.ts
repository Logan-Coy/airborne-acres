import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{vue,ts,tsx}',
    './components/**/*.{vue,ts,tsx}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
  ],
  theme: {
    extend: {
      colors: {
        // Rustic Adventure Palette (matching vintage logo)
        'cream': {
          50: '#FEFDFB',
          100: '#FDF9F3',
          200: '#F9F1E4',
          300: '#F3E4CE',
          400: '#E8D4B3',
          500: '#D9C49E', // Primary cream/tan
          600: '#C4A97A',
          700: '#A68B5B',
          800: '#7D6844',
          900: '#544730',
        },
        'earth': {
          50: '#FAF6F1',
          100: '#F0E8DC',
          200: '#E0D0B8',
          300: '#CCB48F',
          400: '#B89A6B',
          500: '#9A7B4F', // Primary brown
          600: '#7D6340',
          700: '#604B32',
          800: '#463725',
          900: '#2D2318',
          950: '#1A150E',
        },
        'sky': {
          50: '#F0F7FB',
          100: '#E1EEF6',
          200: '#BDD9EB',
          300: '#8FBDD9',
          400: '#5A9BC4',
          500: '#3D7FA8', // Sky blue accent
          600: '#2F6589',
          700: '#274F6B',
          800: '#1F3D52',
          900: '#182D3C',
        },
        'forest': {
          50: '#F4F7F4',
          100: '#E5ECE6',
          200: '#C9D7CB',
          300: '#A3BAA6',
          400: '#7A9A7E',
          500: '#5C7D60', // Forest green accent
          600: '#486349',
          700: '#3A4E3B',
          800: '#2E3D30',
          900: '#252F26',
        },
        'rust': {
          50: '#FCF5F1',
          100: '#F9E8DE',
          200: '#F2CEBD',
          300: '#E9AD93',
          400: '#DE8460',
          500: '#C96A42', // Rust orange accent
          600: '#B35534',
          700: '#94442B',
          800: '#773828',
          900: '#622F24',
        },
      },
      fontFamily: {
        // Rustic typography
        sans: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
        display: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
        heading: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
      fontSize: {
        'hero': ['3.5rem', { lineHeight: '1.2', fontWeight: '700', letterSpacing: '-0.01em' }],
        'display': ['2.75rem', { lineHeight: '1.25', fontWeight: '700' }],
        'heading': ['2rem', { lineHeight: '1.3', fontWeight: '600' }],
      },
      borderRadius: {
        'rustic': '8px',
        'rustic-lg': '16px',
      },
      boxShadow: {
        'rustic': '0 2px 8px rgba(45, 35, 24, 0.12)',
        'rustic-lg': '0 4px 20px rgba(45, 35, 24, 0.15)',
      },
    },
  },
  plugins: [],
} satisfies Config
