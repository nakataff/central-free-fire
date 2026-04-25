import type { Metadata } from 'next';
import '@/styles/globals.css';
import { AppProvider } from '@/lib/AppContext';

export const metadata: Metadata = {
  title: 'Central Free Fire - Central Completa',
  description: 'Acompanhe classificações, estatísticas, jogadores e muito mais do cenário competitivo de Free Fire.',
  icons: {
    icon: '/central free fire.webp',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-PYDZJXJMZZ" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-PYDZJXJMZZ');
            `,
          }}
        />
      </head>
      <body>
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
