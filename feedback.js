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
function spellMemory(w,got,edits){
 const k=targetWord(w),cn=meaning[k]||meaning[w]||''
 const direct=[...new Set(edits.map(e=>repairCue(w,e)).filter(Boolean))]
 if(direct.length)return direct.slice(0,2).join(' ')
 const hit=(part,at=w.indexOf(part))=>at>=0&&edits.some(e=>
  e.kind==='extra'?e.j>=at&&e.j<=at+part.length:e.j<at+part.length&&e.end>at)
 for(const [root,desc,words]of material.families){
  if(!words.includes(k)||!hit(root.replaceAll('-','')))continue
  const mate=words.find(t=>t!==k&&meaning[t])
  if(mate)return desc+' 从 '+mate+'（'+meaning[mate]+'）找回 '+root+'，再想「'+cn+'」。'
 }
 const e=edits[0],last=w.length
 if(!e)return ''
 const affixes=[
  ['itis','想到「炎」，对读 arthritis（关节炎）和 hepatitis（肝炎），末尾都读 /aɪtɪs/，两个 i 中间是 t。'],
  ['ness','想“状态”就对照 ill → illness。形容词变成这种状态的名称，-ness 自带两个 s。'],
  ['tion','想到一个动作的名称，像 act → action。读到词尾 /ʃən/，回忆 action 里的 tion。'],
  ['ment','想起 treat → treatment。动作变成名词，弱读的 -ment 仍保留 e。'],
  ['ical','对照 clinic → clinical。问“哪一类的？”时，-ic 后常常还跟形容词尾 -al。'],
  ['ology','研究某个领域的学科，像 biology（生物学）。把“学”对应到 -ology，两个 o 夹着 l。'],
  ['able','想“能够”，回忆 be able to。表示“能够被……的”时，词尾常保留整个 able。']
 ]
 for(const [suffix,cue] of affixes){
  if(w.length>suffix.length&&w.endsWith(suffix)&&hit(suffix,last-suffix.length))return cue
 }
 const memory=material.hooks[k]||[]
 const letters=memory.join(' ').match(/[a-z]{3,}/gi)||[]
 const shared=letters.map(t=>t.toLowerCase()).filter(t=>t!==w&&t.length>=3&&hit(t)).sort((a,b)=>b.length-a.length)[0]
 if(shared&&memory[1]&&st.votes[k]!=='skip'){
  const line=memory[1].split(/(?<=。)/).find(s=>s.toLowerCase().includes(shared))
  if(line&&!/当成一块|换成/.test(line))return '从「'+cn+'」回忆 '+shared+'。'+line
 }
 const ipa=transcribe(w)||transcribe(k)
 const double=w.match(/([a-z])\1/g)?.find(pair=>hit(pair))
 if(double)return '听读「'+(cn||w)+'」时，一个音可能只听到一次。看 '+w+' 里的 '+double+'，用两次落笔记住这个音，再合上答案口拼全词。'
 const sound=[['ph','phone 的开头','/f/'],['sh','ship 的开头','/ʃ/'],['ck','back 的结尾','/k/'],['ee','see 的长音','/i/'],['th','think 的开头','/θ/']].find(([part,,sound])=>hit(part)&&ipa.includes(sound.slice(1,-1)))
 if(sound)return '读「'+(cn||w)+'」时听 '+sound[2]+'，用 '+sound[1]+' 找回 '+sound[0]+'。'
 const stem=Object.keys(material.refs).filter(t=>t!==w&&t.length>=4&&meaning[t]&&hit(t)&&w.includes(t)).sort((a,b)=>b.length-a.length)[0]
 if(stem)return '先在「'+cn+'」里找到熟悉的 '+stem+'（'+meaning[stem]+'）。你错的字母就在这个熟词里面。这是借拼写联想。'
 return ''
}
function oralReview(w,edits,key){
 const cn=meaning[key]||meaning[w]||''
 const e=edits[0]||{j:0,end:1},ipa=transcribe(w)||transcribe(key)
 const l=Math.max(0,Math.min(e.j,w.length-1)-1),r=Math.min(w.length,Math.max(e.end,e.j+1)+1)
 const sound=ipa?' /'+readableIPA(ipa)+'/':''
 return `<div class="sound-review">${cn?'看到「'+esc(cn)+'」先说英文。':''}听一遍${esc(sound)}，再关掉声音，凭记忆从头口拼全词。<details><summary>口拼后核对易错音形</summary><span class="en">${esc(w.slice(0,l))}<mark>${esc(w.slice(l,r))}</mark>${esc(w.slice(r))}</span></details></div>`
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
 const contrasts={
  'infection infectious':'infection 是“感染”这件事。要说“有传染性的”，借 dangerous 的 -ous，infect 后接 -ious。',
  'toxin toxic':'毒素 toxin 是物质，像 insulin 一样以 -in 结尾。描述“有毒的”用形容词 toxic，和 acidic 一样收在 -ic。',
  'medicine medical':'想想 medicine（医学、药物）和 medical（医学的）。题面要描述“哪一类”，就用和 clinical 相同的 -al。',
  'tuberculosis tuberculin':'题面问结核菌素，借 insulin（胰岛素）的 -in 记物质。结核病 tuberculosis 才以 -osis 结尾。',
  'disease plague':'鼠疫是特定的病名。想一张写着 plague 的鼠疫告示牌，借牌子 plaque 的相似字形。泛指疾病才用 disease。',
  'exam trial':'exam 检查的是人或知识。临床试验是试一试疗法，从 try 想到 trial，y 变 i 再加 al。',
  'stay rest':'stay 是停留，rest 才是休息。卧床休息时身体需要休息，想想休息室 rest room 里的 rest。',
  'tooth teeth':'一颗牙是 tooth。一笑露出许多牙，拉长嘴角发 /iː/，两颗门牙排成 ee，得到 teeth。',
  'waist waste':'浪费时间 waste time 里的 waste 以 e 结尾。腰围是 waist，中间的 i 可以想成挺直的人。',
  'waste waist':'说到腰围，想象腰带绕在站直的人 i 上。waist 中间留 i，waste 是浪费。',
  'principal principle':'原则是一条规则 rule。两个词都以 le 结尾。principal 作名词常指校长。'
 }
 const contrast=contrasts[got+' '+word]
 if(contrast)return contrast
 const cn=meaning[targetWord(word)]||(Object.hasOwn(meaning,word)?meaning[word]:'')
 if(type==='多写单词')return '这道题的参考表达不含「'+got+'」。遮住答案，按题目要求再说一遍。'
 if(type==='漏写单词'){
  const note=st.wordNotes[targetWord(word)]||Object.values(material.repairs[word]||{})[0]||material.hooks[targetWord(word)]?.filter(Boolean).slice(0,2).join('')
  if(note)return (cn?'从「'+cn+'」找回这个词。':'')+note
  return {a:'这里需要不定冠词，引出一个对象。',an:'这里用不定冠词，后面的词以元音音素开头。',the:'这里指题目中的特定对象，用定冠词。',of:'想一想「……的」所表达的关系。',and:'这里并列两项内容，注意连接词。',to:'这里要表达动作指向的对象。',in:'这里表示所处的范围。'}[word]||'核对中文含义，再完整写一次。'
 }
 if(type==='可能的近义表达')return '你写的表达可能也说得通。本题按讲义检验「'+(cn||x.c)+'」，请对照原文确认语境。'
 if(type==='易混词'||type==='核对用词'){
  const typed=meaning[targetWord(got)]||({principal:'校长、主要的',adaptive:'适应性的',waste:'浪费',decease:'死亡'})[got]
  const note=spellMemory(word,got,spellEdits(got,word))||material.hooks[targetWord(word)]?.[0]
  return (typed?'你写的 '+got+' 常指「'+typed+'」。':'')+(cn?'本题要表达「'+cn+'」。':'请核对讲义里的用词。')+(note||'')
 }
 return ''
}
function oneError(t,o,compact){
 const {word:w,got,type}=t,x=D[o.id],key=targetWord(w)
 const semantic=relatedMeaning(got,w,type,x)
 const edits=semantic?[]:spellEdits(got,w)
 const cue=semantic||spellMemory(w,got,edits)
 const memory=cue?esc(readableIPA(cue)):oralReview(w,edits,key)
 let shown=edits
 if(edits.length===1&&type==='漏写双字母'){
  const e=edits[0],a=w[e.j+1]===e.need?e.j:e.j-1
  shown=[{i:a,j:a,stop:a+1,end:a+2}]
 }
 const diff=`<div class="pairdiff" lang="en"><span>${typedMark(got,shown,true)||'—'}</span> → <b>${typedMark(w,shown,false)||'去掉'}</b></div>`
 const hist=key&&proofStats().info[key]
 const previous=hist?.open&&hist.got===got&&hist.bad>0&&!compact&&view==="run"&&run()?.phase!=="report"
 return `<article class="fixitem"><div class="spread wrap"><b class="red small">${type}${previous?' · 之前也错在这里':''}</b><small>${esc(meaning[key]||'')}</small></div>${diff}<div class="fixtip">${memory}</div>

 <div class="tools">${w?soundButton(w,'听这个词','','1','单词发音'):''}${key&&!compact&&/^[a-z0-9-]+$/.test(w)?B('单练这个词',`drill('${w}',${o.id})`,'plain small'):''}</div></article>`
}
function detailErrors(o,compact=false){
 if(o.ok)return ''
 if(o.fields)return o.fields.map((f,i)=>f.ok?'':`<section class="slot-review"><b>第 ${i+1} 空</b>　${esc(f.goal)}${detailErrors({...f,id:o.id,gap:true},compact)}</section>`).join('')
 const bad=wordRows(o).filter(t=>t.type)
 const alt=closeAnswer(o)!==o.goal
 if(tokens(o.input).length&&tokens(o.input).sort().join(' ')===tokens(o.goal).sort().join(' '))return '<div class="notice">每个词都拼对了。请对照讲义的完整表达，这次不计作单词拼写错误。</div>'
 if(!bad.length)return ''
 const list=bad.map(t=>oneError(t,o,compact))
 return `<section class="repairs">${alt?'<small>按与你输入更接近的讲义备选答案订正。</small>':''}${list.slice(0,3).join('')}${list.length>3?`<details><summary>另有 ${list.length-3} 处需核对</summary>${list.slice(3).join('')}</details>`:''}</section>`
}
function sentencePair(o){
 const goal=closeAnswer(o),rows=align(o.input,goal)
 function line(text,typed){
  const spans=[...text.matchAll(/[A-Za-z0-9]+(?:[-‐‑'’][A-Za-z0-9]+)*/g)]
  let html='',offset=0,i=0
  for(const r of rows){
   const part=typed?r.got:r.word
   if(!part){
    if(typed)html+='<span class="missing-slot" aria-label="漏写">＋</span>'
    continue
   }
   const start=spans[i]
   if(!start)break
   let end=start.index+start[0].length
   i++
   while(i<spans.length&&cleanWord(text.slice(start.index,end))!==cleanWord(part)&&cleanWord(part).startsWith(cleanWord(text.slice(start.index,end))+' ')){
    end=spans[i].index+spans[i][0].length;i++
   }
   const chunk=esc(text.slice(start.index,end))
   html+=esc(text.slice(offset,start.index))+(r.type?`<mark>${chunk}</mark>`:chunk)
   offset=end
  }
  return html+esc(text.slice(offset))
 }
 return `<section class="sentence-pair"><div class="yours"><b>你的句子</b><p lang="en">${o.input?line(o.input,true):'未作答'}</p></div><div class="expected"><b>参考句</b><p lang="en">${line(goal,false)}</p></div><small>红色标出错写或多写，＋ 表示漏写，绿色是对应的正确写法。</small>${soundButton(goal,'听整句')}</section>`
}
function reviewFeedback(o,x){
 if(x.k!=='w'&&!o.gap&&!o.ok){
  const detail=detailErrors(o)
  return sentencePair(o)+(detail?'<h2 class="word-review-title">逐词回忆</h2>'+detail:'')+`<details class="morecards"><summary>展开句子分段和学习卡</summary>${chunks(x)}${notes(x)}</details>`
 }

 const correction=o.ok?'':detailErrors(o)
 const sound=soundButton(a(x),x.k==='w'?'听词组':'听整句')
 const block=`<div class="reference"><small>讲义主答案</small><div class="en">${marked(x)}</div>${sound}</div>`
 return `${correction}${block}<details class="morecards"><summary>查看完整学习卡与例句</summary>${x.k==='w'?'':chunks(x)}${notes(x)}</details>`
}
