/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          primary: {
            DEFAULT: '#5e7be0',
            hover: '#4c67c7',
            active: '#3b53a8',
          },
          secondary: {
            DEFAULT: '#4a5476ff',
            hover: '#4a5476ff',
          },
          background: {
            DEFAULT: '#303335ff',
          },
          text: {
            primary: '#ffffff',
            secondary: '#cbd5f5',
            muted: '#9aa4d1',
          },

          danger: '#dc2626',
          success: '#16a34a',
          warning: '#f59e0b',
        },
      }
    },
    plugins: [],
}

