
// Sequence art-directed cover neighbours without changing the library order.
const selection=[16,8,12,7,3,14,10,5,0,1,4,9,11,13,15,17,2,18,6]
export function rack(arrow,dot,pdfs){
 const books=selection.map(i=>pdfs[i])
 return `<section class="rack block" aria-labelledby="shelf-name" aria-roledescription="carousel">
 <div class="wrap between"><h2 id="shelf-name">Off the press${dot}</h2><a class="library-link" href="/work#print">All brochures ${arrow}</a></div>
 <div class="shelf" tabindex="0" role="group" aria-label="Brochure covers. Swipe or use the arrow keys to browse">
 ${books.map(([file,cover,name,pages],i)=>`<div class="book" aria-hidden="true" data-file="${file}" data-title="${name}" data-length="${pages}" style="--position:${i>9?i-19:i}"><img src="${cover}" alt="" loading="lazy" draggable="false"></div>`).join('')}
 </div>
 <div class="wrap rack-controls">
 <div class="turn"><button type="button" aria-label="Previous brochure">←</button><button type="button" aria-label="Next brochure">→</button></div>
 <div class="edition" aria-live="polite" aria-atomic="true"><small>01 / 19</small><h3>${books[0][2]}</h3></div>
 <a class="btn" href="${books[0][0]}" target="_blank" rel="noopener">Open PDF ${arrow}</a></div>
 </section>`
}

const palettes=[['Orbit','#ff481c','#151313'],['Tide','#c8efff','#163bdb'],['Bloom','#ffd2e4','#920339']]
export function posterMaker(arrow,dot){
 return `<section class="wrap block maker" aria-labelledby="maker-name">
 <div class="design">
 <small>Poster studio</small>
 <h2 id="maker-name">Make it yours${dot}</h2>
 <p>Put your name or a favourite phrase on a moving poster. Pick a style, then take it with you.</p>
 <label for="headline">Your headline</label>
 <input id="headline" value="Loud &amp; clear" placeholder="Loud &amp; clear" maxlength="24" autocomplete="off">
 <div class="styles" role="group" aria-label="Poster style">${palettes.map(([name,paper,ink],i)=>`<button type="button" style="--paper:${paper};--ink-sample:${ink}" aria-pressed="${!i}">${name}</button>`).join('')}</div>
 <div class="downloads"><button class="btn" id="save-motion">Save animated SVG ${arrow}</button><button id="save-still">Save PNG ↓</button></div>
 <p class="export-note" role="status"></p>
 </div>
 <div class="proof"></div>
 </section>`
}

// Paths are also used by the graphic that accompanies the inner page titles.
function pattern(style){
 const forms=[]
 if(style===1){
   for(let i=-6;i<=6;i++){
     const y=i*20
     forms.push(`<path transform="translate(0 ${y})" d="M-170 0Q-85 -104 0 0T170 0" stroke="currentColor" stroke-width="16" fill="none"/>`)
   }
 }else{
   const n=style===0?32:12
   for(let i=0;i<n;i++){
     const shape=style===0?
       '<ellipse cx="98" cy="0" rx="121" ry="52" fill="none" stroke="currentColor" stroke-width="5"/>':
       '<ellipse cx="111" cy="0" rx="106" ry="32" fill="currentColor"/>'
     forms.push(`<g transform="rotate(${360*i/n})">${shape}</g>`)
   }
 }
 return forms.join('')
}
export function emblem(n){
 return `<svg class="emblem shape-${n}" viewBox="-235 -235 470 470" aria-hidden="true"><g>${pattern(n)}</g></svg>`
}
export function artwork(style){
 const [name,bg,fg]=palettes[style]
 return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="750" viewBox="0 0 600 750" role="img" aria-label="${name} poster" font-family="Arial, sans-serif" fill="${fg}" color="${fg}">
 <rect width="600" height="750" fill="${bg}"/>
 <path stroke="${fg}" stroke-width="2" d="M30 170H570M30 685H570"/>
 <g font-size="16" font-weight="bold" letter-spacing="1">
 <text x="30" y="45">FLYING COLOURS</text><text text-anchor="end" x="570" y="45">0${style+1} / 03</text>
 <text x="30" y="725">FCIM.IN</text><text x="570" y="725" text-anchor="end">${name.toUpperCase()} EDITION</text>
 </g>
 <text class="inscription" x="300" y="110" text-anchor="middle" dominant-baseline="central" font-size="96" font-weight="bold" letter-spacing="-.065em">Loud &amp; clear</text>
 <g transform="translate(300 428)"><g class="wheel"><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${style===0?40:style===1?26:35}s" repeatCount="indefinite"/>${pattern(style)}</g></g>
 </svg>`
}
