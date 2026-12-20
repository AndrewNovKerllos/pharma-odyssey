let mode=1,seed=Math.floor(Math.random()*1e8),skills=[],quick=false
const challenge=()=>[seed,mode,role,aid,...skills].join('-')
const teamFace=i=>sprite('team',3+i,3,3,npc[i][0])
function setup(){
let h='<p>多年以后，你还记得那间空荡荡的办公室。今天，第一笔预算到账了。</p><div class="tabs">'+modes.map((m,i)=>btn(m,'setMode('+i+')',i===mode?'on':'')).join('')+'</div>'+note(markets[Math.floor(rng(seed,6)*7)][0],markets[Math.floor(rng(seed,6)*7)][1]+'。'+['基础预算 +7 亿，展示基础数值，不参与完美结局。','显示基础趋势。','预算 −5 亿，额外运营成本。','预算 −9 亿，隐藏提示，周期性风险。','身份、方向、预算修正和两项天赋由种子决定。'][mode])
h+='<div class="row"><b>'+(mode===4?'命运抽取':'天赋六选二')+'　'+skills.length+' / 2</b>'+btn('换一组','reroll()')+'</div><div class="tal">'+offer(seed).map(i=>btn(talents[i][0]+'<small>'+talents[i][1]+'</small>','toggleSkill('+i+')',skills.includes(i)?'on':'')).join('')+'</div><div class="split">'+btn('今日同局','daily()')+btn('输入挑战码','loadSeed()')+'</div>'
let preview=newRun(firm,role,aid,seed,mode,skills)
h+=note(roles[preview.r][0]+'　·　起步 '+preview.start[0]+' 亿',skills.length===2?'挑战码 '+challenge()+'　·　同码、同选择、同互动可复现。':'选满两项天赋后生成挑战码。')+btn('签署创业计划　→','launchRun()','primary')
show('02　/　命运交织',h)}
function setMode(i){mode=i;skills=i===4?offer(seed).slice(0,2):[];setup()}
function reroll(){seed=Math.floor(Math.random()*1e8);setMode(mode)}
function toggleSkill(i){if(mode===4)return
if(skills.includes(i))skills=skills.filter(t=>t!==i);else skills=skills.slice(-1).concat(i)
setup()}
function daily(){let date=new Date();seed=+(''+date.getFullYear()+pad(date.getMonth()+1)+pad(date.getDate()));role=seed%12;aid=0;mode=1;render();skills=offer(seed).slice(0,2);setup()}
function loadSeed(){let input=prompt('粘贴完整挑战码，包含两个天赋编号');if(!input)return;if(!/^\d+(-\d+){5}$/.test(input.trim()))return alert('请输入完整挑战码')
let [sd,md,r,u,x,y,...rest]=input.trim().split('-').map(Number)
if(rest.length||![sd,md,r,u,x,y].every(i=>Number.isInteger(i)&&i>=0)||sd>=1e8||md>4||r>11||u>1||x===y||![x,y].every(i=>offer(sd).includes(i)))return alert('挑战码无效，请检查是否选了两个天赋。')
seed=sd;mode=md;role=r;aid=u;render();skills=md===4?offer(sd).slice(0,2):[x,y];setup()}
function launchRun(){if(g)return;if(skills.length!==2)return alert('请先选两个天赋')
$('modal').close();g=newRun(firm.trim()||'云澜制药',role,aid,seed,mode,skills);g.code=challenge();update();window.scrollTo(0,0)}
function cast(){
if(!g)return show('六位伙伴',npc.map(([name,job,s],i)=>talk(i,s)).join(''))
show('伙伴与命运',note(roles[g.r][0]+' · '+modes[g.mode]+' · '+markets[g.market][0],markets[g.market][1]+'。'+g.skills.map(i=>talents[i][0]).join(' / ')+'<br>挑战码 '+g.code)+npc.map(([name,job,s],i)=>talk(i,s+'　好感 '+g.rel[i])).join('')+(g.end<0?'<small>八项隐藏属性在结局时揭晓。</small>':traits()))}
function talk(i,s){return '<div class="line speech">'+teamFace(i)+'<div><b>'+npc[i][0]+' · '+npc[i][1]+'</b><br><span>'+s+'</span></div></div>'}
function traits(){return '<div class="traits">'+hidden.map((t,i)=>'<span>'+t+' '+g.z[i]+'<progress max="100" value="'+g.z[i]+'"></progress></span>').join('')+'</div>'}
function verdict(){
let fav=g.rel.indexOf(Math.max(...g.rel)),w=g.log.filter(x=>x.d[0]>0).length,p=g.log.filter(x=>x.d[4]>=3).length,risk=g.safe<70?'安全评价曾跌破 70，下一轮记得给复核留出预算。':g.z[6]>65?'高压让进度变快，也挤占了休息时间。':g.z[1]<50?'现金周转的代价是决策权流失。':'你给团队保留了应对突发事件的余地。'
return '你有 '+w+' 次净回款，'+p+' 次明显提升了公益。在六位伙伴中，'+npc[fav][0]+' 与你最默契（'+g.rel[fav]+'）。'+risk}
const tasks=['两轮融资谈判','文件核对','预算分配','新闻发布会','董事会投票','医保谈判模拟']
function miniButton(){let m=g.mini[g.n],k=g.n>>1
if(g.n%2!==1||k>5)return ''
return m?.done?'<small>互动 · '+tasks[k]+(m.pass?'　✓ 加成将在选择后结算':'　未达标，仍可决策')+'</small>':btn('✦ '+tasks[k]+'　·　争取额外加成 →','mini()','side')}
function mini(){
let k=g.n>>1,x=g.mini[g.n]??={round:0,score:0},h=''
if(x.done||g.after||g.n%2===0||k>5)return
if(k===0)h=talk(1,x.round?'我还要知道，遇到风险后由谁决定暂停？':'两轮谈判。第一轮，怎样让我看清资金用途？')+(x.round?btn('由独立委员会按风险评估决定','bid(2)')+btn('交给销售负责人','bid(0)'):btn('只展示预计估值','bid(0)')+btn('展示分期预算和用途','bid(2)'))
if(k===1){let no=g.seed%8+1;h='<p>定稿版本为 V'+no+'，归档规则要求两处编号一致。找出登记错误的文件。</p>'+['会议纪要','资料目录','附件索引'].map((t,i)=>btn(t+' · V'+(no+(i===g.seed%3?1:0)),'finishMini('+(i===g.seed%3)+')','choice')).join('')}
if(k===2)h='<p>10 份预算分给审查与服务。审查至少 4 份，服务至少 5 份。</p><input aria-label="审查份额" type="range" id="parts" min="0" max="10" value="7" oninput="document.getElementById(\'num\').textContent=this.value+\' / \'+(10-this.value)"><b id="num">7 / 3</b>'+btn('确认分配','finishMini(+$(\'parts\').value>=4&&+$(\'parts\').value<=5)','primary')
if(k===3)h=talk(4,x.round?'会公开不确定性吗？':'记者提问：早期结果能代表最终获益吗？')+(x.round?btn('只谈亮点','bid(0)')+btn('同时说明局限','bid(2)'):btn('还需要更多证据','bid(2)')+btn('一定成功','bid(0)'))
if(k===4)h='<p>选两位伙伴支持提案，合计好感至少 105。已获得 '+x.score+'。</p>'+npc.map(([n],i)=>i===x.first?'':btn(n+' '+g.rel[i],'vote('+i+')')).join(' ')
if(k===5){let floor=39+g.seed%11;h='<p>虚构议价演练。每份成本 '+floor+' 元，支付方上限 '+(floor+6)+' 元。两次报价机会，需同时满足双方约束。</p><input id="quote" type="number" value="55">'+(x.round?'<p>上次报价未达成一致。</p>':'')+btn('提交报价','quoteBid('+floor+')','primary')}
show(tasks[k]+' · 可选，不占题数',h)}
function bid(x){let m=g.mini[g.n];m.score+=x;m.round++;save();if(m.round===2)finishMini(m.score===4);else mini()}
function vote(i){let m=g.mini[g.n];m.score+=g.rel[i];if(m.round)finishMini(m.score>=105);else{m.first=i;m.round=1;save();mini()}}
function quoteBid(n){let m=g.mini[g.n],x=+$('quote').value;if(x>=n&&x<=n+6)finishMini(true);else if(m.round)finishMini(false);else{m.round=1;save();mini()}}
function finishMini(pass){let m=g.mini[g.n];m.done=true;m.pass=pass;$('modal').close();tone(pass?784:220,.45);update()}
function rewind(){if(!g?.undo||g.end>=0)return
let old=g.undo;g=old;g.used=true;update()}
function summary(){
let h=note('最佳成绩 '+a.best+'　·　累计 '+a.runs+' 局','本地身份胜率仅统计已完成的生涯。图鉴稀有度为十万局混合难度模拟频次，互动按 60% 通过率抽样。')
h+=roles.map(([t],i)=>{let [n,w]=a.byRole[i];return '<div class="row">'+t+'<small>'+w+' / '+n+'　'+(n?(w/n*100).toFixed(1)+'%':'未体验')+'</small></div>'}).join('')
show('历史成绩',h)}
function poster(){
show('分享海报',btn('下载海报','savePoster()','primary')+'<canvas width="900" height="1370" id="poster"></canvas>')
let p=$('poster'),c=p.getContext('2d'),im=new Image(),i=g.end%12
c.fillStyle='#102f40';c.fillRect(0,0,900,1370)
function label(t,y,size,color='#fff'){c.font='bold '+size+'px Microsoft YaHei,sans-serif';c.fillStyle=color;c.fillText(t,50,y,800)}
label('药途　/　命运交织　　 NO.'+pad(g.end+1),969,30,'#7ee7cd')
label(stories[g.end][0],1068,75);label(roles[g.r][0]+'　·　'+profile(g)+'　·　'+g.score+' 分',1145,36)
label('挑战码　'+g.code,1235,35,'#7ee7cd');label('同局挑战　/　14 次抉择，你会走向哪里？',1302,26)
p.pic=im;p.paint=()=>{let w=im.naturalWidth/4,h=im.naturalHeight/3;c.drawImage(im,i%4*w+3,Math.floor(i/4)*h+3,w-6,h-6,0,0,900,900)}
im.onload=p.paint;im.src=images['end'+(1+Math.floor(g.end/12))]}
async function savePoster(){let p=$('poster');await p.pic.decode();p.paint();let link=document.createElement('a');link.href=p.toDataURL();link.download='药途-命运海报.png';link.click()}

