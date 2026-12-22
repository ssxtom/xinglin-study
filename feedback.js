// Character edits run from the typed word to the expected word. Keep both offsets for highlighting.
function spellEdits(got,want){
 const a=got,b=want,m=a.length,n=b.length
 const d=Array.from({length:m+1},(_,i)=>Array.from({length:n+1},(_,j)=>i+j))
 const swap=(i,j)=>i>=2&&j>=2&&a[i-2]===b[j-1]&&a[i-1]===b[j-2]
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1),swap(i,j)?d[i-2][j-2]+1:Infinity)
 let i=m,j=n,edits=[]
 function step(x,y,kind){
  const end=j,stop=i;i-=x;j-=y
  edits.unshift({i,j,end,stop,kind,have:a.slice(i,stop),need:b.slice(j,end)})
 }
 while(i||j){
  if(i&&j&&a[i-1]===b[j-1]){i--;j--}
  else if(swap(i,j)&&d[i][j]===1+d[i-2][j-2])step(2,2,'swap')
  else if(i&&j&&d[i][j]===1+d[i-1][j-1])step(1,1,'replace')
  else if(j&&d[i][j]===1+d[i][j-1])step(0,1,'missing')
  else step(1,0,'extra')
 }
 return edits
}
function fragment(w,e){
 let p=0,blocks=material.parts[w]||[w]
 for(let part of blocks){
  const end=p+part.length
  if(e.j<end||end===w.length){
   let l=p,r=end
   if(part.length>6||part.length<2){l=Math.max(0,e.j-2);r=Math.min(w.length,e.end+2)}
   return {left:l,right:Math.max(r,e.end),s:w.slice(l,Math.max(r,e.end))}
  }
  p=end
 }
}
function repairCue(w,e){
 const cues=Object.entries(material.repairs[w]||{}).sort(([a],[b])=>a.length-b.length)
 for(const [key,cue] of cues){
  const from=w.indexOf(key),end=from+key.length
  if((e.j<end&&e.end>from)||(e.kind==='extra'&&e.j>=from&&e.j<=end))return cue
 }
 return ''
}
function errorKind(got,word){
 if(!word)return '多写单词'
 if(!got)return '漏写单词'
 if(got==='tooth'&&word==='teeth')return '单复数变化'
 if(cleanWord(got)===cleanWord(word))return ''
 if([['physician','doctor'],['drug','medicine','medication'],['disease','illness'],['study','trial','research','investigation'],['checkup','examination'],['constant','perpetual'],['care','nursing'],['therapy','treatment'],['advisor','adviser']].some(a=>a.includes(got)&&a.includes(word)))return '可能的近义表达'
 if([['incidence','prevalence'],['principle','principal'],['adoptive','adaptive'],['toxin','toxic'],['disease','decease'],['waist','waste'],['allergy','allergic'],['tuberculosis','tuberculin']].some(a=>a.includes(got)&&a.includes(word)))return '易混词'
 const edits=spellEdits(got,word),e=edits[0]
 if(!e)return ''
 if(e.kind==='swap'||got.length===word.length&&[...got].sort().join('')===[...word].sort().join(''))return '字母顺序'
 if(got.replace(/(es|s|ed|ing|ly)$/,'')===word.replace(/(es|s|ed|ing|ly)$/,'')||e.j>=3&&['ed','ing','s','es','ly','al','ive','ion','ity','ous','ic'].some(end=>word.slice(e.j)===end||got.slice(e.i)===end))return '词尾变化'
 if(edits.length>Math.max(1,Math.ceil(word.length*.48)))return '核对用词'
 if(e.kind==='extra'&&(word[e.j-1]===e.have||word[e.j]===e.have))return '字母重复'
 if(e.kind==='missing'&&(word[e.j-1]===e.need||word[e.j+1]===e.need))return '漏写双字母'
 if(/^[aeiouy]+$/.test(e.need+e.have))return '元音拼写'
 if(e.kind==='missing')return '辅音漏写'
 if(e.kind==='extra')return '多写字母'
 return '字母替换'
}
function closeAnswer(o){
 const x=D[o.id]
 if(!x||o.ok||o.gap||x.k!=='w'||st.edit[x.id]||!x.alt||norm(o.goal)!==norm(x.a))return o.goal
 const cost=s=>spellEdits(cleanWord(o.input),cleanWord(s)).length
 return cost(x.alt)<cost(o.goal)?x.alt:o.goal
}
function explainEdit(w,e){
 const {kind,have,need,j}=e
 const repeat=kind==='missing'&&(w[j+1]===need||w[j-1]===need)
 if(repeat)return '这里要连写 '+need+need+'，你只写了一个 '+need+'。'
 if(kind==='swap')return '你写成了 '+have+'。先写 '+need[0]+'，再写 '+need[1]+'。'
 if(kind==='extra')return '去掉第 '+(e.i+1)+' 位多出的 '+have+'。'
 if(kind==='missing')return (j===0?'开头':j===w.length-1?'末尾':w[j-1]+' 和 '+w[j+1]+' 之间')+'补上 '+need+'。'
 return '第 '+(j+1)+' 位把 '+have+' 换成 '+need+'。'
}
function typedMark(s,edits,wrong){
 let p=0,html=''
 for(const e of edits){
  let start=wrong?e.i:e.j,end=wrong?e.stop:e.end
  html+=esc(s.slice(p,start))+'<mark>'+esc(s.slice(start,end)||'·')+'</mark>'
  p=end
 }
 return html+esc(s.slice(p))
}
function relatedMeaning(got,word,type,x){
 const cn=meaning[targetWord(word)]||(Object.hasOwn(meaning,word)?meaning[word]:'')
 if(type==='多写单词')return '这道题的参考表达不含「'+got+'」。遮住答案，按题目要求再说一遍。'
 if(type==='漏写单词'){
  const note=st.wordNotes[targetWord(word)]||material.hooks[targetWord(word)]?.[0]
  if(note)return '从「'+cn+'」找回这个词。'+note
  return {a:'这里需要不定冠词，引出一个对象。',an:'这里用不定冠词，后面的词以元音音素开头。',the:'这里指题目中的特定对象，用定冠词。',of:'想一想「……的」所表达的关系。',and:'这里并列两项内容，注意连接词。',to:'这里要表达动作指向的对象。',in:'这里表示所处的范围。'}[word]||'核对中文含义，再完整写一次。'
 }
 if(type==='可能的近义表达')return '你写的表达可能也说得通。本题按讲义检验「'+(cn||x.c)+'」，请对照原文确认语境。'
 if(type==='易混词'||type==='核对用词'){
  const typed=meaning[targetWord(got)]||({principal:'校长、主要的',adaptive:'适应性的',waste:'浪费',decease:'死亡'})[got]
  const note=material.hooks[targetWord(word)]?.[0]
  return (typed?'你写的 '+got+' 常指「'+typed+'」。':'')+(cn?'本题要表达「'+cn+'」。':'请核对讲义里的用词。')+(note||'')
 }
 return ''
}
function oneError(t,o,compact){
 const {word:w,got,type}=t,x=D[o.id],key=targetWord(w)
 const semantic=relatedMeaning(got,w,type,x)
 const edits=semantic?[]:spellEdits(got,w)
 const chunks=edits.map(e=>fragment(w,e))
 let tips=[]
 if(semantic)tips.push(semantic)
 else{
  const cues=[...new Set(edits.map(e=>repairCue(w,e)).filter(Boolean))]
  if(type!=='单复数变化')tips.push(edits.slice(0,3).map(e=>explainEdit(w,e)).join(''))
  if(cues.length)tips.push(cues.slice(0,2).join(''))
  else{
   const bits=[...new Set(chunks.map(c=>c.s))]
   let anchor=bits.join('、')
   const mate=Object.keys(material.refs).find(k=>k!==w&&bits[0]?.length>=3&&k.endsWith(bits[0])&&w.endsWith(bits[0])&&meaning[k]&&edits.length===1)
   const family=material.families.find(([root,desc,terms])=>terms.includes(w)&&edits.some(e=>{const base=root.replaceAll('-','');const start=w.indexOf(base);return start>=0&&e.j<start+base.length&&e.end>=start}))
   const parallel=family?.[2].find(v=>v!==w)
   const suffix=[['tion','把末尾的 /ʃən/ 锁定成 tion，t 也要写。'],['ness','表示性质的结尾是 ness，最后两个 s 缺一不可。'],['ment','收尾写 ment，m 和 n 之间只有一个 e。'],['itis','炎症的 itis 里，两个 i 隔着一个 t。'],['ical','把形容词结尾 ical 连成一块，/k/ 写 c。'],['ive','形容词末尾是 ive。听到 /ɪv/，还要写末尾的 e。'],['ing','留住 ing 末尾的 g，不能按口语省掉。']].find(([end])=>w.endsWith(end)&&edits.some(e=>e.j>=w.length-end.length))
   if(parallel)tips.push('联想 '+parallel+'（'+meaning[parallel]+'）里共同的 '+family[0]+'。'+family[1])
   else if(suffix)tips.push(suffix[1])
   else if(mate)tips.push('借 '+mate+'（'+meaning[mate]+'）的相同结尾，记住 '+bits[0]+'。')
   else tips.push('把「'+(meaning[key]||w)+'」里容易写错的 '+anchor+' 当成一块。再遮住答案，从头默写。')
  }
 }
 let shown=edits
 if(edits.length===1&&type==='漏写双字母'){
  const e=edits[0],a=w[e.j+1]===e.need?e.j:e.j-1
  shown=[{i:a,j:a,stop:a+1,end:a+2}]
 }
 const diff=`<div class="pairdiff" lang="en"><span>${typedMark(got,shown,true)||'—'}</span> → <b>${typedMark(w,shown,false)||'去掉'}</b></div>`
 const hist=key&&proofStats().info[key]
 const previous=hist?.open&&hist.got===got&&hist.bad>0&&!compact&&view==="run"&&run()?.phase!=="report"
 return `<article class="fixitem"><div class="spread wrap"><b class="red small">${type}${previous?' · 之前也错在这里':''}</b><small>${esc(meaning[key]||'')}</small></div>${diff}<div class="fixtip">${tips.map(v=>esc(readableIPA(v))).join(' ')}</div>

 <div class="tools">${w?soundButton(w,'听这个词','','1','单词发音'):''}${key&&!compact&&/^[a-z0-9-]+$/.test(w)?B('单练这个词',`drill('${w}',${o.id})`,'plain small'):''}</div></article>`
}
function detailErrors(o,compact=false){
 if(o.ok)return ''
 const bad=wordRows(o).filter(t=>t.type)
 const alt=closeAnswer(o)!==o.goal
 if(tokens(o.input).length&&tokens(o.input).sort().join(' ')===tokens(o.goal).sort().join(' '))return '<div class="notice">每个词都拼对了。请对照讲义的完整表达，这次不计作单词拼写错误。</div>'
 if(!bad.length)return ''
 const list=bad.map(t=>oneError(t,o,compact))
 return `<section class="repairs">${alt?'<small>按与你输入更接近的讲义备选答案订正。</small>':''}${list.slice(0,3).join('')}${list.length>3?`<details><summary>另有 ${list.length-3} 处需核对</summary>${list.slice(3).join('')}</details>`:''}</section>`
}
function reviewFeedback(o,x){
 const correction=o.ok?'':detailErrors(o)
 const sound=soundButton(a(x),x.k==='w'?'听词组':'听整句')
 const block=`<div class="reference"><small>讲义主答案</small><div class="en">${marked(x)}</div>${sound}</div>`
 return `${correction}${block}<details class="morecards"><summary>查看完整学习卡与例句</summary>${x.k==='w'?'':chunks(x)}${notes(x)}</details>`
}
