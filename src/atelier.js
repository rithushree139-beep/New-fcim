// The same geometry drives the live print, the folding carton and both exports.
export const styles=['Prism','Tide','Echo','Bloom','Orbit','Dusk']
export const papers=[
 ['Solar','#fff5dc','#17100e','#ff4010','#ff1e90','#3432ef'],
 ['Blue hour','#100b24','#fffdef','#59f7ed','#8374ff','#ff72ed'],
 ['Pistachio','#ddff81','#113e23','#034e50','#11916f','#003d15'],
 ['Poppy','#ff4c24','#1d1017','#190a39','#761244','#24123b'],
 ['Rose','#ffcee0','#420c22','#ec103f','#a00056','#341332'],
 ['Glacier','#d3efff','#141b33','#1035ff','#008cbd','#061349']
]
const swatches=papers.map(([name,bg,ink,a,b,c],i)=>`<button type="button" title="${name}" aria-label="${name}" aria-pressed="${i===0}" style="--paper:${bg};--ink1:${a};--ink2:${c}"></button>`).join('')
export function posterMaker(arrow,dot){
 return `<section id="studio" class="block maker" aria-labelledby="maker-name">
 <div class="wrap lab">
 <div class="lab-head"><small>Flying Colours &nbsp; / &nbsp; Poster studio</small>
 <h2 id="maker-name">Make it yours${dot}</h2></div>
 <div class="bench">
 <div class="format" role="group" aria-label="Design preview"><button aria-pressed="true" data-format="poster">Poster</button><button aria-pressed="false" data-format="box">3D box</button></div>
 <div class="surface">
 <div class="carton">
 <div class="proof"></div>
 <div class="fold right-side"><b></b><span>FCIM</span></div>
 <div class="fold left-side"><b></b><span>FCIM</span></div>
 <div class="fold lid">FLYING COLOURS</div><div class="fold bottom"></div>
 <div class="fold reverse"><strong></strong><div><span>Flying Colours<br>Integrative Media</span><div class="barcode"></div></div></div>
 </div></div>
 <div class="preview-instructions"><span id="gesture">Draw on the print for a mirrored pattern.</span>
 <div class="rotate-pack" hidden><button aria-label="Turn box left" data-rotate="-45">←</button><button aria-label="Turn box right" data-rotate="45">→</button></div>
 <div class="ink-tools"><button id="undo" disabled>Undo</button><button id="clear-ink" disabled>Clear</button></div></div>
 </div>
 <div class="desk">
 <label for="headline">Your headline</label>
 <input id="headline" value="Loud &amp; clear" placeholder="Loud &amp; clear" maxlength="24" autocomplete="off">
 <div class="style-line"><span>Artwork</span><button id="shuffle" type="button">Shuffle ↻</button></div>
 <div class="styles" role="group" aria-label="Artwork style">${styles.map((s,i)=>`<button type="button" aria-pressed="${i===0}">${s}</button>`).join('')}</div>
 <div class="choice-row"><span>Palette</span><div class="inkset" role="group" aria-label="Colour palette">${swatches}</div></div>
 <div class="choice-row"><label for="typeface">Typeface</label><select id="typeface"><option>Grotesk</option><option>Editorial</option><option>Mono</option></select></div>
 <div class="choice-row"><label for="speed">Motion</label><input id="speed" type="range" min="0" max="4" step="1" value="2"><output for="speed">1×</output></div>
 <div class="downloads"><button class="btn" id="save-motion">Save animated SVG ${arrow}</button><button id="save-still">Save PNG ↓</button></div>
 <div class="reset-line"><span>Downloads include the flat print.</span><button id="reset-design">Reset</button></div>
 <p class="export-note" role="status"></p></div>
 </div></section>`
}
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i,i/n)).join('')
function figure(i){
 switch(i){
 case 0:return repeat(78,(_,t)=>`<ellipse rx="181" ry="82" cx="40" transform="rotate(${360*t}) rotate(${36*Math.sin(6*Math.PI*t)} 40 0)" fill="none" stroke="url(#ribbon)" stroke-width="3.8"/>`)
 case 1:return repeat(17,(i,t)=>`<path transform="translate(0 ${(i-8)*15})" d="M-162 0 Q-81 ${-90-50*t} 0 0 T162 0" stroke="url(#ribbon)" stroke-width="11" fill="none"/>`)
 case 2:return repeat(33,(_,t)=>`<rect x="-165" y="-165" width="330" height="330" rx="40" transform="rotate(${t*130}) scale(${1-.88*t})" fill="none" stroke="url(#ribbon)" stroke-width="${4/(1-.88*t)}"/>`)
 case 3:return repeat(14,(_,t)=>`<ellipse cx="108" cy="0" rx="108" ry="35" transform="rotate(${360*t})" fill="url(#ribbon)"/>`)
 case 4:return repeat(32,(_,t)=>`<ellipse cx="98" rx="121" ry="52" transform="rotate(${360*t})" fill="none" stroke="currentColor" stroke-width="5"/>`)
 case 5:return repeat(24,(_,t)=>`<circle cx="${t*52}" cy="${t*-110}" r="${222-202*t}" fill="url(#ribbon)" transform="rotate(${t*91})" stroke="currentColor" stroke-width="1.25"/>`)
 }
}
export function artwork(i,paper,speed){
 const [theme,bg,fg,a,b,c]=paper
 const colour=theme==='Project'?[a,b,c]:[a,b,c,b,a]
 return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="750" viewBox="0 0 600 750" role="img" aria-label="${styles[i]} poster" font-family="Arial, sans-serif" fill="${fg}" color="${fg}">
 <defs><linearGradient id="ribbon" x1="0" y1="0" x2="1" y2=".7">${colour.map((col,k)=>`<stop offset="${k/(colour.length-1)}" stop-color="${col}"/>`).join('')}</linearGradient>
 <clipPath id="window"><rect x="0" y="176" width="600" height="504"/></clipPath></defs>
 <rect width="600" height="750" fill="${bg}"/>
 <path stroke="${fg}" stroke-width="2" d="M30 170H570M30 685H570"/>
 <g font-size="16" font-weight="bold" letter-spacing="1">
 <text x="30" y="45">FLYING COLOURS</text><text text-anchor="end" x="570" y="45">0${i+1} / 06</text>
 <text x="30" y="725">FCIM.IN</text><text x="570" y="725" text-anchor="end">${styles[i].toUpperCase()} EDITION</text>
 </g>
 <text class="inscription" x="300" y="104" text-anchor="middle" dominant-baseline="central" font-size="96" font-weight="bold" letter-spacing="-.065em">Loud &amp; clear</text>
 <g clip-path="url(#window)"><g transform="translate(300 428)">
 <g class="wheel">${speed?`<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${32/speed}s" repeatCount="indefinite"/>`:''}
 ${figure(i)}</g>
 <g class="marks" fill="none" stroke="${fg}" stroke-linecap="round" stroke-linejoin="round" stroke-width="6"></g>
 </g></g>
 </svg>`
}
