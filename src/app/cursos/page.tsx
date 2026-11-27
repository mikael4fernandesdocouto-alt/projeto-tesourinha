import { PageHeading, Enrollment } from '@/components/sections';
import { Catalog } from '@/components/catalog';
import { pageMetadata } from '@/lib/seo';
export const metadata=pageMetadata('Cursos profissionalizantes em São Paulo','Explore cursos presenciais de cabeleireiro, barbearia, estética, design de sobrancelhas, depilação, banho e tosa e especialização em São Paulo.','/cursos');
export default function Courses(){return <><PageHeading label="Cursos profissionalizantes em São Paulo" title="O seu talento tem muitos caminhos." description="Conheça cursos de cabeleireiro, barbearia, estética, beleza e banho e tosa e encontre a profissão para o seu próximo passo."/><section className="container catalog-page" aria-label="Catálogo de cursos profissionalizantes"><Catalog/><p className="source-note">Informações preservadas do site oficial. Consulte a equipe para confirmar as próximas turmas e condições.</p></section><Enrollment/></>}
