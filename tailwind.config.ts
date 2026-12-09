import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ground: '#2a0b02',
        groundDeep: '#120400',
        flame: '#ff3d00',
        flameLit: '#ff8a1f',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        italic: ['var(--font-italic)', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}

export default config
