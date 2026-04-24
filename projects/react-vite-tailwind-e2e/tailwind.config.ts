import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ember: {
          50: "#fff7ec",
          100: "#ffe7c0",
          500: "#f28f3b",
          700: "#b9511f",
          900: "#4a2711",
        },
        soot: "#111315",
        tide: "#102f3b",
      },
      boxShadow: {
        cockpit: "0 24px 80px rgba(9, 10, 12, 0.45)",
      },
    },
  },
  plugins: [],
} satisfies Config;

