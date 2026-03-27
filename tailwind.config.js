/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      xs: '600px',
      sm: '640px',
      md: '900px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        'green-deep': '#2D5016',
        'green-mid': '#4A7C2E',
        'green-light': '#7BAF4C',
        'green-pale': '#C5D9A4',
        'green-mist': '#EDF4E1',
        gold: '#C4943E',
        'gold-light': '#D4AA5C',
        'gold-pale': '#F0DDB8',
        cream: '#FAFAF5',
        'cream-dark': '#F0EDE4',
        brown: '#3E2F1C',
        'brown-light': '#6B5B4A',
        'text-primary': '#2A2A25',
        'text-secondary': '#5A5A52',
        'text-muted': '#8A8A80',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"DM Sans"', '"Noto Sans KR"', 'sans-serif'],
        korean: ['"Noto Sans KR"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px rgba(45, 90, 61, 0.08)',
        medium: '0 8px 40px rgba(45, 90, 61, 0.12)',
        card: '0 2px 12px rgba(0, 0, 0, 0.06)',
      },
      borderRadius: {
        sm: '8px',
        md: '12px',
        lg: '20px',
        xl: '32px',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      transitionDuration: {
        smooth: '400ms',
        spring: '500ms',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeDown: {
          from: { opacity: '0', transform: 'translateY(-16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        bounce: {
          '0%, 20%, 50%, 80%, 100%': { transform: 'translateY(0)' },
          '40%': { transform: 'translateY(6px)' },
          '60%': { transform: 'translateY(3px)' },
        },
        slideInLeft: {
          from: { opacity: '0', transform: 'translateX(-30px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          from: { opacity: '0', transform: 'translateX(30px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 1s ease forwards',
        fadeDown: 'fadeDown 1s ease forwards',
        fadeIn: 'fadeIn 0.2s ease',
        bounce: 'bounce 2s ease infinite',
        slideInLeft: 'slideInLeft 0.6s ease forwards',
        slideInRight: 'slideInRight 0.6s ease forwards',
        slideUp: 'slideUp 0.3s ease',
      },
    },
  },
  plugins: [],
};
