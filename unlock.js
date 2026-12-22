/* Unlocks the encrypted local library and starts the local study application. */
let pendingPair=location.hash.match(/^#pair=([A-Z0-9]{32})$/)?.[1]||''
if(pendingPair)history.replaceState(null,'',location.pathname)
let material, deviceKey, voiceData, speechJob;
const findNode = (id) => document.getElementById(id);
const storeKey = "xl.personal.v1";
const appBase = new URL("./", document.currentScript?.src || location.href);

function appURL(file = "./") {
  return new URL(file, appBase).href;
}

function forgetDevice() {
  try {
    localStorage.removeItem(storeKey);
  } catch {}
  location.replace(appURL());
}

function addScript(src) {
  return new Promise((resolve, reject) => {
    const el = document.createElement("script");
    el.src = src;
    el.onload = resolve;
    el.onerror = () => reject(new Error("script"));
    document.head.append(el);
  });
}

async function unpack(which, key) {
  let got
  for(let i=0;i<3;i++){
    try{
      const control=new AbortController()
      const timer=setTimeout(()=>control.abort(),which==="speech"?200000:60000)
      try{
        const res=await fetch(appURL(which + (which==="library"?"-v3.bin":"-v1.bin")),{cache:"no-cache",signal:control.signal})
        if(!res.ok)throw Error("asset-"+res.status)
        got=new Uint8Array(await res.arrayBuffer())
        break
      } finally {clearTimeout(timer)}
    }catch(error){
      if(i===2||!navigator.onLine)throw error
      await new Promise(r=>setTimeout(r,600*(i+1)))
    }
  }
  const bytes=got;
  if (bytes.length <= 28) throw new Error("asset-size");
  const raw = Uint8Array.from(key.match(/../g), (hex) => parseInt(hex, 16));
  const aes = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, [
    "decrypt",
  ]);
  const plain = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: bytes.slice(0, 12) },
    aes,
    bytes.slice(12),
  );
  const body = new Blob([plain])
    .stream()
    .pipeThrough(new DecompressionStream("gzip"));
  return await new Response(body).json();
}

function loadSpeech() {
  if (!speechJob) {
    speechJob = unpack("speech", deviceKey.secret)
      .then((voices) => {
        voiceData = voices;
        return voices;
      })
      .catch((error) => {
        speechJob = null;
        throw error;
      });
  }
  return speechJob;
}

async function digest(value) {
  const bytes = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value),
  );
  return Array.from(new Uint8Array(bytes), (n) => n.toString(16).padStart(2, "0")).join(
    "",
  );
}

function showError(message) {
  const button = findNode("goStudy");
  if (button) {
    button.disabled = false;
    button.textContent = "打开工作台";
  }
  const msg = findNode("unlockMsg");
  if (msg) msg.textContent = message;
  const gate = findNode("gate");
  if (gate) {
    gate.hidden = false;
    document.body.classList.add("locked");
  }
}

function updateProgress(message, buttonText) {
  const msg = findNode("unlockMsg");
  if (msg) msg.textContent = message;
  const button = findNode("goStudy");
  if (button) button.textContent = buttonText;
}

async function unlock(keys) {
  const button = findNode("goStudy");
  if (button) {
    button.disabled = true;
    button.textContent = "正在解密资料…";
  }
  updateProgress("", "正在解密资料…");
  try {
    if (!window.isSecureContext || !crypto.subtle) {
      return showError("请通过 HTTPS 网址打开本页，再输入访问码。");
    }
    if (!("DecompressionStream" in window)) {
      return showError("浏览器版本较旧，请升级 iOS、Safari 或 Chrome 后再试。");
    }
    material = await unpack("library", keys.secret);
    if (!Array.isArray(material.D) || material.D.length !== 319) {
      throw new Error("library-invalid");
    }
    deviceKey = keys;
    if (findNode("remember")?.checked) {
      try {
        localStorage.setItem(storeKey, JSON.stringify(keys));
      } catch {}
    }
    if (findNode("access")) findNode("access").value = "";
    updateProgress("", "正在打开工作台…");
    await addScript(appURL("desk.js"));
    document.body.classList.remove("locked");
    findNode("gate")?.remove();
    for (const name of ["journal.js","recall.js","feedback.js","sync.js","cloud.js"]) await addScript(appURL(name))
    await connect();
    // Wait for the offline worker to take control before downloading the
    // encrypted voice pack, so the first online unlock also caches it.
    workerReady.then(() => loadSpeech().catch(() => {}));
  } catch (error) {
    if (error?.name === "OperationError" || error?.name === "DataError") {
      try {
        localStorage.removeItem(storeKey);
      } catch {}
      return showError("访问码不匹配，请核对后重试。");
    }
    if (!findNode("gate")) {
      const app = findNode("app");
      if (app) {
        app.innerHTML =
          '<div class="card empty stack"><h2>工作台未能启动</h2><p>请刷新页面重试；若仍然失败，请检查网络连接。</p><button class="btn" onclick="location.reload()">重新加载</button></div>';
      }
      document.body.classList.remove("locked");
      return;
    }
    const offline = location.protocol === "https:" && navigator.onLine === false;
    showError(
      offline
        ? "当前离线，且本机尚未缓存学习资料。首次打开请先联网。"
        : "资料未能加载，请检查网络并刷新页面后重试。",
    );
  }
}

findNode("unlockForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const input = findNode("access");
  const code = input.value.toUpperCase().replace(/[\s-]/g, "");
  if (!/^[A-Z2-9]{20}$/.test(code)) {
    return showError("请输入完整的 20 位访问码，连字符可省略。");
  }
  const keys = {
    secret: await digest("xl:desk:v1:" + code),
    proof: await digest("xl:progress:v1:" + code),
  };
  await unlock(keys);
});

findNode("showCode")?.addEventListener("click", () => {
  const input = findNode("access");
  const show = input.type === "password";
  input.type = show ? "text" : "password";
  findNode("showCode").textContent = show ? "隐藏" : "显示";
  findNode("showCode").setAttribute("aria-label", show ? "隐藏访问码" : "显示访问码");
});

if (!window.isSecureContext || !("DecompressionStream" in window)) {
  const note = findNode("browserNote");
  if (note)
    note.textContent = !window.isSecureContext
      ? "当前网址未启用 HTTPS，无法安全解锁。"
      : "当前浏览器版本较旧，请升级后再打开。";
}

let workerReady = Promise.resolve(null);
if ("serviceWorker" in navigator && window.isSecureContext) {
  workerReady = navigator.serviceWorker
    .register(appURL("worker.js"), {
      scope: appURL(),
      updateViaCache: "none",
    })
    .then(async (registration) => {
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden) registration.update().catch(() => {});
      });
      await navigator.serviceWorker.ready;
      if (!navigator.serviceWorker.controller) {
        await new Promise((resolve) => {
          const timer = setTimeout(resolve, 5000);
          navigator.serviceWorker.addEventListener(
            "controllerchange",
            () => {
              clearTimeout(timer);
              resolve();
            },
            { once: true },
          );
        });
      }
      return registration;
    })
    .catch(() => null);
}

try {
  const saved = JSON.parse(localStorage.getItem(storeKey));
  if (saved?.secret && saved?.proof) {
    const gate = findNode("gate");
    if (gate) gate.hidden = true;
    unlock(saved);
  }
} catch {}

window.addEventListener("storage", (event) => {
  if (event.key === storeKey && !event.newValue && deviceKey) location.reload();
});
window.addEventListener("pageshow", (event) => {
  if (event.persisted && deviceKey && !localStorage.getItem(storeKey)) location.reload();
});
