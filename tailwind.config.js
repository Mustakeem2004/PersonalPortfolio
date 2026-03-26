/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        oswald: ['Oswald', 'sans-serif'],
        clicker: ['"Clicker Script"', 'cursive'],
      },
      colors: {
        skin: 'var(--skin-color)',
        'bg-dark': 'var(--bg-black-900)',
        'bg-light': 'var(--bg-black-100)',
        'text-dark': 'var(--text-black-900)',
        'text-mid': 'var(--text-black-700)',
        'text-faint': 'var(--text-black-50)',
      },
    },
  },
  plugins: [],
}
