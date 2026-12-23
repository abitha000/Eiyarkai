/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF6F0',
        sand: '#F0E6D7',
        forest: '#1E3F20',
        'forest-dark': '#142E17',
        ink: '#2C241E',
        clay: '#C85A32',
        'clay-light': '#E7A17F',
        'terracotta-dark': '#9D4526',
        leaf: '#497443',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
