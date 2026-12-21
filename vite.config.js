import {defineConfig,loadEnv} from 'vite'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {defaultOrigin,sitemap} from './src/seo.js'
import {routes,render} from './src/views.js'

export default defineConfig(({mode})=>{
 const {SITE_URL}=loadEnv(mode,process.cwd(),'SITE_')
 const origin=new URL(SITE_URL || defaultOrigin).origin
 function page(shell,path) {
   const {meta,body}=render(path,origin)
   return shell.replace('<!--page-meta-->',meta).replace('<!--page-body-->',body)
 }
 return {plugins:[{
  name:'fcim-static-pages',
  transformIndexHtml(html,ctx){
   if(ctx.server) return page(html,new URL(ctx.originalUrl || ctx.path,'http://localhost').pathname.replace(/\/$/,'')||'/')
  },
  closeBundle(){
   if(mode!=='production')return
   const shell=readFileSync('dist/index.html','utf8')
   writeFileSync('dist/sitemap.xml',sitemap(routes,origin))
   const robots=readFileSync('public/robots.txt','utf8').trimEnd()
   writeFileSync('dist/robots.txt',robots+'\n\nSitemap: '+origin+'/sitemap.xml\n')
   for(const path of [...Object.keys(routes),'/404']){
    const target=path==='/'?'dist/index.html':'dist'+path+'.html'
    mkdirSync('dist/work',{recursive:true})
    writeFileSync(target,page(shell,path))
   }
  }
 }],build:{chunkSizeWarningLimit:600}}
})
