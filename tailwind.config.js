/** @type {import('tailwindcss').Config} */
/*
  tailwind.config.js
  Mapeo de tus variables CSS (exportadas en :root) usando var(...)
  Asegúrate de que _variables.scss exporte las custom properties en :root
  antes de que Tailwind procese los estilos.
*/
module.exports = {
  content: [
    "./src/**/*.html",
    "./src/**/*.scss",
    "./src/**/*.css",
    "./src/**/*.js",
    "./src/**/*.ts"
  ],
  theme: {
    extend: {
      colors: {
        primary: "var(--color-primary)",
        secondary: "var(--color-secondary)",
        dark: "var(--color-dark)",
        "dark-light": "var(--color-dark-light)",
        white: "var(--color-white)",
        beige: "var(--color-beige)"
      },
      spacing: {
        xs: "var(--spacing-xs)",
        sm: "var(--spacing-sm)",
        md: "var(--spacing-md)",
        lg: "var(--spacing-lg)",
        xl: "var(--spacing-xl)",
        "2xl": "var(--spacing-2xl)"
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)"
      },
      fontSize: {
        sm: "var(--font-size-sm)",
        base: "var(--font-size-base)",
        xl: "var(--font-size-xl)",
        "2xl": "var(--font-size-2xl)"
      },
      fontWeight: {
        medium: "var(--font-weight-medium)"
      },
      fontFamily: {
        // Si exportas --font-primary y --font-secondary en :root como cadenas válidas,
        // Tailwind aplicará la variable como font-family: var(--font-primary);
        primary: ["var(--font-primary)"],
        secondary: ["var(--font-secondary)"],
        // fallback para utilidades que usan 'sans'
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
          "Apple Color Emoji",
          "Segoe UI Emoji",
          "Segoe UI Symbol"
        ]
      },
      boxShadow: {
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        primary: "var(--shadow-primary)"
      },
      // Si quieres exponer el padding de las cards como utilidad
      padding: {
        card: "var(--card-padding)"
      }
    }
  },
  // Si generas clases dinámicas en JS, añade safelist aquí para evitar que Purge las elimine.
  safelist: [],
  plugins: []
};
