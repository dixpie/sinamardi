export const origin = process.env.SITE_URL || 'http://localhost:3000';
export function metadata(lang, path, title, description){
  return {metadataBase:new URL(origin),title,description,alternates:{canonical:'/'+lang+path,languages:{fa:'/fa'+path,en:'/en'+path,'x-default':'/fa'+path}},openGraph:{title,description,images:['/hero.webp']}};
}
