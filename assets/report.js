function report(){
show('生涯报告','<div id="reportSave" aria-live="polite">正在生成 PNG 长图…</div><canvas id="sheet" width="1200" height="2450"></canvas>'+btn('知识自测与复盘','test()'))
let el=$('sheet'),ctx=el.getContext('2d'),ink='#153849',teal='#107366',grey='#506b7a',mint='#dbf3e9',cream='#eff5f3'
function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
function text(s,x,y,size=25,col=ink,w=1050,bold=false){ctx.font=(bold?'700 ':'400 ')+size+'px "Microsoft YaHei",sans-serif';ctx.fillStyle=col;ctx.fillText(s,x,y,w)}
function line(points,color,width=2,fill=''){
ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();if(fill){ctx.fillStyle=fill;ctx.fill()}}
function wrap(s,x,y,n){let k=0;for(let p of s.split('\n'))for(let j=0;j<p.length;j+=n)text(p.slice(j,j+n),x,y+k++*35,24,grey)}
rect(0,0,1200,2450,cream);rect(0,0,1200,446,ink)
text('药途    /    PHARMA ODYSSEY     ·     生涯档案  '+pad(g.end+1),64,80,25,'#7adfc6',640)
text(stories[g.end][0],60,184,67,'white',635,true)
text(g.name+'  ·  '+roles[g.r][0],65,249,32,'white',645)
text(profile(g)+' · '+modes[g.mode]+' · '+g.score+' 分　/　'+(g.aid?'公益优先':'稳健经营'),65,313,27,mint)
text('历时 '+g.v[1]+' 年　　结余 '+g.v[0]+' 亿元　　'+(won(g)?'已通关':'已终止'),65,380,26,mint)
let image=new Image()
function paint(){let i=g.end%12,w=image.naturalWidth/4,h=image.naturalHeight/3;ctx.drawImage(image,i%4*w+3,Math.floor(i/4)*h+3,w-6,h-6,745,24,398,398)}
rect(40,476,1120,460,'white')
text('经营画像',80,540,32,ink,360,true);text('项目资金 · 亿元',615,540,32,ink,430,true)
let [m,t,s,r,p]=g.v,vals=[Math.min(100,Math.max(0,m*3)),Math.max(0,100-t*4),s,r,p]
function point(i,n){let u=i*2*Math.PI/5-Math.PI/2;return [311+Math.cos(u)*n,742+Math.sin(u)*n]}
for(let j=1;j<5;j++)line(Array.from({length:6},(_,i)=>point(i,j*30)),'#d2e2e2')
line([...vals,vals[0]].map((n,i)=>point(i,n*1.2)),teal,4,'#12bc972f')
;['资金 '+m,'用时 '+t,'安全 '+s,'声誉 '+r,'公益 '+p].forEach((v,i)=>{let [x,y]=point(i,166);text(v,x-48,y+10,21)})
let series=[g.start[0],...g.log.map(x=>x.v[0])],lo=Math.min(...series,0),hi=Math.max(...series,1)
let pts=series.map((x,i)=>[648+i*32,840-(x-lo)/(hi-lo)*220])
for(let n=0;n<=4;n++){line([[648,620+55*n],[1096,620+55*n]],'#dae8e7');text((hi-(hi-lo)*n/4).toFixed(1),580,629+55*n,20,grey)}
line(pts,teal,5);pts.forEach(([x,y],i)=>{rect(x-4,y-4,8,8,ink);if(i%2===0)text(i,x-7,879,19,grey)})
text('资金按每亿 3 分、效率按 100 − 4 × 年数折算，均限 0～100。',82,918,18,grey)
text('十四次抉择',65,1000,34,ink,450,true)
text('决策效果含身份、新闻与随机修正',718,1000,22,grey,410)
g.log.forEach(({id,i,d},j)=>{let y=1062+j*57;if(j%2===0)rect(45,y-38,1110,54,mint)
text(pad(j+1),65,y,23,teal);text(all[id][1],121,y,23,ink,245,true);text(all[id][i+4][0],393,y,22,ink,298);text(delta(d).replaceAll('　',' '),714,y,19,grey,405)})
let key=g.log.reduce((x,y)=>Math.abs(x.d[0])>Math.abs(y.d[0])?x:y)
text('关键复盘',65,1902,31,ink,260,true)
text('资金变动最大的一步　'+all[key.id][1]+' · '+all[key.id][key.i+4][0]+'　'+delta(key.d),65,1954,24,teal,1070)
wrap(stories[g.end][1],65,2001,41)
text('知识自测　'+(g.test.length?g.test.filter(Boolean).length+' / '+g.test.length+' 答对':'尚未测评'),65,2150,30,ink,800,true)
text(g.test.length?'建议回顾　'+(g.test.map((ok,i)=>ok?'':stages[i]).filter(Boolean).join('、')||'已答题目全部正确'):'阅读知识卡后，可在结算页完成独立自测。',65,2202,24,grey,800)
text('累计收集　'+a.ends.length+' 个结局　'+a.badges.length+' 项成就　'+a.seen.length+' 张知识卡',65,2252,23,teal,805)
let web=/^https?:$/.test(location.protocol),url=web?location.origin+location.pathname:'',code=qrcode(0,'M')
qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8']
code.addData(url||'药途 · '+stories[g.end][0]+' / '+roles[g.r][0]+' / '+g.v[1]+' 年 / 结余 '+g.v[0]+' 亿元 / '+profile(g));code.make()
let n=code.getModuleCount(),k=Math.floor(235/(n+8));rect(890,2110,242,242,'white')
for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(code.isDark(y,x))rect(1011-Math.floor(n*k/2)+x*k,2231-Math.floor(n*k/2)+y*k,k,k,ink)
text(web?'扫码体验游戏':'扫码查看生涯摘要',924,2383,21,ink,210)
text(web?url:'离线版 · 二维码仅含本局摘要',65,2332,22,grey,790)
text('挑战码 '+g.code,65,2364,19,grey,790)
text('虚构制药经营游戏　 /　 V0.5　 /　 仅供科普体验',65,2393,20,grey)
const save=$('reportSave'),filename='药途-'+stories[g.end][0]+'.png'
function fail(){
  save.innerHTML='图片生成失败，请重试。'+btn('重新生成','report()')
}
function ready(blob){
  if(!el.isConnected)return
  if(!blob||!blob.size)return fail()
  const url=URL.createObjectURL(blob)
  const link=document.createElement('a')
  link.href=url
  link.download=filename
  link.className='primary'
  link.style.cssText='display:block;border-radius:12px;text-align:center;font-weight:bold;text-decoration:none'
  link.textContent='下载 PNG 长图'
  const hint=document.createElement('small')
  hint.textContent='若未自动下载，请长按下方原图或右键另存为。'
  const preview=new Image()
  preview.alt='生涯报告原图'
  preview.style.cssText='display:block;width:100%;height:auto;margin:12px 0;border-radius:16px'
  preview.src=url
  el.replaceWith(preview)
  save.replaceChildren(link,hint)
  // Keep the URL alive while the image can be saved, including by long press.
  const modal=$('modal')
  const observer=new MutationObserver(()=>{
    if(modal.open&&preview.isConnected)return
    observer.disconnect()
    setTimeout(()=>URL.revokeObjectURL(url),60000)
  })
  observer.observe(modal,{childList:true,subtree:true,attributes:true,attributeFilter:['open']})
}
image.onload=()=>{
  if(!el.isConnected)return
  try{paint();el.toBlob(ready,'image/png')}catch{fail()}
}
image.onerror=fail
image.src=images['end'+(1+Math.floor(g.end/12))]
}
