module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './public/**/*.html',
      "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
        fontFamily: {
        poppins: ['var(--font-poppins)', 'sans-serif'],
        'pt-serif': ['var(--font-pt-serif-caption)', 'serif'],
      },
    },
  },
  plugins: [],
};
  