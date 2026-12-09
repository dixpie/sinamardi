import {notFound} from 'next/navigation';
import Link from 'next/link';
import Nav from '../../../../components/Nav';
import {content,pick} from '../../../../lib/content';
import {metadata} from '../../../../lib/meta';
const path='/projects/';
function item(lang,slug){const found=content(lang).projects.find(i=>i.slug===slug);if(!found)notFound();return found}
export function generateStaticParams({params}){return content(params.lang).projects.map(({slug})=>({slug}))}
export async function generateMetadata({params}){const {lang,slug}=await params;const entry=item(lang,slug);return metadata(lang,path+slug,entry.title+' | '+pick(lang,'سینا مردی','Sina Mardi'),entry.intro||entry.body)}
export default async function Detail({params}){
 const {lang,slug}=await params,entry=item(lang,slug);
 return <><Nav lang={lang} path={path+slug}/><main className="wrap detail"><Link href={'/'+lang+'#work'}>{pick(lang,'بازگشت','Back')}</Link><h1>{entry.title}</h1><img src={'/'+entry.image+'.webp'} alt=""/>{entry.intro&&<p>{entry.intro}</p>}<p>{entry.body}</p>{entry.url&&<p><a href={entry.url}>{pick(lang,'مشاهده وبسایت','Visit website')}</a></p>}<Link className="btn" href={'/'+lang+'#contact'}>{pick(lang,'درخواست همکاری','Start a project')}</Link></main></>
}
