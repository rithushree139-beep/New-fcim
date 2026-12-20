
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
