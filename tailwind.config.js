/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#07090f',
        panel: '#0d1119',
        line: '#1c2433',
        hero: '#e11d2e',
        heroDark: '#8f0f1c',
        sky: '#1d4ed8',
        paper: '#f4f1ea',
        muted: '#9aa7ba',
      },
      fontFamily: {
        display: ['"Archivo Black"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
