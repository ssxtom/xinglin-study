const endpoint=location.hostname==='ssxtom.github.io'?'https://xinglin-recall-ssx.pages.dev/api/journal':'/api/journal'
const linkKey=storageKey+'.pair'
let cloudCode=localStorage.getItem(linkKey)||'',cloudState='',cloudAt=0,cloudBusy=false,cloudTimer
let inFlight;let sent=new Set(),cursor=0,cloudHistory=[]
const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const formatCode=c=>c.match(/.{1,4}/g).join('-')
async function checksum(code){return (await digest('check:'+code)).slice(0,4).toUpperCase()}
async function newCode(){
 const code=Array.from(crypto.getRandomValues(new Uint8Array(28)),n=>alphabet[n%32]).join('')
 return code+await checksum(code)
}
async function validCode(c){return /^[A-Z2-9]{28}[0-9A-F]{4}$/.test(c)&&c.slice(-4)===await checksum(c.slice(0,-4))}
function showSync(text,bad=false){
 cloudState=text
 if(!storageFailed&&navigator.onLine)statusCloud(text,bad?'warn':'synced')
 if($('syncStatus'))$('syncStatus').textContent=text
}
function planSync(delay=1200){
 if(!ready||!cloudCode||!navigator.onLine||storageFailed)return
 clearTimeout(cloudTimer);cloudTimer=setTimeout(()=>exchange(),delay)
}
async function api(code,body,after=0){
 for(let i=0;i<3;i++){
  try{return await attemptAPI(code,body,after)}catch(e){
   if(i===2||!navigator.onLine||/^http4/.test(e.message))throw e
   await new Promise(r=>setTimeout(r,600*(i+1)))
  }
 }
}
async function attemptAPI(code,body,after=0){
 const token=await digest('xl-space:'+code)
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),22000)
 try{
  const r=await fetch(endpoint+'?after='+after,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+deviceKey.proof,'Content-Type':'application/json','X-Space':token},cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',body:body?JSON.stringify(body):undefined,signal:controller.signal})
  if(!r.ok)throw Error('http'+r.status)
  return await r.json()
 }finally{clearTimeout(timeout)}
}
async function sessionKey(code){
 const raw=Uint8Array.from((await digest('xl-private:'+code)).match(/../g),n=>parseInt(n,16))
 return crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt'])
}
async function packDelta(code,book){
 const iv=crypto.getRandomValues(new Uint8Array(12))
 const raw=await new Response(new Blob([canonical(book)]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()
 const id=await digest('batch:'+code+canonical(book))
 const enc=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:new TextEncoder().encode(id)},await sessionKey(code),raw)
 const bytes=new Uint8Array(12+enc.byteLength);bytes.set(iv);bytes.set(new Uint8Array(enc),12)
 let s='';for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192))
 return {id,data:btoa(s)}
}
async function unpackDelta(code,b){
 const raw=Uint8Array.from(atob(b.data),v=>v.charCodeAt(0))
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:raw.slice(0,12),additionalData:new TextEncoder().encode(b.batch)},await sessionKey(code),raw.slice(12))
 const book=await new Response(new Blob([plain]).stream().pipeThrough(new DecompressionStream('gzip'))).json()
 if(!safeBook(book))throw Error('format')
 return book
}
function allKeys(book){return [...Object.keys(book.bases),...Object.keys(book.events)]}
async function exchange(code=cloudCode,join=false,create=false){
 if(!code||!ready||storageFailed)return
 if(cloudBusy){
  if(join||code!==cloudCode)return
  await inFlight
  if(code===cloudCode)return exchange(code)
  return
 }
 if(!navigator.onLine){toast('离线期间记录先保存在本机');return}
 clearTimeout(cloudTimer);cloudBusy=true
 let settle;inFlight=new Promise(resolve=>settle=resolve)
 try{
  showSync('正在同步')
  let historyNew=[],after=join?0:cursor,delta=blankBook(),known=join?new Set():new Set(sent)
  for(;;){
   const rows=await api(code,null,after)
   if(!Array.isArray(rows))throw Error('format')
   for(const b of rows){
    const d=await unpackDelta(code,b)
    delta=union(delta,d);historyNew.push({seq:b.seq,time:b.ts,keys:allKeys(d)})
    allKeys(d).forEach(k=>known.add(k))
    after=b.seq
   }
   if(rows.length<12)break
  }
  if(join&&!create&&!after){showSync('未找到同步空间',true);return toast('请核对同步码，先让第一台设备完成同步。')}
  if(join&&!confirm(`本机已有 ${Object.keys(st.rec).length} 项练习，云端有 ${Object.keys(delta.bases).length} 份旧档、${Object.keys(delta.events).length} 条操作。\n\n将合并两边记录。练习草稿与分组设置保留本机版本。确认${create?'创建':'加入'}个人空间？`)){showSync('未连接');return}
  if(join){localStorage.setItem(linkKey,code);cloudCode=code;sent=new Set();cursor=0}
  save()
  if(allKeys(delta).some(id=>!(id in st.book2.bases||id in st.book2.events))){
   if(emptyProgress()&&!Object.keys(st.book2.events).length){
    const legacy=Object.values(delta.bases)
    const recent=s=>s.history.reduce((t,h)=>Math.max(t,Number(h.time)||0),0)
    legacy.sort((a,b)=>recent(a)-recent(b))
    if(legacy.length){
     st.day=legacy[legacy.length-1].day
     st.start=Math.min(st.start,...legacy.map(x=>x.start).filter(Number.isFinite))
     st.times=Object.fromEntries(['w','s'].map(k=>[k,legacy.flatMap(x=>x.times?.[k]||[]).slice(-50)]))
    }
   }
   rebuild(union(st.book2,delta));save()
   if(storageFailed)throw Error('disk')
   if(view!=='run'&&!$('dlg').open&&!['TEXTAREA','INPUT'].includes(document.activeElement.tagName))draw(false)
  }
  if(!after&&!allKeys(st.book2).length){
   if(!(await api(code,await packDelta(code,blankBook()))).ok)throw Error('write')
  }
  if(join)cloudHistory=[];cloudHistory.push(...historyNew);cursor=after;sent=known
  const snapshot=st.book2
  for(const k of ['bases','events']){
   const ids=Object.keys(snapshot[k]).filter(id=>!sent.has(id)).sort()
   const size=k==='bases'?1:100
   for(let i=0;i<ids.length;i+=size){
    const chunk=ids.slice(i,i+size),body=blankBook()
    for(const id of chunk)body[k][id]=snapshot[k][id]
    const result=await api(code,await packDelta(code,body))
    if(!result.ok)throw Error('write')
    chunk.forEach(id=>sent.add(id))
   }
  }
  cloudAt=Date.now()
  showSync(Object.keys(conflicts).length?'同步完成 · 待选择':'已同步')
  if(join&&create)showPair()
  else if(join){
   $('dlg').close()
   if(view!=='run')draw(false)
   toast('已合并 '+Object.keys(st.rec).length+' 项学习记录')
   if(Object.keys(conflicts).length)syncInfo()
  }
 }catch(error){
  showSync(storageFailed?'本机存储不足':cloudCode?'待同步 · 已存本机':'暂时无法连接',true)
  if(join&&cloudCode===code){if(create)showPair();else syncInfo()}
  if(join||$('syncStatus'))toast('连接未完成。保留本机记录，请稍后重试。')
 }finally{
  cloudBusy=false;settle()
 }
}
async function pair(create){
 if(cloudBusy||cloudCode)return
 const code=create?await newCode():$('pairInput').value.toUpperCase().replace(/[\s-]/g,'')
 if(!await validCode(code))return toast('同步码为 8 组，请检查输入。请勿填写题库访问码。')
 await exchange(code,true,create)
}
function showPair(){
 if(!cloudCode)return
 modal('个人同步码',`<div class="stack"><div class="notice">请像保管密码一样保存此码。仅在你自己的设备上扫码，切勿截图分享。</div><div class="qr-shell"><div id="qrBox"></div><code class="paircode">${formatCode(cloudCode)}</code></div><small>其他设备可在「个人同步」输入此码。扫码会在浏览器中打开，主屏幕 App 请在 App 内输入。首次使用还需原题库访问码。</small>${B('完成','syncInfo()','btn')}</div>`)
 renderQr(appURL()+'#pair='+cloudCode)
}
function leaveSpace(){
 if(!cloudBusy&&confirm('断开仅停止本机同步。请先保存同步码，本机和云端历史都会保留。')){
  clearTimeout(cloudTimer);localStorage.removeItem(linkKey);cloudCode=cloudState='';sent=new Set();cloudHistory=[];cursor=0;refreshStatus();syncInfo()
 }
}
function archiveFile(id){
 const file=st.book2.bases[id];if(file)downloadStudy(file,'原始备份-'+id.slice(0,8))
}
function downloadStudy(file,name){
 const a=document.createElement('a')
 a.download='杏林词记-'+name+'.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(file)],{type:'application/json'}))
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function historic(n){
 const marked=new Set(cloudHistory.slice(0,n+1).flatMap(x=>x.keys))
 const snap=blankBook()
 for(const k of ['events','bases'])for(const id of Object.keys(st.book2[k]))if(marked.has(id))snap[k][id]=st.book2[k][id]
 const prev=st
 try{
  st=defaults();rebuild(snap)
  downloadStudy(st,'历史-'+cloudHistory[n].seq)
 }finally{st=prev;rebuild(st.book2)}
}
function syncInfo(){
 const archives=Object.entries(st.book2.bases)
 modal('个人同步与备份',`<div class="stack">
 <div class="strip spread"><b id="syncStatus">${esc(statusText)}</b><small>${cloudAt?'上次同步 '+when(cloudAt):'本机 '+when(changed)}</small></div>
 ${conflictPanel()}
 ${cloudCode?`<p>同一同步码的设备共享学习记录。草稿、当前天数和每组数量留在本机。</p><div class="tools">${B('立即同步','exchange()','btn')}${B('查看同步码','showPair()','outline')}${B('断开','leaveSpace()','plain')}</div>`:`<div class="stack"><b>连接个人进度</b><p>每台设备输入同一串个人同步码，已有进度会自动合并，无需再次导入旧档。题库访问码只用于解锁。</p><input class="pairInput" aria-label="个人同步码" type="password" id="pairInput" placeholder="输入 8 组个人同步码" autocomplete="off" spellcheck="false" value="${esc(pendingPair)}">${B('加入已有空间','pair(false)','btn')}<details><summary>还没有同步码？</summary><p>新空间与原空间独立，无法读取原来的云端记录。</p>${B('创建新空间并生成同步码','pair(true)','outline')}</details></div>`}
 <small>资料在本机解锁。同步时，学习记录先在本机加密再上传。同步码保存在此浏览器中，丢失后无法从云端找回。</small>
 <div class="sep"></div><b>本机备份</b><p>JSON 包含个人学习记录，请妥善保管。导入会合并，两份不同日期的同设备旧快照可能包含重叠计数，每台设备只导入最终一份。</p>
 <div class="tools">${B('导出完整进度','backup()','btn')}${B('合并备份',"$('dlg').close();$('importer').click()",'outline')}</div>
 ${cloudCode?`<details><summary>云端版本 · ${cloudHistory.length} 批</summary><p>重新同步并打开此处查看最新版本。可下载历史进度到空白设备恢复。不会覆盖这台设备，新版草稿只在本机。</p>${cloudHistory.map((b,i)=>B(when(b.time)+' · 第 '+(i+1)+' 批',`historic(${i})`,'plain')).reverse().join('')}</details>`:''}
 <details><summary>原始旧档 · ${archives.length} 份</summary>${archives.map(([id,s])=>B(id.slice(0,8)+' · '+Object.keys(s.rec).length+' 项 · 下载',`archiveFile('${id}')`,'plain')).join('')}</details>
 <details><summary>在 iPhone 上安装</summary><p>用 Safari 打开，点共享 → 添加到主屏幕 → 作为网页 App 打开。首次从桌面图标解锁后，在这里加入已有空间。</p>${B('复制网站地址','copyURL()','plain')}</details>
 ${B('锁定此设备','lockHere()','plain')}</div>`)
 pendingPair=''
}
window.addEventListener('online',()=>planSync(50))
window.addEventListener('pageshow',()=>planSync(150))
document.addEventListener('visibilitychange',()=>{if(!document.hidden)planSync(150)})
setInterval(()=>{if(!document.hidden&&cloudCode&&!cloudBusy)planSync(100)},30000)

