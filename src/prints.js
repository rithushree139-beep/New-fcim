import {editions} from './artwork.js'

export function colourPress(p){
 const crop=editions[p.slug].slice(0,4)
 return `<section class="press" id="ink" data-crop="${crop}" data-source="/${p.slug}.webp">
 <div class="press-tools">
 <small>Interactive print proof</small>
 <h2>Inside the ink<span class="dot">.</span></h2>
 <p>Switch ink layers on and off. Slide the colours out of alignment to see how a print comes together.</p>
 <div role="group" aria-label="Ink layers" class="plate-controls">${['Cyan','Magenta','Yellow','Black'].map((ink,i)=>`<button data-plate="${i}" aria-pressed="true" style="--dye:${['#45d9f8','#ff6eae','#ffdb35','#211c20'][i]}">${ink}</button>`).join('')}</div>
 <label for="offset">Colour offset <output for="offset">Aligned</output></label>
 <input type="range" id="offset" min="0" max="30" value="0">
 <div><button class="btn save-print" disabled>Save proof ↓</button><button class="align">Reset inks</button></div>
 </div>
 <div class="print-bed"><canvas width="${crop[2]}" height="${crop[3]}" aria-label="${p.title} colour proof"></canvas></div>
 </section>`
}
export const readingRoom=`<dialog id="reader" aria-labelledby="doc-name"><div class="reader-toolbar"><h3 id="doc-name"></h3><a target="_blank" rel="noopener">Open PDF ↗</a><button class="close" aria-label="Close PDF preview">×</button></div>
 <div class="pages"><img draggable="false" alt=""></div>
 <div class="page-tools"><button aria-label="Previous page" data-turn="-1">←</button><input aria-label="Go to page" type="range" min="1" value="1"><output aria-live="polite"></output><button aria-label="Next page" data-turn="1">→</button></div></dialog>`

export const wavePanel=`<div class="coast" id="waves">
 <canvas aria-label="Interactive waves. Drag across the artwork or use the arrow keys to bend the waves." tabindex="0"></canvas>
 <div class="wrap sea-controls"><span>Drag to shape the waves</span>
 <button class="coast-mode" title="Change wave palette"><span>Afterglow</span> ↻</button>
 <button class="save-coast">Save wallpaper ↓</button></div></div>`

const leaf=(angle,length,curve)=>`<g transform="rotate(${angle}) scale(${length} ${curve})"><path d="M0 0Q48 -66 122 -8Q54 -45 0 0"/>${Array.from({length:18},(_,i)=>{
 const t=i/18,xx=96*t+26*t*t,yy=-132*t+124*t*t
 return `<path d="M${xx} ${yy}q-8 23 9 ${28-17*t}q-6 -9 -2 -28Z"/>`
}).join('')}</g>`
export const shoreline=`<div class="shore"><svg viewBox="0 0 1200 355" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <defs><g id="tree" fill="currentColor"><path d="M-5 245Q25 117 -1 0H5Q40 126 10 245Z"/>${[[4,1,.9],[33,1.1,1],[67,1.05,.9],[125,1.02,-1],[159,1.1,-1],[196,1,-1],[231,.8,-1],[-38,.85,1]].map(a=>leaf(...a)).join('')}</g></defs>
 <circle class="setting" cx="817" cy="210" r="85" fill="var(--sun)"/>
 <path fill="var(--far)" d="M0 199Q186 123 355 163T664 200Q768 219 948 180T1200 167V303H0Z"/>
 <path fill="var(--near)" d="M0 121Q153 102 339 186L416 201Q639 228 687 220H898Q1020 172 1200 139V252H0Z"/>
 <path fill="var(--sea)" d="M0 216H1200V355H0Z"/>
 <g fill="var(--sun)" class="surf">${Array.from({length:18},(_,i)=>`<rect x="${747+Math.sin(i*42)*26+i*2}" y="${220+i*6}" width="${137-5*i}" height="${3-i/8}" rx="2"/>`).join('')}</g>
 <g fill="currentColor"><path d="M0 240Q79 221 199 253T392 284Q455 308 601 331Q832 340 958 294T1200 255V355H0Z"/>
 <use href="#tree" transform="translate(146 102) rotate(12) scale(.9)"/><use href="#tree" transform="translate(212 162) rotate(14) scale(.62)"/><use href="#tree" transform="translate(1063 134) rotate(-13) scale(.75)"/><use href="#tree" transform="translate(1175 85) rotate(6) scale(.96)"/>
 <g class="skiff"><path d="M581 253h86l-11 7h-62zM620 251v-63l-33 61zM624 205l25 42h-25z"/></g></g></svg></div>
 <div class="daylight" role="group" aria-label="Malabar coast light"><button aria-pressed="false">Dawn</button><button aria-pressed="true">Sunset</button><button aria-pressed="false">Night</button></div>`

export const draftTools=`<button type="button" class="check-draft">Preview draft ↗</button>
 <dialog class="draft-panel" aria-label="Review draft"><div class="reader-toolbar"><h3>Your draft</h3><button type="button" class="close" aria-label="Close draft">×</button></div>
 <pre></pre><div class="draft-actions"><button type="button" class="btn save-draft">Save text ↓</button><button type="button" class="edit-draft">Keep editing</button></div></dialog>`
