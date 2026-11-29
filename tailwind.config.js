/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        porcelain: '#F8FBFD',
        mist: '#EEF5F8',
        clinical: '#0B4F71',
        'clinical-dark': '#07334B',
        'medical-teal': '#0E8A9D',
        'warm-amber': '#D9943B',
        'warm-sand': '#FFF8EE',
        ink: '#142634',
        muted: '#4E6271',
        line: '#D5E2EA',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 10px 30px -6px rgba(11, 79, 113, 0.08), 0 4px 12px -4px rgba(20, 38, 52, 0.04)',
        elevated: '0 20px 45px -12px rgba(7, 51, 75, 0.14)',
      },
    },
  },
  plugins: [],
}
