export default function banner(t,logo,intensity){
let seed=231
const rnd=()=> (seed=seed*16807%2147483647)/2147483647
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const crystal=(x,y,size,angle,color)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${size})" color="${color}"><g class="float" style="animation-delay:-${rnd()*8}s"><path d="M0-102L39-22 21 54 0 98-32 17-27-45Z" fill="currentColor" opacity=".17" stroke="white"/><path d="M0-102L7-17-10 29-27-45Z" fill="url(#ice)"/><path d="M0-102L39-22 7-17Z M-10 29L21 54 0 98Z" fill="currentColor" opacity=".72"/><path d="M7-17L39-22 21 54-10 29Z" fill="url(#ice)" opacity=".6"/><path d="M0-102L7-17-10 29 0 98M-27-45L7-17 39-22" stroke="#d9ffff" fill="none" stroke-opacity=".75"/></g></g>`
return `<defs>
<linearGradient id="ice" x2=".85" y2="1"><stop stop-color="white"/><stop offset=".44" stop-color="#41deff"/><stop offset="1" stop-color="#201057"/></linearGradient>
<linearGradient id="type"><stop stop-color="#66faff"/><stop offset=".48" stop-color="white"/><stop offset="1" stop-color="#c2a2ff"/></linearGradient>
<radialGradient id="aura"><stop stop-color="#236bf8" stop-opacity=".43"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient>
<radialGradient id="violet"><stop stop-color="#8a42ff" stop-opacity=".54"/><stop offset="1" stop-color="#301173" stop-opacity="0"/></radialGradient></defs>
<style>@media(prefers-reduced-motion:no-preference){
${intensity>0?`.float{animation:lift ${8/intensity}s ease-in-out infinite alternate}.star{animation:blink 4s ease-in-out infinite alternate}.wire{animation:send ${6/intensity}s linear infinite}.shoot{animation:cross ${16/intensity}s linear infinite}`:''}
@keyframes lift{to{transform:translateY(-14px);opacity:.76}}@keyframes blink{to{opacity:.08}}@keyframes send{to{stroke-dashoffset:-460}}@keyframes cross{0%,8%,100%{opacity:0}3%{opacity:1}7%,100%{transform:translate(-330px,85px)}}}</style>
<rect width="1500" height="500" rx="26" fill="${t.hero}"/>
${['#037abf','#7336fc'].map((color,i)=>`<ellipse cx="${i?1300:200}" cy="250" rx="570" ry="360" color="${color}" fill="url(#${i?'violet':'aura'})"/>`).join('')}
${repeat(245,i=>`<circle class="star" style="animation-delay:-${(rnd()*8).toFixed(2)}s" cx="${~~(rnd()*1500)}" cy="${~~(rnd()*500)}" r="${i%14?0.95:2.35}" fill="${i%2?'#57deff':'#e9caff'}"/>`)}
<path class="shoot" d="M619 32l85-23-82 25Z" fill="#aaffff" opacity="0"/>
${repeat(2,i=>`<g transform="${i?'translate(1500 0) scale(-1 1)':'translate(0 0)'}" stroke="${i?t.purple:t.accent}" fill="none">
<g opacity=".38"><circle cx="750" cy="159" r="116" stroke-dasharray="2 11"/><path d="M0 245H307L388 164H627M0 268H320L344 292H402M0 384H325L345 364H510M0 128H237L275 166H342"/></g>
<path class="wire" stroke-width="3" stroke-dasharray="34 426" d="M0 245H307L388 164H627M0 384H325L345 364H510"/></g>`)}
${crystal(194,242,1.62,19,'#19dbff')}${crystal(86,321,.59,-23,'#608bff')}${crystal(314,143,.43,37,'#75ebff')}${crystal(1310,258,1.58,-18,'#a870ff')}${crystal(1410,155,.66,29,'#55daff')}${crystal(1183,356,.47,-41,'#739aff')}
<image x="654" y="60" width="192" height="192" href="${logo}"/>
<text x="760" y="332" font-weight="700" font-size="101" letter-spacing="18" text-anchor="middle" fill="url(#type)">AETHERTEK</text>
<text x="753" y="407" font-size="23" letter-spacing="7" text-anchor="middle" fill="#b9d7f5">TOOLS · PLUGINS · AUTOMATION</text>`
}
