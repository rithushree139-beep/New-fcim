// Five-colour studies based on the displayed artwork: stock, type and three inks.
// These are visual references, not official brand specifications.
const inks={
 'phoenix-dates':'FFF0C8 3D071A 540922 AE3319 E1A325',
 'refresh-cycles':'FFE24E 201E21 151517 93511A 272433',
 'riyadh-villas':'EEF7FE 162840 113CA3 01A4CD 303E70',
 ajfan:'FFEDD6 4B2010 D94920 8B3417 FDA716',
 'vedha-coconut-oil':'FFFAE0 173D21 12563A 78AB25 F0A119',
 'ubics-water-tanks':'EAF6FA 1F3339 0095B5 0F4155 85989A',
 'olive-stone':'FFE7E5 570E28 D40035 FB7B4B 25398B',
 'advi-puttupodi':'FFF2CC 3A1110 A10A21 F78D13 D5361F',
 ceramic:'F3EADF 1C1814 8F5D39 C59A55 443627',
 'riyadh-villas-spread':'E6F4FF 13243E 14204B 5BAED4 283374',
 'ubics-cables':'EEF4FC 102644 082963 E0282D 469BC9',
 vedha:'F6F9E5 133514 0B4334 91B833 445B0D',
 'cnc-cutting':'FFF3E3 28170D BD111E F78C15 6B210C',
 'ub-coat':'EDF9FF 08255E 015E96 15B0B2 F39018',
 'pearl-dinnerware':'F1F1FD 172952 005797 DE1480 3B94BD',
 servo:'FFF0DC 3A1612 EB3812 164380 F69B19',
 'british-chef-cooker':'FFECEA 1E173D 08265C E90A28 0F4483',
 veggio:'F5F6DA 163930 13724D EF772A 395987',
 'vedha-harvest':'F3F5DB 1D3516 577F16 96BB35 105441'
}
export function pigments(p){
 const study=inks[p.slug].split(' ')
 return `<section class="pigments"><div><h2>Colour study<span class="dot">.</span></h2><p>Inspired by the artwork. Select a colour to copy its hex code.</p>
 <a class="btn" href="/?inks=${study.join('')}#studio">Try this palette in the poster studio ↗</a></div>
 <div><div class="pigment-strip">${study.map((hex,i)=>`<button style="--pigment:#${hex}" data-hex="#${hex}" aria-label="Copy colour #${hex}"><span>0${i+1}</span><b>#${hex}</b></button>`).join('')}</div><div role="status" class="colour-status"></div></div></section>`
}
export function pin(p){
 return `<button type="button" class="pin" data-pin="${p.slug}" data-title="${p.title}" aria-pressed="false" aria-label="Save ${p.title} to moodboard"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17l-7-5-7 5z"/></svg></button>`
}
export function board(projects){
 return `<button class="board-open" aria-haspopup="dialog">Moodboard <span>0</span></button>
 <dialog id="selections" aria-labelledby="board-label"><div class="reader-toolbar"><h2 id="board-label">Your moodboard<span class="dot">.</span></h2><button class="close" aria-label="Close moodboard">×</button></div>
 <p class="board-state" role="status">Bookmark projects to build a visual brief.</p>
 <div class="picks">${projects.map(p=>`<article hidden data-choice="${p.slug}"><a href="/work/${p.slug}"><img loading="lazy" src="/${p.slug}.webp" alt=""><strong>${p.title}</strong></a><button aria-label="Remove ${p.title}">×</button></article>`).join('')}</div>
 <div class="board-actions"><button class="btn" id="board-save">Download PNG ↓</button><a href="/quote">Request a quote ↗</a></div></dialog>`
}
export function mix(services){
 const names=['Brand identity','Campaigns','Website','UI/UX','Packaging','Registration']
 return `<section class="mix"><div><small>Project planner</small><h2>Build your mix<span class="dot">.</span></h2><p>Pick what your project needs. We’ll put your selections in one brief.</p>
 <div class="mix-options">${services.map(([s],i)=>`<button data-mix="${i}" aria-pressed="false" aria-label="${s}">${names[i]}</button>`).join('')}</div>
 <a class="btn" href="/quote">Start a brief ↗</a></div>
 <div class="mix-stock" aria-hidden="true">${['#ffc243','#fc95ab','#4598fb','#caadff','#daef76','#ff5834'].map((c,i)=>`<div style="--stock:${c};--i:${i}"><span>0${i+1}</span>${names[i]}</div>`).join('')}</div></section>`
}
export function process(){
 const stages=[
 ['Brief','Where will it be seen?','A coconut oil label needs to stand out on a crowded shelf. We start with the product, the shopper and the distance between them.','vedha'],
 ['Identity','What will people remember?','A familiar green palette, a coconut cut open and a clear wordmark give the Vedha range a shared identity.','vedha-harvest'],
 ['Packaging','Will it fit the pack?','The same cues have to work on a narrow wrap. We make space for the name, product information and the curve of the bottle.','vedha-coconut-oil']
 ]
 return `<section class="process block"><small>How we work &nbsp; / &nbsp; Vedha</small><h2>From idea to shelf<span class="dot">.</span></h2>
 <div class="steps">${stages.map(([name],i)=>`<button aria-pressed="${!i}" data-stage="${i}">0${i+1} &nbsp; ${name}</button>`).join('')}</div>
 <div aria-live="polite">${stages.map(([,heading,p,slug],i)=>`<article ${i?'hidden':''}><img loading="lazy" src="/${slug}.webp" alt="Vedha product design"><div><h3>${heading}</h3><p>${p}</p><a href="/work/${slug}">Open project ↗</a></div></article>`).join('')}</div></section>`
}
