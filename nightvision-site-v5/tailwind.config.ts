import type { Config } from "tailwindcss"
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        night: "#0a0a0a",
        rednv: "#e11d48"
      }
    },
  },
  plugins: [],
}
export default config
