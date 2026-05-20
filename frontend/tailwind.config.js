export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          900: "#0b0f1a",
          800: "#121826",
          700: "#1a2233"
        },
        ocean: {
          500: "#1f6feb",
          400: "#2f81f7"
        },
        lime: {
          400: "#9be15d"
        }
      },
      fontFamily: {
        display: ["Space Grotesk", "Segoe UI", "sans-serif"],
        body: ["IBM Plex Sans", "Segoe UI", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(47,129,247,0.25), 0 20px 40px -20px rgba(47,129,247,0.45)"
      }
    }
  },
  plugins: []
};
