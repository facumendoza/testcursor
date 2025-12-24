import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm browns
        brown: {
          50: '#faf8f5',
          100: '#f5f0e8',
          200: '#e8ddd0',
          300: '#d4c4a8',
          400: '#b89d7a',
          500: '#9d7a5c',
          600: '#8b6b4f',
          700: '#735842',
          800: '#5f4938',
          900: '#4f3d30',
        },
        // Soft creams
        cream: {
          50: '#fefdfb',
          100: '#fdfbf7',
          200: '#faf7ef',
          300: '#f6f0e3',
          400: '#f0e6d3',
          500: '#e8dcc0',
        },
        // Dog-toy orange
        orange: {
          dog: '#ff6b35',
          'dog-hover': '#e55a2b',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
