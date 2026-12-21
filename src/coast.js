// The footer doubles as a small interactive colour study. Draw in normalised
// coordinates so the same wave can be saved as a 16:9 wallpaper.
const editions=[
 ['Afterglow','#180a2d','#ff396e','#ff9e2c','#ffd7a7','#ee296c','#581ae0','#ff7477'],
 ['Lagoon','#071731','#0045ef','#05eaca','#c4ffe7','#03bfdf','#0135bf','#a692ff'],
 ['Orchid','#1d0a32','#9220fd','#e57df5','#ffe1fd','#ad60fe','#281dc7','#ff4887']
]
export function coast(reduced){
 const c=document.querySelector('.coast canvas')
 const ctx=c.getContext('2d')
 let cursor=.62,lift=.48,x=cursor,y=lift,phase=1,active=false,last=0,raf,mode=0
 function draw(g,w,h){
   const [,sky,a,b,light,d,e,f]=editions[mode]
   g.fillStyle=sky;g.fillRect(0,0,w,h)
   const glow=g.createRadialGradient(w*x,h*.64,0,w*x,h*.64,w*.62)
   glow.addColorStop(0,d+'8f');glow.addColorStop(1,sky+'00')
   g.fillStyle=glow;g.fillRect(0,0,w,h)
   const n=w<900?72:115
   const curve=(u,j)=>{
     const v=phase+j*1.24
     const bend=Math.exp(-((u-x)**2)*20)*(y-.55)
     return .37+.118*j+.11*Math.sin(u*6.3+v)+.056*Math.cos(u*11.5+v*.73)+bend*(.52+.07*j)
   }
   const wave=(j,fill)=>{
     g.beginPath()
     for(let i=0;i<=n;i++){
       const u=i/n
       g.lineTo(w*u,h*curve(u,j))
     }
     if(fill){g.lineTo(w,h);g.lineTo(0,h);g.closePath();g.fill()}
     else g.stroke()
   }
   const ribbons=[[a,e,d],[d,b,a],[light,a,e],[f,e,d],[e,sky,a],[sky,sky,sky]]
   for(const [j,colours] of ribbons.entries()){
     const tint=g.createLinearGradient(0,h*curve(.25,j),w,h*curve(.8,j))
     colours.forEach((col,i)=>tint.addColorStop(i/2,col))
     g.fillStyle=tint
     wave(j,true)
     g.lineWidth=Math.max(1,w/1600)
     g.strokeStyle=light+'88'
     wave(j,false)
     for(let k=1;k<11;k++){
       g.strokeStyle=light+(k<4?'44':'21')
       wave(j+k*.027,false)
     }
   }
   const fade=g.createLinearGradient(0,0,0,h)
   ;['#080516aa','#08051600','#08051600','#090914'].forEach((color,i)=>fade.addColorStop([0,.34,.67,1][i],color))
   g.fillStyle=fade;g.fillRect(0,0,w,h)
 }
 function animate(t){
   raf=null
   if(!active||document.hidden||document.querySelector('dialog[open]'))return
   if(t-last>=32||reduced.matches){
     const step=reduced.matches?1:.19
     x+=(cursor-x)*step;y+=(lift-y)*step
     if(!reduced.matches)phase+=Math.min(.035,(t-last)*.00039)
     draw(ctx,c.width,c.height)
     last=t
   }
   if(!reduced.matches)run()
 }
 function run(){if(!raf&&active&&!document.hidden)raf=requestAnimationFrame(animate)}
 function resize(){
   const ratio=Math.min(1.5,devicePixelRatio,1800/c.clientWidth)
   c.width=Math.round(c.clientWidth*ratio);c.height=Math.round(c.clientHeight*ratio)
   if(c.width&&c.height)draw(ctx,c.width,c.height)
 }
 new ResizeObserver(resize).observe(c)
 new IntersectionObserver(([entry])=>{active=entry.isIntersecting;run()}).observe(c)
 reduced.addEventListener('change',run)
 document.addEventListener('visibilitychange',run)
 document.addEventListener('close',run,true)
 function point(event){
   const rect=c.getBoundingClientRect()
   cursor=Math.min(1,Math.max(0,(event.clientX-rect.left)/rect.width))
   lift=Math.min(.95,Math.max(.18,(event.clientY-rect.top)/rect.height))
   run()
 }
 c.onpointerdown=point
 c.onpointermove=point
 const choice=document.querySelector('.coast-mode')
 choice.onclick=()=>{
   mode=(mode+1)%editions.length
   choice.querySelector('span').textContent=editions[mode][0]
   phase+=1.15
   run()
 }
 c.onkeydown=event=>{
   const dir={ArrowLeft:[-.09,0],ArrowRight:[.09,0],ArrowDown:[0,.1],ArrowUp:[0,-.1]}[event.key]
   if(!dir)return
   event.preventDefault()
   cursor=Math.min(1,Math.max(0,cursor+dir[0]))
   lift=Math.min(.95,Math.max(.18,lift+dir[1]))
   run()
 }
 document.querySelector('.save-coast').onclick=()=>{
   const print=document.createElement('canvas')
   print.width=1920;print.height=1080
   draw(print.getContext('2d'),1920,1080)
   download(print,'flying-colours-'+editions[mode][0].toLowerCase())
 }
}
export function download(canvas,name){
 canvas.toBlob(blob=>{
   if(!blob)return
   const a=document.createElement('a')
   a.download=name+'.png'
   a.href=URL.createObjectURL(blob)
   a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 })
}
