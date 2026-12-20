// The local coordinate system is a 5x close-up of the butterfly at (390, 0)
// in the 889 × 267 FCIM wordmark. The hinge runs along the butterfly's back.
const wing = `<path fill-rule="evenodd" d="M281 390C219 301 240 261 291 230C342 199 345 166 355 106Q371 22 418 74C532 186 503 374 378 420C315 442 247 390 202 432C160 481 231 562 341 434C268 563 116 558 135 446C146 392 199 369 256 386C376 413 410 412 455 315Q495 213 435 139C400 97 425 185 381 212C345 238 305 245 285 282C257 269 261 346 281 390ZM392 85Q382 161 337 215Q390 177 405 108L391 132ZM180 414C137 442 140 498 192 514Q141 465 202 419Z"/>`
const body = `<path d="M107 596C140 551 248 570 301 551C355 534 378 482 393 440C398 424 435 441 482 351C504 308 556 381 486 389Q475 449 411 455C396 521 339 571 270 566Q166 562 107 596Z"/><path d="M536 342Q576 300 651 268C677 255 688 286 662 285L652 277Q597 296 536 342Z"/>`

const clamp = n => Math.max(0,Math.min(1,n))
function ease(t) {
  t=clamp(t)
  return t*t*(3-2*t)
}

// Smooth interpolation through the flight's waypoints without a stop at each turn.
function sample(keys,t){
  const last=keys.length-1
  const n=Math.min(Math.floor(t*last),last-1)
  const u=t*last-n
  const a=keys[Math.max(0,n-1)], b=keys[n]
  const c=keys[n+1], d=keys[Math.min(last,n+2)]
  return b+.5*u*((c-a)+u*(2*a-5*b+4*c-d+u*(3*(b-c)+d-a)))
}

export async function flyIn(logo, motion) {
  if(motion.matches||document.hidden||window.scrollY>2)return
  try { await logo.decode() } catch { return }
  if(motion.matches||document.hidden||window.scrollY>2)return
  const rect=logo.getBoundingClientRect()
  const w=document.documentElement.clientWidth, h=window.innerHeight
  const landX=rect.left+rect.width*470/889
  const landY=rect.top+rect.height*62/267
  const small=w<=760
  const lift=Math.min(h*(small ? .24 : .32),w*.49,330)
  const duration=small?2150:2700
  const scene=document.createElement('div')
  scene.className='entrance'
  scene.setAttribute('aria-hidden','true')
  scene.innerHTML=`<svg class="flight-line" width="100%" height="100%"><path fill="none" stroke="#650338" stroke-width="1.3" stroke-dasharray="2 8" stroke-linecap="round"/></svg>
    <svg class="butterfly" width="170" height="155" viewBox="0 0 850 775" fill="#59002e">
      <g class="far">${wing}</g><g class="near">${wing}</g>${body}
    </svg>`
  const butterfly=scene.querySelector('.butterfly')
  const trail=scene.querySelector('.flight-line path')
  const near=scene.querySelector('.near'),far=scene.querySelector('.far')
  // Let the butterfly climb above the first line of type on portrait screens.
  const heights=small
    ? [.96,.64,.72,.31,.34,.24,.08,-.008,0]
    : [.96,.64,.77,.40,.50,.27,.045,-.012,0]
  const flightPath=t=>({
    x:landX+(w+88-landX)*sample([1,.86,.70,.51,.32,.16,.056,.012,0],t),
    y:landY+lift*sample(heights,t)
  })
  const abort=new AbortController()
  let frame
  function finish(){
    cancelAnimationFrame(frame)
    abort.abort()
    logo.classList.remove('in-flight')
    scene.remove()
  }
  for(const [target,type] of [[window,'scroll'],[window,'resize'],[window,'pagehide'],[window,'pointerdown'],[window,'keydown'],[motion,'change'],[document,'visibilitychange']]){
    target.addEventListener(type,finish,{signal:abort.signal,passive:true})
  }
  const start=performance.now()
  function tick(now){
    const t=clamp((now-start)/duration)
    if(t>=1){finish();return}
    const {x,y}=flightPath(t)
    const end=ease((t-.57)/.43)
    const size=(small ? .54 : .82)*(1-end)+rect.width/889*end
    const facing=-1+2*ease((t-.74)/.14)
    const tilt=sample([-21,-37,-16,-33,-13,-5,8,-6,0],t)
    butterfly.style.transform=`translate3d(${x-80}px,${y-62}px,0) rotate(${tilt}deg) scale(${size*facing},${size})`
    // A second, slightly delayed wing shows the turn as the body banks.
    const beat=2*Math.PI*(small?8:10)*(1.22*t-.22*t*t)
    const depth=1-ease((t-.79)/.21)
    const fold=(el,angle)=>el.setAttribute('transform',
      `translate(419 431) rotate(-40) scale(1 ${angle}) rotate(40) translate(-419 -431)`)
    fold(near,1-depth*(.34+.34*Math.cos(beat)))
    fold(far,1-depth*(.01+.31*Math.cos(beat-.89)))
    far.style.opacity=.44*depth
    const tail=Math.min(.14,t)
    const points=[]
    for(let i=0;i<=22;i++){
      const point=flightPath(clamp(t-tail*i/22))
      points.push(point.x.toFixed(1)+','+point.y.toFixed(1))
    }
    trail.setAttribute('d','M'+points.join(' L'))
    trail.style.opacity=.38*(1-ease((t-.57)/.25))
    frame=requestAnimationFrame(tick)
  }
  document.body.append(scene)
  logo.classList.add('in-flight')
  tick(start)
}
