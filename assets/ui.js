const $=id=>document.getElementById(id),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const slot='odyssey05',pad=i=>String(i).padStart(2,'0')
let g=null,a=blank(),role=0,aid=0,firm='云澜制药',audio,timer,beat=0
try{let saved=JSON.parse(localStorage.getItem(slot));if(saved){g=saved.g;a=saved.a}}catch{}
function save(){try{localStorage.setItem(slot,JSON.stringify({g,a}));$('saved').textContent='✓ 已保存到当前浏览器'}catch{$('saved').textContent='存储不可用，请在本次完成'}}
function tone(f,t=.2,delay=0,vol=.035){
if(!timer||!audio)return
let o=audio.createOscillator(),v=audio.createGain(),b=audio.currentTime+delay
o.frequency.value=f;v.gain.setValueAtTime(.0001,b);v.gain.exponentialRampToValueAtTime(vol,b+.02);v.gain.exponentialRampToValueAtTime(.0001,b+t);o.connect(v).connect(audio.destination);o.start(b);o.stop(b+t+.02)}
function sound(){
if(timer){clearInterval(timer);timer=null;audio.suspend()}else{
try{audio??=new AudioContext();audio.resume();timer=setInterval(()=>{let f=[262,330,392,494,440,392,330,294,220,262,330,392,330,294,247,196][beat++%16];f*=(g?.end===4?1.5:g?.n>=10?1.12:g?.n>=5?.89:1);tone(f,1.3,0,.014);if(beat%4===1)tone(f/2,2,0,.02)},480);tone(523)}catch{$('music').textContent='声音不可用';return}}
$('music').textContent=timer?'♫ 声音开':'♫ 声音关'}
document.addEventListener('pointerover',e=>{if(e.target.closest('button')&&!e.target.closest('button').contains(e.relatedTarget))tone(784,.09,0,.009)})
document.addEventListener('click',()=>tone(440,.12,0,.025))
function sprite(file,i,cols,rows,alt=''){
let x=i%cols,y=Math.floor(i/cols)
return '<span class="sprite"><img alt="'+esc(alt)+'" src="'+images[file]+'" style="width:'+cols*102+'%;height:'+rows*102+'%;left:'+(-x*102-1)+'%;top:'+(-y*102-1)+'%"></span>'}
const face=i=>sprite(i<9?'people':'team',i%9,3,3,roles[i][0]),cg=i=>sprite('end'+(1+Math.floor(i/12)),i%12,4,3,stories[i][0])
const btn=(t,f,c='')=>'<button class="'+c+'" onclick="'+f+'">'+t+'</button>',note=(t,d)=>'<div class="note"><b>'+t+'</b>'+d+'</div>'
function sparks(n,slow=false){return Array.from({length:n},(_,i)=>'<i class="spark '+(slow?'slow':'')+'" style="left:'+i*93/n+'%;animation-delay:'+(slow?-i%8:i%7*.12)+'s;background:'+(slow?'#fff8':['#ffc341','#4bfde1','#ff8190'][i%3])+'"></i>').join('')}
function render(){
let done=g&&g.end>=0&&!g.after,idx=g?Math.max(0,g.n-(g.after||done?1:0)):0,stage=idx>>1,r=g?g.r:role,c=g?all[g.deck[idx]]:null,L=g?.log.at(-1),v=g?g.v:[roles[r][1]-3*aid,0,roles[r][2],roles[r][3],roles[r][4]+10*aid]
document.body.className=g?'playing'+(v[0]<=0?' danger':'')+(done&&g.end===4?' perfect':''):''
$('stats').innerHTML=v.map((x,i)=>{let bad=[x<=4,x>13,x<70,x<50,false][i],d=g?.after?L.d[i]:0;return '<div class="'+(bad?'risk':'')+'"><small>'+['项目资金','研发用时','安全评价','企业声誉','社会价值'][i]+'</small>'+(d?'<em class="'+(i===1||d<0?'cost':'gain')+'">'+(d>0?'+':'')+d+'</em>':'')+'<div><b>'+x+'</b><small class="unit">'+['亿元','/ 15 年','/ 100','/ 100','/ 100'][i]+'</small></div><span style="width:'+Math.max(0,Math.min(100,x/[45,15,100,100,100][i]*100))+'%"></span></div>'}).join('')
let season=Math.min(3,idx>>2),scene=g?.after&&!done,category=idx===0?'身份序章':[2,10].includes(idx)?'身份剧情':idx===6?'伙伴事件':g?.deck[idx]>=127?'经营事件':g?.deck[idx]>=90?'因果事件':g?.deck[idx]>=60?'中国药事':g?.deck[idx]<42?'园区事件':'项目决策'
let art=done?cg(g.end):scene?sprite('scenes',idx===11?5:g.deck[idx]>=90?1:[0,0,0,2,1,4,2][stage],3,2):sprite('campus',season,2,2)
let hero=done?'<small>ENDING　'+pad(g.end+1)+' / 36</small><h1>'+stories[g.end][0]+'</h1>':g?'<div class="avatar">'+face(r)+'<div><b>'+esc(g.name)+'</b><br><small>'+roles[r][0]+' · '+roles[r][5]+'</small></div></div><p>'+stages[stage]+'　/　'+c[1]+'</p>':'<small>PHARMA ODYSSEY　 /　 生涯版</small><h1>药途 · 命运交织</h1><p>一家公司，十四次抉择。你会成为怎样的制药人？</p>'
$('art').innerHTML='<div class="picture film">'+art+'<div class="top"><span class="glass">'+(done?esc(g.name):scene?'决策档案　'+pad(idx+1):['春 · 园区晨曦','夏 · 科研新城','秋 · 产业园落日','冬 · 万家灯火'][season])+'</span></div><div class="bottom">'+hero+'</div>'+(!done&&!scene&&season===1?'<div class="rain"></div>':'')+(done&&won(g)||scene&&idx===11?sparks(done&&g.end===4?110:45):!done&&!scene&&(season===0||season===3)?sparks(11,true):'')+'</div><div class="path">'+stages.map((t,i)=>'<b class="'+(i<stage||done?'past':stage===i?'now':'')+'">'+t+'</b>').join('')+'</div>'
$('news').innerHTML='<b>'+(g?'虚构快讯':'生涯档案')+'</b><span>'+(g?(done?'生涯结束，已收录本局结局及知识卡。':markets[g.market][0]+'　·　'+news[stage][0]):'已完成 '+a.runs+' 局　·　结局 '+a.ends.length+'/36　·　成就 '+a.badges.length+'/50　·　知识卡 '+a.seen.length+'/180')+'</span>'
if(g?.after && typeof requestAnimationFrame==='function'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
let money=$('stats').querySelector('b'),before=v[0]-L.d[0],t0=performance.now()
function tick(t){let p=Math.min(1,(t-t0)/450);money.textContent=Math.round(before+L.d[0]*(1-(1-p)**3));if(p<1&&money.isConnected)requestAnimationFrame(tick)}
requestAnimationFrame(tick)}
let h=''
if(!g){h='<div class="row"><h2>选择你的出身</h2><small>01 / 创始人</small></div><div class="roles">'+roles.map((z,i)=>btn(face(i)+z[0],'selectRole('+i+')',role===i?'on':'')).join('')+'</div>'+note(roles[r][5]+'　·　'+(r===7?'挑战开局':r===5?'资金充裕':roles[r][0]),roles[r][6])+'<label>公司名称<input id="firm" maxlength="18" value="'+esc(firm)+'" oninput="firm=this.value"></label>经营方向<div class="split">'+btn('稳健经营','direction(0)',!aid?'on':'')+btn('公益优先 · 预付 3 亿','direction(1)',aid?'on':'')+'</div>'+btn('下一步 · 抽取天赋　→','start()','primary')}
else if(done){h='<div class="eyebrow">'+(g.end===4?'★ 唯一完美结局':won(g)?'通关 · 仍有遗憾':'生涯终止')+'　/　'+profile(g)+'</div><h2>'+stories[g.end][0]+'</h2><p class="story">'+story(g)+'</p>'+note('决策画像 · '+g.score+' 分',verdict())+'<div class="split">'+btn('八维属性','cast()')+btn('分享海报','poster()')+'</div>'+btn('查看生涯报告 · 下载长图','report()','primary')+'<div class="split">'+btn(g.test.length===7?'自测回顾':'知识自测 '+g.test.length+'/7','test()')+btn('结局图鉴','gallery(0)')+btn('再来一局','reset()')+'</div>'}
else if(g.after){h='<div class="eyebrow">决策回顾　'+pad(g.n)+' / 14</div><h2>'+c[4+L.i][0]+'</h2><p>'+delta(L.d)+'</p>'+(L.notes.length?'<small>本次触发　'+L.notes.join(' · ')+'</small>':'')+note(c[1]+' · 知识卡',c[3])+(g.new.length?'<div class="reward">★ '+g.new.join('　·　')+'</div>':'')+(g.undo?btn('↶ 逆天改命 · 撤回这次选择','rewind()'):'')+btn(g.end>=0?'揭晓我的结局':'继续　→','advance()','primary')}
else{
h='<div class="row"><span class="eyebrow">'+stages[stage]+'　/　'+category+'</span><b>'+pad(idx+1)+' / 14</b></div><progress max="14" value="'+idx+'"></progress><h2>'+c[1]+'</h2><p>'+c[2]+'</p>'+miniButton()+c.slice(4).map((o,i)=>btn('<i>'+'ABCD'[i]+'</i><span>'+o[0]+'<small>'+hint(o)+'</small></span>','choose('+i+')','choice')).join('')+note('决策提示',v[0]<=4?'现金告急，结算时资金必须为正。':v[2]<70?'安全评价偏低，注意风险复核。':v[3]<50?'合作伙伴信心不足，关注声誉。':v[1]>=12?'只剩 '+Math.max(0,15-v[1])+' 年，谨慎安排时间。':g.deck[idx]>=90&&g.deck[idx]<=99?'这件事来自此前的选择。合作与控制权可能改变最终结局。':'箭头为基础趋势，实际结算受身份、行业动态与随机波动影响。')}
$('panel').innerHTML='<div class="screen">'+h+'</div>'
if(g&&!done&&!g.after){
let who=idx===6?[0,1,2,3,4,5,5,2,0,1,4][g.deck[6]-169]:[0,1,5,3,0,3,2,2,1,4,5,1,3,4][idx]
let line=g.rel[who]<38?'我们需要重新谈谈。':g.rel[who]>=70?'我支持你的决定。':npc[who][2]
$('news').insertAdjacentHTML('beforeend','<div class="tip">'+talk(who,line)+'</div>')
}
}
function hint(o){if(g.mode===3)return "结果未知";if(g.mode===0)return "基础值 · "+delta(o.slice(1));return o.slice(1).map((x,j)=>x?'<span class="'+(x<0||j===1?'cost':'gain')+'">'+keys[j]+(x<0?'↓':'↑')+(Math.abs(x)>4?(x<0?'↓':'↑'):'')+'</span>':'').filter(Boolean).join('　')}
function delta(d){return d.map((x,j)=>x?keys[j]+(x>0?'+':'')+x+units[j]:'').filter(Boolean).join('　')||'指标持平'}
function selectRole(i){role=i;render()}
function direction(i){aid=i;render()}
function update(){save();render();if(innerWidth<=880)$('panel').scrollIntoView({block:'nearest'})}
function start(){if(!g)setup()}
function choose(i){if(g.skills.includes(7)&&!g.used&&g.n<13&&!g.after){delete g.undo;g.undo=JSON.parse(JSON.stringify(g))}else delete g.undo;apply(g,i,a);update();if(g.new.length||g.n===12)[523,659,784,1046].forEach((f,j)=>tone(f,.38,j*.11));else if(g.v[0]<=4||g.v[2]<70)tone(165,.45)}
function advance(){if(!g.after)return;delete g.undo;g.after=false;update();if(g.end>=0)[330,440,523,660,880].forEach((x,i)=>tone(won(g)?x:x*.55,.7,i*.18))}
function reset(){if(g&&g.end<0&&!confirm('放弃当前进度？已收集的成就和知识卡会保留。'))return;firm=g?.name||firm;g=null;role=0;aid=0;skills=[];seed=Math.floor(Math.random()*1e8);mode=1;update();window.scrollTo(0,0)}
function show(t,h){$('heading').textContent=t;$('info').innerHTML=h;if(!$('modal').open)$('modal').showModal();$('modal').scrollTop=0}
function logbook(){show('研发日志',g?.log.length?g.log.map(({id,i,d,notes},j)=>note(pad(j+1)+'　'+all[id][1],all[id][4+i][0]+'<br>'+delta(d)+'<br>'+notes.join(' · ')+'<hr>'+all[id][3])).join(''):'开局作出决策后即可查阅。')}
function gallery(tab){
let h='<div class="tabs">'+['结局 '+a.ends.length+'/36','成就 '+a.badges.length+'/50','知识 '+a.seen.length+'/180','最近生涯'].map((t,i)=>btn(t,'gallery('+i+')',i===tab?'on':'')).join('')+'</div>'
if(tab===0)h+='<div class="gallery">'+stories.map(([t],i)=>a.ends.includes(i)?btn(cg(i)+t+'<small> · 模拟 '+(frequency[i]/1000).toFixed(3)+'%</small>','viewEnd('+i+')'):'<div class="locked">◇　'+pad(i+1)+'　未解锁</div>').join('')+'</div>'
if(tab===1)h+='<div class="gallery">'+awards.map(([t,d],i)=>'<div class="medal '+(a.badges.includes(i)?'':'locked')+'"><span>'+('✦◆✚♛✿✧'[i%6])+'</span><b>'+t+'</b><small>'+d+'</small></div>').join('')+'</div>'
if(tab===2)h+=a.seen.length?a.seen.map(i=>'<details><summary>'+stages[all[i][0]]+' · '+all[i][1]+'</summary>'+all[i][3]+'</details>').join(''):'作出选择后收集知识卡。'
if(tab===3)h+=btn('按身份查看胜率与最佳成绩','summary()')+note('共 '+a.runs+' 局，通关 '+a.wins+' 局','已体验 '+a.roles.length+' 种身份，展示最近 20 局。')+a.history.map(x=>note(esc(x.name)+' · '+stories[x.end][0],roles[x.r][0]+' / '+x.v[1]+' 年 / '+x.v[0]+' 亿元 · '+x.score+' 分')).join('')
show('生涯图鉴',h)}
function viewEnd(i){show(stories[i][0],'<div style="max-width:380px;margin:12px auto">'+cg(i)+'</div><p>'+stories[i][1]+'</p>'+btn('返回图鉴','gallery(0)'))}
function help(){show('经营指南',note('每局 14 题，每题四选一','选择身份和方向后抽取两项天赋。六项可选互动不占题数，失败无扣分。伙伴好感影响第 7 题，八项隐藏属性结算时揭示。天赋撤回只重置本局选择，图鉴保留已见内容。公益优先预付 3 亿，公益加 10。首次决策将影响第 5 题，第 9、13 题还可能因资金、风险和股权改变。')+note('结局条件','允许临时透支。结算时资金必须为正，用时不超过 15 年、安全至少 60、声誉至少 40。主动终止等剧情优先。完美结局还需要非新手模式、合规与伦理至少 50、保留独立经营权、避开特殊终章、11 年内完成、结余至少 10 亿且三项评价满分。')+note('行业动态','新闻为虚构，每个阶段影响两次选择。箭头显示基础方向，双箭头表示较大变化。随机波动最多改变一项评价 1 分。')+note('关于资料','中国药事题与美国 FDA 流程分别标明来源。角色与金额均为虚构。知识自测不影响结局。音效默认关闭，存档仅限当前浏览器。')+refs.map(([n,u])=>'<a href="'+u+'" target="_blank" rel="noopener">'+n+' ↗</a>').join(' · '))}
function test(){
let n=g.test.length,q=quiz[n],h=g.test.map((ok,i)=>{let [t,s,,r]=quiz[i];return '<details><summary>'+(ok?'✓ ':'× ')+t+'</summary>'+s+' · <a href="'+refs[r][1]+'" target="_blank" rel="noopener">'+refs[r][0]+' ↗</a></details>'}).join('')
show('独立知识自测 · '+n+'/7',n===7?note('得分 '+g.test.filter(Boolean).length+'/7','点击题目查看参考答案与来源。')+h+btn('更新生涯报告','report()','primary'):'<h3>'+q[0]+'</h3>'+[1,2].map(i=>g.flip[n]?3-i:i).map(i=>btn(q[i],'answer('+i+')','choice')).join('')+h)}
function answer(i){if(g.test.length>=7)return;g.test.push(i===1);earn(g,a);save();test();if(g.new.length)$('info').insertAdjacentHTML('afterbegin','<div class="reward">★ '+g.new.join('　')+'</div>')}
render();save()

