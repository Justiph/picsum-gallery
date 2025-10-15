/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      container: {
        center: true,
        padding: '1rem',
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
        },
      },
      colors: {
        brand: {
          50: '#f3f7ff',
          100: '#e6efff',
          200: '#cddfff',
          300: '#a4c5ff',
          400: '#749fff',
          500: '#4b79ff',
          600: '#345ce6',
          700: '#2847b4',
          800: '#223c90',
          900: '#1f356f',
        }
      }
    },
  },
  plugins: [],
}
