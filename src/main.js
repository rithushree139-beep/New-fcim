import {explore} from './explore.js'
import {curtain} from './curtain.js'
import {inside} from './inside.js'
import "./inside.css"
import {reduced} from './motion.js'
import {setupPoster} from "./poster.js"
import {startShelf} from './playground.js'
import {gallery} from './gallery.js'
import {flyIn} from './entrance.js'
import {controls} from './controls.js'
const $=s=>document.querySelector(s)
const all=s=>[...document.querySelectorAll(s)]
if($('#play')){startShelf(reduced);setupPoster(reduced)}
gallery(reduced)
const menu=$('#menu')
function toggleMenu(open){
  $('#navigation').hidden=!open
  menu.setAttribute('aria-expanded',open)
  menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')
}
menu.onclick=()=>toggleMenu($('#navigation').hidden)
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!$('#navigation').hidden){toggleMenu(false);menu.focus()}
})
matchMedia('(min-width:1051px)').onchange=()=>toggleMenu(false)

if($('#play')){
 const brand=$('.logo')
 flyIn(brand.querySelector('img'),reduced)
 brand.addEventListener('click',event=>{
   if(reduced.matches||window.scrollY>2||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
   event.preventDefault()
   if(!$('.entrance'))flyIn(brand.querySelector('img'),reduced)
 })
 const dialog=$('#reel'),video=$('video')
 $('#play').onclick=()=>{
   dialog.showModal()
   video.play().catch(()=>{})
 }
 $('#reel .close').onclick=()=>dialog.close()
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
 dialog.onclose=()=>{video.pause();video.currentTime=0}
 const pause=$('#pause'),ticker=$('.ticker')
 const copy=ticker.firstElementChild.cloneNode(true)
 copy.ariaHidden='true'
 ticker.append(copy)
 function motion(stop){
   ticker.classList.toggle('paused',stop)
   pause.textContent=stop?'Play':'Pause'
 }
 motion(reduced.matches)
 reduced.addEventListener('change',()=>motion(reduced.matches))
 pause.onclick=()=>motion(!ticker.classList.contains('paused'))

 let viewer
 const stage=$('.stage'),poster=$('#poster')
 const swatches=all('[data-finish]')
 const selected=()=>swatches.find(b=>b.ariaPressed==='true')
 const color=()=>selected().style.getPropertyValue('--swatch')
 for(const b of swatches)b.onclick=()=>{
   swatches.forEach(s=>s.ariaPressed=String(s===b))
   poster.srcset='/'+b.dataset.finish+'-sm.webp 800w, /'+b.dataset.finish+'.webp 1650w'
   poster.src='/'+b.dataset.finish+'.webp'
   poster.alt='Chrome FCIM megaphone with a '+b.ariaLabel.toLowerCase()+' horn'
   stage.style.setProperty('--horn',color())
   $('.hero').style.setProperty('--accent',color())
   viewer?.color(color())
 }
 viewer=controls($('.product'),color,reduced)
 poster.onerror=()=>{poster.removeAttribute('srcset');$('.product').dispatchEvent(new Event('pointerenter'))}
 if(poster.complete&&!poster.naturalWidth)poster.onerror()
 window.addEventListener('pagehide',e=>{if(!e.persisted)viewer?.dispose()})
}

if($('#find')){
 const input=$('#find'),filters=all('.categories button')
 const params=new URLSearchParams(location.search)
 input.value=params.get('q')||''
 let category=filters.find(b=>b.textContent===params.get('type'))?.textContent||'All'
 function filter(){
   const q=input.value.trim().toLowerCase()
   let n=0
   for(const card of all('.card')){
     card.hidden=!(category==='All'||category===card.dataset.type)||!card.textContent.toLowerCase().includes(q)
     if(!card.hidden)n++
   }
   filters.forEach(b=>b.ariaPressed=String(b.textContent===category))
   $('#count').textContent=n?n+' project'+(n===1?'':'s'):'No matches. Try another search or category.'
   const url=new URL(location.href)
   if(q)url.searchParams.set('q',input.value);else url.searchParams.delete('q')
   if(category==='All')url.searchParams.delete('type');else url.searchParams.set('type',category)
   history.replaceState(null,'',url)
 }
 filters.forEach(b=>b.onclick=()=>{category=b.textContent;filter()})
 input.oninput=filter
 filter()
}
const form=$('form')
if(form){
 const isApplication=form.id==='application',isQuote=form.id==='enquiry'
 const db=import.meta.env.VITE_SUPABASE_URL,key=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
 const status=$('.status'),submit=form.querySelector('button')
 if(isApplication){
   all('[data-role]').forEach(link=>link.onclick=()=>{form.elements.role.value=link.dataset.role})
   if(!db||!key){
     submit.firstChild.textContent='Open application email '
     $('.note').textContent='* Required fields. Review the application and send it to info@fcim.in from your email app.'
   }
 }
 if(isQuote){
   const params=new URLSearchParams(location.search)
   form.elements.service.value=params.get('service')||''
   const project=params.get('project')
   if(project&&!form.elements.message.value)form.elements.message.value='I’m interested in a project like '+project.slice(0,100)+'. '
 }
 form.onsubmit=async e=>{
   e.preventDefault()
   const data=Object.fromEntries(new FormData(form))
   if(data.website)return
   for(const field of form.elements){
     if(field.required&&!field.value.trim()){
       field.value='';field.reportValidity();return
     }
   }
   const text=all('form label').map(label=>{
     const value=data[label.control.name].trim()
     return value?label.firstChild.textContent.replace(' *','')+': '+value:''
   }).filter(Boolean).join('\n')
   const subject=isApplication?'Application for '+data.role:data.subject
   const draft='mailto:info@fcim.in?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(text)
   if(isQuote){
     const href='https://wa.me/919846893091?text='+encodeURIComponent('Hello Flying Colours, I would like a quote.\n\n'+text)
     window.open(href,'_blank','noopener')
     status.innerHTML='<a target="_blank" rel="noopener">Review your WhatsApp draft ↗</a>'
     status.firstChild.href=href
   }else if(isApplication&&db&&key){
     submit.disabled=true
     status.textContent='Sending…'
     delete data.website
     try{
       const result=await fetch(new URL('/rest/v1/job_applications',db),{method:'POST',headers:{apikey:key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(data)})
       if(!result.ok)throw Error()
       form.reset()
       status.textContent='Thank you. Your application has been received.'
     }catch{
       status.innerHTML='We couldn’t save your application. <a>Send it by email instead ↗</a>'
       status.firstElementChild.href=draft
     }finally{submit.disabled=false}
   }else{
     status.textContent='Send the draft from your email app. You can also reach us at info@fcim.in.'
     location.href=draft
   }
 }
}

const slideControls=$('.slide-controls')
if(slideControls){
 const slides=all('.feedback figure'), selectors=all('[data-slide]')
 let index=0
 function show(next){
   index=(next+slides.length)%slides.length
   slides.forEach((slide,i)=>{
     slide.hidden=index!==i
     selectors[i].setAttribute('aria-pressed',index===i)
   })
 }
 for(const button of all('[data-move]'))button.onclick=()=>show(index+Number(button.dataset.move))
 selectors.forEach((button,i)=>button.onclick=()=>show(i))
 slideControls.addEventListener('keydown',e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
     e.preventDefault()
     show(index+(e.key==='ArrowLeft'?-1:1))
     selectors[index].focus()
   }
 })
}

