/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#061124',
          900: '#0B1D3A',
          800: '#122B54',
          700: '#1B3B70',
        },
        royal: {
          600: '#1D4ED8',
          700: '#163E82',
          500: '#2563EB',
          50: '#EFF6FF',
        },
        gold: {
          400: '#FACC15',
          500: '#EAB308',
          600: '#D97706',
          100: '#FEF9C3',
          50: '#FEFCE8',
        },
        surface: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 24px -4px rgba(11, 29, 58, 0.08)',
        'card-hover': '0 16px 36px -8px rgba(11, 29, 58, 0.16)',
        navbar: '0 4px 20px -2px rgba(11, 29, 58, 0.08)',
      },
    },
  },
  plugins: [],
};
