/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Familia tipografica para un look moderno y legible.
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        card: '0 14px 30px -20px rgba(2, 132, 199, 0.55)'
      }
    }
  },
  plugins: []
}
