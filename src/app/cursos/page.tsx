import { PageHeading, Enrollment } from '@/components/sections';
import { Catalog } from '@/components/catalog';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { pageMetadata } from '@/lib/seo';
export const metadata=pageMetadata('Cursos profissionalizantes em São Paulo','Explore cursos presenciais de cabeleireiro, barbearia, estética, design de sobrancelhas, depilação, banho e tosa e especialização em São Paulo.','/cursos');
export default function Courses(){return <><PageHeading label="Cursos profissionalizantes em São Paulo" title="O seu talento tem muitos caminhos." description="Conheça cursos de cabeleireiro, barbearia, estética, beleza e banho e tosa e encontre a profissão para o seu próximo passo."/><section className="container catalog-page" aria-label="Catálogo de cursos profissionalizantes"><Catalog/><p className="source-note">Informações preservadas do site oficial. Consulte a equipe para confirmar as próximas turmas e condições.</p><div className="guides-callout"><div><span className="small-label">Ainda está escolhendo?</span><h2>Aprenda sobre cada profissão antes de decidir.</h2><p>Veja orientações sobre cabelo, barbearia, estética, banho e tosa e entrada no mercado.</p></div><Link className="button" href="/guias">Explorar os guias <ArrowUpRight size={17}/></Link></div></section><Enrollment/></>}
