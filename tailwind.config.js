/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: {
    colors: { ink: "#09090f", panel: "#11111b", violet: "#9b8cff", cyan: "#63d7e6" },
    fontFamily: { sans: ["Inter", "ui-sans-serif", "system-ui"] },
    boxShadow: { glow: "0 0 60px rgba(139, 92, 246, .16)" }
  }},
  plugins: []
};