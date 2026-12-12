/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: '#3B49DF',
        'primary-dark': '#1E3A8A',
        'primary-soft': '#EEF2FF',
        coral: '#EF4444',
        'coral-soft': '#FEF2F2',
        mint: '#10B981',
        'mint-soft': '#ECFDF5',
        amber: '#F59E0B',
        'amber-soft': '#FEF9C3',
        border: '#E2E8F0',
      },
      boxShadow: {
        soft: '0 1px 3px 0 rgb(15 23 42 / 0.04), 0 1px 2px -1px rgb(15 23 42 / 0.04)',
      },
    },
  },
  plugins: [],
}
