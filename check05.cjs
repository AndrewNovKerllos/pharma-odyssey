const fs=require('fs'),vm=require('vm'),assert=require('node:assert')
const html=fs.readFileSync('dist/index.html','utf8'),modules=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1])
assert.equal(modules.length,10)
let saved={},dom={},draws=0
const canvas=new Proxy({},{get:()=>()=>{draws++}})
function element(){return {innerHTML:'',getContext:()=>canvas,showModal(){this.open=true},scrollIntoView(){},insertAdjacentHTML(){},click(){},close(){}}}
const context=vm.createContext({console,assert,atob,URL,Blob,Image:class{naturalWidth=1448;naturalHeight=1086;complete=true},document:{addEventListener(){},body:{},getElementById(id){return dom[id]??=element()},createElement:element},localStorage:{getItem:k=>saved[k],setItem:(k,v)=>saved[k]=v},innerWidth:390,window:{scrollTo(){}},location:{protocol:'file:'},confirm:()=>true})
modules.forEach((s,i)=>vm.runInContext(s,context,{filename:'inline-'+i+'.js'}))
vm.runInContext(`
for(let roleId=0;roleId<12;roleId++){
selectRole(roleId);direction(roleId%2);start();setMode(roleId%5);if(mode!==4){toggleSkill(offer(seed)[0]);toggleSkill(offer(seed)[1])}launchRun();cast()
for(let n=0;n<14;n++){
assert.equal(($('panel').innerHTML.match(/class="choice"/g)||[]).length,4)
if(n%2===1&&n<12){mini();if(n===1||n===7){bid(2);bid(2)}if(n===3||n===5)finishMini(true);if(n===9){vote(0);vote(1)}if(n===11){$('quote').value=40;quoteBid(40)}assert(g.mini[n].done)}
choose((n+roleId)%4);assert(g.after);advance()
}
assert(g.end>=0);assert($('panel').innerHTML.includes('生涯报告'))
test();for(let j=0;j<7;j++)answer(1)
report();poster();summary();cast();logbook();help();for(let i=0;i<4;i++)gallery(i)
viewEnd(g.end);reset()}
location.protocol='https:';location.origin='https://example.org';location.pathname='/game/';start();daily();launchRun();for(let n=0;n<14;n++){choose(0);advance()}
report();console.log('UI simulation passed',a.runs,'games',g.end)`,context)
assert(draws>4000)
console.log('Drawing calls',draws)
