import {artwork,papers,styles} from './atelier.js'
import './studio.css'

export function setupPoster(reduced){
 const $=s=>document.querySelector(s)
 const all=s=>[...document.querySelectorAll(s)]
 const proof=$('.proof'),title=$('#headline'),type=$('#typeface'),speed=$('#speed')
 const note=$('.export-note'),bench=$('.bench'),pack=$('.carton')
 const sets=[...papers]
 const imported=new URLSearchParams(location.search).get('inks')
 if(imported&&/^[a-f0-9]{30}$/i.test(imported)){
   const [bg,fg,a,b,c]=imported.match(/.{6}/g).map(t=>'#'+t)
   sets.push(['Project',bg,fg,a,b,c])
   const button=document.createElement('button')
   button.ariaLabel=button.title='Project palette'
   button.style.cssText='--paper:'+bg+';--ink1:'+a+';--ink2:'+c
   $('.inkset').append(button)
 }
 let visible=false,svg,style=0,palette=sets.length>papers.length?sets.length-1:0
 let box=false,angle=-32,pitch=-12,drag=null
 const strokes=[]
 const rates=[0,.5,1,2,4]
 const fonts=['Arial, sans-serif','Georgia, serif','monospace']
 const choices=all('.styles button'),inks=all('.inkset button')
 function motion(){
   if(!visible||reduced.matches||document.hidden)svg.pauseAnimations()
   else svg.unpauseAnimations()
 }
 function typeset(){
   const label=svg.querySelector('.inscription')
   const text=title.value.trim()||title.placeholder
   label.textContent=text
   label.setAttribute('font-family',fonts[type.selectedIndex])
   label.setAttribute('font-style',type.selectedIndex===1?'italic':'normal')
   label.setAttribute('font-size',96)
   const length=label.getComputedTextLength()
   if(length>528)label.setAttribute('font-size',96*528/length)
   for(const el of all('.fold b,.reverse strong'))el.textContent=text
   note.textContent=''
 }
 function paint(){
   const marks=svg.querySelector('.marks')
   marks.innerHTML=strokes.map((points,i)=>`<g><path id="trace${i}" d="M${points.join(' L')}l.01 0"/>`+
     Array.from({length:7},(_,k)=>`<use href="#trace${i}" transform="rotate(${45*(k+1)})"/>`).join('')+'</g>').join('')
   $('#undo').disabled=$('#clear-ink').disabled=!strokes.length
 }
 function render(animate=true){
   const rate=rates[speed.value]
   const paper=sets[palette]
   const [,bg,fg,accent]=paper
   proof.innerHTML=artwork(style,paper,rate)
   svg=proof.querySelector('svg')
   pack.style.setProperty('--bg-stock',bg)
   pack.style.setProperty('--ink-stock',fg)
   bench.style.setProperty('--aura',accent)
   $('.desk output').textContent=rate?rate+'×':'Still'
   $('#save-motion').firstChild.textContent=rate?'Save animated SVG ':'Save SVG '
   choices.forEach((b,k)=>b.ariaPressed=String(k===style))
   inks.forEach((b,k)=>b.ariaPressed=String(k===palette))
   typeset()
   paint()
   motion()
   if(!reduced.matches&&animate){
     if(box){angle=-32;pitch=-12;turn()}
     else proof.animate([{transform:'rotateY(-36deg)',opacity:.42},{transform:'rotateY(0)',opacity:1}],{duration:430,easing:'ease-out'})
   }
 }
 function turn(){
   pack.style.setProperty('--turn',angle+'deg')
   pack.style.setProperty('--lean',pitch+'deg')
 }
 function format(value){
   box=value==='box'
   bench.classList.toggle('boxed',box)
   for(const btn of all('[data-format]'))btn.ariaPressed=String(value===btn.dataset.format)
   $('.ink-tools').hidden=box
   $('.rotate-pack').hidden=!box
   $('#gesture').textContent=box?'Drag to spin the packaging.':'Draw on the print for a mirrored pattern.'
   angle=-32;pitch=-12;turn()
 }
 for(const button of all('[data-format]'))button.onclick=()=>format(button.dataset.format)
 for(const button of all('[data-rotate]'))button.onclick=()=>{angle+=Number(button.dataset.rotate);turn()}
 function trace(e){
   const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())
   const x=Math.round(p.x-300),y=Math.round(p.y-428)
   if(Math.hypot(x,y)>249)return
   const points=strokes.at(-1)
   if(points.length>400||Math.hypot(drag.x-x,drag.y-y)<3)return
   points.push(x+' '+y)
   drag.x=x;drag.y=y
   if(points.length===1)paint()
   else svg.querySelector('.marks g:last-child path').setAttribute('d','M'+points.join(' L'))
 }
 const surface=$('.surface')
 surface.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return
   if(!box){
     if(!proof.contains(e.target))return
     const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())
     if(Math.hypot(p.x-300,p.y-428)>249)return
     if(strokes.length===25)strokes.shift()
     strokes.push([])
   }
   surface.setPointerCapture(e.pointerId)
   pack.classList.add('drawing')
   drag={id:e.pointerId,cx:e.clientX,cy:e.clientY,angle,pitch}
   if(!box)trace(e)
 }
 surface.onpointermove=e=>{
   if(!drag||e.pointerId!==drag.id)return
   if(!box)return trace(e)
   angle=drag.angle+360*(e.clientX-drag.cx)/surface.clientWidth
   pitch=Math.max(-55,Math.min(55,drag.pitch-(e.clientY-drag.cy)*.46))
   turn()
 }
 surface.onlostpointercapture=()=>{drag=null;pack.classList.remove('drawing')}
 $('#undo').onclick=()=>{strokes.pop();paint()}
 $('#clear-ink').onclick=()=>{strokes.length=0;paint()}
 choices.forEach((b,i)=>b.onclick=()=>{style=i;render()})
 inks.forEach((b,i)=>b.onclick=()=>{palette=i;render()})
 title.oninput=typeset
 type.onchange=typeset
 speed.oninput=()=>render(false)
 $('#shuffle').onclick=()=>{
   style=(style+1+Math.floor(Math.random()*(styles.length-1)))%styles.length
   palette=(palette+1+Math.floor(Math.random()*(sets.length-1)))%sets.length
   type.selectedIndex=Math.floor(Math.random()*3)
   render()
 }
 $('#reset-design').onclick=()=>{
   palette=style=type.selectedIndex=strokes.length=0
   speed.value=2
   title.value=title.defaultValue
   format('poster')
   render()
 }
 render(false)
 reduced.addEventListener('change',motion)
 document.addEventListener('visibilitychange',motion)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;motion()}).observe(proof)

 function file(still){
   const copy=svg.cloneNode(true)
   if(still&&copy.querySelector('animateTransform')){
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
