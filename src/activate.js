import {press,reader} from './press.js'
import {coast} from './coast.js'

const $=s=>document.querySelector(s)
const all=s=>Array.from(document.querySelectorAll(s))
function choice(buttons,handle){
 for(const [i,b] of buttons.entries()){
   b.onclick=()=>{
     buttons.forEach(other=>other.ariaPressed=String(b===other))
     handle(i,b)
   }
 }
}
function draft(){
 const dialog=$('.draft-panel')
 if(!dialog)return
 const form=$('form')
 const preview=dialog.querySelector('pre')
 $('.check-draft').onclick=()=>{
   const data=new FormData(form)
   const lines=Array.from(form.querySelectorAll('label')).map(label=>{
     const value=String(data.get(label.control.name)||'').trim()
     return value?label.firstChild.textContent.replace(' *','')+'\n'+value:''
   }).filter(Boolean)
   preview.textContent=lines.join('\n\n')||'Fill in a few fields to preview your draft.'
   $('.save-draft').disabled=!lines.length
   dialog.showModal()
 }
 $('.save-draft').onclick=()=>{
   const a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob([preview.textContent],{type:'text/plain;charset=utf-8'}))
   a.download='fcim-'+form.id+'.txt'
   a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 for(const button of dialog.querySelectorAll('.close,.edit-draft'))button.onclick=()=>dialog.close()
 choice(all('.topics button'),(_,b)=>{
   form.elements.subject.value=b.textContent
   form.elements.message.focus({preventScroll:true})
 })
 if(form.id==='application'){
   const tips=[
     'Show how you directed a campaign from the first sketches to the final artwork.',
     'Take us through one product decision, the prototype and what changed after testing.',
     'Include a live build or code sample and explain a performance or accessibility decision.',
     'Share your reel with timecodes for the shots you animated.',
     'Describe a production you scheduled, the crew you brought together and the outcome.',
     'Connect an audience insight to one creative decision and explain how you measured it.',
     'Tell us which part of your project you would like to do more of.'
   ]
   const advise=()=>{
     const tip=tips[form.elements.role.selectedIndex-1]
     $('.role-brief p').textContent=tip||'Choose a role to see what to include in your application.'
   }
   form.elements.role.addEventListener('change',advise)
   for(const apply of all('[data-role]'))apply.addEventListener('click',advise)
   advise()
 }
}
export function activate(reduced){
 coast(reduced)
 press(reduced)
 reader(reduced)
 draft()
 choice(all('.daylight button'),i=>$('.origin').dataset.light=i)
 choice(all('.quote-filters button'),(i,b)=>{
   const category=['Branding','Digital','Campaigns','Digital','Branding','Digital']
   all('.reviews figure').forEach((f,j)=>f.hidden=i>0&&category[j]!==b.textContent)
 })
 for(const button of all('.values button')){
   button.onclick=()=>{
     const description=button.nextElementSibling
     description.hidden=!description.hidden
     button.ariaExpanded=String(!description.hidden)
   }
 }
 const clientSearch=$('#find-client')
 if(clientSearch){
   const brands=all('.brand-tile')
   for(const brand of brands)brand.onclick=()=>brand.ariaPressed=String(brand.ariaPressed!=='true')
   clientSearch.oninput=()=>{
     let count=0
     for(const brand of brands){
       brand.hidden=!brand.textContent.toLowerCase().includes(clientSearch.value.trim().toLowerCase())
       if(!brand.hidden)count++
     }
     $('.client-total').textContent=count?count+' client'+(count===1?'':'s')+' · Select a logo to reveal its name':'No matches. Try a different name.'
   }
 }
 if($('.read-mode'))$('.read-mode').onclick=e=>{
   const enlarged=$('.policy').classList.toggle('large-type')
   e.target.ariaPressed=String(enlarged)
   e.target.textContent=enlarged?'Standard text −':'Larger text +'
 }
 for(const details of all('.service-sheet details')){
   const choices=[...details.querySelectorAll('.pick-service')]
   const go=details.querySelector('a.btn')
   const url=new URL(go.href)
   for(const b of choices)b.onclick=()=>{
     b.ariaPressed=String(b.ariaPressed!=='true')
     const chosen=choices.filter(el=>el.ariaPressed==='true')
     if(chosen.length)url.searchParams.set('deliverables',chosen.map(el=>el.textContent).join(', '))
     else url.searchParams.delete('deliverables')
     go.href=url.href
     go.firstChild.textContent=chosen.length?'Quote for '+chosen.length+' item'+(chosen.length>1?'s ':' '):'Request a quote '
   }
 }
 const deliverables=new URLSearchParams(location.search).get('deliverables')
 if($('.brief-grid')&&deliverables&&!$('#enquiry').elements.message.value){
   $('#enquiry').elements.message.value='Please include '+deliverables.slice(0,450)+'.'
 }
}
