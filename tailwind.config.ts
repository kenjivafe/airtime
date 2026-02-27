import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        "4xl": "2rem"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.12)",
        lift: "0 16px 50px rgba(0,0,0,0.18)"
      },
      colors: {
        ink: {
          1: "#0B0E14",
          2: "#111622",
          3: "#1A2233"
        }
      }
    }
  },
  plugins: []
} satisfies Config;
