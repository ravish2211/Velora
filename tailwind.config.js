/** @type {import('tailwindcss').Config} */
const withOpacity = (rgbVar, fallbackVar, alphaVar) => ({ opacityValue }) => {
  if (opacityValue !== undefined && !String(opacityValue).startsWith('var(--tw-')) {
    return alphaVar
      ? `rgb(var(${rgbVar}) / calc(var(${alphaVar}, 1) * ${opacityValue}))`
      : `rgb(var(${rgbVar}) / ${opacityValue})`;
  }
  return `var(${fallbackVar})`;
};

module.exports = {
  darkMode: 'class',
  content: [
    "./server.js",
    "./src/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        velora: {
          bg: withOpacity('--color-bg-rgb', '--color-bg'),
          surface: withOpacity('--color-surface-rgb', '--color-surface'),
          card: withOpacity('--color-card-rgb', '--color-card'),
          cardHover: 'var(--color-card-hover)',
          border: withOpacity('--color-border-rgb', '--color-border', '--color-border-alpha'),
          borderStrong: withOpacity('--color-border-strong-rgb', '--color-border-strong', '--color-border-strong-alpha'),
          accent: withOpacity('--color-accent-rgb', '--color-accent'),
          accentLight: withOpacity('--color-accent-light-rgb', '--color-accent-light'),
          text: withOpacity('--color-text-main-rgb', '--color-text-main'),
          muted: withOpacity('--color-text-muted-rgb', '--color-text-muted'),
          faint: 'var(--color-faint)',
          faintHover: 'var(--color-faint-hover)',
          button: withOpacity('--color-btn-bg-rgb', '--color-btn-bg'),
          buttonText: withOpacity('--color-btn-text-rgb', '--color-btn-text'),
          buttonHover: 'var(--color-btn-hover)'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif']
      }
    }
  },
  plugins: [],
}