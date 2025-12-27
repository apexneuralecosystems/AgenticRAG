/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f7ff',
          100: '#ebf0ff',
          200: '#d6e0ff',
          300: '#b8c9ff',
          400: '#8ea3ff',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },
        secondary: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7e22ce',
          800: '#6b21a8',
          900: '#581c87',
        }
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'gradient': 'gradient 20s ease infinite',
        'gradient-spin': 'gradient-spin 20s ease-in-out infinite',
        'spin-slow': 'spin 2s linear infinite',
        'float-slow': 'float-slow 15s ease-in-out infinite',
        'float-slower': 'float-slower 20s ease-in-out infinite',
        'float-medium': 'float-medium 12s ease-in-out infinite',
        'float-fast': 'float-fast 8s ease-in-out infinite',
        'ray-1': 'ray-1 8s linear infinite',
        'ray-2': 'ray-2 10s linear infinite 2s',
        'ray-3': 'ray-3 12s linear infinite 4s',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        gradient: {
          '0%, 100%': { transform: 'translate(0, 0) rotate(0deg)' },
          '50%': { transform: 'translate(-5%, -5%) rotate(180deg)' },
        },
        'gradient-spin': {
          '0%': { transform: 'translate(0, 0) rotate(0deg)' },
          '100%': { transform: 'translate(-5%, -5%) rotate(360deg)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -30px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
        },
        'float-slower': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(-40px, -40px) scale(1.15)' },
        },
        'float-medium': {
          '0%, 100%': { transform: 'translate(0, 0) rotate(0deg) scale(1)' },
          '50%': { transform: 'translate(25px, -25px) rotate(180deg) scale(1.05)' },
        },
        'float-fast': {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '25%': { transform: 'translate(20px, -20px)' },
          '50%': { transform: 'translate(-15px, -30px)' },
          '75%': { transform: 'translate(-20px, 15px)' },
        },
        'ray-1': {
          '0%': { transform: 'translateY(-100%) scaleY(0.5)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateY(100%) scaleY(1.5)', opacity: '0' },
        },
        'ray-2': {
          '0%': { transform: 'translateY(-100%) scaleY(0.7)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateY(100%) scaleY(1.3)', opacity: '0' },
        },
        'ray-3': {
          '0%': { transform: 'translateY(-100%) scaleY(0.6)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateY(100%) scaleY(1.4)', opacity: '0' },
        },
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}

