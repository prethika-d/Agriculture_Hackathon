/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './lib/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        green: {
          950: '#0a1f0e',
          900: '#102b14',
          800: '#1a4020',
          700: '#236129',
          600: '#2e7d32',
          500: '#388e3c',
          400: '#66bb6a',
          300: '#a5d6a7',
        },
        amber: {
          500: '#f59e0b',
          400: '#fbbf24',
          300: '#fcd34d',
          100: '#fef3c7',
        },
        cream: {
          DEFAULT: '#fdf6ec',
          dark: '#f5e9d5',
        },
        txt: {
          dark: '#1a2e1c',
          mid: '#3d5c41',
          light: '#6b8f6f',
        },
      },
      fontFamily: {
        playfair: ['var(--font-playfair-display)', 'Playfair Display', 'serif'],
        sans: ['var(--font-dm-sans)', 'DM Sans', 'sans-serif'],
        mono: ['var(--font-dm-mono)', 'DM Mono', 'monospace'],
      },
      boxShadow: {
        card: '0 4px 24px rgba(10,31,14,0.10)',
        lg: '0 20px 60px rgba(10,31,14,0.15)',
      },
      keyframes: {
        'pulse-dot': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(0.8)' },
        },
        'fade-slide-down': {
          from: { opacity: '0', transform: 'translateY(-16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'spin-loader': {
          to: { transform: 'rotate(360deg)' },
        },
        'toast-in': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
        'pulse-dot-fast': 'pulse-dot 0.8s ease-in-out infinite',
        'pulse-dot-med': 'pulse-dot 1s ease-in-out infinite',
        'pulse-dot-slow': 'pulse-dot 1.5s ease-in-out infinite',
        'fade-slide-down': 'fade-slide-down 0.6s ease both',
        'fade-slide-down-1': 'fade-slide-down 0.6s 0.1s ease both',
        'fade-slide-down-2': 'fade-slide-down 0.6s 0.2s ease both',
        'fade-slide-down-3': 'fade-slide-down 0.6s 0.3s ease both',
        'fade-in': 'fade-in 0.5s ease',
        'spin-loader': 'spin-loader 0.8s linear infinite',
        'toast-in': 'toast-in 0.3s ease',
      },
    },
  },
  plugins: [],
};
