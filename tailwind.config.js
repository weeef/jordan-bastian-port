/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Portfolio theme: near-black panels with one mint accent
      colors: {
        canvas: '#0a0c10',
        panel: '#10141a',
        raise: '#161b23',
        edge: '#232b36',
        fg: '#e7ebf0',
        dim: '#8b96a6',
        accent: '#5ef2b1',
        'accent-ink': '#04140d',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
}
