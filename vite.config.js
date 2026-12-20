import {defineConfig,loadEnv} from 'vite'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {routes,render} from './src/views.js'

export default defineConfig(({mode})=>{
 const {SITE_URL}=loadEnv(mode,process.cwd(),'SITE_')
 function page(shell,path) {
   const {meta,body}=render(path,SITE_URL || 'https://flying-colours-universe.vercel.app')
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
   for(const path of [...Object.keys(routes),'/404']){
    const target=path==='/'?'dist/index.html':'dist'+path+'.html'
    mkdirSync('dist/work',{recursive:true})
    writeFileSync(target,page(shell,path))
   }
  }
 }],build:{chunkSizeWarningLimit:600}}
})
