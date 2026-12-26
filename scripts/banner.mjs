export default function banner(t,logo,intensity){
let seed=231
const rnd=()=> (seed=seed*16807%2147483647)/2147483647
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const tower=(x,side)=>{
 const id=side<0?'west':'east'
 const hue=side<0?'#00efff':'#7dbdff'
 let css=''
 // Project five projected strips of an octagonal prism as it turns one facet.
 const facet=repeat(5,i=>{
  const frame=k=>{
   const point=(j,r,y)=>[+(r*Math.sin((Math.max(-2,Math.min(2,i+j+k-3)))*Math.PI/4)).toFixed(2),y]
   const a=point(0,56,-23),b=point(1,56,-23),c=point(1,41,87),d=point(0,41,87)
   return 'M0 -190L'+a+' '+b+'ZM'+a+'L'+b+' '+c+' '+d+'ZM'+d+'L'+c+' 0 145Z'
  }
  const key=id+i
  css+='@keyframes '+key+'{'+repeat(5,j=>j*25+'%{d:path("'+frame(j/4)+'");opacity:'+(.12+.78*Math.pow(Math.cos((i+j/4-2.35)*Math.PI/4),6)).toFixed(2)+'}')+'}'
  return '<path class="'+key+'" d="'+frame(.5)+'" opacity="'+[.12,.22,.75,.3,.12][i]+'" fill="url(#'+id+'shine)" stroke="#e6ffff" stroke-width="1.4"/>'
 })
 const crystal=`<path fill="url(#${id}core)" stroke="${hue}" stroke-width="2" d="M0-190L56-23 41 87 0 145-41 87-56-23Z"/>${facet}<path fill="#ffffff" opacity=".48" d="M0-148L9-12 0 87-9 0Z"/>`
 const ring=(front,r,y,tilt)=>`<g transform="translate(0 ${y}) rotate(${tilt*side}) scale(${r/150})">
 <g clip-path="url(#${id}${front?'near':'far'})">
 <ellipse rx="150" ry="53" fill="none" stroke="#402538" stroke-width="15"/>
 <ellipse rx="150" ry="53" fill="none" stroke="url(#${id}metal)" stroke-width="12"/>
 <ellipse rx="150" ry="53" fill="none" stroke="#fff2ae" stroke-width="2"/>
 <g transform="scale(1 .353)"><g class="${id}orbit">
 ${repeat(8,i=>`<g transform="rotate(${i*45}) translate(150 0)"><path d="M-10 0L0-34 18 0 0 34Z" fill="#ab713a" stroke="#ffedb5" stroke-width="3"/><path d="M0 0L13-16 33 0 13 16Z" fill="${hue}" stroke="white" stroke-width="2"/></g>`)}
 </g></g></g></g>`
 return `<g transform="translate(${x} 249)">
 <defs>
 <clipPath id="${id}near"><rect x="-205" width="410" height="120"/></clipPath><clipPath id="${id}far"><rect x="-205" y="-120" width="410" height="120"/></clipPath>
 <radialGradient id="${id}light"><stop stop-color="${hue}" stop-opacity=".8"/><stop offset="1" stop-color="#0371ff" stop-opacity="0"/></radialGradient>
 <linearGradient id="${id}metal" x2=".92" y2=".25"><stop stop-color="#79422a"/><stop offset=".28" stop-color="#ffd78d"/><stop offset=".52" stop-color="#986137"/><stop offset=".78" stop-color="#fff0ad"/><stop offset="1" stop-color="#b36f32"/></linearGradient>
 <linearGradient id="${id}core"><stop stop-color="#1049bf"/><stop offset=".42" stop-color="${hue}"/><stop offset=".63" stop-color="#148dfa"/><stop offset="1" stop-color="#3929af"/></linearGradient>
 <linearGradient id="${id}shine" x2=".2" y2="1"><stop stop-color="#fff"/><stop offset=".38" stop-color="#adfcff"/><stop offset=".6" stop-color="#14e6ff"/><stop offset="1" stop-color="#3921b2"/></linearGradient>
 </defs>
 <style>${css}@keyframes ${id}turn{to{transform:rotate(${side*360}deg)}}@media(prefers-reduced-motion:no-preference){${intensity>0?repeat(5,i=>'.'+id+i+'{animation:'+id+i+' '+(2/intensity)+'s linear infinite '+(side>0?'reverse':'normal')+'}')+'.'+id+'orbit{animation:'+id+'turn '+(22/intensity)+'s linear infinite}':''}}</style>
 <ellipse rx="185" ry="245" fill="url(#${id}light)"/>
 ${ring(false,150,12,25)}${ring(false,72,-87,-12)}
 ${crystal}
 ${[-1,1].map(d=>`<g transform="translate(${50*d} 54) rotate(${16*d}) scale(.49 .55)">${crystal}</g>`).join('')}
 <path d="M-62 99L-23 153H23L62 99 25 122 0 97-25 122Z M-24 158H24L0 209Z" fill="url(#${id}metal)" stroke="#ffdf9e" stroke-width="2"/>
 <path d="M0 113L13 135 0 152-13 135Z M-13 164H13L0 196Z" fill="${hue}" stroke="white"/>
 ${ring(true,150,12,25)}${ring(true,72,-87,-12)}
 </g>`
}


return `<defs>
<linearGradient id="ice" x2=".85" y2="1"><stop stop-color="white"/><stop offset=".44" stop-color="#41deff"/><stop offset="1" stop-color="#201057"/></linearGradient>
<linearGradient id="type"><stop stop-color="#66faff"/><stop offset=".48" stop-color="white"/><stop offset="1" stop-color="#c2a2ff"/></linearGradient>
<radialGradient id="aura"><stop stop-color="#236bf8" stop-opacity=".43"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient>
<radialGradient id="violet"><stop stop-color="#8a42ff" stop-opacity=".54"/><stop offset="1" stop-color="#301173" stop-opacity="0"/></radialGradient></defs>
<style>@media(prefers-reduced-motion:no-preference){
${intensity>0?`.star{animation:blink 4s ease-in-out infinite alternate}.wire{animation:send ${6/intensity}s linear infinite}.shoot{animation:cross ${16/intensity}s linear infinite}`:''}
@keyframes blink{to{opacity:.08}}@keyframes send{to{stroke-dashoffset:-460}}@keyframes cross{0%,8%,100%{opacity:0}3%{opacity:1}7%,100%{transform:translate(-330px,85px)}}}</style>
<rect width="1500" height="500" rx="26" fill="${t.hero}"/>
${['#037abf','#7336fc'].map((color,i)=>`<ellipse cx="${i?1300:200}" cy="250" rx="570" ry="360" color="${color}" fill="url(#${i?'violet':'aura'})"/>`).join('')}
${repeat(245,i=>`<circle class="star" style="animation-delay:-${(rnd()*8).toFixed(2)}s" cx="${~~(rnd()*1500)}" cy="${~~(rnd()*500)}" r="${i%14?0.95:2.35}" fill="${i%2?'#57deff':'#e9caff'}"/>`)}
<path class="shoot" d="M619 32l85-23-82 25Z" fill="#aaffff" opacity="0"/>
${repeat(2,i=>`<g transform="${i?'translate(1500 0) scale(-1 1)':'translate(0 0)'}" stroke="${i?t.purple:t.accent}" fill="none">
<g opacity=".38"><circle cx="750" cy="159" r="116" stroke-dasharray="2 11"/><path d="M0 245H307L388 164H627M0 268H320L344 292H402M0 384H325L345 364H510M0 128H237L275 166H342"/></g>
<path class="wire" stroke-width="3" stroke-dasharray="34 426" d="M0 245H307L388 164H627M0 384H325L345 364H510"/></g>`)}
${tower(192,-1)}${tower(1308,1)}
<image x="654" y="60" width="192" height="192" href="${logo}"/>
<text x="760" y="332" font-weight="700" font-size="101" letter-spacing="18" text-anchor="middle" fill="url(#type)">AETHERTEK</text>
<text x="753" y="407" font-size="23" letter-spacing="7" text-anchor="middle" fill="#b9d7f5">TOOLS · PLUGINS · AUTOMATION</text>`
}
