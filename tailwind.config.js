/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: '#0a0a0a',
        foreground: '#ffffff',
        primary: {
          DEFAULT: '#000000',
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#40e0d0',
          foreground: '#000000',
        },
        accent: {
          DEFAULT: '#20b2aa',
          foreground: '#000000',
        },
        surface: '#1a1a1a',
        muted: {
          DEFAULT: '#404040',
          foreground: '#a1a1aa',
        },
      },
    },
  },
  plugins: [],
}
