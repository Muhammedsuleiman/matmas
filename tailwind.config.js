/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        cream: {
          50: '#FFFDF8',
          100: '#FFF9ED',
          200: '#FFF3DB',
          300: '#FFE8BF',
          400: '#FFD899',
          500: '#F5E6D3',
        },
        warm: {
          50: '#FEFCF9',
          100: '#FDF8F0',
          200: '#F9F0E3',
          300: '#F2E4D0',
          400: '#E8D5B8',
          500: '#D4B896',
        },
        peach: {
          50: '#FFF5F0',
          100: '#FFEAE0',
          200: '#FFD5C2',
          300: '#FFBB9E',
          400: '#F4A88A',
          500: '#E8967A',
        },
        rose: {
          50: '#FFF5F5',
          100: '#FFE8E8',
          200: '#F5D0D0',
          300: '#E8B4B4',
          400: '#D49A9A',
          500: '#C08080',
        },
        bark: {
          50: '#F5F0EB',
          100: '#E8DDD3',
          200: '#D4C4B0',
          300: '#B8A08A',
          400: '#9A7E64',
          500: '#7D6450',
          600: '#5E4A3A',
          700: '#443528',
          800: '#2D221A',
          900: '#1A130F',
        },
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
