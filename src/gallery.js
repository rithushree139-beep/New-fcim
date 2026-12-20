// The image link is still a normal full-resolution link without JavaScript.
export function gallery(reduced) {
 const dialog=document.querySelector('#art-view')
 if(dialog){
   const full=document.querySelector('.full')
   const viewport=dialog.querySelector('.magnifier')
   const button=dialog.querySelector('[data-zoom]')
   const image=viewport.querySelector('img')
   full.onclick=e=>{
     if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
     e.preventDefault()
     image.src=full.href
     dialog.showModal()
   }
   function zoom(event){
     const rect=viewport.getBoundingClientRect()
     const on=viewport.classList.toggle('zoom')
     const pointed=event?.target===image
     const x=pointed?(event.clientX-rect.left)/rect.width:.5
     const y=pointed?(event.clientY-rect.top)/rect.height:.5
     button.textContent=on?'Fit image':'Zoom in'
     button.setAttribute('aria-pressed',on)
     viewport.scrollTo((viewport.scrollWidth-rect.width)*x,(viewport.scrollHeight-rect.height)*y)
   }
   viewport.onclick=zoom
   button.onclick=zoom
   dialog.querySelector('.close').onclick=()=>dialog.close()
   dialog.onclose=()=>{if(viewport.classList.contains('zoom'))zoom()}
 }
 if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return
 for(const frame of document.querySelectorAll('.mount')){
   let raf
   function reset(){
     cancelAnimationFrame(raf)
     frame.style.removeProperty('--yaw')
     frame.style.removeProperty('--pitch')
   }
   frame.onpointermove=e=>{
     if(reduced.matches||e.pointerType!=='mouse')return
     cancelAnimationFrame(raf)
     raf=requestAnimationFrame(()=>{
       const box=frame.getBoundingClientRect()
       frame.style.setProperty('--yaw',((e.clientX-box.left)/box.width-.5)*13+'deg')
       frame.style.setProperty('--pitch',(.5-(e.clientY-box.top)/box.height)*13+'deg')
     })
   }
   frame.onpointerleave=reset
 }
}
