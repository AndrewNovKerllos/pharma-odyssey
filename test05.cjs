const fs=require('fs'),assert=require('node:assert')
let seed=77;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
eval(['base','world','fate','career'].map(s=>fs.readFileSync('assets/'+s+'.js','utf8')).join('\n;\n')+`
assert.equal(all.length,180)
for(let c of all){assert.equal(c.length,8);for(let o of c.slice(4))assert(o.length===6&&o.slice(1).every(Number.isFinite))}
let a=blank()
for(let j=0;j<100000;j++){
let g=newRun('测试',j%12,j%2,j,j%5)
for(let n=0;n<14;n++){assert.equal(all[g.deck[n]][0],n>>1);if(n%2===1&&n<12)g.mini[n]={done:true,pass:Math.random()<.6};apply(g,Math.floor(Math.random()*4),a);g.after=false}
assert(g.end>=0&&new Set(g.deck).size===14&&Number.isFinite(g.score))
if(j===0){g.test=Array(7).fill(true);earn(g,a)}
}
console.log(a.byEnd,a.seen.length,awards.length,a.badges.length,all.map((_,i)=>i).filter(i=>!a.seen.includes(i)))
fs.writeFileSync('assets/frequency.js','const frequency='+JSON.stringify(a.byEnd))
let doc='# 药途 V0.5 · 命运交织\\n\\n每局 14 题，每题四选一。互动为可选加成。以下出现次数来自 10 万局混合模式随机选择模拟，每项互动按 60% 成功率模拟。频次不是玩家达成概率。\\n\\n'
for(let [title,list] of [['身份',roles.map(x=>[x[0],x[6]])],['天赋',talents],['结局',stories.map(([t,d],i)=>[t+'（'+a.byEnd[i]+' 次）',d])],['成就',awards]])doc+='## '+title+'\\n\\n'+list.map(([t,d],i)=>(i+1)+'. **'+t+'**　'+d).join('\\n')+'\\n\\n'
fs.writeFileSync('药途-V0.5-图鉴与题库.md',doc+'## 题库\\n\\n'+all.map(([st,t,d,k,...o],i)=>'### '+(i+1)+' · '+stages[st]+' · '+t+'\\n\\n'+d+'\\n\\n'+o.map((a,j)=>'ABCD'[j]+' '+a[0]).join(' / ')+'\\n\\n'+k).join('\\n\\n'))
`)
