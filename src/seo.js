import content from './content.js'

export const defaultOrigin='https://new-fcim.vercel.app'
export const canonicalPath=path=>path==='/portfolio'?'/work':path
const firm='Flying Colours Integrative Media'
const projects=new Map(content.projects.map(p=>['/work/'+p.slug,p]))

// Preserve the original seven FCIM terms. Give each page its own search intent.
const pages={
 '/':[
   'FCIM | Branding & Advertising Agency in Thalassery, Kerala',
   'Flying Colours Integrative Media is a creative agency in Thalassery, Kerala. We design brand identities, packaging, digital campaigns, websites and mobile apps.',
   'branding, digital marketing, web development, UI/UX design, logo design, SEO, brand identity, advertising agency in Thalassery, creative agency in Kerala, packaging design'
 ],
 '/services':[
   'Branding, Digital Marketing & Web Design Services | FCIM',
   'Explore logo design, SEO, social media marketing, web development, UI/UX, print and packaging design, trademark filing and ISO registration at FCIM.',
   'brand identity design, digital marketing services in Thalassery, search engine optimisation, PPC advertising, social media marketing, e-commerce development, UI/UX design, printing and packaging, trademark registration, ISO certification'
 ],
 '/work':[
   'Branding, Packaging & Advertising Portfolio | FCIM',
   'Browse FCIM’s brand identities, product labels, advertising posters, websites and app designs. Open the print library to read company profiles and brochures.',
   'graphic design portfolio, packaging design examples, advertising campaigns, corporate brochure design, product labels, website design, mobile app design'
 ],
 '/about':[
   'About Flying Colours Integrative Media | Thalassery',
   'Meet the design and advertising studio in Thalassery, Kerala. See how FCIM develops brand identities and takes a food packaging concept from idea to shelf.',
   'Flying Colours Integrative Media, FCIM, design studio in Thalassery, branding agency Kerala, food packaging design'
 ],
 '/contact':[
   'Contact FCIM | Advertising Studio in Thalassery, Kerala',
   'Find Flying Colours Integrative Media at Hindusthan Tower, Thalassery. Call or email the studio about branding, a new website or an advertising campaign.',
   'FCIM contact, Flying Colours Thalassery, advertising agency Kerala, Hindusthan Tower'
 ],
 '/quote':[
   'Get a Branding, Web Design or Marketing Quote | FCIM',
   'Request a project quote from FCIM. Choose a service and share your budget, timeline and project details with our Thalassery studio via WhatsApp.',
   'branding quote, web design pricing, digital marketing estimate, packaging design quote'
 ],
 '/careers':[
   'Design, Marketing & Creative Careers | FCIM',
   'Explore careers in art direction, product design, frontend engineering, motion design, production and strategy at FCIM. Apply with your portfolio.',
   'creative agency careers, art director jobs, product designer jobs, frontend engineer jobs, motion design careers, strategy roles'
 ],
 '/testimonials':[
   'Client Testimonials for Branding & Digital Campaigns | FCIM',
   'Read client feedback on FCIM’s brand design, digital marketing campaigns, website development and mobile app design, and explore the featured work.',
   'FCIM client reviews, branding testimonials, digital marketing clients, web design feedback'
 ],
 '/privacy':[
   'Privacy Policy | Flying Colours Integrative Media',
   'Learn how Flying Colours Integrative Media collects, uses and protects personal information and how to contact the studio about privacy.',
   'FCIM privacy policy, personal information, data security'
 ],
 '/terms':[
   'Terms of Service | Flying Colours Integrative Media',
   'Read the terms for working with Flying Colours Integrative Media, including service agreements, project proposals and payment terms.',
   'FCIM terms of service, project agreements, payment terms'
 ]
}

