/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2563EB",
        primaryLight: "#E8F0FF",
        bg: "#F5F7FB",
        textMain: "#1F2937",
        textMuted: "#6B7280",
        border: "#E5E7EB",
      },
    },
  },
  plugins: [],
};
