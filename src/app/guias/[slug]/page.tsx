import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import { guides, guideBySlug } from '@/lib/guides';
import { courses } from '@/lib/content';
import { pageMetadata, siteUrl } from '@/lib/seo';
import { whatsappUrl } from '@/lib/contact.mjs';

export function generateStaticParams(){return guides.map(guide=>({slug:guide.slug}));}
export const dynamicParams=false;
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const guide=guideBySlug(slug);return guide?pageMetadata(guide.title,guide.description,`/guias/${slug}`):{};}

export default async function GuidePage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 const guide=guideBySlug(slug);
 if(!guide)notFound();
 const course=courses.find(item=>item.slug===guide.relatedCourse);
 const related=guides.filter(item=>item.slug!==guide.slug&&item.relatedCourse===guide.relatedCourse).slice(0,3);
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: guide.title,
      description: guide.description,
      url: `${siteUrl}/guias/${guide.slug}`,
      inLanguage: 'pt-BR',
      author: { '@type': 'Organization', name: 'Projeto Tesourinha' },
      publisher: { '@type': 'Organization', name: 'Projeto Tesourinha' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: guide.faq.map(item => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Guias', item: `${siteUrl}/guias` },
        { '@type': 'ListItem', position: 3, name: guide.title, item: `${siteUrl}/guias/${guide.slug}` },
      ],
    },
  ],
};
 return (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, '\\u003c')}}
    />
    <article className="container course-page guide-page">
      <nav className="breadcrumbs" aria-label="Navegação estrutural">
        <Link href="/">Início</Link>
        <span>/</span>
        <Link href="/guias">Guias</Link>
        <span>/</span>
        <span>{guide.title}</span>
      </nav>
      <header className="guide-hero">
        <span className="small-label">{guide.keyword}</span>
        <h1>{guide.title}</h1>
        <p className="lead">{guide.intro}</p>
        <a className="button" href={whatsappUrl(course?.name||guide.keyword, '', `Encontrei o guia “${guide.title}” e quero saber qual é o próximo passo.`)}>
          Quero informações no WhatsApp <MessageCircle size={18}/>
        </a>
      </header>
      <div className="course-information guide-information">
        <div className="guide-article">
          {guide.sections.map(section => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              {section.bullets && (
                <ul className="topic-list">
                  {section.bullets.map(item => <li key={item}><Check size={18}/>{item}</li>)}
                </ul>
              )}
            </section>
          ))}
          <section className="guide-faq">
            <span className="small-label">Dúvidas frequentes</span>
            <h2>Perguntas sobre {guide.keyword}</h2>
            {guide.faq.map(item => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </section>
        </div>
        <aside className="schedule-card guide-aside">
          <MessageCircle/>
          <h2>Quer transformar interesse em prática?</h2>
          <p>Converse com a equipe do Projeto Tesourinha para confirmar conteúdo, próximas turmas, horários, vagas e condições de inscrição.</p>
          {course && <Link href={`/cursos/${course.slug}`}>Conhecer o curso de {course.name} <ArrowUpRight size={16}/></Link>}
          <a className="button" href={whatsappUrl(course?.name||guide.keyword)}>
            Falar no WhatsApp <ArrowUpRight size={17}/>
          </a>
        </aside>
      </div>
      {related.length > 0 && (
        <section className="related-guides">
          <h2>Continue aprendendo</h2>
          <div className="guide-grid">
            {related.map(item => (
              <article className="guide-card" key={item.slug}>
                <span className="small-label">{item.keyword}</span>
                <h3><Link href={`/guias/${item.slug}`}>{item.title}</Link></h3>
                <p>{item.description}</p>
                <Link href={`/guias/${item.slug}`}>Ler guia <ArrowUpRight size={16}/></Link>
              </article>
            ))}
          </div>
        </section>
      )}
    </article>
  </>
);
}