if($('#work')){
 const cards=all('#work .card'),buttons=all('#work .categories button')
 const more=$('.more-work')
 buttons.forEach((button,i)=>button.onclick=()=>{
   buttons.forEach(b=>b.setAttribute('aria-pressed',b===button))
   const type=button.textContent
   let count=0
   for(const card of cards){
     const matches=i===0||card.dataset.type===type
     if(matches)count++
     card.hidden=!matches||count>3
   }
   more.href=i?'/work?type='+encodeURIComponent(type):'/work'
   more.textContent=i?'Browse '+type+' →':'Explore all '+count+' projects →'
 })
}

const reader=$('#reader')
if(reader){
 const frame=reader.querySelector('iframe')
 for(const button of all('.preview-print')){
   button.onclick=()=>{
     const source=button.previousElementSibling
     $('#doc-name').textContent=source.querySelector('h3').textContent.trim()
     reader.querySelector('a').href=source.href
     frame.src=source.href
     reader.showModal()
   }
 }
 reader.querySelector('.close').onclick=()=>reader.close()
 reader.addEventListener('close',()=>frame.removeAttribute('src'))
}

const quickQuote=$('#quick-quote')
if(quickQuote){
 const openers=all('header a[href="/quote"],footer a[href="/quote"]')
 for(const link of openers){
   link.setAttribute('aria-haspopup','dialog')
   link.onclick=event=>{
     if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
     event.preventDefault()
     if(!$('#navigation').hidden){toggleMenu(false);menu.focus()}
     quickQuote.showModal()
     quickQuote.scrollTop=0
     quickQuote.querySelector('.close').focus()
   }
 }
 quickQuote.querySelector('.close').onclick=()=>quickQuote.close()
 quickQuote.addEventListener('click',e=>{
   const r=quickQuote.getBoundingClientRect()
   if(e.target===quickQuote&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))quickQuote.close()
 })
}

curtain(reduced)
if(document.querySelector('.inner')){inside(reduced);explore()}
