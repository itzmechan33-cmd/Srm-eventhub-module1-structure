/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0B0B14',
        surface: 'rgba(255, 255, 255, 0.05)',
        accent: {
          blue: '#3B82F6',
          purple: '#8B5CF6',
        },
      },
      backdropBlur: {
        glass: '16px',
      },
    },
  },
  plugins: [],
}
