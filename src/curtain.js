// Only regular same-origin page visits use the curtain. Keep PDFs, hash links,
// downloads, the quick quote and modified clicks on their native paths.
export function curtain(reduced){
 const root=document.documentElement
 const panel=document.querySelector('.curtain')
 let timer,restore
 function reset(){
   clearTimeout(timer)
   clearTimeout(restore)
   root.classList.remove('departing','entering')
 }
 function arrive(){
   if(!root.classList.contains('entering'))return
   restore=setTimeout(reset,650)
 }
 arrive()
 window.addEventListener('pageshow',e=>{
   if(!e.persisted)return
   reset()
   if(!reduced.matches){
     root.classList.add('entering')
     arrive()
   }
 })
 document.addEventListener('click',event=>{
   const a=event.target.closest?.('a[href]')
   if(!a||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey||a.hasAttribute('download')||a.target||reduced.matches)return
   const url=new URL(a.href)
   if(url.origin!==location.origin||url.pathname.includes('.')||url.pathname===location.pathname&&url.search===location.search)return
   if(root.classList.contains('departing')){event.preventDefault();return}
   // Check session storage before intercepting. It carries the curtain across
   // a full HTML load, without taking over the browser history stack.
   try{sessionStorage.setItem('fcim-next',url.pathname+url.search)}catch{return}
   event.preventDefault()
   reset()
   document.querySelector('dialog[open]')?.close()
   root.classList.add('departing')
   timer=setTimeout(()=>{
     location.assign(url.href)
     restore=setTimeout(reset,4500)
   },400)
 })
 panel.addEventListener('animationend',e=>{
   if(e.animationName==='curtain-up'&&e.target===panel)root.classList.remove('entering')
 })
}
