import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        surface: 'var(--bg)',
        'surface-alt': 'var(--bg-alt)',
        foreground: 'var(--text)',
        muted: 'var(--text-secondary)',
        line: 'var(--border)',
        'line-hover': 'var(--border-hover)',
        card: 'var(--card)',
        'header-bg': 'var(--header-bg)',
        accent: 'var(--accent)',
        tag: 'var(--tag-bg)',
      },
    },
  },
  plugins: [typography],
};