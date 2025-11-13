/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        laysYellow: '#FFE44D',
        laysRed: '#E42313',
      },
      boxShadow: {
        glow: '0 0 20px rgba(255, 228, 77, 0.6)',
      },
      keyframes: {
        ripple: {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '100%': { transform: 'scale(2.5)', opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        ripple: 'ripple 600ms ease-out',
        float: 'float 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};