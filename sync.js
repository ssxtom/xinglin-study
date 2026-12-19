/*
 * Local-only progress storage for the GitHub Pages edition.
 *
 * GitHub Pages cannot host the original account/sync API. This edition keeps
 * one validated progress state in localStorage and uses JSON export/import to
 * move progress between devices.
 */
let rev = 0,
  changed = 0,
  ready = false,
  statusText = "正在读取本机进度",
  statusTone = "",
  savedState = null,
  storageFailed = false,
  storageFailureText = "",
  corruptRecord = null;

const encode = JSON.stringify,
  copy = (object) => JSON.parse(encode(object)),
  same = (left, right) => encode(left) === encode(right),
  MAX_STATE_BYTES = 1650000,
  storageKey = key + ".pages.v1",
  maps = ["rec", "runs", "star", "memos", "edit", "done"];

function dirty() {
  return ready && (savedState === null || !same(st, savedState));
}

function emptyProgress() {
  return (
    !Object.keys(st.rec || {}).length &&
    !Object.keys(st.runs || {}).length &&
    !Object.keys(st.star || {}).length &&
    !Object.keys(st.memos || {}).length &&
    !Object.keys(st.edit || {}).length &&
    !Object.keys(st.done || {}).length &&
    !(st.history || []).length
  );
}

