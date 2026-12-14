/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Core palette
        bg:      '#0B0F14',
        surface: '#121821',
        surfaceHigh: '#1A2235',
        accent:  '#2DD4BF',
        accentDim: '#1a8a7a',
        muted:   '#8A9BB5',
        border:  'rgba(255,255,255,0.08)',

        // Light mode equivalents
        'light-bg':      '#F4F6FA',
        'light-surface': '#FFFFFF',
        'light-surfaceHigh': '#EEF1F8',
        'light-muted':   '#6B7A99',
        'light-border':  'rgba(0,0,0,0.08)',
      },
      fontFamily: {
        sans:  ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono:  ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'circuit': "url('/circuit.svg')",
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite',
      },
      boxShadow: {
        'glow':    '0 0 32px rgba(45,212,191,0.18)',
        'glow-sm': '0 0 16px rgba(45,212,191,0.12)',
        'card':    '0 4px 24px rgba(0,0,0,0.3)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
};
