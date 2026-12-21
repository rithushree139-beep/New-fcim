import {existsSync,readFileSync,statSync} from 'node:fs'
import {routes} from '../src/views.js'
import assert from 'node:assert/strict'
import content from '../src/content.js'
assert.equal(content.projects.length,19)
assert.equal(content.pdfs.length,19)
assert.equal(content.clients.length,32)
for(const [slug] of Object.entries(routes)){
  const file='dist'+(slug==='/'?'/index':slug)+'.html'
  const page=readFileSync(file,'utf8')
  assert.equal(page.match(/<h1>/g)?.length,1,file)
  for(const [,href] of page.matchAll(/(?:src|href)="(\/[^"]*)"/g)){
    const path=decodeURIComponent(href.split(/[?#]/)[0])
    if(routes[path])continue
    const local='dist'+path
    assert(existsSync(local)&&statSync(local).size>0,local)
  }
}
for(const [url] of content.pdfs){
 const pdf=readFileSync('dist'+decodeURIComponent(url))
 assert.equal(pdf.subarray(0,5).toString(),'%PDF-')
}
console.log('Verified all '+Object.keys(routes).length+' pages and the local links, images and PDFs.')
assert(routes['/portfolio'])
assert.equal(content.reviews.length,6)
assert.equal(content.projects.filter(p=>p.challenge&&p.approach&&p.outcome).length,9)
for(const file of ['index','work','portfolio','about','testimonials','services','careers','contact','quote']){
 const html=readFileSync('dist/'+file+'.html','utf8')
 assert(html.includes('/flying-colours.png') && html.includes('/flying-colours-white.png'))
}
assert.equal(readFileSync('dist/index.html','utf8').match(/data-slide="/g).length,6)
assert.equal(readFileSync('dist/work.html','utf8').match(/class="preview-print"/g).length,19)
assert.equal(readFileSync('dist/work.html','utf8').match(/class="card" data-type/g).length,19)
for(const slug of Object.keys(routes).filter(path=>path.startsWith('/work/'))){
 const html=readFileSync('dist'+slug+'.html','utf8')
 assert(html.includes('id="art-view"') && html.includes('data-zoom'),slug)
 assert(html.includes('project='),slug)
}
const home=readFileSync('dist/index.html','utf8')
assert.equal(home.match(/class="book"/g).length,content.pdfs.length)
for(const [file] of content.pdfs)assert(home.includes('data-file="'+file+'"'))
for(const control of ['headline','save-still','save-motion'])assert(home.includes('id="'+control+'"'))
for(const path of Object.keys(routes)){
 const html=readFileSync('dist'+(path==='/'?'/index':path)+'.html','utf8')
 assert.equal(html.match(/class="motion-switch"/g)?.length,2)
 assert(!html.includes('class="emblem')&&html.includes('class="curtain"'),path)
}
console.log('Verified the print shelf, poster controls and motion settings across all routes.')
const servicesPage=readFileSync('dist/services.html','utf8')
for(let i=1;i<=content.services.length;i++){
 assert(servicesPage.includes('href="#service-'+i+'"'))
 assert(servicesPage.includes('id="service-'+i+'"'))
}
for(const [page,element] of Object.entries({careers:'hanging',testimonials:'voices',quote:'slip',contact:'postcard',work:'pinboard',about:'identity',privacy:'policy',terms:'policy'})){
 assert(readFileSync('dist/'+page+'.html','utf8').includes('class="'+element+'"'),page)
}
for(const id of ['typeface','shuffle','speed','clear-ink','reset-design','studio'])assert(home.includes('id="'+id+'"'))
assert(home.includes('data-format="box"'))
const catalogue=readFileSync('dist/work.html','utf8')
for(const p of content.projects){
 const detail=readFileSync('dist/work/'+p.slug+'.html','utf8')
 assert.equal(detail.match(/data-hex="/g)?.length,5)
 assert.match(detail,/href="\/\?inks=[0-9A-F]{30}#studio"/)
 assert(catalogue.includes('data-pin="'+p.slug+'"'))
 assert(detail.includes('data-pin="'+p.slug+'"'))
}
assert.equal(servicesPage.match(/data-mix="/g).length,6)
console.log('Verified the design studio, 19 project palettes and bookmarks, and six service choices.')
let pages=0
for(const [i,[,,,length]] of content.pdfs.entries()){
 for(let n=1;n<=Number(length);n++){
   const file='dist/pages/b'+i+'-'+n+'.jpg'
   const image=readFileSync(file)
   assert(image.length>4 && image.readUInt16BE(0)===0xffd8 && image.readUInt16BE(image.length-2)===0xffd9,file)
   pages++
 }
}
for(const slug of Object.keys(routes)){
 const file='dist'+(slug==='/'?'/index':slug)+'.html'
 const html=readFileSync(file,'utf8')
 assert(html.includes('class="save-coast"')&&html.includes('class="coast-mode"'),slug)
 if(slug.startsWith('/work/')){
   assert.equal(html.match(/data-plate="/g)?.length,4,slug)
   assert(html.includes('class="btn save-print"'),slug)
 }
}
assert(catalogue.includes('id="reader"')&&catalogue.includes('id="find-book"'))
console.log('Verified '+pages+' reader images, ink controls and interactive footers.')

// Search metadata is served in the static HTML, including when JavaScript is disabled.
const readPage=path=>readFileSync('dist'+(path==='/'?'/index':path)+'.html','utf8')
const sitemap=readFileSync('dist/sitemap.xml','utf8')
const listed=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1])
const origin=new URL(listed[0]).origin
assert(readFileSync('dist/robots.txt','utf8').includes('Sitemap: '+origin+'/sitemap.xml'))
const titles=new Set(),descriptions=new Set(),urls=new Set()
for(const path of Object.keys(routes)){
 const html=readPage(path)
 const canonical=origin+(path==='/portfolio'?'/work':path)
 assert(html.includes('<link rel="canonical" href="'+canonical+'">'),path)
 assert(html.includes('<meta property="og:url" content="'+canonical+'">'),path)
 assert(!html.includes('noindex'),path)
 assert.match(html,/<meta name="keywords" content="[^"]+">/)
 const data=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
 const page=data['@graph'].find(n=>n['@id']===canonical+'#page')
 assert.equal(page.url,canonical)
 assert(data['@graph'].some(n=>n['@id']===page.publisher['@id']&&n.address.addressLocality==='Thalassery'))
 if(path.startsWith('/work/')){
   const image=page.mainEntity.image
   assert(sitemap.includes('<image:loc>'+image+'</image:loc>'))
   assert(existsSync('dist'+new URL(image).pathname))
 }
 if(path==='/portfolio')continue
 urls.add(canonical)
 titles.add(html.match(/<title>([^<]+)<\/title>/)[1])
 descriptions.add(html.match(/<meta name="description" content="([^"]+)">/)[1])
}
assert.deepEqual(listed.sort(),[...urls].sort())
assert.equal(titles.size,urls.size)
assert.equal(descriptions.size,urls.size)
assert(readPage('/404').includes('content="noindex"'))
console.log('Verified metadata, structured data and sitemap for '+urls.size+' canonical URLs.')
