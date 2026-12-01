import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { asset } from '@/lib/asset';
import { Clock3, MapPin, ArrowUpRight, Check, CalendarDays } from 'lucide-react';
import { courses } from '@/lib/content';
import { guides } from '@/lib/guides';
import { pageMetadata, siteUrl } from '@/lib/seo';
import { whatsappUrl } from '@/lib/contact.mjs';
import { CourseCard } from '@/components/catalog';

export function generateStaticParams(){return courses.map(c=>({slug:c.slug}));}
export const dynamicParams=false;

export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 const c=courses.find(c=>c.slug===slug);
 if(!c)return {};
 const name=c.detailName??c.name;
 const description=c.detailDescription??c.description;
 return pageMetadata(`${name} em São Paulo`,`${description} Conheça esta formação presencial do Projeto Tesourinha em São Paulo.`,`/cursos/${slug}`);
}

export default async function CoursePage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 const c=courses.find(c=>c.slug===slug);
 if(!c)notFound();
 const name=c.detailName??c.name;
 const category=c.detailCategory??c.category;
 const description=c.detailDescription??c.description;
 const schema={'@context':'https://schema.org','@type':'Course',name,description,url:`${siteUrl}/cursos/${c.slug}`,provider:{'@type':'EducationalOrganization',name:'Projeto Tesourinha',url:siteUrl}};
 return <>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
  <section className="container course-page">
    <div className="breadcrumbs"><Link href="/">Início</Link><span>/</span><Link href="/cursos">Cursos</Link><span>/</span><span>{name}</span></div>
    <div className="course-hero">
     <div>
      <span className="small-label">{category}</span>
      <h1>{name}</h1>
      <p className="lead">{description}</p>
      <div className="course-meta">{c.duration&&<span><Clock3/>{c.duration}</span>}<span><MapPin/>Presencial em São Paulo</span></div>
      <a className="button" href={whatsappUrl(name)}>Quero me inscrever <ArrowUpRight size={19}/></a>
      <p className="source-note">Fale com a equipe para confirmar vagas e condições.</p>
     </div>
     <div className="course-cover"><Image src={asset(`/images/${c.image}`)} alt={`Imagem de referência de ${name}`} fill priority sizes="(max-width:700px) 90vw, 45vw"/></div>
   </div>
    {c.referenceImages?.length&&<section className="course-references">
     <div>
      <span className="small-label">Referência visual</span>
      <h2>Cortes para inspirar a prática.</h2>
      <p>Resultados de referência enviados pela equipe para apresentar a proposta desta formação.</p>
     </div>
     <div className="course-reference-grid">{c.referenceImages.map(image=><div className="course-reference-image" key={image.image}><Image src={asset(`/images/${image.image}`)} alt={image.alt} fill sizes="(max-width:700px) 90vw, 42vw"/></div>)}</div>
    </section>}
     {c.videos?.length&&<section className="course-videos" aria-labelledby="course-videos-title">
      <div className="course-videos-intro">
       <div className="course-videos-heading">
        <span className="small-label">Galeria de prática</span>
        <h2 id="course-videos-title">Da técnica ao resultado.</h2>
        <p>Acompanhe a orientação, a execução da aluna e os detalhes de cada acabamento.</p>
       </div>
       {c.videoQuote&&<blockquote className="course-videos-quote"><p>“{c.videoQuote}”</p><cite>Ivan Stringhi, sobre a prática da aluna</cite></blockquote>}
      </div>
      <div className="course-video-grid">{c.videos.map((video,index)=><article className="course-video-card" key={video.video}>
       <div className="course-video-visual">
        <span className="course-video-number" aria-hidden="true">{String(index+1).padStart(2,'0')}</span>
        <video controls preload="metadata" playsInline poster={asset(`/images/videos/${video.poster}`)} aria-label={`${video.title}, duração ${video.duration}`}>
         <source src={asset(`/videos/${video.video}`)} type="video/mp4"/>
         Seu navegador não oferece suporte à reprodução deste vídeo.
        </video>
       </div>
       <div className="course-video-copy">
        <div className="course-video-meta"><span>{video.label}</span><span>{video.duration}</span></div>
       <h3>{video.title}</h3>
       </div>
      </article>)}</div>
      {c.videoOffer&&<div className="course-video-offer">
       <div className="course-video-offer-copy">
        <span className="small-label">Formação particular</span>
        <h3>{c.videoOffer.title}</h3>
        <p>{c.videoOffer.description}</p>
       </div>
       <ol className="course-video-offer-days">{c.videoOffer.days.map((day,index)=><li key={day}><span>{String(index+1).padStart(2,'0')}</span><p>{day}</p></li>)}</ol>
       <div className="course-video-offer-action">
        <p>{c.videoOffer.materials}</p>
        <span>Investimento</span>
        <strong>{c.videoOffer.price}</strong>
        <a className="button" href={whatsappUrl(c.videoOffer.title)}>Quero saber mais <ArrowUpRight size={17}/></a>
       </div>
      </div>}
     </section>}
    <div className="course-information">
    <div>
     <h2>O que você vai aprender</h2>
     <ul className="topic-list">{c.topics.map(t=><li key={t}><Check size={18}/>{t}</li>)}</ul>
     {c.materials&&<div className="info-box"><h3>Materiais</h3><p>{c.materials}</p></div>}
     {c.source?<p className="source-note">Conteúdo resumido da <a href={c.source} target="_blank" rel="noopener noreferrer">página oficial deste curso</a>.</p>:c.contentNote&&<p className="source-note">{c.contentNote}</p>}
    </div>
    <aside className="schedule-card">
     <CalendarDays size={25}/>
     <h2>Organize seu próximo passo</h2>
     <h3>{c.schedule?'Horários divulgados':'Informações da próxima turma'}</h3>
     <p>{c.schedule??'Datas e horários serão informados diretamente pela equipe.'}</p>
     {c.note&&<p className="course-note">{c.note}</p>}
     <p>Datas, valores, vagas e bolsas devem ser consultados diretamente com o projeto.</p>
      <a href={whatsappUrl(name)} className="button">Consultar a equipe <ArrowUpRight size={17}/></a>
    </aside>
   </div>
   {guides.some(g=>g.relatedCourse===c.slug)&&<section className="course-guides"><span className="small-label">Conteúdo para sua carreira</span><h2>Aprenda mais sobre {c.name}</h2><div className="guide-grid">{guides.filter(g=>g.relatedCourse===c.slug).slice(0,3).map(g=><article className="guide-card" key={g.slug}><h3><Link href={`/guias/${g.slug}`}>{g.title}</Link></h3><p>{g.description}</p><Link href={`/guias/${g.slug}`}>Ler guia <ArrowUpRight size={16}/></Link></article>)}</div></section>}
  </section>
  <section className="container section related"><h2>Outros caminhos para explorar</h2><div className="course-grid">{courses.filter(o=>o.slug!==slug).slice(0,3).map(o=><CourseCard key={o.slug} course={o}/>)}</div></section>
 </>;
}
