/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f4fe',
          100: '#dee7fc',
          200: '#c3d5fa',
          300: '#9bbbf6',
          400: '#6d9bf0',
          500: '#5371e9',
          600: '#3f53de',
          700: '#3341c8',
          800: '#2d37a2',
          900: '#2a3280',
          accent: '#5B68DF',
        },
        toko: {
          green: '#10B981',
          emerald: '#059669',
          darkgreen: '#064E3B',
          amber: '#F59E0B',
          red: '#EF4444',
          bg: '#F3F5FA',
          card: '#FFFFFF',
          sidebar: '#F8F9FD',
          textDark: '#1E2330',
          textMuted: '#8F9CAE',
        }
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'soft': '0 10px 30px -5px rgba(0, 0, 0, 0.04), 0 4px 10px -3px rgba(0, 0, 0, 0.02)',
        'soft-lg': '0 20px 40px -10px rgba(0, 0, 0, 0.07), 0 8px 16px -4px rgba(0, 0, 0, 0.03)',
        'glow': '0 10px 25px -3px rgba(91, 104, 223, 0.35)',
      }
    },
  },
  plugins: [],
}
