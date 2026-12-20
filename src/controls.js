// Capture the first gesture while the WebGL module and lighting load.
export function controls(host,color,reduced){
 const stage=host.parentElement,hint=document.querySelector('.drag')
 const reset=hint.querySelector('button'),dragHint=hint.querySelector('span')
 let yaw=0,tilt=0,target=0,roll=0,drag=null,frame,visible=true,prev=0,started=false,viewer,disposed=false
 const controller=new AbortController()
 const listen=(event,fn)=>host.addEventListener(event,fn,{signal:controller.signal})
 function request(){
   if(!frame&&visible&&viewer&&!disposed)frame=requestAnimationFrame(draw)
 }
 function draw(now){
   frame=0
   if(!visible||disposed)return
   const dt=Math.min(.1,(now-prev)/1000)
   prev=now
   const k=reduced.matches?1:1-Math.exp(-dt*13)
   yaw+=(target-yaw)*k
   tilt+=(roll-tilt)*k
   host.setAttribute('aria-valuenow',(Math.round(yaw*180/Math.PI)%360+360)%360)
   const fade=Math.max(0,1-2.5*Math.abs(Math.atan2(Math.sin(yaw),Math.cos(yaw))))
   stage.style.setProperty('--rays',fade)
   const rotated=Math.abs(Math.atan2(Math.sin(yaw),Math.cos(yaw)))>.08
   if(!rotated&&document.activeElement===reset)host.focus({preventScroll:true})
   reset.hidden=!rotated
   dragHint.hidden=rotated
   viewer.draw(yaw,tilt)
   stage.classList.add('ready')
   if(Math.abs(yaw-target)+Math.abs(tilt-roll)>.0005)request()
 }
 const resize=new ResizeObserver(request)
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;request()})
 function dispose(){
   if(disposed)return
   disposed=true
   cancelAnimationFrame(frame)
   controller.abort()
   observer.disconnect()
   resize.disconnect()
   stage.classList.remove('ready')
   stage.style.removeProperty('--rays')
   hint.hidden=true
   for(const attr of ['tabindex','role','aria-label','aria-valuemin','aria-valuemax','aria-valuenow'])host.removeAttribute(attr)
   viewer?.dispose()
 }
 async function enhance(){
   if(started)return
   started=true
   try{
     const [{mount}]=await Promise.all([import('./viewer.js'),document.fonts.load('900 32px Inter')])
     if(disposed)return
     viewer=mount(host,color())
     viewer.canvas.addEventListener('webglcontextlost',dispose,{once:true})
     resize.observe(host)
     observer.observe(host)
     request()
   }catch{dispose()}
 }
 if(!window.WebGL2RenderingContext)return
 hint.hidden=false
 host.tabIndex=0
 host.setAttribute('role','slider')
 host.setAttribute('aria-label','Rotate megaphone. Use arrow keys to turn or Home to reset.')
 host.setAttribute('aria-valuemin',0)
 host.setAttribute('aria-valuemax',359)
 host.setAttribute('aria-valuenow',0)
 listen('pointerenter',enhance)
 listen('focus',enhance)
 listen('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0)return
   enhance()
   host.setPointerCapture(e.pointerId)
   drag={x:e.clientX,y:e.clientY,yaw:target,tilt}
 })
 listen('pointermove',e=>{
   if(!e.isPrimary)return
   const w=host.clientWidth
   if(drag){
     target=drag.yaw+(e.clientX-drag.x)*6/w
     roll=Math.max(-.38,Math.min(.38,drag.tilt-(e.clientY-drag.y)*1.4/w))
   }else if(!reduced.matches&&e.pointerType==='mouse'){
     roll=(.5-e.offsetY/w)*.12
   }
   request()
 })
 listen('lostpointercapture',()=>{drag=null;roll=0;request()})
 listen('pointerleave',()=>{if(!drag){roll=0;request()}})
 function restore(){
   roll=0
   target=Math.round(yaw/(Math.PI*2))*Math.PI*2
   request()
 }
 reset.addEventListener('click',restore,{signal:controller.signal})
 listen('dblclick',restore)
 listen('keydown',e=>{
   const direction={ArrowLeft:-1,ArrowRight:1,ArrowUp:1,ArrowDown:-1}[e.key]
   if(direction)target+=direction*Math.PI/12
   else if(e.key==='Home')restore()
   else return
   e.preventDefault()
   request()
 })
 return {dispose,color(value){viewer?.setColor(value);request()}}
}
