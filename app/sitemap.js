import {origin} from '../lib/meta';
import {content} from '../lib/content';
export default function sitemap(){return ['fa','en'].flatMap(lang=>{const {projects,notes}=content(lang);return ['', '/blog',...projects.map(p=>'/projects/'+p.slug),...notes.map(n=>'/blog/'+n.slug)].map(path=>({url:origin+'/'+lang+path}))})}
