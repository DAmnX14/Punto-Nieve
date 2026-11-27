/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        nieve: {
          50: '#EEF6F5', 100: '#DCECEB', 200: '#BCD9D9', 300: '#8FBDC0', 400: '#5A97A0',
          500: '#3F7E89', 600: '#2E6874', 700: '#215664', 800: '#19515E', 900: '#123F4A', 950: '#0B2A32',
        },
        oro: { 50: '#FBF6EC', 100: '#F4E9D2', 200: '#E8D6AE', 300: '#D9BD85', 400: '#C9A46A', 500: '#B88F4F', 600: '#9C7640', 700: '#7C5C33' },
        crema: { 50: '#FDFBF6', 100: '#F8F4E8', 200: '#F1E9D4', 300: '#E6D9BA' },
        frutilla: { 50: '#FDF0F2', 100: '#FADDE3', 300: '#F09BAC', 400: '#E7748B', 500: '#D9546F', 600: '#BF3E5A', 700: '#9C2F48' },
        cacao: { 700: '#5B3A2E', 900: '#3A251D' },
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans Variable"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        suave: '0 10px 30px -12px rgba(18, 63, 74, 0.25)',
        card: '0 2px 6px rgba(18,63,74,.06), 0 12px 28px -14px rgba(18,63,74,.28)',
        elev: '0 24px 60px -20px rgba(11, 42, 50, 0.45)',
      },
      borderRadius: { '4xl': '2rem' },
      keyframes: {
        flotar: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        girar: { to: { transform: 'rotate(360deg)' } },
        pop: { '0%': { transform: 'scale(1)' }, '40%': { transform: 'scale(1.35)' }, '100%': { transform: 'scale(1)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      animation: {
        flotar: 'flotar 6s ease-in-out infinite',
        'girar-lento': 'girar 60s linear infinite',
        pop: 'pop .45s ease-out',
        shimmer: 'shimmer 1.6s linear infinite',
      },
    },
  },
  plugins: [],
};
