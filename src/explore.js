import './collections.css'

const $=s=>document.querySelector(s)
const all=s=>[...document.querySelectorAll(s)]
function selected(){
 try{
   const data=JSON.parse(localStorage.getItem('fcim-picks')||'[]')
   return new Set(Array.isArray(data)?data:[])
 }catch{return new Set()}
}
function moodboard(){
 const dialog=$('#selections')
 const open=$('.board-open')
 const pins=all('[data-pin]')
 const picks=all('[data-choice]')
 const valid=new Set(picks.map(el=>el.dataset.choice))
 const names=new Map(picks.map(el=>[el.dataset.choice,el.querySelector('strong').textContent]))
 let saved=selected()
 function refresh(){
   saved=new Set([...saved].filter(x=>valid.has(x)))
   open.querySelector('span').textContent=saved.size
   for(const btn of pins){
     const active=saved.has(btn.dataset.pin)
     btn.ariaPressed=String(active)
     btn.title=btn.ariaLabel=active?'Remove '+btn.dataset.title+' from moodboard':'Save '+btn.dataset.title+' to moodboard'
   }
   for(const item of picks)item.hidden=!saved.has(item.dataset.choice)
   $('.board-state').textContent=saved.size?saved.size+(saved.size===1?' project':' projects')+' selected.':'Bookmark projects to build a visual brief.'
   $('.board-actions').hidden=!saved.size
   $('.board-actions a').href='/quote?references='+encodeURIComponent(picks.filter(el=>!el.hidden).map(el=>el.querySelector('strong').textContent).join(', '))
 }
 function toggle(slug){
   if(saved.has(slug))saved.delete(slug)
   else if(names.has(slug))saved.add(slug)
   try{localStorage.setItem('fcim-picks',JSON.stringify([...saved]))}catch{}
   refresh()
 }
 pins.forEach(b=>b.onclick=()=>toggle(b.dataset.pin))
 picks.forEach(el=>el.querySelector('button').onclick=()=>toggle(el.dataset.choice))
 open.onclick=()=>dialog.showModal()
 dialog.querySelector('.close').onclick=()=>dialog.close()
 window.addEventListener('storage',()=>{saved=selected();refresh()})
 window.addEventListener('pageshow',e=>{if(e.persisted){saved=selected();refresh()}})
 refresh()
 $('#board-save').onclick=async e=>{
   const button=e.currentTarget
   button.disabled=true
   try{
     const visible=picks.filter(el=>!el.hidden)
     const cols=Math.min(3,visible.length)
     const canvas=document.createElement('canvas')
     canvas.width=cols*600+60;canvas.height=Math.ceil(visible.length/cols)*495+162
     const ctx=canvas.getContext('2d')
     ctx.fillStyle='#edeae3';ctx.fillRect(0,0,canvas.width,canvas.height)
     ctx.fillStyle='#181818';ctx.font='bold 44px Inter, sans-serif'
     ctx.fillText('Flying Colours  /  Moodboard',45,83,canvas.width-90)
     for(const [i,item] of visible.entries()){
       const image=item.querySelector('img')
       image.loading='eager'
       await image.decode()
       const x=45+i%cols*600,y=135+Math.floor(i/cols)*495
       ctx.fillStyle='#fff';ctx.fillRect(x,y,570,408)
       const scale=Math.min(570/image.naturalWidth,408/image.naturalHeight)
       const w=image.naturalWidth*scale,h=image.naturalHeight*scale
       ctx.drawImage(image,x+(570-w)/2,y+(408-h)/2,w,h)
       ctx.fillStyle='#181818';ctx.font='bold 26px Inter, sans-serif'
       ctx.fillText(names.get(item.dataset.choice),x,y+450,555)
     }
     const blob=await new Promise(resolve=>canvas.toBlob(resolve))
     const link=document.createElement('a')
     link.href=URL.createObjectURL(blob);link.download='FCIM-moodboard.png'
     link.click()
     setTimeout(()=>URL.revokeObjectURL(link.href),30000)
   }catch{$('.board-state').textContent='A print could not be loaded. Please retry the download.'}
   finally{button.disabled=false}
 }
}

export function explore(){
 if($('#selections'))moodboard()
 for(const hex of all('[data-hex]'))hex.onclick=async()=>{
   const colour=hex.dataset.hex
   try{await navigator.clipboard.writeText(colour);$('.colour-status').textContent='Copied '+colour}
   catch{$('.colour-status').textContent='Hex code  '+colour}
 }
 const stages=all('.steps button')
 stages.forEach((btn,i)=>btn.onclick=()=>{
   stages.forEach(b=>b.ariaPressed=String(b===btn))
   all('.process article').forEach((el,k)=>el.hidden=k!==i)
 })
 const buttons=all('[data-mix]')
 for(const b of buttons)b.onclick=()=>{
   b.ariaPressed=String(b.ariaPressed!=='true')
   const on=buttons.filter(el=>el.ariaPressed==='true')
   const sheets=all('.mix-stock div')
   buttons.forEach((el,i)=>{
     sheets[i].classList.toggle('added',on.includes(el))
     sheets[i].classList.toggle('left-out',on.length&&!on.includes(el))
   })
   const go=$('.mix a')
   go.href=on.length?'/quote?mix='+on.map(el=>el.dataset.mix).join(','):'/quote'
   go.firstChild.textContent=on.length?'Get a quote for '+on.length+(on.length===1?' service ':' services '):'Start a brief '
 }
 if($('.brief-grid')){
   const form=$('#enquiry'),params=new URLSearchParams(location.search)
   const ids=(params.get('mix')||'').split(',').filter(i=>/^[0-5]$/.test(i))
   const services=[...new Set(ids)].map(i=>form.elements.service.options[Number(i)+1].value)
   const refs=params.get('references')?.slice(0,620)
   if(services.length||refs){
     form.elements.service.value=services.length===1?services[0]:'Other'
     const message=refs?'I like these projects from your portfolio — '+refs+'. ':'Please quote for '+services.join(', ')+'. '
     if(!form.elements.message.value)form.elements.message.value=message
     form.dispatchEvent(new Event('input'))
   }
 }
 const choices=all('.job-choices button')
 function choose(button){
   choices.forEach(b=>b.ariaPressed=String(b===button))
   const jobs=all('[data-team]')
   for(const el of jobs)el.hidden=button!==choices[0]&&el.dataset.team!==button.textContent
   $('#jobs').textContent='Open roles ('+jobs.filter(el=>!el.hidden).length+')'
 }
 choices.forEach(btn=>btn.onclick=()=>choose(btn))
 if($('.badge-link'))$('.badge-link').onclick=()=>choose(choices[0])
 const copy=$('.copy-address')
 if(copy)copy.onclick=async()=>{
   const text=all('.contact p,.contact>div').slice(0,4).map(el=>el.textContent.trim()).join('\n')
   try{await navigator.clipboard.writeText(text);copy.textContent='Contact details copied'}
   catch{const range=document.createRange();range.selectNodeContents($('.contact'));window.getSelection().removeAllRanges();window.getSelection().addRange(range);copy.textContent='Details selected for copying'}
 }
}
