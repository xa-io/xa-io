import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const read=p=>JSON.parse(fs.readFileSync(p+'.json','utf8'))
const c=read('config/profile'), t=read('config/theme'), d=read('generated/public'), s=c.sections
const repos=d.repos.filter(r=>!c.exclude.includes(r.name)), url='https://github.com/xa-io/'
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const num=x=>x.toLocaleString('en-US')
const sum=k=>repos.reduce((a,r)=>a+r[k],0)
const loop=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
let body='',files={}
const txt=(x,y,str,size=18,col='white',weight=400,anchor='start',extra='')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${col}" font-weight="${weight}" text-anchor="${anchor}" ${extra}>${esc(str)}</text>`
const box=(x,y,w,h,color,r=4,b='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}" stroke="${b}"/>`
function svg(path,w,h,art){
 files[path]=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="${esc(t.font)}">${art}</svg>`
 fs.writeFileSync(path,files[path]+'\n')
}
const center=x=>'<p align="center">'+x+'</p>\n'
const heading=x=>'<h3>'+x+'</h3>\n'
import banner from './banner.mjs'
const png=id=>'data:image/png;base64,'+fs.readFileSync('assets/'+id+'.png').toString('base64')
if(s.banner){
 if(c.banner==='assets/banner.svg')svg(c.banner,1500,500,banner(t,png('Aethertek'),c.animation))
 else files[c.banner]=fs.readFileSync(c.banner)
 body+='<img src="'+esc(c.banner)+'" width="100%" alt="Aethertek — Tools, plugins and automation"/>\n'
}
if(s.intro)body+=center('<strong>'+esc(c.intro)+'</strong>')
if(s.links)body+=center(Object.entries(c.links).map(([name,href])=>`<a href="${esc(href)}">${esc(name)}</a>`).join('　 · 　'))
function panel(id,w,h,alt,draw,width='100%'){
 for(const mode of ['dark','light'])svg('generated/'+id+'-'+mode+'.svg',w,h,draw(...t[mode]))
 return `<picture><source media="(prefers-color-scheme: dark)" srcset="generated/${id}-dark.svg"><img width="${width}" alt="${esc(alt)}" src="generated/${id}-light.svg"/></picture>`
}
const product=(kind,item)=>{
 const [name,desc,slug,icon,repo]=item
 const r=repos.find(x=>x.name===repo), plugin=kind==='plugins'
 const app=d.apps?.[slug], ver=plugin?d.versions[name]:app?.version||r?.tag
 const label=plugin?(name==='XA Zod'?'Private':'Dalamud'):'Windows'
 const href='https://aethertek.io/'+kind+'/'+slug+'.html'
 return linkCard(slug,name,desc,href,icon,[label,ver&&'v'+ver.replace(/^v/,''),app?num(app.total)+' Aethertek downloads':r?.downloads?num(r.downloads)+' GitHub downloads':''].filter(Boolean).join('   ·   '))
}
function linkCard(id,title,desc,href,icon,meta,extra=''){
return '<a href="'+esc(href)+'">'+panel(id,480,extra?178:148,title+' — '+desc+' '+meta+' '+extra,(bg,card,line,fg,m,a)=>
box(1,1,478,extra?176:146,card,14,line)+box(20,22,4,23,a,2)+
(icon?'<image x="400" y="14" width="62" height="62" href="'+png(icon)+'"/>':'')+
txt(35,43,title,24,fg,700)+txt(20,88,desc,20,fg)+txt(20,124,meta,16,a,550)+(extra?txt(20,153,extra,16,m):''),'49%')+'</a>'
}
const grid=cards=>{for(let i=0;i<cards.length;i+=2)body+=center(cards.slice(i,i+2).join(' '))}
if(s.apps){body+=heading('Desktop applications');grid(read('config/applications').map(x=>product('applications',x)))}
if(s.plugins){
 body+=heading('Dalamud plugins')
 grid(read('config/plugins').map(x=>product('plugins',x)).concat(linkCard('install','Install the plugins','Add the feed in XIVLauncher.','https://github.com/xa-io/MyDalamudPlugins#installation',null,'Setup guide   ↗')))
}
if(s.projects){
body+=heading('On GitHub')
grid(c.projects.flatMap(([name,desc])=>{
 const r=repos.find(x=>x.name===name)
 if(!r)return []
 const lang=Object.entries(r.languages).sort((a,b)=>b[1]-a[1])[0]?.[0]
 return [linkCard('repo-'+name,name,desc,url+name,null,[lang,r.stars+(r.stars===1?' star':' stars'),r.forks+(r.forks===1?' fork':' forks'),r.tag,num(r.downloads)+' downloads'].filter(Boolean).join('  ·  '),'Pushed '+r.push.slice(0,10))]
}))
}
if(s.calendar){
body+=heading('Development activity')
body+=panel('calendar',960,188,num(d.total)+' contributions since '+d.days[0][0],(bg,card,line,fg,m,a)=>{
 const colors=[card,'#126b80','#1bc2de','#647aff',t.purple]
 const start=new Date(d.days[0][0]).getUTCDay()
 const step=954/Math.ceil((start+d.days.length)/7)
 return d.days.map(([date,l],i)=>box(4+Math.floor((i+start)/7)*step,5+((i+start)%7)*18,step-3,15,colors[l],3)).join('')+
 txt(4,166,num(d.total)+' contributions',20,fg,650)+txt(250,166,d.days[0][0]+'  —  '+d.days.at(-1)[0],17,m)+txt(746,166,'Less',16,m)+loop(5,i=>box(792+i*21,152,16,16,colors[i]))+txt(905,166,'More',16,m)
})+'\n'
}
if(s.stats)body+=panel('stats',960,110,'Public repository totals', (bg,card,line,fg,m,a)=>['Repositories','Stars','Forks','Package downloads'].map((label,i)=>box(1+i*242,2,231,102,card,12,line)+txt(116+i*242,49,num([repos.length,sum('stars'),sum('forks'),sum('downloads')][i]),32,a,700,'middle')+txt(116+i*242,81,label,17,fg,500,'middle')).join(''))+'\n'
if(s.languages){
const bytes={}
for(const r of repos)for(const [k,v] of Object.entries(r.languages))bytes[k]=(bytes[k]||0)+v
const all=Object.entries(bytes).sort((a,b)=>b[1]-a[1]), total=Object.values(bytes).reduce((a,b)=>a+b,0)
const top=all.slice(0,5)
if(all.length>5)top.push(['Other',all.slice(5).reduce((a,b)=>a+b[1],0)])
if(total)body+=heading('Languages by code size')+panel('languages',960,112,'Language distribution by bytes',(bg,card,line,fg,m)=>{
let x=3
return top.map(([name,n],i)=>{
 const w=954*n/total, left=6+i%3*320,y=54+Math.floor(i/3)*37,color=t.palette[i]
 x+=w
 return box(x-w,6,w,13,color,0)+box(left,y-13,13,13,color,6)+txt(left+24,y,name,18,fg,550)+txt(left+260,y,(n/total<0.0005?'<0.1':(100*n/total).toFixed(1))+'%',17,m,400,'end')
}).join('')
})+'\n'
}
if(s.releases){
 const tags=repos.filter(r=>r.tag).sort((a,b)=>b.push.localeCompare(a.push))
 if(tags.length)body+=heading('Latest stable releases')+tags.map(r=>'<a href="'+url+r.name+'/releases/latest">'+esc(r.name)+' · '+esc(r.tag)+'</a>').join('　 /　 ')
}
if(s.recent)body+=heading('Recently pushed')+repos.filter(r=>r.push).sort((a,b)=>b.push.localeCompare(a.push)).slice(0,4).map(r=>`<a href="${url+r.name}">${r.name}</a> · ${r.push.slice(0,10)}<br>`).join('\n')+'\n'
body+=center('<sub>GitHub &amp; Aethertek · '+d.date+' UTC · <a href="https://aethertek.io/">aethertek.io</a></sub>')
if(!body.trim()||/undefined|NaN/.test(body+Object.values(files).join('').replace(/data:image\/(?:jpeg|png);base64,[A-Za-z0-9+\/=]+/g,'')))throw Error('Invalid output')
for(const [,link] of body.matchAll(/(?:src|srcset|href)="([^"]+)"/g)){
 if(link.startsWith('https://'))new URL(link)
 else if(!files[link])throw Error('Invalid reference '+link)
}
fs.writeFileSync('README.md',body)
if(process.argv.includes('--preview')){
const html=body.replace(/(src|srcset)="([^"]+)"/g,(_,key,p)=>key+'="data:image/'+(p.endsWith('.png')?'png':'svg+xml')+';base64,'+Buffer.from(files[p]).toString('base64')+'"')
fs.writeFileSync('../XA-IO-preview.html',`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Aethertek · GitHub profile</title><style>body{background:#0d1117;color:#f0f6fc;font:16px/1.55 system-ui;margin:auto;max-width:940px;padding:3%}main{border:1px solid #303945;border-radius:16px;padding:3%}a{color:#56d9cf;text-decoration:none}a:hover{text-decoration:underline}img{vertical-align:middle}h3{border-top:1px solid #303945;padding-top:24px;margin-top:28px}p{margin:12px 0}sub{opacity:.8}@media(prefers-color-scheme:light){body{background:white;color:#172031}a{color:#00776e}main,h3{border-color:#d0d7de}}@media(max-width:600px){main{max-width:92vw}a picture img{width:100%;margin-bottom:8px}body{font-size:14px}}</style><main>${html}</main>`)
}
console.log(repos.length,sum('stars'),sum('forks'),sum('downloads'),d.total)


