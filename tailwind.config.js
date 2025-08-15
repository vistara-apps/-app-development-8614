/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'hsl(210, 100%, 50%)',
          50: 'hsl(210, 100%, 96%)',
          100: 'hsl(210, 100%, 92%)',
          500: 'hsl(210, 100%, 50%)',
          600: 'hsl(210, 100%, 45%)',
          700: 'hsl(210, 100%, 40%)',
        },
        accent: {
          DEFAULT: 'hsl(320, 90%, 60%)',
          50: 'hsl(320, 90%, 95%)',
          100: 'hsl(320, 90%, 90%)',
          500: 'hsl(320, 90%, 60%)',
          600: 'hsl(320, 90%, 55%)',
        },
        bg: 'hsl(240, 20%, 98%)',
        surface: 'hsl(0, 0%, 100%)',
      },
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['2.25rem', { lineHeight: '2.5rem', fontWeight: '600' }],
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
      },
      boxShadow: {
        'card': '0 8px 24px rgba(0,0,0,.12)',
      },
      animation: {
        'fast': 'all 150ms cubic-bezier(0.22,1,0.36,1)',
        'base': 'all 250ms cubic-bezier(0.22,1,0.36,1)',
      },
      maxWidth: {
        'container': '80rem',
      }
    },
  },
  plugins: [],
}