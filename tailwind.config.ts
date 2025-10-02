/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{vue,js,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
  ],
  theme: {
    extend: {
      colors: {
        primary: "var(--color-primary)",
        "primary-light": "var(--color-primary-light)",
        secondary: "var(--color-secondary)",
        accent: "var(--color-accent)",
        success: "var(--color-success)",
        active: "var(--color-active)",
        "active-light": "var(--color-active-light)",
        danger: "var(--color-danger)",
        "danger-light": "var(--color-danger-light)",
        gray: "var(--color-gray)",
      },
    },
  },
  plugins: [],
};
