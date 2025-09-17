/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220 20% 12%)',
        accent: 'hsl(300 60% 60%)',
        primary: 'hsl(200 50% 50%)',
        surface: 'hsl(220 20% 15%)',
        'text-primary': 'hsl(220 10% 90%)',
        'text-secondary': 'hsl(220 10% 70%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 10px hsla(0, 0%, 0%, 0.1)',
        'overlay': '0 0 0 100vmax hsla(0,0%,0%,0.5)',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s cubic-bezier(0.25, 0.8, 0.25, 1)',
        'scale-in': 'scaleIn 0.2s cubic-bezier(0.25, 0.8, 0.25, 1)',
      },
    },
  },
  plugins: [],
}