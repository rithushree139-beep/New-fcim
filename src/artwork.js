// Original artboard bounds in the small portfolio scans. The full files remain untouched.
// Each coloured surface is lit from the top left, like paper in a photography studio.
export const editions = {
  'phoenix-dates':      [28,57,904,593,'#c17e64', -5],
  'refresh-cycles':     [27,60,910,558,'#fac335', 4],
  'riyadh-villas':      [110,42,740,600,'#8eb9da',-5],
  'riyadh-villas-spread':[172,31,616,624,'#92b3cc',3],
  'ajfan':              [284,37,392,610,'#edaa60',-4],
  'vedha-coconut-oil':  [27,250,909,296,'#a6c87c',5],
  'ubics-water-tanks':  [257,27,446,631,'#a4d7ed',4],
  'olive-stone':        [27,165,908,311,'#dd9ca3',-5],
  'advi-puttupodi':     [45,61,861,548,'#f2a449',4],
  'ceramic':            [265,26,436,639,'#ada393',-3],
  'ubics-cables':       [258,41,424,585,'#9daac5',-4],
  'vedha':              [231,41,423,605,'#a1b777',5],
  'cnc-cutting':        [26,82,911,487,'#ce997c',-3],
  'ub-coat':            [16,174,923,310,'#a2b0cb',-4],
  'pearl-dinnerware':   [26,194,906,295,'#c8afcf',5],
  'servo':              [240,47,480,592,'#f2b571',-3],
  'british-chef-cooker':[31,156,906,312,'#d59894',4],
  'veggio':             [20,20,523,298,'#9ac7a0',-5,563,338],
  'vedha-harvest':      [238,50,412,581,'#a7ba74',-4]
}
export function artboard(slug) {
  const [x,y,w,h,tint,angle,scanWidth=960,scanHeight=685]=editions[slug]
  const percent=n=>(n*100).toFixed(3)+'%'
  const size=percent(Math.min(.82,.80*w/h*5/7))
  const crop='width:'+percent(scanWidth/w)+';height:'+percent(scanHeight/h)+';left:'+percent(-x/w)+';top:'+percent(-y/h)
  return `<div class="mount" style="--tint:${tint};--angle:${angle}deg">
    <div class="print" style="width:${size};aspect-ratio:${w}/${h}">
      <img loading="lazy" src="/${slug}.webp" alt="" width="${scanWidth}" height="${scanHeight}" style="${crop}">
    </div>
   </div>`
}