// Project titles describe the actual artwork, including distinct treatments for repeat clients.
const artwork={
 'phoenix-dates':['Phoenix Dates Product Launch Flyer','food flyer design, premium dates branding',
   'See how FCIM used gold, burgundy and close-up product photography in a launch flyer for Phoenix Dates, a premium dates brand.'],
 'refresh-cycles':['Refresh Cycles Royal Enfield Service Camp Poster','motorcycle service advertising, event poster design',
   'A Royal Enfield service camp poster for Refresh Cycles uses yellow motorcycle linework on charcoal to draw attention to the engine and service details.'],
 'riyadh-villas':['Riyadh Villas Company Profile Design','contractor company profile, corporate brochure design',
   'Explore the company profile FCIM designed for Riyadh Villas, a Saudi contractor. A geometric mark and blue architectural forms introduce the building portfolio.'],
 'ajfan':['AJFAN Food Products Website Design','food brand web design, product range website',
   'See how FCIM designed the AJFAN Food Products website with circular category links for dry fruits, juices and ice creams.'],
 'vedha-coconut-oil':['Vedha Coconut Oil Label Design','Malayalam label design, food product packaging',
   'Explore FCIM’s wraparound label for Vedha Coconut Oil, combining coconut photography with Malayalam product information on the pack.'],
 'ubics-water-tanks':['UBICS Water Tank Advertisement','industrial product advertising, water tank poster',
   'This UBICS stainless steel water tank ad pairs family photography with clear capacity labels so buyers can compare models at a glance.'],
 'olive-stone':['Olive Stone Casserole Box Design','cookware packaging, British Chef product labels',
   'See how the packaging for British Chef’s Olive Stone casserole uses the front and side panels to show the insulated pot, its features and available sizes.'],
 'advi-puttupodi':['Advi Puttupodi Retail Packaging','rice flour packaging, food packaging design',
   'The Advi Puttupodi rice flour pack uses a red and yellow brand mark and a photograph of prepared puttu to show shoppers what they can make.'],
 'ceramic':['Ceramic Collection Centre Advertising Poster','architectural finishes, building materials advertising',
   'FCIM’s Ceramic Collection Centre poster uses gold lettering and a grid of room photographs to show how architectural finishes look in an interior.'],
 'riyadh-villas-spread':['Riyadh Villas Saudi Arabia Brochure Layout','construction portfolio, corporate brochure spread',
   'A panoramic cityscape stretches across this Riyadh Villas brochure spread. See how FCIM presented the contractor’s work in Saudi Arabia.'],
 'ubics-cables':['UBICS Automotive Cable Advertising','automotive poster design, technical product marketing',
   'An automotive cable advertisement pairs the UBICS brand identity with cable cross sections and the vehicle components they serve.'],
 'vedha':['Vedha Food Products Coconut Oil Campaign','food advertising, coconut oil poster design',
   'See how FCIM paired a coconut and palm leaves with a separate product panel in this retail advertising poster for Vedha Food Products.'],
 'cnc-cutting':['CNC Cutting Digital Advertisement','modular kitchen advertising, digital ad design',
   'Explore FCIM’s digital advertisement for Lumber Products showing how CNC cutting fits into modular kitchen design and interior work.'],
 'ub-coat':['UB Coat Brand Identity & Label Design','protective coating labels, industrial branding',
   'See the UB Coat identity and label system for protective coatings. A bold wordmark and colour bands separate the brand from technical information.'],
 'pearl-dinnerware':['British Chef Pearl Dinnerware Label Design','dinnerware packaging, product label design',
   'A blue and pink label for British Chef’s Pearl dinnerware set shows the full range and the individual pieces inside the box.'],
 'servo':['SERVO Engine Oil Advertising Poster','lubricant marketing, automotive poster design',
   'See how FCIM placed SERVO engine oil at the centre of a prize lineup in a promotional poster, with the offer details directly below the pack.'],
 'british-chef-cooker':['British Chef Cooker Packaging Design','cookware box design, retail packaging',
   'Repeated product photography across the panels of this British Chef cooker box helps shoppers recognise the cookware range from either side.'],
 'veggio':['Veggio Mobile App UI/UX Design','user interface design, mobile app design',
   'View the Veggio logo from FCIM’s mobile app design project. Sample the colour palette or save the artwork to a moodboard.'],
 'vedha-harvest':['Vedha Coconut Oil Product Range Poster','food brand campaign, product range advertising',
   'This second poster in the Vedha coconut oil campaign pairs a split coconut with the full product range. Explore the artwork and its colour palette.']
}
const escapeHTML=str=>str.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const imageFor=p=>'/'+p.slug+'.webp'

