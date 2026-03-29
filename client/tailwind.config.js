/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fffbea',
          100: '#fff1be',
          200: '#ffe37c',
          300: '#ffd24d',
          400: '#ffbf24',
          500: '#f59e0b',
          600: '#d97706'
        },
        leaf: {
          100: '#e8f7dd',
          300: '#9fe870',
          500: '#54b435',
          700: '#2f6f1e'
        }
      },
      boxShadow: {
        card: '0 18px 40px rgba(15, 23, 42, 0.12)'
      },
      fontFamily: {
        sans: ['Nunito', 'sans-serif']
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(circle at top, rgba(255,213,79,0.35), transparent 55%), radial-gradient(circle at bottom right, rgba(84,180,53,0.18), transparent 45%)'
      }
    }
  },
  plugins: []
};
