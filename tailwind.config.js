/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f7f6f3',
          100: '#eeede8',
          200: '#d9d7cd',
          300: '#bdbaa9',
          400: '#9c987f',
          500: '#7d7962',
          600: '#63604e',
          700: '#4f4d3f',
          800: '#3a3930',
          900: '#24231f',
          950: '#16150f',
        },
        gold: {
          50: '#fbf8ef',
          100: '#f5ecd3',
          200: '#ecd8a5',
          300: '#e0bd6d',
          400: '#d4a443',
          500: '#c08b2e',
          600: '#a36e24',
          700: '#82531f',
          800: '#6a421e',
          900: '#59381d',
          950: '#341f0e',
        },
        wine: {
          50: '#fcf4f4',
          100: '#f9e8e8',
          200: '#f0cfcf',
          300: '#e2a8a8',
          400: '#cf7878',
          500: '#b95454',
          600: '#9d3c3c',
          700: '#7e2f2f',
          800: '#5e2424',
          900: '#4a1f1f',
          950: '#2a0e0e',
        },
        forest: {
          50: '#f3f6f1',
          100: '#e4ebe0',
          200: '#cad8c3',
          300: '#a3bd97',
          400: '#779a66',
          500: '#587c47',
          600: '#436234',
          700: '#364f2c',
          800: '#2c3f25',
          900: '#243420',
          950: '#121c10',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        script: ['"Pinyon Script"', 'cursive'],
      },
      letterSpacing: {
        widest: '0.3em',
        ultra: '0.5em',
      },
      animation: {
        'fade-up': 'fadeUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 1.2s ease forwards',
        'scale-in': 'scaleIn 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-right': 'slideRight 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'ken-burns': 'kenBurns 20s ease-out infinite alternate',
        'shimmer': 'shimmer 3s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'draw': 'draw 2s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        kenBurns: {
          '0%': { transform: 'scale(1) translate(0, 0)' },
          '100%': { transform: 'scale(1.15) translate(-2%, -1%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        draw: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
