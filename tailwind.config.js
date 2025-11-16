/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
      },
      transitionTimingFunction: {
        'out-cubic': 'cubic-bezier(0.2, 0.8, 0.3, 1)',
      },
      zIndex: {
        '60': '60',
      }
    },
  },
  plugins: [],
};