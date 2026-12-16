/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        emeraldvelvet: {
          950: '#0B1711',
          900: '#11241B',
          850: '#14291F',
          800: '#162E22',
          750: '#1A3527',
          700: '#1D3A2B',
          650: '#214231',
          600: '#264D38',
          500: '#2D5942',
          400: '#356B4D',
        },
        gold: {
          700: '#8F6D34',
          500: '#C8A45D',
          300: '#E5C98B',
          200: '#F2DFB0',
        },
        ivory: '#F4EFE3',
        stonewarm: '#B4C0B7',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
