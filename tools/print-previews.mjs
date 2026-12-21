// Regenerate the page-turn reader from the existing brochures with Poppler.
import {execFileSync} from 'node:child_process'
import {mkdirSync,renameSync,existsSync} from 'node:fs'
import content from '../src/content.js'
mkdirSync('public/pages',{recursive:true})
for(const [i,[url,,,length]] of content.pdfs.entries()){
 const src='public'+decodeURIComponent(url)
 const prefix='public/pages/b'+i
 const count=Number(length)
 if(Array.from({length:count},(_,n)=>existsSync(prefix+'-'+(n+1)+'.jpg')).every(Boolean))continue
 execFileSync('pdftoppm',['-scale-to','1050','-jpeg','-jpegopt','quality=81,optimize=y',src,prefix+'-page'])
 for(let n=1;n<=count;n++)renameSync(prefix+'-page-'+String(n).padStart(length.length,'0')+'.jpg',prefix+'-'+n+'.jpg')
 console.log('Prepared',i,count)
}
