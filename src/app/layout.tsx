import type { Metadata, Viewport } from 'next';
import './globals.css';
import { PendingSaveProvider } from '@/components/StillToSave';

export const metadata: Metadata = {
  title: {
    default: 'One More Storey',
    template: '%s · One More Storey',
  },
  description: 'A family reading record and five-storey illustrated dollhouse.',
  applicationName: 'One More Storey',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'One More Storey',
  },
  icons: {
    icon: [
      { url: '/icons/icon.svg', type: 'image/svg+xml' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#3A2418',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body>
        <a href="#main-content" className="oms-skip-link">
          Skip to main content
        </a>
        <PendingSaveProvider>{children}</PendingSaveProvider>
      </body>
    </html>
  );
}
