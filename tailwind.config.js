/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#FFFFFF',
          secondary: '#F8F9FA',
          tertiary: '#F1F3F5',
          dark: '#0F172A',
          darkCard: '#1E293B',
        },
        text: {
          primary: '#0F172A',
          secondary: '#475569',
          muted: '#94A3B8',
          light: '#F8FAFC',
        },
        neural: {
          emerald: '#059669',
          emeraldLight: '#10B981',
          blue: '#2563EB',
          red: '#DC2626',
          purple: '#7C3AED',
          amber: '#D97706',
          rose: '#DB2777',
          cyan: '#0284C7',
          gold: '#C5A880',
        },
        border: {
          light: '#E2E8F0',
          DEFAULT: '#E2E8F0',
          dark: '#334155',
        }
      },
      fontFamily: {
        sans: ['Manrope', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Manrope', 'sans-serif'],
        mono: ['Space Grotesk', 'monospace'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight: '-0.02em',
        normal: '0',
        wide: '0.04em',
        wider: '0.08em',
        widest: '0.15em',
      },
      fontSize: {
        'hero': ['clamp(2.75rem, 5.5vw, 4.75rem)', { lineHeight: '1.08', letterSpacing: '-0.03em' }],
        'section': ['clamp(2rem, 3.8vw, 3.25rem)', { lineHeight: '1.12', letterSpacing: '-0.025em' }],
        'sub': ['clamp(1.15rem, 1.8vw, 1.5rem)', { lineHeight: '1.35' }],
      }
    },
  },
  plugins: [],
}
