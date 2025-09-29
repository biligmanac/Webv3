import type { Metadata } from 'next';
import { Bebas_Neue, Raleway } from 'next/font/google';
import './globals.css';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin',],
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={`${bebasNeue.variable} ${raleway.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#f9f4f0" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}