/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        slate: {
          850: '#1a2234',
          900: '#0f172a',
          950: '#080f1e',
        }
      }
    },
  },
  plugins: [],
}
