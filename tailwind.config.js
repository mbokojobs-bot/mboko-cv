/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pine: {
          50: '#f0f7f2', 100: '#dcefe4', 200: '#bbdfc9', 300: '#8ec7a9',
          400: '#5da883', 500: '#3d8a63', 600: '#2c6e4e', 700: '#255941',
          800: '#1f4836', 900: '#1a3a2d', 950: '#0d1f17',
        },
        gold: {
          300: '#ffd666', 400: '#f5c33b', 500: '#eab308', 600: '#ca8a04',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 30px -12px rgba(13, 31, 23, 0.25)',
        lift: '0 18px 50px -12px rgba(13, 31, 23, 0.35)',
      },
    },
  },
  plugins: [],
}
