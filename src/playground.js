import {artwork} from './editions.js'

export function startShelf(reduced){
 const shelf=document.querySelector('.shelf')
 const books=[...shelf.children],n=books.length
 const [prev,next]=document.querySelectorAll('.turn button')
 const edition=document.querySelector('.edition')
 const link=document.querySelector('.rack-controls a')
 let index=0,drag=null
 function show(to){
   index=(to+n)%n
   for(const [i,book] of books.entries()){
     const pos=(i-index+n+Math.floor(n/2))%n-Math.floor(n/2)
     book.style.setProperty('--position',pos)
     book.dataset.pos=pos
   }
   const book=books[index].dataset
   edition.querySelector('small').textContent=String(index+1).padStart(2,'0')+' / '+n+'   ·   '+book.length+(book.length==='1'?' page':' pages')
   edition.querySelector('h3').textContent=book.title
   link.href=book.file
   link.ariaLabel='Open '+book.title+' PDF in a new tab'
   if(!reduced.matches)edition.animate([{opacity:.3,translate:'0 9px'},{opacity:1,translate:'0 0'}],{duration:320})
 }
 show(0)
 prev.onclick=()=>show(index-1)
 next.onclick=()=>show(index+1)
 shelf.onkeydown=e=>{
   if(e.key==='ArrowLeft')show(index-1)
   else if(e.key==='ArrowRight')show(index+1)
   else if(e.key==='Enter')link.click()
   else return
   e.preventDefault()
 }
 shelf.onpointerdown=e=>{
   if(e.button!==0||!e.isPrimary)return
   drag={start:e.clientX,id:e.pointerId,book:e.target.closest('.book')}
   shelf.setPointerCapture(e.pointerId)
   shelf.classList.add('swiping')
 }
 shelf.onpointermove=e=>{
   if(!drag||drag.id!==e.pointerId||reduced.matches)return
   shelf.style.setProperty('--shift',Math.max(-90,Math.min(90,(e.clientX-drag.start)*.54))+'px')
 }
 function release(e){
   if(!drag||drag.id!==e.pointerId)return
   drag=null
   shelf.classList.remove('swiping')
   shelf.style.removeProperty('--shift')
 }
 shelf.onlostpointercapture=release
 shelf.onpointerup=e=>{
   if(!drag||drag.id!==e.pointerId)return
   const distance=e.clientX-drag.start,book=drag.book
   release(e)
   if(Math.abs(distance)>30)show(index-Math.sign(distance))
   else if(book&&Math.abs(distance)<8){
     const pos=Number(book.dataset.pos)
     if(pos===0)link.click()
     else show(index+pos)
   }
 }
}

export function setupPoster(reduced){
 const proof=document.querySelector('.proof')
 const title=document.querySelector('#headline')
 const choices=[...document.querySelectorAll('.styles button')]
 const note=document.querySelector('.export-note')
 let visible=false,svg
 function motion(){
   if(!visible||reduced.matches||document.hidden)svg.pauseAnimations()
   else svg.unpauseAnimations()
 }
 function typeset(){
   const label=svg.querySelector('.inscription')
   label.textContent=title.value.trim()||title.placeholder
   label.setAttribute('font-size',96)
   const length=label.getComputedTextLength()
   if(length>536)label.setAttribute('font-size',96*536/length)
   note.textContent=''
 }
 function select(i){
   proof.innerHTML=artwork(i)
   svg=proof.querySelector('svg')
   choices.forEach((b,k)=>b.ariaPressed=String(k===i))
   typeset()
   motion()
   if(!reduced.matches)svg.animate([{transform:'rotateY(48deg) rotateZ(5deg)',opacity:.3},{transform:'rotateY(0) rotateZ(-4deg)',opacity:1}],{duration:530,easing:'cubic-bezier(.16,.8,.22,1)'})
 }
 choices.forEach((b,i)=>b.onclick=()=>select(i))
 title.oninput=typeset
 select(0)
 reduced.addEventListener('change',motion)
 document.addEventListener('visibilitychange',motion)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;motion()}).observe(proof)

 function file(still){
   const copy=svg.cloneNode(true)
   if(still){
     const rotations=svg.querySelector('.wheel').transform.animVal
     const angle=rotations.numberOfItems?rotations.getItem(0).angle:0
     copy.querySelector('.wheel').setAttribute('transform','rotate('+angle+')')
     copy.querySelector('animateTransform').remove()
   }
   return new Blob([new XMLSerializer().serializeToString(copy)],{type:'image/svg+xml;charset=utf-8'})
 }
 function save(blob,ext){
   const url=URL.createObjectURL(blob)
   const a=document.createElement('a')
   a.href=url
   a.download='flying-colours-poster.'+ext
   a.click()
   setTimeout(()=>URL.revokeObjectURL(url),30000)
 }
 document.querySelector('#save-motion').onclick=()=>save(file(false),'svg')
 document.querySelector('#save-still').onclick=async()=>{
   let url
   try{
     url=URL.createObjectURL(file(true))
     const image=new Image()
     image.src=url
     await image.decode()
     const canvas=document.createElement('canvas')
     canvas.width=1800
     canvas.height=2250
     canvas.getContext('2d').drawImage(image,0,0,1800,2250)
     const png=await new Promise(resolve=>canvas.toBlob(resolve))
     if(!png)throw Error()
     save(png,'png')
   }catch{note.textContent='Couldn’t save the PNG. Try the SVG version.'}
   finally{if(url)URL.revokeObjectURL(url)}
 }
}
