import {colourPress,readingRoom,shoreline,wavePanel,draftTools} from './prints.js'
import {pin,board,mix,process,pigments} from './collections.js'
import {spread,printStack,caseOpener,identity,colourBook,badge,letter,voices,slip,number} from './openings.js'
import {posterMaker} from "./atelier.js"
import {rack} from './editions.js'
import {artboard} from './artwork.js'
import content from './content.js'
const {projects,pdfs,services,reviews,clients,roles,legal,studio,storyNotes,values}=content
const firm='Flying Colours Integrative Media'
const address='First Floor, Hindusthan Tower, Thalassery – 4, Kerala, India'
const phone='<a href="tel:+914902323432">+91 490 232 3432</a>'
const mobile='<a href="tel:+919846893091">+91 98468 93091</a>'
const email='<a href="mailto:info@fcim.in">info@fcim.in</a>'
const whatsapp='<a href="https://wa.me/919846893091" target="_blank" rel="noopener">WhatsApp ↗</a>'
const arrow='<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>'
const logo='<a class="logo" href="/" aria-label="Flying Colours home"><img src="/flying-colours.png" width="889" height="267" alt="Flying Colours – The Integrative Media"></a>'
const dot='<span class="dot">.</span>'
const quote=(path='/quote',text='Get a quote')=>`<a class="btn" href="${path}">${text} ${arrow}</a>`
const nav=[['Work','/work'],['About','/about'],['Services','/services'],['Testimonials','/testimonials'],['Careers','/careers'],['Contact','/contact']]
const motionButton='<button class="motion-switch" aria-label="Pause animations" title="Pause animations" type="button"><i></i><i></i><i></i><i></i><i></i></button>'
const homeNav=nav.map(([name,url])=>[url==='/work'?'Portfolio':name,url])
function header(path){
 const request=path==='/'?quote('/quote','Get a Quote'):quote()
 const links=(path==='/'?homeNav:nav).map(([name,url])=>`<a href="${url}" ${(path.startsWith(url)||(url==='/work'&&path==='/portfolio'))?'aria-current="page"':''}>${name}</a>`).join('')
 return `<div class="reading-line" aria-hidden="true"></div><a class="skip" href="#main">Skip to content</a>
 <header id="top"><div class="wrap bar">${logo}<nav aria-label="Main">${links}</nav><div class="head-tools">${motionButton}${request}</div><button id="menu" aria-label="Open navigation" aria-expanded="false" aria-controls="navigation"><i></i><i></i></button></div>
 <nav id="navigation" aria-label="Mobile" hidden>${links}${request}<small>Thalassery · Kerala &nbsp; ${phone}</small></nav></header>`
}
function footer(isHome){
 const tagline=isHome
   ?"Ideas that make noise. We're a dedicated brand builder in business development and advertising, delivering impactful strategies that help brands grow and stand out."
   :firm+' is a branding, digital marketing and web design studio in Thalassery, Kerala.'
 return `<footer>${wavePanel}<div class="wrap">
 <div class="between"><h2>${isHome?'Ready to Transform Your Brand<span class="dot">?</span>':'Let’s talk'+dot}</h2>${quote('/contact',isHome?'Start a Conversation':'Contact the studio')}</div>
 <div class="foot-grid">
 <div><a href="/" aria-label="Flying Colours home"><img src="/flying-colours-white.png" alt="${firm}" loading="lazy" width="894" height="279"></a><p>${tagline}</p></div>
 <div>${(isHome?homeNav:nav).map(([n,u])=>`<a href="${u}">${n}</a>`).join('')}<a href="/quote">${isHome?'Request a Quote':'Get a quote'}</a></div>
 <div><p>${address}</p>${phone}${mobile}${email}${whatsapp}</div>
 <div><a href="https://www.instagram.com/fcim_designs">Instagram ↗</a><a href="https://www.facebook.com/share/1P6yVKcBL2/">Facebook ↗</a><a href="https://www.linkedin.com/in/flying-colours-350a0846">LinkedIn ↗</a></div>
 </div>
 <div class="footnote"><span>© ${new Date().getFullYear()} ${firm}. All rights reserved.</span><a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Service</a><a href="#top">Back to top ↑</a>${motionButton}</div>
 </div></footer>`
}
function hero(){
 return `<section class="hero wrap" data-finish-name="signal">
 <div class="pitch">
 <h1><span class="line">ideas that</span> <br><span class="line">make VOICE<span class="dot">!</span></span></h1>
 <p>We craft compelling designs, execute powerful marketing strategies, and build stunning websites that drive results for startups and enterprises alike.</p>
 <div class="hero-links"><button class="play" id="play"><span><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M5 3.2Q5 2 6.3 2.8L17 9.2Q18.2 10 17 10.8L6.3 17.2Q5 18 5 16.8Z" fill="currentColor"/></svg></span>Play showreel<small>00:20</small></button><a class="try-art" href="#studio">Design a poster ↓</a></div>
 </div>
 <div class="stage"><div class="signal-field" aria-hidden="true"></div>
 <div class="shadow"></div>
 <div class="product">
 <img id="poster" src="/signal.webp" srcset="/signal-sm.webp 800w, /signal.webp 1650w" sizes="(max-width:760px) 99vw, 60vw" fetchpriority="high" alt="Chrome FCIM megaphone with a vermilion horn" width="1650" height="1650">
 <svg class="rays" viewBox="0 0 130 125" fill="currentColor" aria-hidden="true">
 <path d="M8 58Q19 23 35 3Q39 -2 44 3L54 12Q57 14 51 19Q35 34 14 61Q6 65 8 58Z"/>
 <path d="M34 77Q72 43 103 29Q108 26 110 32L116 45Q119 49 111 50Q70 62 37 82Q30 83 34 77Z"/>
 <path d="M49 105Q87 94 120 96Q126 95 125 101L124 115Q124 120 116 118Q90 111 49 111Q41 109 49 105Z"/></svg>
 </div>
 </div>
 <div class="hero-base">
 <a class="scroll" href="#work"><svg aria-hidden="true" width="19" height="24" viewBox="0 0 20 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M10 2v19M3 14l7 7 7-7"/></svg>Scroll to explore</a>
 <div class="tools">
 <div class="drag" hidden><svg width="28" height="24" viewBox="0 0 32 26" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 17C-3 13 1 6 16 6s20 9 3 11M15 17l5-4m-5 4 5 4"/><ellipse cx="16" cy="13" rx="6" ry="11" transform="rotate(28 16 13)" stroke-dasharray="21 13 17 12"/></svg><span>Drag to rotate</span><button type="button" hidden>Reset view</button></div>
 <div role="group" aria-label="Megaphone colour" class="colors">${[['signal','Vermilion','#ff3b0a'],['blue','Cobalt','#244eff'],['black','Graphite','#272728']].map(([id,name,hex],i)=>`<button aria-label="${name}" aria-pressed="${!i}" data-finish="${id}" style="--swatch:${hex}"></button>`).join('')}</div></div>
 </div>
 <dialog id="reel" aria-label="Flying Colours showreel"><button class="close" aria-label="Close showreel">×</button><video playsinline controls preload="none" aria-describedby="transcript" src="/reel.mp4"></video><p id="transcript" class="sr">Instrumental soundtrack. Flying Colours presents posters for Refresh Cycles and Vedha, Phoenix Dates flyers, a Riyadh Villas brochure, and packaging for Advi.</p></dialog>
 </section>`
}
const cards=(list,archive=false,featured=false)=>`<div class="cards ${archive?'archive':''}">${list.map((p,i)=>`<article ${featured&&i>2?'hidden':''} class="card" data-type="${p.category}"><a href="/work/${p.slug}">${artboard(p.slug)}<h3>${p.title} ${arrow}</h3><small>${p.category}</small>${archive?`<p>${p.desc}</p>`:''}</a>${archive?pin(p):''}</article>`).join('')}</div>`
const homeStats=['Years Experience','Projects Delivered','Happy Clients','Countries Served']
const stats=(isHome=false)=>`<dl class="stats">${[['15','Years of experience'],['2,500','Projects completed'],['1,000','Happy clients'],['15','Countries served']].map(([n,t],i)=>`<div><dt>${isHome?homeStats[i]:t}</dt><dd>${n}<span>+</span></dd></div>`).join('')}</dl>`
// Keep the additional choices and their order while using FCIM's shorter homepage labels.
const homeLabels=[
 ['Brand Identity Development','Logo Design & Guidelines','Marketing Collateral','Social Media Graphics'],
 ['SEO','Social Media Marketing','PPC Advertising','Content Marketing'],
 ['Responsive Websites','E-commerce','Web Applications',null,'Performance Optimization'],
 ['User Research','Wireframing & Prototyping','Mobile App Design',null,'Design Systems'],
 ['Product Packaging',null,'Brochures & Catalogs','Business Cards','Large Format Printing'],
 ['Trademark Filing','ISO Certification','Brand Protection',null,'Renewal Management']
]
const serviceList=(full=false)=>services.map(([title,text,items,description],i)=>`<details id="service-${i+1}"><summary><small>0${i+1}</small>${title}</summary><div><p>${full?text:description}</p>${full?`<p>${description}</p><h3>Select deliverables</h3>`:''}<ul>${items.map((item,j)=>`<li><button class="pick-service" aria-pressed="false">${full?item:homeLabels[i][j]??item}</button></li>`).join('')}</ul>${quote('/quote?service='+encodeURIComponent(title),full?'Request a quote':'Request a Quote')}</div></details>`).join('')
const review=([text,by],hidden=false)=>`<figure ${hidden?'hidden':''}><div aria-label="5 out of 5 stars">★★★★★</div><blockquote>${text}</blockquote><figcaption>${by}</figcaption></figure>`
function clientCarousel(){
 const slides=[reviews[4],...reviews.slice(0,4),reviews[5]]
 return `<section class="block wrap featured band" aria-label="Client testimonials" aria-roledescription="carousel">
 <div class="feedback"><div aria-live="polite" aria-atomic="true">${slides.map((item,i)=>review(item,i!==0)).join('')}</div>
 <div class="slide-controls">
 <button type="button" aria-label="Previous testimonial" data-move="-1">←</button>
 ${slides.map((_,i)=>`<button type="button" aria-label="Go to testimonial ${i+1}" aria-pressed="${i===0}" data-slide="${i}"></button>`).join('')}
 <button type="button" aria-label="Next testimonial" data-move="1">→</button>
 </div></div>${quote('/testimonials','What Our Clients Say')}</section>`
}
const categoryButtons=(list,label)=>`<div class="categories" role="group" aria-label="${label}">${['All',...new Set(list.map(p=>p.category))].map((type,i)=>`<button aria-pressed="${i===0}">${type}</button>`).join('')}</div>`
function home(){
 return hero()+`<section id="work" class="block wrap band"><div class="between"><h2>Featured Projects${dot}</h2>${quote('/work','View All Projects')}</div>${categoryButtons(projects,'Featured project categories')}${cards(projects,false,true)}<a class="more-work" href="/work">View All Projects →</a></section>
 ${rack(arrow,dot,pdfs)}
 <section class="wrap block story origin" data-light="1"><div><small>${firm}</small><h2>Solutions That Drive Results${dot}</h2></div><div>
 <p>From concept to execution, we provide comprehensive solutions tailored to your business needs.</p>
 <p>Let's create something extraordinary together. Get in touch today and let's discuss how we can help you achieve your goals.</p>${quote('/about','About')}</div>${shoreline}</section>
 <section class="wrap block band service-sheet"><div class="between"><h2>Our Services${dot}</h2>${quote('/services','Explore services')}</div>${serviceList()}</section>
 ${posterMaker(arrow,dot)}
 <section class="wrap block clients band"><div class="between"><a href="/about#clients">Trusted by Leading Brands ↗</a><button id="pause">Pause</button></div><div class="ticker"><div>${clients.map(n=>`<span>${n}</span>`).join('')}</div></div>${stats(true)}</section>
 ${clientCarousel()}
 <dialog id="quick-quote" aria-labelledby="quick-title">
 <div class="reader-toolbar"><h2 id="quick-title">Request a Quote${dot}</h2><button class="close" aria-label="Close quote form">×</button></div>
 <p>Tell us what you need. You can review the draft in WhatsApp before sending.</p>
 ${quoteForm()}
 <a href="/quote">Open the full quote page ↗</a></dialog>`
}
const intro=(kicker,title,p='',extra='')=>`<div class="intro"><small>${kicker}</small><h1>${title}${dot}</h1>${p?`<p>${p}</p>`:''}${extra}</div>`
function work(){
 return spread('wall',intro('Portfolio','Selected work','Explore 19 projects from packaging and campaigns to digital products. Pick a print or browse the full collection below.'),printStack())+
 `<div class="between filters"><input type="search" id="find" aria-label="Search projects" placeholder="Search projects">${board(projects)}<button class="layout-choice" type="button" aria-pressed="false">List view</button><a href="#print">Open PDF library ↓</a></div>${categoryButtons(projects,'Filter projects')}<p id="count" role="status">19 projects</p>${cards(projects,true)}
 <section id="print" class="block"><small>PDF library</small><div class="between"><h2>Brochures & catalogues${dot}</h2><input type="search" id="find-book" aria-label="Search brochures" placeholder="Search brochures"></div><p hidden class="books-empty" role="status">No matches. Try another title.</p><div class="print-grid">${pdfs.map(([url,img,name,pages])=>`<article><a target="_blank" rel="noopener" href="${url}"><img loading="lazy" src="${img}" alt=""><h3>${name} ↗</h3><small>PDF · ${pages} ${pages==='1'?'page':'pages'}</small></a><button class="preview-print" data-pages="${pages}" aria-label="Preview ${name}">Read here</button></article>`).join('')}</div>
 ${readingRoom}</section>`
}
function project(p){
 const next=projects[(projects.indexOf(p)+1)%projects.length]
 const related={Web:2,'UI/UX':3,Packaging:4,Labels:4,Brochures:4}
 const service=services[related[p.category]??0][0]
 return caseOpener(p,intro('<a href="/work">← All work</a> &nbsp; / &nbsp; '+p.category,p.title,p.desc,'<div class="case-board">'+pin(p)+board(projects)+'</div>'))+
 `<dialog id="art-view" aria-labelledby="art-name"><div class="reader-toolbar">
 <h3 id="art-name">${p.title}</h3><button data-zoom aria-pressed="false">Zoom in</button>
 <a href="${p.image}" target="_blank" rel="noopener">Original ↗</a>
 <button class="close" aria-label="Close artwork">×</button></div>
 <div class="magnifier" tabindex="0" aria-label="Artwork preview, scroll to pan when zoomed"><img alt="${p.title} artwork"></div></dialog>
 <div class="project-meta"><div><small>Client</small><h3>${p.client}</h3></div><div><small>Category</small><h3>${p.category}</h3></div>
 ${p.brochure?`<a href="/brochure/${p.brochure}" target="_blank" rel="noopener">Read the company profile (PDF) ↗</a>`:''}</div>
 ${['challenge','approach','outcome'].map(key=>p[key]?`<div class="copy"><h3>The ${key}</h3><p>${p[key]}</p></div>`:'').join('')}
 ${colourPress(p)}
 ${pigments(p)}
 <div class="project-invite">${quote('/quote?service='+encodeURIComponent(service)+'&amp;project='+encodeURIComponent(p.title),'Start a similar project')}</div>
 <a class="next-work" href="/work/${next.slug}"><div><small>Next project</small><h2>${next.title} ${arrow}</h2></div>${artboard(next.slug)}</a>`
}
function about(){
 return spread('studio',intro('The studio',firm,'Our studio in Thalassery, Kerala helps startups and established businesses build a recognisable identity, find customers and grow through design, advertising and digital experiences.'),identity())+
 studio.map(([h,p],i)=>`<section class="story"><img loading="lazy" alt="" src="${['/riyadh-villas-spread.webp','/ubics-water-tanks.webp','/vedha.webp'][i]}"><div><small>0${i+1} / ${['Our story','Our approach','Our partnerships'][i]}</small><h2>${h}${dot}</h2><p>${p}</p><p>${storyNotes[i]}</p></div></section>`).join('')+
 process()+
 `<section class="block principles"><h2>Our values${dot}</h2><div class="values">${values.map(([t,p],k)=>`<div><button aria-expanded="false"><span>0${k+1}</span><strong>${t}</strong></button><p hidden>${p}</p></div>`).join('')}</div>${stats()}</section><section class="block" id="clients"><div class="between"><h2>Our clients${dot}</h2><input type="search" id="find-client" aria-label="Search clients" placeholder="Search clients"></div><p role="status" class="client-total">32 clients · Select a logo to reveal its name</p><div class="logos">${clients.map((name,i)=>`<button class="brand-tile" aria-label="${name}" aria-pressed="false"><img src="/clients/${i+1}.jpg" alt="${name}" loading="lazy"><span>${name}</span></button>`).join('')}</div></section>`
}

