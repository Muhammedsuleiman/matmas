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
          50: 'rgb(var(--cream-50) / <alpha-value>)',
          100: 'rgb(var(--cream-100) / <alpha-value>)',
          200: 'rgb(var(--cream-200) / <alpha-value>)',
          300: 'rgb(var(--cream-300) / <alpha-value>)',
          400: 'rgb(var(--cream-400) / <alpha-value>)',
          500: 'rgb(var(--cream-500) / <alpha-value>)',
        },
        warm: {
          50: 'rgb(var(--warm-50) / <alpha-value>)',
          100: 'rgb(var(--warm-100) / <alpha-value>)',
          200: 'rgb(var(--warm-200) / <alpha-value>)',
          300: 'rgb(var(--warm-300) / <alpha-value>)',
          400: 'rgb(var(--warm-400) / <alpha-value>)',
          500: 'rgb(var(--warm-500) / <alpha-value>)',
        },
        peach: {
          50: 'rgb(var(--peach-50) / <alpha-value>)',
          100: 'rgb(var(--peach-100) / <alpha-value>)',
          200: 'rgb(var(--peach-200) / <alpha-value>)',
          300: 'rgb(var(--peach-300) / <alpha-value>)',
          400: 'rgb(var(--peach-400) / <alpha-value>)',
          500: 'rgb(var(--peach-500) / <alpha-value>)',
        },
        rose: {
          50: 'rgb(var(--rose-50) / <alpha-value>)',
          100: 'rgb(var(--rose-100) / <alpha-value>)',
          200: 'rgb(var(--rose-200) / <alpha-value>)',
          300: 'rgb(var(--rose-300) / <alpha-value>)',
          400: 'rgb(var(--rose-400) / <alpha-value>)',
          500: 'rgb(var(--rose-500) / <alpha-value>)',
        },
        bark: {
          50: 'rgb(var(--bark-50) / <alpha-value>)',
          100: 'rgb(var(--bark-100) / <alpha-value>)',
          200: 'rgb(var(--bark-200) / <alpha-value>)',
          300: 'rgb(var(--bark-300) / <alpha-value>)',
          400: 'rgb(var(--bark-400) / <alpha-value>)',
          500: 'rgb(var(--bark-500) / <alpha-value>)',
          600: 'rgb(var(--bark-600) / <alpha-value>)',
          700: 'rgb(var(--bark-700) / <alpha-value>)',
          800: 'rgb(var(--bark-800) / <alpha-value>)',
          900: 'rgb(var(--bark-900) / <alpha-value>)',
        },
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
