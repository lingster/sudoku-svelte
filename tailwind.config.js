/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{svelte,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sudoku-bg': '#1a1a2e',
        'sudoku-cell': '#16213e',
        'sudoku-highlight': '#0f3460',
        'sudoku-accent': '#e94560',
        'sudoku-text': '#eaeaea',
        'sudoku-given': '#94a3b8',
      },
      gridTemplateColumns: {
        '9': 'repeat(9, minmax(0, 1fr))',
      }
    },
  },
  plugins: [],
}
