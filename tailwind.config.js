/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-dark': '#0F2027',
        'brand-sidebar': '#1C2E35',
        'brand-card': 'rgba(32, 58, 67, 0.4)',
        'brand-card-dark': '#1C2E35',
        'brand-active-nav': '#0F2027',
        'brand-accent': '#25D366',
        'brand-accent-hover': '#1DAA50',
        'brand-green-accent': '#1EB37A',
        'brand-green-accent-hover': '#189A67',
        'brand-warning': '#F5B524',
        'brand-warning-hover': '#D99F1B',
        'brand-text': '#E0E0E0',
        'brand-subtext': '#A0AEC0',
        'brand-border': 'rgba(255, 255, 255, 0.1)',
        'brand-red-alert': '#D9534F',
        'brand-red-alert-bg': 'rgba(217, 83, 79, 0.15)',
      }
    },
  },
  plugins: [],
}
