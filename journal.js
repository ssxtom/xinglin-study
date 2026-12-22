// An immutable legacy snapshot or a single study action, never a remote state replacement.
const newId=()=>crypto.randomUUID().replaceAll('-','')
const tracked=['memos','star','edit','done','wordNotes','votes','prefs']
const blankBook=()=>({bases:{},events:{}})
let observed,mergeHeads={},conflicts={},lastEvent=0
function canonical(x){
 if(x===null||typeof x!=='object')return JSON.stringify(x)
 if(Array.isArray(x))return '['+x.map(canonical).join(',')+']'
 return '{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+canonical(x[k])).join(',')+'}'
}
async function archive(s){
 if(s.book2)return copy(s.book2)
 const key=await digest(canonical(s))
 return {bases:{[key]:copy(s)},events:{}}
}
function union(a,b){
 const c=blankBook()
 for(let k of Object.keys(c)){
  Object.assign(c[k],a[k])
  for(let [id,val] of Object.entries(b[k])){
   if(Object.hasOwn(c[k],id)&&canonical(c[k][id])!==canonical(val))throw Error("collision")
   c[k][id]=val
  }
 }
 return c
}
function logAction(kind,body={}){
 evidenceCache=null;const id=newId(),ts=lastEvent=Math.max(lastEvent+1,Date.now())
 st.book2.events[id]={kind,ts,day:now(),...copy(body)}
 return id
}
function observe(){
 observed=Object.fromEntries(tracked.map(k=>[k,copy(st[k]||{})]))
}
function watchEdits(){
 if(!observed||!st.book2)return
 for(let k of tracked){
  const a=observed[k],b=st[k]||{}
  for(const key of new Set([...Object.keys(a),...Object.keys(b)])){
   if(same(a[key],b[key]))continue
   const path=k+'/'+key
   const id=logAction('set',{k,key,val:b[key]??null,parents:mergeHeads[path]||[]})
   mergeHeads[path]=[id];delete conflicts[path]
  }
 }
 observe()
}
function resolveVersion(path,value){
 const [k,key]=path.split('/')
 if(value==null)delete st[k][key];else st[k][key]=value
 const id=logAction('set',{k,key,val:value,parents:mergeHeads[path]||[]})
 mergeHeads[path]=[id];delete conflicts[path];observe();save()
}
function combineRecord(a,b){
 if(!a)return copy(b)
 const day=z=>z.last??z.date??z.win??((z.due||1)-1)
 const da=day(a),db=day(b)
 let pick=db>da||db===da&&(b.l||0)<(a.l||0)?b:a
 const z=copy(pick)
 for(const k of ['tries','err'])z[k]=Number(a[k]||0)+Number(b[k]||0)
 if(da===db&&a.l!==b.l){
  z.due=Math.min(a.due??Infinity,b.due??Infinity,da+1)
  if(z.l<3){z.streak=0;z.passed=false}
 }
 const last=(a.date??-1)>(b.date??-1)?a:(b.date??-1)>(a.date??-1)?b:pick.date!=null?pick:a.date!=null?a:b
 for(const k of ['date','type','goal','input'])if(last[k]!=null)z[k]=last[k]
 return z
}
function ordered(book=st.book2){
 return Object.entries(book.events).sort(([i,a],[j,b])=>a.day-b.day||a.ts-b.ts||i.localeCompare(j))
}
function rebuild(book){ evidenceCache=null;
 const rec={},history=new Map(),heads={},pending={},done={},star={},pastProgress=new Set()
 const row=h=>history.set([h.time??h.d,h.name,h.s,h.n,JSON.stringify(h.bad||[])].join('|'),h)
 function nominate(path,id,value,parents=[]){
  let p=heads[path]??={}
  for(const parent of parents)delete p[parent]
  p[id]=value
 }
 for(const [id,old] of Object.entries(book.bases).sort(([a],[b])=>a.localeCompare(b))){
  // Switching tabs, changing the day or editing settings changes the file hash, not the attempts.
  const fingerprint=canonical([old.rec,old.history])
  if(!pastProgress.has(fingerprint)){
   for(const [i,z] of Object.entries(old.rec))rec[i]=combineRecord(rec[i],z)
   pastProgress.add(fingerprint)
  }
  for(const [i,v] of Object.entries(old.star))if(v)star[i]=true
  for(const [i,v] of Object.entries(old.done))done[i]=Math.max(done[i]||0,v)
  for(const k of ['edit','memos'])for(const [i,v] of Object.entries(old[k]||{}))if(v)nominate(k+'/'+i,id,v)
  old.history.forEach(row)
 }
 const maps={rec,star,done,memos:{},edit:{},wordNotes:{},votes:{},prefs:{}}
 const tombstones=new Set()
 for(const [id,e] of ordered(book)){
  const z=()=>rec[e.id]??={}
  if(e.kind==='grade')gradeRecord(z(),e.o,e.day)
  if(e.kind==='see')applySee(z(),e.weak,e.day)
  if(e.kind==='history')row(e.row)
  if(e.kind==='set'){
   const {k,key,val,parents}=e
   if(k==='edit'&&rec[key])Object.assign(rec[key],{l:1,streak:0,passed:false,due:e.day})
   if(['edit','memos','wordNotes'].includes(k)){
    parents.forEach(p=>tombstones.add(k+'/'+key+'/'+p))
    nominate(k+'/'+key,id,val,parents)
   }else if(val==null)delete maps[k][key]
   else maps[k][key]=val
  }
 }
 const live={}
 for(const [path,all] of Object.entries(heads)){
  const [k,i]=path.split('/')
  const list=Object.entries(all).filter(([id])=>!tombstones.has(path+'/'+id))
  live[path]=list.map(([id])=>id)
  const vals=[...new Map(list.map(([,v])=>[canonical(v),v])).values()]
  if(vals.length>1)pending[path]=vals
  if(vals.length===1&&vals[0]!=null)maps[k][i]=copy(vals[0])
  if(vals.length>1&&k!=='edit')maps[k][i]=vals.filter(Boolean).join('\n——\n')
 }
 mergeHeads=live;conflicts=pending
 Object.assign(st,maps,{book2:book,history:[...history.values()].sort((a,b)=>(b.time||b.d*86400000)-(a.time||a.d*86400000))})
 observe()
}
function conflictPanel(){
 const keys=Object.keys(conflicts)
 if(!keys.length)return ''
 return `<div class="notice"><b>有 ${keys.length} 项内容需选择</b><p>不同校对暂用讲义原文。两份内容都保存在历史中。</p>${keys.map((path,i)=>{
 const [k,key]=path.split('/'),vals=conflicts[path]
 return `<div class="branch"><b>${esc(D[key]?.c||key)} · ${k==='edit'?'校对':'联想'}</b>${vals.map((v,j)=>B(esc(v?.a?v.a+' / '+(v.g||''):v||'移除'),`chooseVersion('${path}',${j})`,'outline')).join('')}${k!=='edit'?B('合并保留',`chooseVersion('${path}',-1)`,'plain'):''}</div>`
 }).join('')}</div>`
}
function chooseVersion(path,i){
 const arr=conflicts[path];if(!arr)return syncInfo()
 resolveVersion(path,i<0?arr.filter(Boolean).join('\n'):arr[i]);draw(false);syncInfo()
}
function safeBook(book){
 const object=x=>x&&typeof x==='object'&&!Array.isArray(x)
 if(!object(book)||!object(book.bases)||!object(book.events))return false
 for(const [id,s] of Object.entries(book.bases)){
  if(!/^[a-f0-9]{64}$/.test(id)||!object(s)||s.book2||!validate(s))return false
 }
 for(const [id,e] of Object.entries(book.events)){
  if(!/^[a-f0-9]{32}$/.test(id)||!object(e)||!Number.isSafeInteger(e.ts)||!Number.isInteger(e.day))return false
  if(!['set','see','grade','history','drill','hint'].includes(e.kind))return false
  if(e.kind==='set'&&(!tracked.includes(e.k)||!/^[a-zA-Z0-9_-]{1,100}$/.test(e.key)||['__proto__','constructor','prototype'].includes(e.key)||!Array.isArray(e.parents)))return false
  if(['see','grade','hint','drill'].includes(e.kind)&&(!Number.isInteger(e.id)||!D[e.id]))return false
  if(e.kind==='grade'&&(!object(e.o)||typeof e.o.input!=='string'||typeof e.o.goal!=='string'))return false
 }
 return true
}
async function mergeBackup(s){
 if(!ready||!validate(s))throw Error("backup")
 const incoming=await archive(s)
 if(!safeBook(incoming))throw Error('backup')
 save()
 const next=union(st.book2,incoming)
 const changes=['bases','events'].map(k=>Object.keys(next[k]).length-Object.keys(st.book2[k]).length)
 const fresh=emptyProgress()&&!Object.keys(st.book2.events).length
 if(!changes.some(Boolean)&&!fresh)return toast("已登记过这份记录，无需重复合并。")
 if(!confirm(`本机　${summaryText(st)}\n备份　${summaryText(s)}\n\n合并新增 ${changes[0]} 份旧档、${changes[1]} 条操作。${fresh?'空白设备将恢复备份中的练习现场和偏好。':'保留本机未完成练习和设置。'}原档会留在同步与备份页。继续？`))return
 if(fresh)st=copy(s)
 rebuild(next);go('home')
 toast(storageFailed?'空间不足，请立即导出备份':"已合并，重复导入不会重复计数。")
 if(Object.keys(conflicts).length)syncInfo()
}
