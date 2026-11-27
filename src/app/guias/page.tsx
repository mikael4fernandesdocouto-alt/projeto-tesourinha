import Link from 'next/link';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { PageHeading, Enrollment } from '@/components/sections';
import { guides } from '@/lib/guides';
import { pageMetadata } from '@/lib/seo';

export const metadata=pageMetadata('Guias de carreira e cursos de beleza','Aprenda sobre cabelo, barbearia, estética, Lash Design, depilação e banho e tosa com os guias do Projeto Tesourinha.','/guias');

export default function GuidesPage(){
 return <><PageHeading label="Conteúdo profissional" title="Guias para começar uma profissão." description="Informação prática para conhecer áreas da beleza, comparar cursos e planejar seus próximos passos."/><section className="container guide-listing" aria-label="Guias de formação profissional"><div className="guide-grid">{guides.map(guide=><article className="guide-card" key={guide.slug}><BookOpen/><span className="small-label">{guide.keyword}</span><h2><Link href={`/guias/${guide.slug}`}>{guide.title}</Link></h2><p>{guide.description}</p><Link href={`/guias/${guide.slug}`}>Ler guia <ArrowUpRight size={16}/></Link></article>)}</div></section><Enrollment/></>;
}
