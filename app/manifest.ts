import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Grand Forum de l\'Éducation 2027',
    short_name: 'Forum Éducation',
    description: '2e édition du Grand Forum de l\'Éducation — 13 octobre 2027 — Maison de la Radio, Paris',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFF5DE',
    theme_color: '#5219AD',
    icons: [
      { src: '/icon-192-v2.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512-v2.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    ],
  };
}
