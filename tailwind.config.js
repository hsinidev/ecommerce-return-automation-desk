/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-base': '#06070a',
        'surface-logistics': '#0e1017',
        'surface-card': '#161a26',
        'accent-amber': '#d97706',
        'accent-yellow': '#eab308',
        'accent-emerald': '#10b981',
        'accent-rose': '#ef4444',
        'border-logistics': '#242c3f',
      },
    },
  },
  plugins: [],
}
