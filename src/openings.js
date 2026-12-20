import content from './content.js'
import {artboard} from './artwork.js'

const {projects,reviews,services,roles}=content
export const number=n=>String(n).padStart(2,'0')
const glyph='<svg viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" stroke-width="1.7" fill="none" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>'
export const turns=(label)=>`<div class="page-turn"><button type="button" aria-label="Previous ${label}" data-step="-1">${glyph}</button><button type="button" aria-label="Next ${label}" data-step="1">${glyph}</button></div>`

export function spread(mode,copy,art){
 return `<section class="spread ${mode}"><div class="lead">${copy}</div><div class="scene">${art}</div></section>`
}

export function printStack(){
 return `<div class="pinboard" data-tilt>${['ubics-water-tanks','vedha-harvest','servo'].map((slug,i)=>{
  const project=projects.find(p=>p.slug===slug)
  return `<a class="pinned" style="--i:${i}" href="/work/${slug}" aria-label="Visit ${project.title}">${artboard(slug)}<b>${project.title} ↗</b></a>`
 }).join('')}</div>`
}
export function caseOpener(p,copy){
 const i=projects.indexOf(p)
 const prev=projects[(i+projects.length-1)%projects.length]
 const next=projects[(i+1)%projects.length]
 return spread('case-page',copy+`<div class="case-links"><a href="/work/${prev.slug}" aria-label="Previous project, ${prev.title}">${glyph}</a><span>${number(i+1)} / ${projects.length}</span><a href="/work/${next.slug}" aria-label="Next project, ${next.title}">${glyph}</a></div>`,
 `<a class="full" href="${p.image}" target="_blank" rel="noopener" data-tilt aria-label="Inspect ${p.title} artwork">${artboard(p.slug)}<span>Inspect artwork ↗</span></a>`)
}
export function identity(){
 return `<div class="identity" data-tilt>
 <div class="back-card"><b>FCIM</b><span>Thalassery, Kerala</span></div>
 <div class="front-card"><img src="/flying-colours-white.png" alt="Flying Colours"><span>Branding &nbsp; / &nbsp; Advertising &nbsp; / &nbsp; Digital</span></div>
 </div><button class="flip" type="button" aria-label="Flip studio cards">Flip cards ↻</button>`
}
export function colourBook(){
 const chips=['#c4b5ff','#bef476','#ff7857','#88ceff','#ffc333','#fca8c1']
 const labels=['Branding','Marketing','Web','UI/UX','Print','Trademark']
 return `<div class="colour-book">${services.map(([title],i)=>`<a href="#service-${i+1}" style="--chip:${chips[i]};--n:${i}" aria-label="Explore ${title}"><span>0${i+1}</span><b>${labels[i]}</b></a>`).join('')}<i></i></div>`
}
export function badge(){
 return `<div class="hanging" data-tilt>
 <div class="lanyard"></div><div class="pass">
 <div class="slot"></div><div class="pass-line">FCIM &nbsp;/&nbsp; STUDIO PASS <span>IN</span></div>
 <strong>Join<br>the crew.</strong>
 <div class="pass-job" aria-live="polite">${roles[0][0]}</div><div class="barcode"></div>
 </div></div>${turns('role')}`
}
export function letter(){
 return `<a href="mailto:info@fcim.in" data-tilt class="postcard">
 <div class="postmark">THALASSERY<br><b>KERALA</b><br>INDIA</div>
 <img src="/flying-colours.png" width="889" height="267" alt="Flying Colours">
 <span>To the team at</span><strong>info@fcim.in</strong>
 <div class="post-base">Studio time &nbsp; <time data-clock></time> <b>Email us ↗</b></div>
 </a>`
}
export function voices(){
 return `<div class="voices" data-tilt aria-live="polite" aria-atomic="true">${reviews.map(([text,by],i)=>`<article data-index="${i}" data-layer="${i}" aria-hidden="${i>0}"><div>0${i+1} / 06</div><p>${text}</p><b>${by}</b></article>`).join('')}</div>${turns('testimonial')}`
}
export function slip(){
 return `<aside class="slip">
 <h2>Your brief</h2>
 <div class="meter" aria-hidden="true"></div>
 <p role="status" class="completion">0 of 4 required fields complete</p>
 <dl>${[['full_name','Name'],['company','Brand'],['service','Service'],['budget','Budget'],['timeline','Timeline']].map(([id,label])=>`<div><dt>${label}</dt><dd data-copy="${id}">—</dd></div>`).join('')}</dl>
 <div class="barcode"></div>
 <small>Flying Colours &nbsp; / &nbsp; Project enquiries</small>
 </aside>`
}
