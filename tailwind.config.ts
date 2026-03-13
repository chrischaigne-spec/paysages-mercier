import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1B4D4A',
          light: '#2E6E6A',
          dark: '#133937',
        },
        accent: '#C4663E',
        charcoal: '#2A2A28',
        sand: '#F5EDE3',
        sage: '#E8EDEA',
        stone: '#D4CDC4',
        warm: '#FAFAF8',
        text: {
          DEFAULT: '#4A4A48',
          light: '#7A7A78',
        },
      },
      fontFamily: {
        sans: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-dm-serif)', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
export default config
