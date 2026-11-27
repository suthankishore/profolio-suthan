/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#08090B',
        deepObsidian: '#050608',
        surface: '#0D0F12',
        surfaceAlt: '#13161A',
        surfaceHover: '#1A1E23',
        borderDark: '#1E1E1E',
        borderSubtle: '#272B31',
        borderBright: '#3A4048',
        crispWhite: '#FFFFFF',
        iceWhite: '#F5F6F7',
        silver: '#C5C9CE',
        brightSilver: '#E4E6E8',
        mutedSilver: '#898F98',
        crimson: '#D41514',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
