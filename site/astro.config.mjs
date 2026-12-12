import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { readFileSync, existsSync } from 'node:fs';

const repo = process.env.GITHUB_REPOSITORY || 'betsalel-williamson/DevilutionX';
const [owner, name] = repo.split('/');
// scripts/sync.mjs writes the sidebar from the guide indexes under docs/.
const generated = new URL('./.generated/sidebar.json', import.meta.url);
const guides = existsSync(generated) ? JSON.parse(readFileSync(generated, 'utf8')) : [];

export default defineConfig({
  site: `https://${owner}.github.io`,
  base: `/${name}`,
  integrations: [
    starlight({
      title: 'DevilutionX docs',
      description: 'An unofficial, community-edited guide to DevilutionX, the open-source port of Diablo and Hellfire: features, players, modders and contributors.',
      customCss: [
        '@fontsource/cinzel/latin-400.css',
        '@fontsource/cinzel/latin-700.css',
        '@fontsource/eb-garamond/latin-400.css',
        '@fontsource/eb-garamond/latin-400-italic.css',
        '@fontsource/eb-garamond/latin-500.css',
        '@fontsource/eb-garamond/latin-500-italic.css',
        '@fontsource/eb-garamond/latin-600.css',
        '@fontsource/eb-garamond/latin-700.css',
        '@fontsource/ibm-plex-mono/latin-400.css',
        '@fontsource/ibm-plex-mono/latin-500.css',
        '@fontsource/ibm-plex-mono/latin-600.css',
        './src/styles/theme.css',
      ],
      social: [{ icon: 'github', label: 'GitHub', href: `https://github.com/${repo}` }],
      sidebar: [{ label: 'Credits', link: '/credits/' }, ...guides],
      // Dark is the default look; a reader who picks Light or Auto keeps their choice.
      head: [{ tag: 'script', content: "try{if(!localStorage.getItem('starlight-theme'))localStorage.setItem('starlight-theme','dark')}catch(e){}" }],
      components: { Head: './src/components/Head.astro', Footer: './src/components/Footer.astro' },
      lastUpdated: false,
      pagination: true,
    }),
  ],
});
