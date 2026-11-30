/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: 'rgb(var(--bg) / <alpha-value>)',
          800: '#111118',
          700: '#1a1a24',
          600: '#22222f',
          500: '#2d2d3d',
        },
        // "gold" sekarang mengikuti tema aktif (lihat [data-theme] di index.css)
        gold: {
          300: 'rgb(var(--a300) / <alpha-value>)',
          400: 'rgb(var(--a400) / <alpha-value>)',
          500: 'rgb(var(--a500) / <alpha-value>)',
          600: 'rgb(var(--a600) / <alpha-value>)',
          700: 'rgb(var(--a600) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
    }
  },
  plugins: [],
}
