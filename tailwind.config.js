/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["Inter", "Geist", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        code: ["JetBrains Mono", "monospace"],
      },
      colors: {
        autofix: {
          black: "#05060A",
          blue: "#00EAFF",
          cyan: "#00CFE6",
          violet: "#7E6CFF",
          silver: "#B7C2CB",
        },
      },
      boxShadow: {
        "soft-blue": "0 10px 30px rgba(16,24,36,0.45)",
      },
      backgroundImage: {
        "subtle-gradient":
          "linear-gradient(180deg, rgba(16,20,28,0.02), rgba(8,10,14,0.12))",
      },
    },
  },
  plugins: [],
};
