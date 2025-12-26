import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-poppins)', 'var(--font-inter)', 'sans-serif'],
      },
      colors: {
        'arivia': {
          'azul-marino': '#1e3052',
          'azul-intermedio': '#007aac',
          'azul-oscuro': '#004990',
          'azul-cyan': '#1494c7',
          'amarillo-lima': '#d7df23',
          'amarillo-ocre': '#d6d525',
          'verde-esmeralda': '#00a87e',
          'verde-musgo': '#74ba6b',
          'verde-claro': '#bad980',
          'blanco-humo': '#f5fff3',
          'blanco-hielo': '#f8feff',
          'celeste-claro': '#e1f8ff',
          'menta-claro': '#e6fff8',
          'verde-agua-claro': '#ecffe9',
        }
      },
      screens: {
        'asus-14': '1366px',
        'asus-15': '1440px',
      },
    },
  },
  plugins: [],
}

export default config
