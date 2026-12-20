// All effects share the system preference and the visitor's pause setting.
const system=matchMedia('(prefers-reduced-motion: reduce)')
export const reduced=new EventTarget()
let paused=false
try{paused=localStorage.getItem('fcim-pause')==='yes'}catch{}
function update(){
 reduced.matches=system.matches||paused
 document.documentElement.classList.toggle('still',reduced.matches)
 for(const button of document.querySelectorAll('.motion-switch')){
   button.hidden=system.matches
   button.ariaLabel=button.title=paused?'Resume animations':'Pause animations'
 }
 reduced.dispatchEvent(new Event('change'))
}
for(const button of document.querySelectorAll('.motion-switch')){
 button.onclick=()=>{
   paused=!paused
   try{localStorage.setItem('fcim-pause',paused?'yes':'no')}catch{}
   update()
 }
}
system.addEventListener('change',update)
update()

const selector='.card, .copy, .reviews figure, .logos img, .role, .values>div, .print-grid article, .project-meta, .next-work, .story, .block>.between, details, .contact, .foot-grid>div, footer h2, .maker, .featured, .stats, .rack-controls'
const counter=new Intl.NumberFormat('en-US')
function count(box){
 for(const el of box.querySelectorAll('dd')){
   const node=el.firstChild, original=node.data
   const value=Number(original.replaceAll(',',''))
   const begin=performance.now()
   function draw(t){
     const progress=Math.max(0,(t-begin)/1300)
     if(progress>=1||reduced.matches){node.data=original;return}
     node.data=counter.format(Math.round(value*(1-(1-progress)**4)))
     requestAnimationFrame(draw)
   }
   requestAnimationFrame(draw)
 }
}
const seen=new IntersectionObserver(entries=>{
 let delay=0
 for(const {target,isIntersecting} of entries){
   if(!isIntersecting)continue
   seen.unobserve(target)
   if(reduced.matches)continue
   if(target.matches('.stats'))count(target)
   if(target.closest('.logos'))delay=Math.min(delay,300)
   target.style.setProperty('--stagger',delay+'ms')
   target.classList.add('arrive')
   delay=Math.min(delay+52,320)
 }
},{threshold:0,rootMargin:'0px 0px -4%'})
document.querySelectorAll(selector).forEach(n=>seen.observe(n))

// Point the 3D emblem toward the cursor. The outer SVG and inner artwork
// rotate independently, so keyboard and touch users still see the artwork.
const symbol=document.querySelector('.intro .emblem')
if(symbol&&matchMedia('(pointer:fine)').matches){
 document.addEventListener('pointermove',e=>{
   if(reduced.matches||scrollY>innerHeight)return
   symbol.style.transform='perspective(660px) rotateY('+((e.clientX/innerWidth-.5)*57)+'deg) rotateX('+((.5-e.clientY/innerHeight)*42)+'deg)'
 })
}
// Keep decorative motion dormant off screen or while a dialog is open.
const inView=new IntersectionObserver(entries=>{
 for(const entry of entries)entry.target.classList.toggle('dormant',!entry.isIntersecting)
})
document.querySelectorAll('.stage, .hero-base, .pitch, .intro, .motion-switch, .ticker').forEach(el=>inView.observe(el))
const product=document.querySelector('.product')
if(product){
 for(const button of document.querySelectorAll('[data-finish]')){
   button.addEventListener('click',()=>{
     if(reduced.matches)return
     product.animate([{scale:1},{scale:.92,rotate:'-4deg',offset:.32},{scale:1.035,rotate:'1deg',offset:.72},{scale:1,rotate:'0deg'}],{duration:510,easing:'ease-out'})
     document.querySelectorAll('.rays path').forEach((ray,i)=>{
       ray.animate([{transform:'scale(.05)'},{transform:'scale(1.18)'},{transform:'scale(1)'}],{duration:450,delay:i*55})
     })
   })
 }
}
