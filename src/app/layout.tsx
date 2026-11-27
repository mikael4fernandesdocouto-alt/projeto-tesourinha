import type { Metadata } from 'next';
import '@fontsource-variable/manrope';
import './globals.css';
import { Header, Footer } from '@/components/shell';
import { indexable, siteUrl } from '@/lib/seo';
import { asset } from '@/lib/asset';
export const metadata:Metadata={metadataBase:new URL(siteUrl),title:{default:'Projeto Tesourinha | Cursos profissionalizantes em São Paulo',template:'%s | Projeto Tesourinha'},description:'Cursos profissionalizantes de cabeleireiro, barbearia, estética, beleza e banho e tosa em São Paulo. Conheça o Projeto Tesourinha.',applicationName:'Projeto Tesourinha',category:'Educação profissional',creator:'Projeto Tesourinha',publisher:'Projeto Tesourinha',robots:{index:indexable,follow:indexable},icons:{icon:asset('/images/cropped-LOGO-Tesourinha-NOVO-3.png')}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body><Header/><main id="main" tabIndex={-1}>{children}</main><Footer/></body></html>}
