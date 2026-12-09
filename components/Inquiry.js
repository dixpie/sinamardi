'use client';
import {useState} from 'react';
export default function Inquiry({en}){
 const [state,set]=useState('');
 async function submit(event){
   event.preventDefault();const form=event.currentTarget;set('pending');
   try{const response=await fetch('/api/inquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});
   if(!response.ok)throw Error();form.reset();set('success');}catch{set('error')}
 }
 return <form onSubmit={submit}><label>{en?'Name':'نام شما'}<input name="name" required maxLength={100} autoComplete="name"/></label><label>{en?'Email':'ایمیل تماس'}<input name="email" required type="email" dir="ltr" maxLength={254} autoComplete="email"/></label><label className="wide">{en?'Tell me about your project':'درباره پروژه‌ات بگو'}<textarea name="message" required minLength={10} maxLength={3000} rows={3}/></label><button className="btn" disabled={state==='pending'}>{state==='pending'?'…':en?'Send inquiry':'ارسال درخواست'}</button><p role="status">{state==='success'?(en?'Inquiry received.':'درخواستت ثبت شد.') : state==='error'?(en?'Could not save your inquiry. Please retry.':'درخواست ثبت نشد. دوباره تلاش کن.') : ''}</p></form>
}
