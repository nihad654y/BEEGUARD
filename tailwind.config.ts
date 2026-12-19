import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./context/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: { colors: { forest: "#173F35", leaf: "#DDF2D0", honey: "#F3B63F", cream: "#F7F8F3" }, boxShadow: { soft: "0 10px 35px rgba(25,55,42,.07)" } } },
  plugins: []
};
export default config;