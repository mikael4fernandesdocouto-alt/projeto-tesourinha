import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/manrope';
import './globals.css';
import { Header, Footer } from '@/components/shell';
import { indexable, siteUrl, organizationJsonLd } from '@/lib/seo';
import { asset } from '@/lib/asset';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Projeto Tesourinha | Cursos profissionais de beleza em São Paulo',
    template: '%s | Projeto Tesourinha',
  },
  description:
    'Cursos profissionalizantes de cabeleireiro, barbearia, estética, beleza e banho e tosa em São Paulo. Associação Tesourinha — formação presencial em Moema, SP.',
  applicationName: 'Projeto Tesourinha',
  category: 'Educação profissional',
  creator: 'Associação Tesourinha',
  publisher: 'Associação Tesourinha',
  keywords: [
    'cursos profissionalizantes de beleza',
    'cursos de cabeleireiro em São Paulo',
    'cursos de barbearia em São Paulo',
    'cursos de estética em São Paulo',
    'curso de banho e tosa em São Paulo',
    'educação profissional',
    'Projeto Tesourinha',
  ],
  robots: {
    index: indexable,
    follow: indexable,
    googleBot: {
      index: indexable,
      follow: indexable,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: asset('/images/cropped-LOGO-Tesourinha-NOVO-3.png'), type: 'image/png', sizes: 'any' },
      { url: asset('/images/cropped-LOGO-Tesourinha-NOVO-3.png'), type: 'image/png', sizes: '32x32' },
    ],
  },
  alternates: {
    canonical: siteUrl + '/',
  },
  openGraph: {
    title: 'Projeto Tesourinha | Cursos profissionais de beleza em São Paulo',
    description:
      'Cursos profissionizantes de cabeleireiro, barbearia, estética, beleza e banho e tosa em São Paulo. Associação Tesourinha — formação presencial em Moema, SP.',
    type: 'website',
    url: siteUrl + '/',
    siteName: 'Projeto Tesourinha',
    locale: 'pt_BR',
    images: [
      {
        url: asset('/images/img_turma_1-1024x389.webp'),
        width: 1024,
        height: 389,
        alt: 'Cursos profissionalizantes do Projeto Tesourinha em São Paulo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Projeto Tesourinha | Cursos profissionais de beleza em São Paulo',
    description:
      'Cursos profissionizantes de cabeleireiro, barbearia, estética, beleza e banho e tosa em São Paulo. Associação Tesourinha — formação presencial em Moema, SP.',
    images: [asset('/images/img_turma_1-1024x389.webp')],
    creator: '@projetotesourinha',
  },
  manifest: asset('/manifest.json'),
  appleWebApp: {
    title: 'Projeto Tesourinha',
    statusBarStyle: 'default',
    capable: true,
  },
};


export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
