import Link from 'next/link';
export default function Nav({lang,path=''}){
  const en=lang==='en', other=en?'fa':'en';
  return <header><nav className="wrap"><Link className="wordmark" href={'/'+lang}>{en?'Sina Mardi':'سینا مردی'}<i/></Link><div className="links">{[['about','درباره من','About'],['services','خدمات','Services'],['work','پروژه‌ها','Work'],['blog','وبلاگ','Journal'],['contact','تماس','Contact']].map(([id,f,e])=><Link key={id} href={'/'+lang+'#'+id}>{en?e:f}</Link>)}</div><Link className="switch" href={'/'+other+path} hrefLang={other}>{en?'فارسی':'EN'}</Link></nav></header>;
}
