/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#FAF8F4",
        surface: "#F2EDE3",
        forest: {
          DEFAULT: "#13221E",
          light: "#1E352F",
          muted: "#3D554E"
        },
        terracotta: {
          DEFAULT: "#DF5A3C",
          dark: "#C34428",
          soft: "#FCECE8"
        },
        sage: {
          DEFAULT: "#54826D",
          soft: "#E7F0EC"
        },
        cobalt: {
          DEFAULT: "#2557D6",
          soft: "#EBF0FC"
        },
        butter: {
          DEFAULT: "#E5B44B",
          soft: "#FDF6E4"
        },
        ink: {
          DEFAULT: "#171A19",
          muted: "#565E5B"
        }
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"]
      },
      borderRadius: {
        "4xl": "2rem"
      },
      boxShadow: {
        card: "0 12px 32px -12px rgba(19, 34, 30, 0.08)",
        "card-hover": "0 20px 44px -12px rgba(19, 34, 30, 0.14)",
        float: "0 24px 56px -16px rgba(19, 34, 30, 0.18)"
      }
    }
  },
  plugins: []
};
