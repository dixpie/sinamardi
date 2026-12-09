import Link from 'next/link';
import Image from 'next/image';
import Book from '../../components/Book';
import Inquiry from '../../components/Inquiry';
import Nav from '../../components/Nav';
import {content,pick} from '../../lib/content';
import {metadata} from '../../lib/meta';
export async function generateMetadata({params}){
 const {lang}=await params;
 return metadata(lang,'',pick(lang,'سینا مردی | طراحی وبسایت شرکتی و دیجیتال مارکتینگ','Sina Mardi | Corporate web design and digital marketing'),pick(lang,'طراحی وبسایت و بازاریابی دیجیتال با سینا مردی. نمونه‌کارها را ورق بزنید و درخواست همکاری ثبت کنید.','Explore web design and digital marketing projects by Sina Mardi and send a project inquiry.'));
}
export default async function Home({params}){
 const {lang}=await params,en=lang==='en',t=(fa,eng)=>pick(lang,fa,eng);
 const {projects,notes}=content(lang);
 const services=[
 [t('طراحی وبسایت شرکتی','Corporate web design'),t('از معرفی برند تا صفحه محصول و مسیر درخواست قیمت.','From brand introductions to product pages and quote requests.')],
 [t('سئو و محتوا','SEO and content'),t('صفحه‌هایی برای سؤال‌های واقعی مشتریان شما.','Useful pages built around the questions customers actually ask.')],
 [t('مدیریت تبلیغات','Advertising'),t('پیام، رسانه و صفحه مقصد متناسب با هدف کمپین.','A message, channel and landing page that fit your campaign.')]
 ];
 const steps=[t('شناخت برند','Discovery'),t('تعیین مسیر','Planning'),t('طراحی و اجرا','Design & build'),t('آزمون و تحویل','Review & launch')];
 return <><Nav lang={lang}/><main><section className="hero"><div className="wrap heroInner"><div className="heroText"><small>{t('سلام، من','Hi, I’m')}</small><div className="bigName">{t('سینا مردی','Sina Mardi')}</div><h1>{t('طراحی وبسایت شرکتی و دیجیتال مارکتینگ','Corporate web design and digital marketing')}</h1><a className="btn" href="#contact">{t('درباره پروژه‌ات بگو','Tell me about your project')}</a><a className="ghost" href="#about">{t('آشنایی با من','Meet Sina')}</a></div><Image className="heroArt" src="/hero.webp" alt={t('سینا مردی','Sina Mardi')} width={526} height={346} priority sizes="(max-width: 700px) 100vw, 48vw"/></div></section>
 <section id="about" className="wrap about"><div><h2>{t('درباره من','About me')}</h2><p>{t('من سینا مردی‌ام. روی طراحی سایت و بازاریابی دیجیتال برندها کار می‌کنم. برای هر پروژه از یک سؤال شروع می‌کنم: مشتری وقتی وارد سایت می‌شه، دقیقاً برای چه کاری اومده؟ جوابش روی طراحی، محتوا و مسیر تماس اثر می‌ذاره.','I’m Sina Mardi. I design websites and work on digital marketing for brands. I start by asking what visitors came to do. That answer shapes the interface, the content and the path to an inquiry.')}</p></div><Image className="snapshot" src="/sina.webp" alt={t('پرتره سینا','Portrait of Sina')} width={220} height={165}/></section>
 <section id="services" className="band"><div className="wrap"><h2>{t('چطور کمکت می‌کنم؟','How I can help')}</h2><div className="grid">{services.map(([title,desc])=><article key={title}><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>
 <section className="wrap block"><h2>{t('مسیر همکاری','Working together')}</h2><ol className="steps">{steps.map(s=><li key={s}>{s}</li>)}</ol></section>
 <section id="work" className="work"><div className="wrap"><h2>{t('کتاب نمونه‌کارها','The project book')}</h2><Book lang={lang} projects={projects}/></div></section>
 <section id="blog" className="wrap block"><div className="row"><h2>{t('یادداشت‌های من','My journal')}</h2><Link href={'/'+lang+'/blog'}>{t('همه نوشته‌ها','All articles')}</Link></div><div className="grid">{notes.map(n=><Link className="note" key={n.slug} href={'/'+lang+'/blog/'+n.slug}><img src={'/'+n.image+'.webp'} alt="" loading="lazy"/><h3>{n.title}</h3></Link>)}</div></section>
 <section className="wrap block"><h2>{t('سؤال‌های رایج','Common questions')}</h2>{[[t('برای شروع چه اطلاعاتی لازمه؟','What should I prepare?'),t('اسم برند، هدف سایت، راه تماس و چند نمونه از محصول یا خدماتت برای گفت‌وگوی اول کافیه.','Your brand, website goals, contact details and a few product or service examples.')],[t('زمان و هزینه چطور مشخص می‌شه؟','How are cost and timing decided?'),t('بعد از مشخص شدن تعداد صفحات، زبان‌ها، محتوا و امکانات، پیشنهاد زمان و هزینه تنظیم می‌شه.','The proposal follows an agreed scope covering pages, languages, content and integrations.')],[t('فقط برای سئو یا تبلیغات هم می‌شه همکاری کرد؟','Can we work on SEO or advertising only?'),t('بله. توی فرم بنویس کدوم بخش رو می‌خوای بهبود بدی.','Yes. Tell me which part of your current marketing needs attention.')]].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
 <section id="contact" className="contact"><div className="wrap"><h2>{t('درباره پروژه‌ات بگو','Tell me about your project')}</h2><Inquiry en={en}/></div></section></main><footer className="wrap">{t('سینا مردی','Sina Mardi')}</footer></>;
}