function when(time) {
  return time
    ? new Date(time).toLocaleString("zh-CN", {
        month: "numeric",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "尚未写入";
}

function badge() {
  return `<button type="button" class="cloud ${statusTone}" onclick="syncInfo()"><i class="dot"></i><span>${statusText}</span></button>`;
}

function setOfflineVisual(offline) {
  document.body.classList.toggle("offline", !!offline);
}

function statusCloud(text, tone = "") {
  statusText = text;
  statusTone = tone;
  document.querySelectorAll(".cloud").forEach((button) => {
    button.className = "cloud " + tone;
    const label = button.querySelector("span");
    if (label) label.textContent = text;
  });
  if (findNode("cloudtime")) findNode("cloudtime").textContent = when(changed);
}

function refreshStatus() {
  const offline = navigator.onLine === false;
  setOfflineVisual(offline);
  if (!ready) return;
  if (storageFailed) {
    statusCloud(storageFailureText || "本机保存失败 · 请立即备份", "warn");
  } else if (offline) {
    statusCloud("离线 · 已保存本机", "warn");
  } else {
    statusCloud(changed ? "已保存在本机" : "本机进度", "synced");
  }
}

function save() {
  if (!ready) return;
  if (savedState !== null && same(st, savedState)) {
    refreshStatus();
    return;
  }
  const stamp = Date.now();
  try {
    localStorage.setItem(
      storageKey,
      encode({ version: 1, state: st, changed: stamp }),
    );
    savedState = copy(st);
    changed = stamp;
    storageFailed = false;
    storageFailureText = "";
  } catch (error) {
    storageFailed = true;
    storageFailureText =
      error?.name === "QuotaExceededError"
        ? "本机存储已满 · 请立即备份"
        : "本机保存失败 · 请立即备份";
  }
  refreshStatus();
}

function validate(value) {
  const dict = (item) =>
    item && typeof item === "object" && !Array.isArray(item);
  const ints = (array) =>
    Array.isArray(array) &&
    array.every(
      (index) =>
        Number.isInteger(index) && index >= 0 && index < D.length,
    );
  if (
    !dict(value) ||
    value.v !== 1 ||
    !Number.isInteger(value.day) ||
    value.day < 0 ||
    value.day > 4 ||
    ![5, 8, 10, 12].includes(value.group) ||
    !Number.isInteger(value.limit) ||
    !Number.isInteger(value.pass) ||
    !Array.isArray(value.history) ||
    !maps.every(
      (field) => (field == "memos" && !value[field]) || dict(value[field]),
    )
  ) {
    return false;
  }
  if (
    !Object.entries(value.runs).every(
      ([key, run]) =>
        /^[A-Za-z0-9]+$/.test(key) &&
        dict(run) &&
        ints(run.all) &&
        ints(run.q) &&
        ints(run.group) &&
        Array.isArray(run.log) &&
        ints(run.bad) &&
        Number.isSafeInteger(run.pos) &&
        Object.hasOwn(phaseName, run.phase) &&
        run.q.every((index) => run.all.includes(index)) &&
        (run.phase == "report" || run.q.length) &&
        run.log.every(
          (entry) => ints([entry.id]) && typeof entry.input == "string",
        ),
    )
  ) {
    return false;
  }
  function inspect(item, key) {
    if (["__proto__", "constructor", "prototype"].includes(key)) throw Error();
    if (
      typeof item === "string" &&
      /[<>]/.test(item) &&
      !["input", "draft", "goal", "a", "g"].includes(key)
    ) {
      throw Error();
    }
    if (item && typeof item === "object") {
      for (const [childKey, child] of Object.entries(item)) inspect(child, childKey);
    }
  }
  inspect(value, "");
  return (
    Object.values(value.rec).every(
      (record) =>
        dict(record) && (!record.l || (Number.isInteger(record.l) && record.l <= 4)),
    ) &&
    value.history.every(
      (entry) => dict(entry) && Number.isFinite(entry.s) && Number.isFinite(entry.n),
    )
  );
}

function summaryOf(value) {
  return `第 ${value.day + 1} 天 · 已练 ${Object.keys(value.rec).length} 项 · 收藏 ${Object.values(value.star).filter(Boolean).length} 项<br>${
    Object.values(value.runs)
      .slice(0, 3)
      .map((run) => esc(runTitle(run)))
      .join("，") || "没有未完成的练习"
  }`;
}

function summaryText(value) {
  return `第 ${value.day + 1} 天，已练 ${Object.keys(value.rec).length} 项，收藏 ${Object.values(value.star).filter(Boolean).length} 项`;
}

function renderQr(url) {
  const box = findNode("qrBox");
  if (!box) return;
  try {
    if (typeof qrcode != "function") throw new Error("qr");
    const qr = qrcode(0, "M");
    qr.addData(url);
    qr.make();
    box.innerHTML = qr.createSvgTag({
      cellSize: 4,
      margin: 2,
      scalable: true,
      alt: { text: "杏林词记网址二维码" },
    });
  } catch {
    box.innerHTML =
      '<small>当前无法绘制二维码，请复制下方网址发送到另一台设备。</small>';
  }
}

function syncInfo() {
  const url = appURL();
  const standalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    navigator.standalone === true;
  modal(
    "安装与进度备份",
    `<div class="stack">
      <div class="strip spread"><span>${esc(statusText)}</span><span>${when(changed)}</span></div>
      <div class="sync-card-note"><span>${ic("cloud", 20)}</span><div><b>进度只保存在这台设备。</b><br>GitHub Pages 静态版不会自动同步到手机或电脑。换设备前先导出 JSON 备份，再在另一台设备导入。</div></div>
      <div class="qr-shell"><div id="qrBox"></div><div class="qr-url">${esc(url)}</div><small>用另一台设备扫描二维码，或复制网址到 Safari 打开。</small></div>
      <div class="tools" style="justify-content:center">${B("复制网址", "copyURL()", "outline")}${B("导出进度", "backup()", "btn")}</div>
      <div class="install-card"><b>${standalone ? "已从主屏幕作为 App 运行" : "添加到 iPhone 主屏幕"}</b><ol><li>在 Safari 打开上面的网址，轻点「共享」。</li><li>选择「添加到主屏幕」，开启「作为网页 App 打开」，再点「添加」。</li><li>以后从「杏林词记」桌面图标打开，首次再输入一次访问码；联网打开并解锁过一次后，资料与语音会缓存到本机。</li></ol></div>
      <p class="small">从旧版迁移：先在旧版的设置中导出 JSON 备份，再回到这里选择「导入进度备份」。导入会替换这台设备当前的进度，无法自动合并；操作前建议先导出当前备份。</p>
      <div class="tools">${B("导入进度备份", "$('dlg').close();$('importer').click()", "outline")}${B("锁定此设备", "lockHere()", "plain")}</div>
    </div>`,
  );
  renderQr(url);
}

function copyURL() {
  const url = appURL();
  const fallback = () => prompt("复制网址", url);
  if (navigator.clipboard?.writeText) {
    navigator.clipboard
      .writeText(url)
      .then(() => {
        const button = findNode("dlg")?.querySelector(".outline");
        if (button) button.textContent = "已复制网址";
      })
      .catch(fallback);
  } else {
    fallback();
  }
}

function installBackup(nextState) {
  if (!ready) return toast("本机进度尚在读取，请稍后再导入。");
  let valid = false;
  try {
    valid = validate(nextState);
  } catch {}
  if (!valid) return toast("无法识别此备份。");
  if (same(st, nextState)) return toast("当前进度与这份备份相同。");
  if (
    !confirm(
      `导入会替换这台设备当前的学习进度，无法自动合并或撤销。\n\n当前进度：${summaryText(st)}\n备份进度：${summaryText(nextState)}\n\n建议先导出当前备份并保存到“文件”。确认导入？`,
    )
  ) {
    return;
  }
  st = copy(nextState);
  savedState = null;
  go("home");
  if (storageFailed) {
    toast("备份已载入，但未能写入本机；请勿刷新，并立即导出。");
  } else {
    toast("备份已导入，已替换本机进度。");
  }
}

findNode("importer").onchange = async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  event.target.value = "";
  try {
    if (file.size > MAX_STATE_BYTES) throw Error();
    installBackup(JSON.parse(await file.text()));
  } catch {
    toast("请使用杏林词记导出的有效 JSON 备份。");
  }
};

function resetAll() {
  if (!ready) return;
  if (
    confirm(
      "将清空这台设备当前的学习进度，含收藏、联想和练习记录。其他设备上的进度不受影响，也不会自动同步。请先导出备份。确认清空？",
    )
  ) {
    st = defaults();
    savedState = null;
    go("home");
    if (storageFailed) {
      toast("本机记录已清空，但新进度未能写入本机；请勿刷新。");
    } else {
      toast("已清空本机学习进度。");
    }
  }
}

function readLocal() {
  let raw;
  try {
    raw = localStorage.getItem(storageKey);
  } catch (error) {
    return {
      error: true,
      message:
        error?.name === "QuotaExceededError"
          ? "本机存储已满 · 请立即备份"
          : "本机保存失败 · 请立即备份",
    };
  }
  if (raw === null) return null;
  try {
    const parsed = JSON.parse(raw);
    if (
      parsed?.version === 1 &&
      Number.isFinite(parsed.changed) &&
      parsed.changed >= 0 &&
      validate(parsed.state)
    ) {
      return { state: parsed.state, changed: parsed.changed };
    }
  } catch {}
  return { corrupt: true, raw };
}

function showCorruptRecord() {
  findNode("app").innerHTML =
    '<div class="card empty stack"><h2>本机学习记录无法读取</h2><p>为避免覆盖已有记录，页面已暂停自动保存。你可以先下载原始记录留作恢复，再决定是否重新开始。</p><div class="tools" style="justify-content:center">' +
    B("下载原始记录", "downloadRawRecovery()", "outline") +
    B("清除损坏记录并重新开始", "discardCorrupt()", "btn") +
    "</div></div>";
}

function downloadRawRecovery() {
  if (corruptRecord === null) return;
  const link = document.createElement("a");
  link.download = "杏林词记-本机原始记录-" + Date.now() + ".txt";
  link.href = URL.createObjectURL(
    new Blob([corruptRecord], { type: "text/plain;charset=utf-8" }),
  );
  link.hidden = true;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 2000);
  toast("原始记录已交给浏览器下载。");
}

