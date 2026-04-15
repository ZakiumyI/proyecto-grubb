/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: "#0a0a0a",
        primary: "var(--primary-color)", // Usaremos variables CSS para el dinamismo
        accent: "var(--accent-color)",
      },
    },
  },
  plugins: [],
}