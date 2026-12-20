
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
