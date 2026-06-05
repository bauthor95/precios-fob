import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0F2742",
        brand: "#1E6FB8",
        teal: "#13A89E",
        amber: "#E8A317",
      },
    },
  },
  plugins: [],
};
export default config;
