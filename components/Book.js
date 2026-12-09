'use client';
import {useEffect, useRef, useState} from 'react';
import Link from 'next/link';

export default function Book({projects, lang}) {
  const en = lang === 'en';
  const [chapter, setChapter] = useState(0);
  const [ready, setReady] = useState(false);
  const mount = useRef(null);
  const pages = useRef(null);
  const engine = useRef(null);
  const target = useRef(null);
  const advance = useRef(null);
  const current = projects[chapter];
  const ordered = en ? projects : [...projects].reverse();

  useEffect(() => {
    let disposed = false;
    let timer;
    let book;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pageFor = i => 2 * (en ? i : projects.length - 1 - i);
    async function setup() {
      const {PageFlip} = await import('page-flip');
      if (disposed) return;
      const host = document.createElement('div');
      mount.current.appendChild(host);
      book = new PageFlip(host, {
        width: 345, height: 330, size: 'stretch', minWidth: 105, minHeight: 105,
        maxWidth: 600, maxHeight: 620, usePortrait: false, showCover: false,
        flippingTime: 780, drawShadow: true, maxShadowOpacity: 0.42,
        startPage: pageFor(0), showPageCorners: true, mobileScrollSupport: true,
      });
      const step = () => {
        if (disposed || target.current === null || book.getState() !== 'read') return;
        const to = pageFor(target.current);
        const from = book.getCurrentPageIndex();
        if (from === to) { target.current = null; return; }
        if (reduced.matches) { target.current = null; book.turnToPage(to); }
        else if (from < to) book.flipNext('bottom');
        else book.flipPrev('bottom');
      };
      advance.current = step;
      book.on('flip', event => {
        const physical = Math.floor(event.data / 2);
        setChapter(en ? physical : projects.length - 1 - physical);
      });
      book.on('changeState', event => {
        if (event.data === 'read') {clearTimeout(timer); timer = setTimeout(step, 32);}
      });
      const leaves = Array.from(pages.current.children, node => node.cloneNode(true));
      book.loadFromHTML(leaves);
      engine.current = book;
      setReady(true);
    }
    setup().catch(() => { if (!disposed) setReady(false); });
    return () => { disposed = true; clearTimeout(timer); engine.current = null; advance.current = null; target.current = null; book?.destroy(); };
  }, [en, projects.length]);

  function select(index) {
    if(index < 0 || index >= projects.length) return;
    if(!engine.current) { setChapter(index); return; }
    target.current = index;
    advance.current();
  }
  return <div className="gallery"><div>
    <div hidden ref={pages}>{ordered.flatMap(p => {
      const art = <div key={p.slug+'-art'} data-density="soft"><div className="paperArt" style={{backgroundImage:'linear-gradient(0deg,#07153ada,transparent 65%),url(/'+p.image+'.webp)'}}><b dir="ltr">{p.brand}</b></div></div>;
      const copy = <div key={p.slug+'-copy'} data-density="soft"><div className="paperText" dir={en?'ltr':'rtl'}><small>{en?'Project book':'کتاب پروژه‌ها'}</small><h3>{p.title}</h3><span>{String(projects.indexOf(p)+1).padStart(2,'0')}</span></div></div>;
      return en ? [art, copy] : [copy, art];
    })}</div>
    <div ref={mount} className="physicalBook" dir="ltr" aria-hidden="true"/>
    {!ready && <img className="bookFallback" src={'/'+current.image+'.webp'} alt=""/>}
    <div className="controls"><button type="button" disabled={chapter===0} onClick={()=>select(chapter-1)}>{en?'Previous':'ورق قبل'}</button><span>{chapter+1} / {projects.length}</span><button type="button" disabled={chapter===projects.length-1} onClick={()=>select(chapter+1)}>{en?'Next':'ورق بعد'}</button></div>
    <div className="projectCaption" aria-live="polite"><h3>{current.title}</h3><p>{current.body}</p><Link href={'/'+lang+'/projects/'+current.slug}>{en?'Explore project':'مشاهده پروژه'}</Link></div>
  </div><div className="chapters">{projects.map((item,i)=><button type="button" aria-pressed={i===chapter} key={item.slug} onClick={()=>select(i)}><span>{String(i+1).padStart(2,'0')}</span>{item.title}</button>)}</div></div>;
}
