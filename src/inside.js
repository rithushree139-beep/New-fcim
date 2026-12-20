export function inside(reduced){
 const $=s=>document.querySelector(s)
 const all=s=>Array.from(document.querySelectorAll(s))
 const tilt=$('[data-tilt]')
 if(tilt){
   let frame
   const zone=$('.scene')
   zone.onpointermove=e=>{
     if(reduced.matches||e.pointerType!=='mouse')return
     cancelAnimationFrame(frame)
     frame=requestAnimationFrame(()=>{
       const r=zone.getBoundingClientRect()
       tilt.style.setProperty('--y',((e.clientX-r.left)/r.width-.5)*23+'deg')
       tilt.style.setProperty('--x',(.5-(e.clientY-r.top)/r.height)*17+'deg')
     })
   }
   zone.onpointerleave=()=>{
     cancelAnimationFrame(frame)
     tilt.style.removeProperty('--x')
     tilt.style.removeProperty('--y')
   }
   reduced.addEventListener('change',zone.onpointerleave)
 }
 const toggle=$('.layout-choice')
 if(toggle)toggle.onclick=()=>{
   const list=$('.archive').classList.toggle('rows')
   toggle.textContent=list?'Grid view':'List view'
   toggle.ariaPressed=String(list)
 }
 const flip=$('.flip')
 if(flip)$('.identity').onclick=flip.onclick=()=>{
   const turned=$('.identity').classList.toggle('flipped')
   flip.ariaPressed=String(turned)
 }
 for(const link of all('.colour-book a')){
   link.onclick=()=>{
     const panel=$(link.hash)
     panel.open=true
     panel.querySelector('summary').focus({preventScroll:true})
   }
 }
 const quotes=all('.voices article')
 const jobs=all('.role')
 if(quotes.length||jobs.length){
   const count=quotes.length||jobs.length
   let active=0
   function turn(step){
     active=(active+step+count)%count
     if(quotes.length){
       for(const [i,q] of quotes.entries()){
         q.dataset.layer=(i-active+count)%count
         q.ariaHidden=String(i!==active)
       }
     }else{
       const label=$('.pass-job')
       label.textContent=jobs[active].querySelector('h3').textContent
       $('.badge-link').href='#role-'+active
       if(!reduced.matches) $('.pass').animate([{rotate:'0deg'},{rotate:(step*10)+'deg'},{rotate:(step*-4)+'deg'},{rotate:'0deg'}],{duration:710,easing:'ease-in-out'})
     }
   }
   for(const control of all('[data-step]'))control.onclick=()=>turn(Number(control.dataset.step))
   const deck=$('.voices')||$('.hanging')
   let start
   deck.onpointerdown=e=>{
     if(!e.isPrimary||e.button!==0)return
     start=e.clientX
     deck.setPointerCapture(e.pointerId)
   }
   deck.onpointerup=e=>{
     if(!deck.hasPointerCapture(e.pointerId))return
     turn(e.clientX-start>24?-1:1)
   }
 }
 const clock=$('[data-clock]')
 if(clock){
   const time=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit'})
   function display(){clock.textContent=time.format(new Date())+' IST'}
   display()
   setInterval(display,15000)
 }
 const brief=$('.slip')
 if(brief){
   const form=$('#enquiry')
   const required=Array.from(form.querySelectorAll('[required]'))
   const fields=all('[data-copy]')
   function sync(){
     const done=required.filter(el=>el.value.trim()&&el.validity.valid).length
     $('.meter').style.setProperty('--progress',100*done/required.length+'%')
     $('.completion').textContent=done+' of '+required.length+' required fields complete'
     for(const target of fields){
       const value=form.elements[target.dataset.copy].value.trim()||'—'
       if(target.textContent!==value){
         target.textContent=value
         if(!reduced.matches)target.animate([{translate:'0 5px',opacity:.65},{translate:'0',opacity:1}],{duration:200})
       }
     }
   }
   sync()
   form.addEventListener('input',sync)
   window.addEventListener('pageshow',sync)
 }
 const policy=$('.policy')
 if(policy){
   const links=all('.policy aside a')
   const sections=all('.policy .copy')
   function update(){
     const index=Math.max(0,sections.findLastIndex(el=>el.getBoundingClientRect().top<innerHeight*.45))
     links.forEach((el,i)=>el.classList.toggle('current',i===index))
   }
   update()
   window.addEventListener('scroll',update,{passive:true})
 }
}
