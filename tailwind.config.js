/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#08090c",
        surface: "#0f111a",
        card: "#191c2b",
      },
    },
  },
  plugins: [],
}
