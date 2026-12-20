function rng(seed,n=0){let x=(seed+Math.imul(n+1,0x9e3779b9))>>>0;x=Math.imul(x^x>>>16,0x21f0aaad);x=Math.imul(x^x>>>15,0x735a2d97);return ((x^x>>>15)>>>0)/4294967296}
function offer(seed){let b=talents.map((_,i)=>i);return Array.from({length:6},(_,i)=>b.splice(Math.floor(rng(seed,i)*b.length),1)[0])}
const cap=x=>Math.min(100,Math.max(0,x))
const pools=stages.map((_,i)=>all.map((c,j)=>j).filter(j=>(j<81||j>=127&&j<169)&&all[j][0]===i))
const blank=()=>({runs:0,wins:0,ends:[],seen:[],badges:[],roles:[],history:[],byRole:roles.map(()=>[0,0]),byEnd:stories.map(()=>0),best:0})
function newRun(name,r,aid,seed=1,mode=1,skills=offer(seed).slice(0,2)){
let draw=n=>rng(seed,n)
if(mode===4){r=Math.floor(draw(7)*12);aid=+(draw(8)<.5);skills=offer(seed).slice(0,2)}
let [,m,s,h,p]=roles[r],v=[Math.max(1,m-3*aid+[7,0,-5,-9,Math.floor(draw(9)*13)-6][mode]),0,s,h,p+10*aid],deck=[r<9?81+r:100+r-9]
for(let i=1;i<14;i++){let list=pools[i>>1].filter(k=>!deck.includes(k));deck[i]=list[Math.floor(draw(10+i)*list.length)]}
deck[2]=103+r*2;deck[10]=104+r*2
let rel=Array(6).fill(50),z=[37,74,60,56,50,55,18,38]
for(let t of skills){
if(t===0)v[0]+=5
if(t===2)rel=rel.map(x=>x+8)
if(t===11)v[3]+=8
if(t===12)v[4]+=10
if(t===13)v[2]+=8
if(t>=23&&t<=28)rel[[4,5,0,2,3,1][t-23]]+=20
for(let [id,k] of [[1,0],[8,4],[9,5],[16,1],[17,2],[18,7],[29,3]])if(t===id)z[k]+=id===1||id===16||id===17?18:20}
return {seed,mode,skills,market:Math.floor(draw(6)*7),z,rel,name,r,aid,v,start:v.slice(),deck,n:0,log:[],after:false,end:-1,low:v[0],safe:v[2],new:[],test:[],flip:quiz.map((_,i)=>draw(i+30)<.5),flags:{},mini:{},bonus:0,score:0}}
function result(g){
let [m,t,s,r,p]=g.v,f=g.flags,[inv,ctrl,loy,eth,reg,fam,stress,net]=g.z
if(f.stop)return 22
if(g.r===5&&f.home)return 24
if(m<=0)return f.retry||g.r===7?23:0
if(t>15)return 1
if(r<40)return 2
if(s<60)return 3
if(f.sale)return 21
if(f.control||ctrl<28)return 16
if(f.license)return 17
if(f.abroad)return 18
if(f.patent&&m<10)return 19
if(m>=10&&t<=11&&s+r+p===300&&reg>=50&&eth>=50&&g.mode!==0)return 4
if(g.clean===14&&g.bonus>=4)return 35
if(g.r===7&&m>=5&&r>=75)return 25
if(g.cat)return 31
if(g.r===0&&f.campus||g.r===4&&inv>=70)return 32
if(stress>=77)return 28
if(loy<47||g.rel.filter(x=>x<43).length>=3)return 29
if(fam>=73&&t>=11)return 34
if(g.market===4&&m<9)return 33
if(s===100&&reg>=75&&g.r!==4&&r<92)return 26
if(inv>=72&&m<9)return 27
if(p>=95&&r<88)return 30
if(t>=14.5)return 5
if(m<=3)return 6
if(r<67)return 7
if(s<90)return 8
if(m>=10&&p<75)return 20
if(m>=10&&p<85)return 9
if(p<85)return 10
if(p>=95&&m<8)return 11
if(r>=92&&s<100)return 12
if(r<86)return 13
if(t>12)return 14
return 15}
const won=g=>g.end>=4&&![22,23,24,28,29,33].includes(g.end)
function destiny(g,id,i,d,notes){
let {r,n,skills:L,z,rel,market:b}=g,h=k=>L.includes(k),f=g.flags
let positive=d[0]>0,care=d[4]>=3,research=d[2]>=3
if(r===5&&id===114&&i===1)f.home=true
if(r===5&&id===113&&i===1)f.control=true
if(r===0&&id===103&&i===0)f.campus=true
if(/虚拟猫咪|猫咪荣誉/.test(all[id][4+i][0]))g.cat=true
if(r===9&&f.control&&!f.legal){f.legal=1;z[1]+=12;d[3]+=4;notes.push('合约把关')}
if(r===10&&care)d[3]+=2
if(r===11&&d[1]>1&&(f.auto||0)<2){f.auto=(f.auto||0)+1;d[1]-=.5}
if(h(4)&&d[0]<=-3){d[0]++;z[2]-=2}
if(h(5)){if(care)d[4]+=2;if(positive)d[0]--}
if(h(6)&&d[1]>1&&(f.work||0)<2){f.work=(f.work||0)+1;d[1]-=.5;z[6]+=6}
if(h(19)&&d[1]>1)rel[1]+=3
if(h(20)&&n<3&&d[1]>=1){d[1]-=.5;d[2]-=2}
if(h(21)&&d[3]<0)d[3]=Math.min(0,d[3]+2)
if(h(15)&&!f.fund&&g.v[0]+d[0]<=3){f.fund=1;d[0]+=3;notes.push('逆境融资')}
if(b===0&&positive)d[0]++
if(b===1&&positive)d[0]--
if(b===2&&care)d[4]+=2
if(b===3&&d[1]>1)d[3]-=2
if(b===4&&n>=10&&positive)d[0]-=2
if(b===5&&care)d[3]+=2
if(b===6&&research)z[0]+=3
if(g.mode===0&&n%3===0)d[2]++
if(g.mode===2&&n%4===0)d[0]--
if(g.mode===3&&n%3===0){d[0]--;d[2]-=3;d[3]-=2}
let task=g.mini[n]
if(task?.done){
if(task.pass){g.bonus++;let j=[0,2,3,4,3,0][n>>1];d[j]+=j===0?1:2;if(n===3&&h(22))d[2]+=4;notes.push('互动成功')}
else notes.push('互动未通过')
if(n===1&&h(14)){rel[1]+=4;rel[5]+=4}}
let k=positive?1:research?0:care?2:3
const shifts=[[6,-3,2,4,0,-2],[-4,6,-3,-3,-4,3],[1,-4,5,1,6,1],[0,1,0,2,1,2]][k]
let fav=shifts.indexOf(Math.max(...shifts))
if(rel[fav]>=70){d[3]+=1;notes.push(npc[fav][0]+'支持')}
if(rel[fav]<35)d[3]-=2
g.rel=rel.map((x,j)=>cap(x+shifts[j]))
notes.push(npc[fav][0]+'好感 ↑')
let effects=[research?6:positive?-2:1,positive?-9:1,positive?-5:care?4:1,care?4:positive?-4:1,research?6:positive?-4:1,d[1]>1?4:-1,(d[1]<=.5?7:d[1]>=1.5?-1:3)-(h(10)?2:0),positive||care?4:1]
g.z=z.map((x,j)=>cap(x+effects[j]))
if(g.z[4]<36)d[2]-=2
if(g.z[7]>=70&&positive)d[0]++
if(g.z[3]<40)d[3]-=2
if(g.z[6]>75)d[3]-=1
if(g.z[2]<40)d[0]-=1
if(g.z[1]<35)f.control=true
if(g.z[0]>=72&&research)d[2]++
if(g.z[5]>=70&&g.v[0]<4&&!f.support){d[0]+=2;f.support=true;notes.push('家庭援助')}
if(!positive&&d[2]>=0&&d[3]>=0)g.clean=(g.clean||0)+1
if(n===5){let min=Math.min(...g.rel),who=g.rel.indexOf(min),top=g.rel.indexOf(Math.max(...g.rel))
g.deck[6]=min<41?169+who:[177,178,176,179,179,175][top]}
}
function branch(g,id,i,label){
let f=g.flags
if(g.n===0){f.path=i;f.disclose=i===0&&g.r===6;f.control=g.r===5&&i===1}
if(/专利/.test(all[id][1]))f.patent=true
if(id===90){if(i===1)f.control=true;if(i===0||i===3)f.control=false}
if(id===94||id===97||id===98){if(i===1)f.sale=true}
if(id===97&&i===3)f.retry=true
if(id===95&&i===2)f.license=true
if(id===96&&i===1)f.abroad=true
if(id===98&&i===0)f.control=false
if(id===99&&i===0)f.stop=true
if(g.n===3)g.deck[4]=[92,90,91,93][f.path]
if(g.n===7)g.deck[8]=g.v[0]<=7?97:f.control?94:f.path===2||g.v[4]>=80?95:96
if(g.n===11){if(g.v[2]<85&&!f.sale)g.deck[12]=99;else if(f.control&&!f.sale)g.deck[12]=98}
}
function apply(g,i,archive){
if(g.after||g.end>=0||!Number.isInteger(i)||i<0||i>3)return
let id=g.deck[g.n],c=all[id],o=c[4+i],d=o.slice(1),old=g.v,st=g.n>>1,r=g.r,notes=[]
branch(g,id,i,o[0])
const perk=(j,x)=>{d[j]+=x;notes.push(roles[r][5])}
if(r===0&&g.n<6&&d[2]>0)perk(2,2)
if(r===1&&d[0]>0)perk(0,1)
if(r===2&&st===3&&d[4]>0)perk(4,4)
if(r===3&&st===4&&d[1]>=1&&!g.flags.fast){perk(1,-.5);g.flags.fast=true}
if(r===4&&g.n%2===0&&rng(g.seed,g.n+40)<.45)perk(0,2)
if(r===5&&!g.flags.cash&&old[0]+d[0]<8){g.flags.cash=true;perk(0,3)}
if(r===6&&st===4&&g.flags.disclose)perk(3,4)
if(r===7&&d[0]<=-2||r===8&&st===5&&d[0]<0)perk(0,1)
let [,j,b]=news[st]
if(j===0?(b<0?d[j]>0:d[j]<0):d[j]>0){d[j]+=b;notes.push('行业动态')}
let kk=[2,3,4].filter(q=>d[q]!==0),k=kk[Math.floor(rng(g.seed,g.n+50)*kk.length)]
if(k)d[k]+=[g.skills.includes(3)?0:-1,0,0,1][Math.floor(rng(g.seed,g.n+70)*4)]
destiny(g,id,i,d,notes)
g.v=old.map((x,j)=>j<2?x+d[j]:Math.min(100,Math.max(0,x+d[j])))
g.log.push({id,i,v:g.v,d:g.v.map((x,j)=>x-old[j]),notes})
g.n++;g.low=Math.min(g.low,g.v[0]);g.safe=Math.min(g.safe,g.v[2]);g.after=true
if(!archive.seen.includes(id))archive.seen.push(id)
if(g.n===14){
g.end=result(g);g.score=Math.max(0,Math.round(g.v.slice(2).reduce((a,b)=>a+b)+Math.min(40,g.v[0])+g.bonus*5-g.v[1]*3+(won(g)?40:0)));archive.best=Math.max(archive.best,g.score);archive.byRole[r][0]++;archive.byRole[r][1]+=Number(won(g));archive.byEnd[g.end]++;archive.runs++;if(won(g))archive.wins++
if(!archive.ends.includes(g.end))archive.ends.push(g.end)
if(!archive.roles.includes(r))archive.roles.push(r)
archive.history.unshift({name:g.name,r,score:g.score,end:g.end,v:g.v});archive.history.length=Math.min(20,archive.history.length)}
earn(g,archive)}
const awards=[
['第一步','完成 1 题',g=>g.n>=1],
['猫咪董事','选用虚拟猫咪吉祥物',g=>g.log.some(x=>all[x.id][4+x.i][0].includes('虚拟猫咪'))],
['文件驯兽师','处理文件名迷宫',g=>g.log.some(x=>all[x.id][1]==='文件名迷宫')],
['临床协调者','完成临床阶段',g=>g.n>=8],
['第一粒药','走完上市阶段',g=>g.n>=12],
['七关见闻','完成全部决策',g=>g.n===14],
['逆风翻盘','资金一度不超过 3 亿后通关',g=>won(g)&&g.low<=3],
['时间管理者','11 年内通关',g=>won(g)&&g.v[1]<=11],
['公益之星','公益满分通关',g=>won(g)&&g.v[4]===100],
['安全卫士','安全始终至少 80 并通关',g=>won(g)&&g.safe>=80],
['再接再厉','经历项目终止',g=>g.end>=0&&!won(g)],
['群星汇聚','达成唯一完美结局',g=>g.end===4],
['声名远播','声誉满分',g=>g.v[3]===100],
['四季同行','完成 3 局',(g,a)=>a.runs>=3],
['多面人生','体验 12 种身份',(g,a)=>a.roles.length===12],
['行业观察员','收集 30 道题',(g,a)=>a.seen.length>=30],
['百科全书','收集 180 道题',(g,a)=>a.seen.length===180],
['记忆长廊','解锁 8 个结局',(g,a)=>a.ends.length>=8],
['终章收藏家','解锁全部结局',(g,a)=>a.ends.length===36],
['温故知新','完成自测',g=>g.test.length===7],
['知识达人','自测全部答对',g=>g.test.filter(Boolean).length===7],
...roles.map((r,i)=>[r[5],'以「'+r[0]+'」完成生涯',g=>g.r===i&&g.n===14])]
function earn(g,a){g.new=[];awards.forEach(([name,,test],i)=>{if(!a.badges.includes(i)&&test(g,a)){a.badges.push(i);g.new.push(name)}})}
function profile(g){let [m,t,s,r,p]=g.v;return p>=95?'患者权益倡导者':s>=98?'风险守门人':m>=12?'资本规划师':t<=11?'效率派领航员':r>=90?'公众沟通者':'务实协调者'}
function story(g){
let x=g.log[0],y=g.log[8],z=g.log[13]
return '当初，你以「'+roles[g.r][0]+'」的身份带着 '+g.start[0]+' 亿元项目预算走进园区。第一次会议上，你选择了「'+all[x.id][x.i+4][0]+'」。第九次抉择，面对「'+all[y.id][1]+'」，你决定「'+all[y.id][4+y.i][0]+'」。\n'+stories[g.end][1]+'\n档案最后一页记录着「'+all[z.id][z.i+4][0]+'」。这段 '+g.v[1]+' 年的旅程留下了 '+g.v[0]+' 亿元账面余额和 '+g.v[4]+' 分社会价值。下一次，你会把哪一项选择留给不同的人来决定？'}
awards.push(...modes.map((m,i)=>[m+'之旅','完成一局'+m,g=>g.end>=0&&g.mode===i]),...npc.map(([name],i)=>[name+'的信任','好感达到 75',g=>g.rel[i]>=75]),
['交涉新手','互动挑战成功一次',g=>g.bonus>=1],['全能经理','通过六项互动',g=>g.bonus===6],['猫咪接班','达成猫咪结局',g=>g.end===31],['铁肩','压力达到 80',g=>g.z[6]>=80],['创意总监','创新达到 90',g=>g.z[0]>=90],['创业常客','完成十局',(g,a)=>a.runs>=10])

