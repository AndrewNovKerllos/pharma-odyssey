const fs=require('fs')
const html=fs.readFileSync('index.html','utf8').replace(/<script src="(assets\/.*?\.js)"><\/script>/g,(_,p)=>'<script>\n'+fs.readFileSync(p,'utf8')+'\n</script>')
let imgs=Object.fromEntries(['people','campus','scenes','end1','end2','team','end3'].map(n=>[n,fs.readFileSync('assets/'+n+'.png').toString('base64')]))
const single=html.replace(/const images=Object.fromEntries\(.*?\)\)<\/script>/,()=>`const images=Object.fromEntries(Object.entries(${JSON.stringify(imgs)}).map(([n,data])=>[n,URL.createObjectURL(new Blob([Uint8Array.from(atob(data),c=>c.charCodeAt(0))],{type:'image/png'}))]))</script>`)
if(!single.includes('createObjectURL'))throw Error('embed failed')
fs.mkdirSync('dist',{recursive:true});fs.writeFileSync('dist/index.html',single)

