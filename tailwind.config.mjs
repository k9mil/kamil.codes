export default {
  content: ["./src/**/*.{astro,html,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Overused Grotesk"', "Arial", "sans-serif"],
      },
      fontSize: {
        body: ["max(17px, 1rem)", "1.45"],
      },
      padding: {
        gutter: "max(6rem, 5vw)",
      },
      maxWidth: {
        profile: "max(700px, 42rem)",
        content: "500px",
      },
      gridTemplateColumns: {
        project: "minmax(4.5rem, max-content) 1fr",
      },
    },
  },
};
