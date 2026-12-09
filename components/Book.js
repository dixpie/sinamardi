'use client';
import {useRef,useState} from 'react';
import Link from 'next/link';
export default function Book({projects,lang}){
 const [index,setIndex]=useState(0),start=useRef(null),p=projects[index],en=lang==='en';
 function turn(step){setIndex(i=>(i+step+projects.length)%projects.length)}
 return <div className="gallery"><div><div className="book" onTouchStart={e=>{start.current=e.touches[0].clientX}} onTouchEnd={e=>{if(start.current===null)return;const d=e.changedTouches[0].clientX-start.current;if(Math.abs(d)>45)turn((d>0?1:-1)*(en?-1:1));start.current=null}}>
 <div className="leaf art" key={p.slug+'art'} style={{backgroundImage:'linear-gradient(0deg,#07153ae3,transparent 65%),url(/'+p.image+'.webp)'}}><b dir="ltr">{p.brand}</b></div>
 <div className="leaf copy" key={p.slug} aria-live="polite"><small>{en?'Project book':'کتاب پروژه‌ها'} · {index+1}/5</small><h3>{p.title}</h3><p>{p.body}</p><Link href={'/'+lang+'/projects/'+p.slug}>{en?'Explore project':'مشاهده پروژه'}</Link></div></div>
 <div className="controls"><button type="button" onClick={()=>turn(-1)}>{en?'Previous':'ورق قبل'}</button><button type="button" onClick={()=>turn(1)}>{en?'Next':'ورق بعد'}</button></div></div>
 <div className="chapters">{projects.map((item,i)=><button type="button" aria-pressed={i===index} key={item.slug} onClick={()=>setIndex(i)}><span>{String(i+1).padStart(2,'0')}</span>{item.title}</button>)}</div></div>
}
