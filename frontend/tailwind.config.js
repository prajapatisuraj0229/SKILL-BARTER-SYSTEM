/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#2563eb',
          soft: '#dbeafe',
        },
      },
      boxShadow: {
        glass: '0 20px 45px rgba(15, 23, 42, 0.15)',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
