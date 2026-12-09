import '@fontsource-variable/vazirmatn';
import '../style.css';
import {notFound} from 'next/navigation';
export function generateStaticParams(){return [{lang:'fa'},{lang:'en'}]}
export default async function Layout({params,children}){
  const {lang}=await params;
  if(!['fa','en'].includes(lang)) notFound();
  return <html lang={lang} dir={lang==='fa'?'rtl':'ltr'}><body>{children}</body></html>;
}
