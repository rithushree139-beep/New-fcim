import {download} from './coast.js'

// A screen simulation of subtractive ink, computed from the original RGB scan.
// Keep the neutral component on the black plate, then offset colour plates.
export function press(reduced){
 const area=document.querySelector('.press')
 if(!area)return
 const canvas=area.querySelector('canvas')
 const ctx=canvas.getContext('2d')
 const inks=[...area.querySelectorAll('[data-plate]')]
 const dial=area.querySelector('input')
 const save=area.querySelector('.save-print')
 const crop=area.dataset.crop.split(',').map(Number)
 const source=new Image()
 let pixels,frame
 const [sx,sy,w,h]=crop
 function draw(){
   frame=null
   if(!pixels)return
   const enabled=inks.map(b=>b.ariaPressed==='true')
   const amount=Number(dial.value)
   const d=Math.round(w*amount/480)
   const dy=Math.round(d*.5)
   const out=ctx.createImageData(w,h)
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
     const i=(y*w+x)*4
     const l=enabled[3]?pixels[i+3]:255
     out.data[i]=enabled[0]&&x>=d?pixels[i-d*4]*l/255:l
     out.data[i+1]=enabled[1]&&x+d<w?pixels[i+d*4+1]*l/255:l
     out.data[i+2]=enabled[2]&&y>=dy?pixels[i-dy*w*4+2]*l/255:l
     out.data[i+3]=255
   }
   ctx.putImageData(out,0,0)
   if(!reduced.matches)canvas.animate([{opacity:.86},{opacity:1}],{duration:140})
 }
 function change(){
   area.querySelector('output').textContent=dial.value==='0'?'Aligned':dial.value
   if(!frame)frame=requestAnimationFrame(draw)
 }
 inks.forEach(b=>b.onclick=()=>{b.ariaPressed=String(b.ariaPressed!=='true');change()})
 dial.oninput=change
 area.querySelector('.align').onclick=()=>{
   inks.forEach(b=>b.ariaPressed='true')
   dial.value=0
   change()
 }
 const observe=new IntersectionObserver(entries=>{
   if(!entries[0].isIntersecting)return
   observe.disconnect()
   source.onload=()=>{
     canvas.width=w
     canvas.height=h
     ctx.drawImage(source,sx,sy,w,h,0,0,w,h)
     pixels=ctx.getImageData(0,0,w,h).data
     for(let i=0;i<pixels.length;i+=4){
       const l=Math.max(pixels[i],pixels[i+1],pixels[i+2])
       for(let j=i;j<i+3;j++)pixels[j]=l?pixels[j]*255/l:255
       pixels[i+3]=l
     }
     draw()
     save.disabled=false
   }
   source.onerror=()=>{area.querySelector('output').textContent='Image unavailable'}
   source.src=area.dataset.source
 },{rootMargin:'360px'})
 observe.observe(area)
 save.onclick=()=>download(canvas,'fcim-colour-proof')
}

export function reader(reduced){
 const dialog=document.querySelector('#reader')
 if(!dialog)return
 const $=selector=>dialog.querySelector(selector)
 const image=$('img'),slider=$('input')
 const prev=$('[data-turn="-1"]'),next=$('[data-turn="1"]')
 let index,page,total,touch
 function move(n){
   const destination=Math.min(total,Math.max(1,n))
   const dir=destination-page
   page=destination
   slider.value=page
   image.src='/pages/b'+index+'-'+page+'.jpg'
   image.alt=$('h3').textContent+', page '+page
   $('output').textContent=page+' / '+total
   prev.disabled=page===1
   next.disabled=page===total
   if(!reduced.matches&&dir)image.animate([
     {transform:'perspective(900px) rotateY('+Math.sign(dir)*-56+'deg)',opacity:.36},
     {transform:'perspective(900px) rotateY(0)',opacity:1}
   ],{duration:390,easing:'cubic-bezier(.2,.8,.25,1)'})
 }
 for(const [i,button] of [...document.querySelectorAll('.preview-print')].entries()){
   button.onclick=()=>{
     index=i
     page=1
     const source=button.previousElementSibling
     $('h3').textContent=source.querySelector('h3').textContent.trim()
     $('a').href=source.href
     total=Number(button.dataset.pages)
     slider.max=total
     slider.disabled=total===1
     dialog.showModal()
     move(1)
   }
 }
 prev.onclick=()=>move(page-1)
 next.onclick=()=>move(page+1)
 slider.oninput=()=>move(Number(slider.value))
 dialog.onkeydown=e=>{
   if(e.target===slider)return
   if(e.key==='ArrowLeft')move(page-1)
   if(e.key==='ArrowRight')move(page+1)
 }
 const pane=$('.pages')
 pane.onpointerdown=e=>{
   if(!e.isPrimary)return
   touch=e.clientX
   pane.setPointerCapture(e.pointerId)
 }
 pane.onpointerup=e=>{
   if(!pane.hasPointerCapture(e.pointerId))return
   const delta=touch-e.clientX
   if(Math.abs(delta)>30)move(page+Math.sign(delta))
 }
 $('.close').onclick=()=>dialog.close()
 dialog.onclose=()=>image.removeAttribute('src')
 const search=document.querySelector('#find-book')
 const books=[...document.querySelectorAll('.print-grid article')]
 search.oninput=()=>{
   books.forEach(el=>el.hidden=!el.textContent.toLowerCase().includes(search.value.trim().toLowerCase()))
   document.querySelector('.books-empty').hidden=books.some(el=>!el.hidden)
 }
}
