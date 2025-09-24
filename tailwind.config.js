
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sjred: '#E31B23',
        sjblue: '#0A3AA9',
        sjnavy: '#0C2A6E',
        sjsky: '#5FA8FF',
        sjslate: '#334155',
        sjpaper: '#F7F9FC'
      },
      boxShadow: { soft: '0 8px 24px rgba(10,58,169,0.08)' },
      fontFamily: { sans: ['Inter','system-ui','Segoe UI','Roboto','Arial','sans-serif'] }
    },
  },
  plugins: [],
}