function field(label,name,kind='text',required=true,extra=''){
 const opts=`name="${name}" ${required?'required':''} ${extra}`
 const control=Array.isArray(kind)?`<select ${opts}><option value="">Choose an option</option>${kind.map(s=>`<option>${s}</option>`).join('')}</select>`:kind==='textarea'?`<textarea rows="4" maxlength="5000" ${opts}></textarea>`:`<input type="${kind}" ${opts}>`
 return `<label class="${kind==='textarea'?'wide':''}">${label}${required?' *':''}${control}</label>`
}
const start=`<div class="between block"><h2>Start your project${dot}</h2>${quote()}</div>`
const names=services.map(s=>s[0])
const how=()=>field('Full name','full_name','text',true,'minlength="2" maxlength="120" autocomplete="name"')
const mail=(required=true)=>field('Email','email','email',required,'maxlength="255" autocomplete="email"')
const tel=()=>field('Phone','phone','tel',false,'maxlength="40" autocomplete="tel"')
const formEnd=(label,text)=>`<div class="wide"><p class="note">* Required fields. ${text}</p><button class="btn" type="submit">${label} ${arrow}</button><p class="status" role="status"></p></div></form>`
function contact(){
 return spread('mailroom',intro('Get in touch','Say the first line','Tell us what you’re planning, or call the studio in Thalassery with questions about our services and pricing.'),letter())+`
 <div class="columns"><div class="contact"><h3>Studio</h3><button class="copy-address" type="button">Copy contact details</button><p>${address}</p><div>Phone &nbsp; ${phone}</div><div>Mobile &nbsp; ${mobile}</div><div>Email &nbsp; ${email}</div><div>${whatsapp}</div>${quote('/quote','Get a quote via WhatsApp')}</div>
 <div><h3 class="message-title">Send us a message</h3><div class="topics">${['Brand launch','New website','Campaign','Partnership'].map(s=>`<button>${s}</button>`).join('')}</div><form id="contact">${how()}${mail()}${field('Subject','subject','text',true,'class="subject" maxlength="180"')}${field('Tell us about the project','message','textarea')}${formEnd('Open email draft','Send from your email app to complete your enquiry.')}${draftTools}<a href="mailto:info@fcim.in?subject=New%20project%20inquiry">Or email us directly ↗</a></div></div>
 <iframe class="map" title="Studio map in Thalassery" loading="lazy" src="https://www.google.com/maps?q=11.7486,75.4827&amp;output=embed"></iframe>
 <a href="https://www.google.com/maps?q=11.7486,75.4827" target="_blank" rel="noopener">Open in Google Maps ↗</a>`
}
function enquiry(){
 return intro('Project enquiries','Get a quote','Tell us what you need. You can review the draft in WhatsApp before sending it to our studio.')+'<div class="brief-grid"><div>'+quoteForm()+draftTools+'</div>'+slip()+'</div>'
}
function quoteForm(){
 return `
 <form id="enquiry">${how()}${field('Company or brand','company','text',false,'maxlength="150"')}${mail(false)}${tel()}${field('Service required','service',[...names,'Other'])}${field('Budget range','budget',['Under ₹50,000','₹50,000 – ₹1,00,000','₹1,00,000 – ₹5,00,000','₹5,00,000+','Not sure yet'])}${field('Timeline','timeline',['ASAP','Within 1 month','1–3 months','3+ months','Flexible'])}${field('Project details','message','textarea',false)}${formEnd('Continue to WhatsApp','Continuing shares your details with WhatsApp. Send your message there to complete the request.')}
 <p>Prefer email? ${email}</p>`
}
function careers(){
 return spread('vacancies',intro('Careers','Work with us','Explore roles in design, film, strategy and engineering. Share a project you’re proud of and tell us what you did.','<a class="btn badge-link" href="#role-0">View role ↓</a>'),badge())+
 `<h2 class="sub" id="jobs" aria-live="polite">Open roles (6)</h2><div class="job-choices">${['All','Studio','Digital','Film','Strategy'].map((s,i)=>`<button aria-pressed="${!i}">${s}</button>`).join('')}</div>${roles.map(([role,where,desc],i)=>`<article class="role" data-team="${where.split(' ')[0]}" id="role-${i}"><div><h3>${role}</h3><p>${where}</p></div><p>${desc}</p><a href="#apply" data-role="${role}" aria-label="Apply for ${role}">Apply ↘</a></article>`).join('')}
 <section class="block" id="apply"><div class="between"><h2>Tell us who you are${dot}</h2></div><div class="role-brief"><small>Portfolio tip</small><p>Choose a role to see what to include in your application.</p></div>
 <form id="application"><input name="website" type="text" tabindex="-1" autocomplete="off" hidden>${how()}${mail()}${tel()}${field('Years of experience','years_experience','text',false,'placeholder="e.g. 5" maxlength="40"')}${field('Applying for','role',[...roles.map(r=>r[0]),'Open application'])}${field('Portfolio / website','portfolio_url','url',false,'placeholder="https://" pattern="https?://.+" maxlength="500"')}${field('Tell us about your work','message','textarea',true,'minlength="10"')}${formEnd('Send application','')}${draftTools}</section>`
}
export const routes={
 '/':['FCIM',home,'Transform your brand with FCIM. We offer premium branding, digital marketing, web development, and UI/UX design services for startups and enterprises worldwide.'],'/work':['Work',work],'/portfolio':['Portfolio',work],'/about':['About',about],
 '/services':['Services',()=>spread('palette',intro('What we do','Six disciplines. One standard','Explore what each service includes, or ask us to put together a plan for your project.'),colourBook())+'<section class="service-sheet">'+serviceList(true)+'</section>'+mix(services)+`<div class="between block custom"><div><h2>Need a custom solution?</h2><p>Tell us what you have in mind and we’ll put together a plan for your business.</p></div>${quote('/quote?service=Other','Discuss your project')}</div>`],
 '/careers':['Careers',careers],'/quote':['Get a quote',enquiry],'/contact':['Contact',contact],
 '/testimonials':['Testimonials',()=>spread('voices-page',intro('Testimonials','In our clients’ words'),voices())+'<div class="quote-filters"><button aria-pressed="true">All</button><button>Branding</button><button>Digital</button><button>Campaigns</button></div><div class="reviews">'+reviews.map((r,i)=>{const item=projects.find(p=>p.slug===['','advi-puttupodi','british-chef-cooker','veggio','ubics-cables',''][i]);return item?review(r).replace('</figure>',`<a class="reference" href="/work/${item.slug}">Explore ${item.title} ↗</a></figure>`):review(r)}).join('')+'</div>'+start]
}
for(const key in legal){
 const title=key==='terms'?'Terms of Service':'Privacy Policy'
 routes['/'+key]=[title,()=>intro(firm,title,'Last updated in February 2025')+`<div class="policy"><aside><button class="read-mode" aria-pressed="false">Larger text +</button>${legal[key].map(([heading],i)=>`<a href="#section-${i}">${number(i+1)} &nbsp; ${heading}</a>`).join('')}</aside><div>`+legal[key].map(([heading,body],i)=>`<div id="section-${i}" class="copy">`+
 `<h3>${heading}</h3><p>${body.replace('info@fcim.in',email).replace('+91 98468 93091',mobile)}</p></div>`).join('')+'</div></div>']
}
for(const p of projects)routes['/work/'+p.slug]=[p.title,()=>project(p),p.desc]
export function render(path,origin){
 const [label,page,description='Flying Colours is a creative agency in Thalassery, Kerala specialising in branding, advertising, digital marketing, web development and UI/UX.']=routes[path]||['Page not found',()=>intro('404','That page isn’t here')+quote('/','Back home')]
 const isHome=path==='/'
 const title=isHome?'FCIM - Flying Colours Integrative Media | Design, Marketing &amp; Web Development':label+' — '+firm
 const keywords=isHome?'<meta name="keywords" content="branding, digital marketing, web development, UI/UX design, logo design, SEO, brand identity">':''
 const meta=`<title>${title}</title><meta name="description" content="${description}">${keywords}
 ${path==='/portfolio'?'<link rel="canonical" href="/work">':''}
 <meta property="og:title" content="${isHome?'FCIM - Flying Colours Integrative Media':title}"><meta property="og:description" content="${isHome?'Ideas that make noise. Premium design, marketing &amp; web development services.':description}">
 <meta property="og:type" content="website"><meta property="og:site_name" content="${firm}">
 <meta property="og:image" content="${new URL('/social.jpg',origin)}">
 <meta name="twitter:card" content="summary_large_image">${path==='/'?'<link rel="preload" href="/signal.webp" imagesrcset="/signal-sm.webp 800w, /signal.webp 1650w" imagesizes="(max-width:760px) 99vw, 60vw" as="image">':''}`
 const body='<div class="curtain" aria-hidden="true"><img alt="" width="894" height="279" src="/flying-colours-white.png"></div>'+header(path)+'<main id="main" data-page="'+path.split('/')[1]+'" class="'+(path==='/'?'home':'wrap inner')+'">'+page()+'</main>'+footer(path==='/')
 return {body:body.replaceAll('↗',arrow).replaceAll('↘','<span class="down">'+arrow+'</span>'),meta}
}
