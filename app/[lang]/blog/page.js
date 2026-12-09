import Link from 'next/link';
import Nav from '../../../components/Nav';
import {content,pick} from '../../../lib/content';
import {metadata} from '../../../lib/meta';
export async function generateMetadata({params}){const {lang}=await params;return metadata(lang,'/blog',pick(lang,'یادداشت‌های سینا مردی','Sina Mardi’s journal'),pick(lang,'درباره طراحی سایت و جذب مشتری','Notes on web design and customer acquisition'))}
export default async function Journal({params}){const {lang}=await params;return <><Nav lang={lang} path="/blog"/><main className="wrap block"><h1>{pick(lang,'یادداشت‌های من','My journal')}</h1><div className="grid">{content(lang).notes.map(n=><Link className="note" href={'/'+lang+'/blog/'+n.slug} key={n.slug}><img src={'/'+n.image+'.webp'} alt=""/><h2>{n.title}</h2><p>{n.intro}</p></Link>)}</div></main></>}