function structuredData(path,origin,title,description,project){
 const root=origin+'/'
 const url=origin+path
 const business={'@id':root+'#studio'}
 const site={'@id':root+'#website'}
 const types={'/about':'AboutPage','/contact':'ContactPage','/work':'CollectionPage'}
 const page={'@type':types[path]||'WebPage','@id':url+'#page',url,name:title,description,inLanguage:'en-IN',isPartOf:site,publisher:business}
 const org={
   '@type':'LocalBusiness',...business,name:firm,alternateName:'FCIM',url:root,
   logo:root+'flying-colours.png',image:root+'social.jpg',
   telephone:['+914902323432','+919846893091'],email:'info@fcim.in',
   address:{'@type':'PostalAddress',streetAddress:'First Floor, Hindusthan Tower',addressLocality:'Thalassery',addressRegion:'Kerala',addressCountry:'IN'},
   sameAs:['https://www.instagram.com/fcim_designs','https://www.linkedin.com/in/flying-colours-350a0846']
 }
 const graph=[org,{'@type':'WebSite',...site,url:root,name:firm,alternateName:'FCIM',publisher:business},page]
 if(path==='/'||path==='/about'||path==='/contact')page.about=business
 if(path==='/'||path==='/services'){
   org.hasOfferCatalog={'@type':'OfferCatalog',name:'Our Services',itemListElement:content.services.map(([name,,,summary],i)=>({
     '@type':'Offer',itemOffered:{'@type':'Service',name,description:summary,provider:business,url:origin+'/services#service-'+(i+1)}
   }))}
 }
 if(path==='/work'){
   page.mainEntity={'@type':'ItemList',itemListElement:content.projects.map((p,i)=>({
     '@type':'ListItem',position:i+1,name:p.title,url:origin+'/work/'+p.slug
   }))}
 }
 if(project){
   page.mainEntity={'@type':'CreativeWork',name:project.title,description:project.desc,creator:business,image:origin+imageFor(project),url}
 }
 if(path!=='/'){
   const trail=[['Home',root]]
   if(project)trail.push(['Portfolio',origin+'/work'])
   trail.push([project?.title||title.split(' | ')[0],url])
   page.breadcrumb={'@type':'BreadcrumbList',itemListElement:trail.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))}
 }
 return JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')
}

export function metadata(path,origin=defaultOrigin){
 const key=canonicalPath(path)
 const project=projects.get(key)
 if(!project&&!pages[key])return '<title>Page not found | FCIM</title><meta name="robots" content="noindex">'
 let title,description,keywords
 if(project){
   const [name,terms,summary]=artwork[project.slug]
   title=name+' | FCIM'
   description=summary
   keywords=project.title+', '+terms+', FCIM portfolio'
 }else{
   [title,description,keywords]=pages[key]
 }
 const canonical=origin+key
 const image=origin+(project?imageFor(project):'/social.jpg')
 const socialTitle=key==='/'?'FCIM - Flying Colours Integrative Media':title
 const socialSummary=key==='/'?'Ideas that make noise. Premium design, marketing & web development services.':description
 const tags={
   description,keywords,author:firm,
   'og:title':socialTitle,'og:description':socialSummary,'og:url':canonical,'og:type':'website',
   'og:site_name':firm,'og:locale':'en_IN','og:image':image,'og:image:alt':project?.title||firm,
   'twitter:card':'summary_large_image','twitter:title':socialTitle,'twitter:description':socialSummary,'twitter:image':image
 }
 return [
   '<title>'+escapeHTML(title)+'</title>',
   '<link rel="canonical" href="'+escapeHTML(canonical)+'">',
   ...Object.entries(tags).map(([key,value])=>`<meta ${key.startsWith('og:')?'property':'name'}="${key}" content="${escapeHTML(value)}">`),
   '<script type="application/ld+json">'+structuredData(key,origin,title,description,project)+'</script>'
 ].join('\n')
}

export function sitemap(routes,origin){
 const urls=Object.keys(routes).filter(path=>canonicalPath(path)===path).map(path=>{
   const project=projects.get(path)
   const image=project?`<image:image><image:loc>${escapeHTML(origin+imageFor(project))}</image:loc></image:image>`:''
   return `  <url><loc>${escapeHTML(origin+path)}</loc>${image}</url>`
 })
 return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`
}
