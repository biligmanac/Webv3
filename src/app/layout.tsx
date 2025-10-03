import type { Metadata } from 'next';
import { Bebas_Neue, Raleway } from 'next/font/google';
import './globals.css';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-bebas',
});

const raleway = Raleway({
  weight: ['400', '700'],
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-raleway',
});

export const metadata: Metadata = {
  title: 'Питомник Чёрный Чиж - Собаки с шоу-потенциалом',
  description: 'Питомцы Чёрный Чиж призваны стать звездами как на выставочном ринге, так и в вашем сердце. Собаки с высоким шоу-потенциалом и преданные домашние спутники.',
  keywords: 'собаки, щенки, питомник, шарпей, сиба-ину, корги, шпиц, выставки',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={`${bebasNeue.variable} ${raleway.variable}`}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#f9f4f0" />
        
        {}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        
        {}
        <meta property="og:title" content="Питомник Чёрный Чиж - Собаки с шоу-потенциалом" />
        <meta property="og:description" content="Питомцы Чёрный Чиж призваны стать звездами как на выставочном ринге, так и в вашем сердце" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/images/og-image.jpg" />
        
        {}
        <link rel="canonical" href="https://yourdomain.com" />
        
        {}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={raleway.className}>
        {children}
      </body>
    </html>
  );
}