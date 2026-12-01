import type { Metadata } from 'next';
import { asset } from '@/lib/asset';

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '');
export const indexable = process.env.SITE_INDEXABLE === 'true';

const commonKeywords = [
  'Projeto Tesourinha',
  'curso profissionalizante em São Paulo',
  'cursos de beleza em São Paulo',
  'curso de cabeleireiro',
  'curso de barbearia',
  'curso de estética',
  'curso de banho e tosa',
  'qualificação profissional',
];

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title: { absolute: `${title} | Projeto Tesourinha` },
    description,
    keywords: [title, ...commonKeywords],
    alternates: { canonical: siteUrl + path },
    openGraph: {
      title: `${title} | Projeto Tesourinha`,
      description,
      url: siteUrl + path,
      siteName: 'Projeto Tesourinha',
      locale: 'pt_BR',
      type: 'website',
      images: [
        {
          url: asset('/images/img_turma_1-1024x389.webp'),
          width: 1024,
          height: 389,
          alt: 'Cursos profissionaisizantes do Projeto Tesourinha em São Paulo',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [asset('/images/img_turma_1-1024x389.webp')],
    },
  };
}

export function organizationJsonLd(): string {
  const site = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Projeto Tesourinha',
    url: siteUrl,
    logo: asset('/images/cropped-LOGO-Tesourinha-NOVO-3.png'),
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Av. Ibirapuera, 3501',
      addressLocality: 'São Paulo',
      addressRegion: 'SP',
      postalCode: '04029-200',
      addressCountry: 'BR',
    },
    telephone: '+55 11 99979-5965',
    email: 'contato@curso-tesourinha.com.br',
    sameAs: [
      'https://www.instagram.com/projetotesourinha/',
      'https://www.facebook.com/Tesourinha',
      'https://www.youtube.com/channel/UCBKfxK4NtvafmCHI6c9PVKw',
    ],
  };
  return JSON.stringify(site);
}
