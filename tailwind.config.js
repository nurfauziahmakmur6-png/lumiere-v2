/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50:  '#fdfaf5',
          100: '#faf4e8',
          200: '#f5e8d0',
          300: '#eed5b0',
        },
        sage: {
          100: '#e8ede4',
          200: '#ccd9c5',
          300: '#a8c0a0',
          400: '#7a9e72',
          500: '#5c8054',
          600: '#476640',
        },
        warm: {
          100: '#f0ebe3',
          200: '#e0d5c6',
          300: '#c8b89a',
          400: '#a8906c',
          500: '#8a7254',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans:  ['"Inter"', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
    },
  },
  plugins: [],
}
