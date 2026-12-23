import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'One More Storey',
    short_name: 'One More Storey',
    description: 'A family reading record and five-storey illustrated dollhouse.',
    start_url: '/house',
    scope: '/',
    display: 'standalone',
    orientation: 'any',
    background_color: '#FDF5E6',
    theme_color: '#3A2418',
    icons: [
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
    ],
  };
}
