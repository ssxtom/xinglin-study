const targetWord=w=>Object.hasOwn(material.refs,w)?w:Object.hasOwn(material.variants,w)?material.variants[w]:''
const cleanWord=s=>norm(s).replace(/-/g,' ').replace(/\s+/g,' ').replace(/\brandomised\b/g,'randomized').replace(/\bpractising\b/g,'practicing')
function spelling(u,v){
 if(!u)return '漏写单词'
 if(!v)return '多写单词'
 if(u===v)return ''
 if([['doctor','physician'],['study','trial'],['research','investigation'],['checkup','examination'],['constant','perpetual'],['illness','disease']].some(pair=>pair.includes(u)&&pair.includes(v)))return '可能是近义词，请核对语境'
 if(u.replace(/(s|es|ed|ing|ly)$/,'')===v.replace(/(s|es|ed|ing|ly)$/,''))return '词尾变化'
 if(u.length===v.length&&[...u].sort().join('')===[...v].sort().join(''))return '字母顺序'
 if(u.replace(/[aeiouy]/g,'')===v.replace(/[aeiouy]/g,''))return '元音拼写'
 const [short,long]=u.length<v.length?[u,v]:[v,u]
 if(long.length===short.length+1&&[...long].some((c,i)=>/[b-df-hj-np-tv-z]/.test(c)&&long.slice(0,i)+long.slice(i+1)===short))return u.length<v.length?'辅音漏写':'辅音多写'
 return '拼写或用词'
}
function align(input,goal){
 let u=tokens(input),v=tokens(goal)
 for(const w of v.filter(w=>w.includes('-'))){
  const list=w.split('-')
  for(let i=0;i<u.length;i++)if(u.slice(i,i+list.length).join('-')===w)u.splice(i,list.length,w)
 }
 const m=u.length,n=v.length,L=Array.from({length:m+1},(_,i)=>Array.from({length:n+1},(_,j)=>i+j))
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)L[i][j]=Math.min(L[i-1][j]+1,L[i][j-1]+1,L[i-1][j-1]+Number(u[i-1]!==v[j-1]))
 let rows=[],i=m,j=n
 while(i||j){
  let got='',word=''
  if(i&&j&&L[i][j]===L[i-1][j-1]+Number(u[i-1]!==v[j-1])){got=u[--i];word=v[--j]}
  else if(i&&L[i][j]===L[i-1][j]+1)got=u[--i]
  else word=v[--j]
  rows.unshift({got,word,type:spelling(got,word)})
 }
 return rows
}
function wordRows(o){
 if(o.ok&&o.self)return []
 if(o.ok&&cleanWord(o.input)!==cleanWord(o.goal))return tokens(o.input).map(word=>({word,got:word,type:''}))
 return align(o.ok?o.goal:o.input,o.goal)
}
function evidence(){
 const info={},results=[]
 for(const [,e] of ordered()){
  if(!['grade','drill'].includes(e.kind))continue
  const o=e.o
  if(o.self)continue
  const independent=!o.hint&&!o.gap
  const mode=o.style||'write'
  if(D[e.id]?.u===1&&D[e.id]?.k==='w'&&!o.gap&&e.kind==='grade')results.push({...o,day:e.day})
  for(const {got,word,type} of wordRows(o)){
   const w=targetWord(word)
   if(!w)continue
   const z=info[w]??={days:new Set(),modes:new Set(),bad:0,errors:[],delayed:false}
   if(type){
    z.bad++;z.errDay=e.day;z.type=type;z.got=got;z.id=e.id;z.ts=e.ts;z.open=true;z.days.clear();z.modes.clear();z.delayed=false;z.due=e.day+1
   }else if(independent){
    if(z.days.size&&e.day>=z.due)z.delayed=true
    z.days.add(e.day);z.modes.add(mode)
    if(e.kind==='grade'&&o.ok&&(!z.open||e.id===z.id))z.open=false
    z.due=e.day+(z.days.size>=3?7:z.days.size===2?3:1)
   }else if(o.hint){
    z.delayed=false;z.due=e.day+1
   }
   z.fold=!z.open&&z.delayed&&z.days.size>1&&z.modes.has('write')&&z.modes.has('listen')&&z.due>now()
  }
 }
 return {info,results}
}
let evidenceCache
const proofStats=()=>evidenceCache??=evidence()
function wordCards(x){
 return `<div class="worddeck">${tokens(a(x)).map(w=>{
 const k=targetWord(w),hook=material.hooks[k],z=proofStats().info[k]
 if(!hook||!/^[a-z0-9-]+$/.test(w))return ''
 const note=st.wordNotes[k],pref=st.votes[k]
 const root=hook[2]?`<a class="small green" href="https://medlineplus.gov/appendixa.html" target="_blank" rel="noreferrer">医学词素 · ${hook[2]} ↗</a>`:''
 return `<details class="wc" ${z?.fold?'':'open'}><summary>${esc(w)} <span>${esc(meaning[k])}</span> ${z?.fold?tag('间隔答对'):''}</summary>
 <div class="wcrow">${soundButton(w,esc('/'+IPA[k]+'/'),'single',1,'单词发音')}${B('单练',`drill('${w}',${x.id})`,'plain small')}</div>
 <p>${esc(note||(pref==='skip'?w.match(/.{1,3}/g).join(' · '):hook[0]))}</p><details class="more"><summary>${hook[2]?'词素与拼写':'联想与拼写'} · 展开</summary>${note?esc(hook[0])+'<br>':''}${esc(hook[1])} ${root}</details>
 <div class="tools">${B(note?'编辑联想':'我的联想',`ownWord('${k}')`,'plain small')}${B(pref==='use'?'✓ 有用':'有用',`voteWord('${k}','use',this)`,'small')}${B(pref==='skip'?'✓ 换成拼写':'换成拼写',`voteWord('${k}','skip',this)`,'small')}</div></details>`
 }).join('')}</div>`
}
function voteWord(k,v,el){
 st.votes[k]=st.votes[k]===v?'':v;save()
 if(view==='run')draw(false);else {el.textContent=st.votes[k]?'已记录':'已取消';toast('下次提示会按你的选择显示')}
}
function ownWord(w){
 modal('我的单词联想',`<div class="stack"><b>${esc(w)}　${esc(meaning[w])}</b><textarea id="myWord" class="answer" rows="4" maxlength="500">${esc(st.wordNotes[w])}</textarea>${B('保存',`saveWord('${w}')`,'btn')}</div>`)
}
function saveWord(w){
 const s=$('myWord').value.trim()
 if(s)st.wordNotes[w]=s;else delete st.wordNotes[w]
 $('dlg').close();draw(false)
}
function minimal(text,level){
 const list=tokens(text)
 if(level===1)return list.map(w=>w[0]+' ·'.repeat(Math.min(w.length-1,14))).join('　')
 return list.map(w=>{
  const k=targetWord(w),hint=material.hooks[k]
  if(!hint||st.votes[k]==='skip')return level===2?w[0]+'…'+w.slice(-1):esc(w.match(/.{1,3}/g).join(' · '))
  return esc(level===2?st.wordNotes[k]||hint[0]:hint[1])
 }).join('<br>')
}
function takeHint(){
 const h=run()
 h.hint=Math.min(3,h.hint+1)
 logAction('hint',{id:cur(h).id,level:h.hint+1,phase:h.phase})
 draw(false)
}
function hintUI(h,goal){
 return h.hint?`<div class="hint"><small>第 ${h.hint+1} 层 · ${['','首字母','轻提示','详细回忆'][h.hint]}</small><div>${minimal(goal,h.hint)}</div></div>`:''
}
function hintBtn(h){
 return h.hint>=3?'':B(ic('bulb',16)+['首字母','轻提示','详细回忆'][h.hint||0],'takeHint()','outline')
}
function detailErrors(o){
 const bad=wordRows(o).filter(t=>t.type)
 return !bad.length?'':`<div class="werr">${bad.map(({word,got,type})=>`<div class="spread wrap"><div><small class="red">${type}</small><div>${esc(got||'—')} → <b>${esc(word||'删去')}</b></div></div>${targetWord(word)?B('单练这个词',`drill('${word.replace(/'/g,'')}',${o.id})`,'outline small'):''}</div>`).join('')}</div>`
}
let drillCtx
function drill(w,id,full=false,style='write'){
 drillCtx={w,id,full,style,level:0}
 paintDrill()
}
function drillHint(){
 let d=drillCtx
 d.draft=$('dtext').value;d.level++;logAction('hint',{id:d.id,level:d.level+1,phase:'word'});save();paintDrill()
}
function blindSound(el,goal){
 const tmp={dataset:{sound:goal,speed:1},classList:el.classList,setAttribute:(...args)=>el.setAttribute(...args)}
 speak(tmp)
}
function paintDrill(){
 const d=drillCtx,x=D[d.id],goal=d.full?a(x):d.w
 const cn=d.full?x.c:meaning[targetWord(d.w)]||x.c
 modal(d.full?'回到原题':'单词重练',`<div class="stack"><div class="tools">${tag('Unit '+x.u)}${tag(d.full?kind[x.k]:'单词','blue')}</div><div class="prompt center">${d.style==='listen'?B(speaker+' 播放听写','blindSound(this,drillCtx.w)','outline'):esc(cn)}</div>
 ${d.level?`<div class="hint">${minimal(goal,d.level)}</div>`:''}
 <form class="stack" onsubmit="event.preventDefault();submitDrill()"><input class="answer" id="dtext" maxlength="1000" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="输入英文" value="${esc(d.draft||'')}"><div class="spread">${d.level<3?B('提示','drillHint()','plain','type="button"'):'<span></span>'}<button class="btn">核对</button></div></form>
 ${d.full?'':B(d.style==='listen'?'切换为看中文':'切换为听写',`drill('${d.w}',${d.id},false,'${d.style==='listen'?'write':'listen'}')`,'plain')}</div>`)
 $('dtext').focus()
}
function submitDrill(){
 const d=drillCtx,x=D[d.id],goal=d.full?a(x):d.w,input=$('dtext').value.trim()
 if(!input)return toast('请先作答')
 const ok=d.full?right(x,input):cleanWord(input)===cleanWord(goal)
 const o={id:d.id,goal,input,ok,style:d.style,hint:!!d.level,level:d.level}
 if(d.full)record(x,o);else logAction('drill',{id:d.id,o})
 save()
 const action=ok&&!d.level?d.full?B('完成','finishDrill()','btn'):B('回原题复测',`drill('${d.w}',${d.id},true)`,'btn'):B('再试一次',`drill('${d.w}',${d.id},${d.full},'${d.style}')`,'btn')
 modal(!ok?'再核对一次':d.level?'试试不用提示':'独立答对',`<div class="stack"><div class="en">${esc(goal)}</div>${ok?'':compare(input,goal).html}${soundButton(goal,'听读音')}${action}</div>`)
}
function finishDrill(){$('dlg').close();draw(false)}
function weakWords(){
 const list=Object.entries(proofStats().info).filter(([,z])=>z.open).sort((a,b)=>b[1].ts-a[1].ts||b[1].bad-a[1].bad)
 return `<section class="card stack"><div class="spread"><h2>单词错题</h2>${tag(list.length+' 项')}</div>${list.map(([w,z])=>`<div class="spread wrap"><div><b>${esc(w)}</b>　${esc(meaning[w])}<br><small>${esc(z.type)} · ${esc(z.got||'漏写')} · ${fmt(z.errDay)}</small></div>${B('单词 → 原题',`drill('${w}',${z.id})`,'outline')}</div>`).join('')||'<p>没有待复测的词。完整原题独立写对后，错词会从这里移出。</p>'}</section>`
}
function metrics(){
 let {results:rows}=proofStats(),seen=new Map(),delayed=[],after=[]
 for(const o of rows){
  const z=seen.get(o.id)
  if(z&&z.day<o.day)delayed.push(o)
  if(z?.level)after.push(o)
  seen.set(o.id,o)
 }
 const ratio=(a,f)=>a.length?count(a,f)+' / '+a.length:'暂无记录'
 const win=o=>o.ok&&!o.hint
 return `<section class="card stack"><h2>Unit 1 · 回忆效果</h2>${[['无提示写对',ratio(rows,win)],['使用过提示',ratio(rows,o=>!!o.level)],['跨日再答时独立写对',ratio(delayed,win)],['上一次用提示后独立写对',ratio(after,win)],['出现字母或词尾错误',ratio(rows,o=>!o.ok&&wordRows(o).some(t=>/元音|字母|辅音|词尾/.test(t.type))) ]].map(([name,num])=>`<div class="spread"><span>${name}</span><b>${num}</b></div>`).join('')}<small>统计新版完整作答，含重试。口述靠自己核对，不做语音评分。单词跨日复习正确且听写、默写都通过才暂时折叠，到期会重新展开。</small></section>`
}
function pilot(){
 const n=Object.values(proofStats().info).filter(z=>z.open).length
 return `<section class="pilot"><div><small>UNIT 01　/　回忆训练</small><h2>临床实践</h2><p>37 个词组　·　77 个目标词</p></div><div class="tools">${B(st.runs.pilot?'继续练习':'开始分组背诵',"start('pilot',ids(D.filter(x=>x.k==='w'&&x.u===1)),'learn')",'btn')}${B('错词 '+n,"go('wrong')",'outline')}${B('效果','pilotReport()','plain')}${B('词根','rootShelf()','plain')}</div></section>`
}
function pilotReport(){modal('练习记录',metrics())}
function switchStyle(mode){
 const h=run();if(h.draft||h.hint||h.feedback)return
 h.style=mode;h.spoken=false;if(st.prefs.mode!=='rotate')st.prefs.mode=mode;draw(false)
}
function styleUI(h){
 if(h.feedback)return ''
 return `<div class="modes">${[['write','默写'],['say','先说再写'],['listen','听写']].map(([k,s])=>B(s,`switchStyle('${k}')`,h.style===k?'active':'',h.hint||h.draft?'disabled':'')).join('')}</div>`
}
function pilotPrompt(h,x){
 const dict=h.phase==='full'&&h.style==='listen'&&!h.feedback
 return `${h.phase==='full'?styleUI(h):''}<div class="prompt center">${dict?B(speaker+' 播放听写','blindSound(this,a(cur(run())))','outline'):esc(x.c)}<div class="small mut">${x.id===22||x.id===6?'动词短语':'名词短语'} · 主答案 ${tokens(a(x)).length} 词${x.alt?' · 接受讲义备选':''}</div></div>${h.phase==='full'&&h.style==='say'&&!h.feedback?'<p class="center">先说出英文，再写下来。提交后点读核对发音。</p>':''}`
}
function rootShelf(){
 const blocks=material.families.map(([root,explain,match])=>{
 const ids=[...new Set(match.flatMap(w=>material.refs[w]))]
 return '<details class="wc"><summary>'+esc(root)+' <span>'+ids.length+' 道</span></summary><p>'+esc(explain)+'</p>'+ids.map(id=>B('U'+D[id].u+' · '+esc(a(D[id]))+'　'+esc(D[id].c),"$('dlg').close();start('one"+id+"',["+id+"],'learn')","plain small")).join('')+'</details>'
 }).join('')
 modal('反复出现的医学词素','<div class="stack"><p>展开查看有关词组，点选一道进入学习。</p>'+blocks+'<a class="green small" href="https://medlineplus.gov/appendixa.html" target="_blank" rel="noreferrer">词素依据 · MedlinePlus ↗</a></div>')
}
