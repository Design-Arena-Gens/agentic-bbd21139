import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f2f8ff',
          100: '#e6f1ff',
          200: '#c4deff',
          300: '#9fc9ff',
          400: '#5aa2ff',
          500: '#2a7bff',
          600: '#205fde',
          700: '#1a4bb1',
          800: '#163e8e',
          900: '#133775'
        }
      }
    }
  },
  plugins: []
}
export default config