function discardCorrupt() {
  if (
    !confirm(
      "这会清除无法读取的本机记录并从空白进度开始。建议先下载原始记录。确认继续？",
    )
  ) {
    return;
  }
  try {
    localStorage.removeItem(storageKey);
  } catch {}
  corruptRecord = null;
  connect();
}

function connect() {
  findNode("app").innerHTML =
    '<div class="card empty"><h2>杏林词记</h2><p>正在读取本机进度…</p></div>';

  const disk = readLocal();
  if (disk?.corrupt) {
    corruptRecord = disk.raw;
    ready = false;
    showCorruptRecord();
    return;
  }
  if (disk?.error) {
    storageFailed = true;
    storageFailureText = disk.message;
  }
  if (disk?.state) {
    st = copy(disk.state);
    savedState = copy(disk.state);
    changed = disk.changed;
  } else {
    st = defaults();
    savedState = null;
    changed = 0;
  }
  ready = true;
  if (savedState === null) save();
  else refreshStatus();
  draw();
}

window.addEventListener("online", refreshStatus);
window.addEventListener("offline", refreshStatus);
window.addEventListener("pageshow", refreshStatus);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && ready) {
    refreshStatus();
    if (dirty() && !storageFailed) save();
  }
});

function lockHere() {
  if (!ready) return;
  save();
  if (
    storageFailed &&
    !confirm(
      "当前进度未能保存到本机，锁定后本次修改可能丢失。仍要锁定吗？",
    )
  ) {
    return;
  }
  if (
    confirm(
      "锁定后，这台设备下次打开需要重新输入访问码。本机学习进度会保留，不会被删除。",
    )
  ) {
    forgetDevice();
  }
}

connect();
