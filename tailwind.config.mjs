import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        ujia: {
          bg: '#13131f',
          canvas: '#181825',
          surface: '#1e1e2e',
          card: '#252538',
          border: '#3b3d54',
          text: '#f5f5f7',
          muted: '#a6adc8',
          dim: '#7f849c',
          orange: '#ff9e3b',
          cyan: '#00d2b4',
          yellow: '#f9e2af',
          coral: '#f38ba8',
          sage: '#a6e3a1',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [typography],
};
