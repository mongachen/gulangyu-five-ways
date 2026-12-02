const WAYS = [
  {
    id: "city",
    title: "微缩城市",
    src: "/effects/pocket-city/pocket-city-gulangyu.html",
    frameTitle: "微缩城市：八卦楼与鼓新路周边 200 米",
  },
  {
    id: "paper",
    title: "纸艺弹开",
    src: "/effects/papercraft/index.html",
    frameTitle: "纸艺弹开：红穹顶、柱廊与海岸",
  },
  {
    id: "roadbook",
    title: "纸质路书",
    src: "/effects/paper-roadbook/index.html",
    frameTitle: "纸质路书：五站虚拟参观",
  },
  {
    id: "ascii",
    title: "字符对照",
    src: "/effects/asciianything/index.html",
    frameTitle: "字符对照：日光岩与海滨",
  },
  {
    id: "lattice",
    title: "窗格生成",
    src: "/effects/genart/index.html",
    frameTitle: "窗格生成",
  },
];

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const WAIT = reduce ? 0 : 680;
const $ = (id) => document.getElementById(id);

const state = { way: "city", hash: "", width: "", height: "", token: 0 };
let booted = false;
let creditsLoaded = false;

function wayById(id) {
  return WAYS.find((w) => w.id === id) || WAYS[0];
}

function randomHash() {
  const hex = (crypto.randomUUID() + crypto.randomUUID()).replace(/-/g, "");
  return "0x" + hex.slice(0, 64);
}

function readParams() {
  const q = new URLSearchParams(location.search);
  const requested = q.get("way");
  state.way = WAYS.some((w) => w.id === requested) ? requested : "city";
  state.hash = q.get("hash") || "";
  state.width = q.get("width") || "";
  state.height = q.get("height") || "";
  if (state.way === "lattice" && !state.hash) state.hash = randomHash();
}

function effectSrc() {
  if (state.way !== "lattice") return wayById(state.way).src;
  const q = new URLSearchParams();
  q.set("hash", state.hash);
  if (state.width) q.set("width", state.width);
  if (state.height) q.set("height", state.height);
  return "/effects/genart/index.html?" + q.toString();
}

function writeUrl(mode) {
  const u = new URL(location.href);
  u.searchParams.delete("credits");
  u.searchParams.set("way", state.way);
  if (state.way === "lattice") {
    u.searchParams.set("hash", state.hash);
    if (state.width) u.searchParams.set("width", state.width);
    else u.searchParams.delete("width");
    if (state.height) u.searchParams.set("height", state.height);
    else u.searchParams.delete("height");
  } else {
    u.searchParams.delete("hash");
    u.searchParams.delete("width");
    u.searchParams.delete("height");
  }
  const next = u.pathname + u.search;
  if (mode === "push") history.pushState({ way: state.way, hash: state.hash }, "", next);
  else if (mode === "replace") history.replaceState({ way: state.way, hash: state.hash }, "", next);
}

function syncChrome() {
  document.documentElement.dataset.way = state.way;
  const way = wayById(state.way);
  document.title = "鼓浪屿 · " + way.title;
  const theme = document.querySelector('meta[name="theme-color"]');
  if (theme) {
    theme.content = getComputedStyle(document.documentElement).getPropertyValue("--shell-paper").trim();
  }
  for (const tab of document.querySelectorAll('[role="tab"]')) {
    const on = tab.dataset.way === state.way;
    tab.setAttribute("aria-selected", on ? "true" : "false");
    tab.tabIndex = on ? 0 : -1;
  }
  const hashEl = $("hash-readout");
  if (hashEl) {
    hashEl.textContent = state.hash ? state.hash.slice(0, 10) + "…" + state.hash.slice(-4) : "";
    hashEl.title = state.hash;
  }
  $("way-live").textContent = "当前看法：" + way.title;
}

function destroyFrame() {
  const old = $("effect");
  if (!old) return;
  old.src = "about:blank";
  old.remove();
}

function focusSwitcher() {
  document.querySelector('[role="tab"][aria-selected="true"]')?.focus();
}

function focusFrame(frame) {
  if (!frame) return;
  frame.focus();
  try { frame.contentWindow.focus(); } catch { /* same-origin focus is best-effort */ }
}

function bindFrame(frame) {
  try {
    frame.contentWindow.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      e.stopPropagation();
      focusSwitcher();
    }, true);
    frame.contentDocument.querySelector("canvas")?.addEventListener("webglcontextlost", () => {
      showStatus("画面中断了。可以刷新，或单独打开这一页。", effectSrc());
    });
  } catch { /* iframe not readable yet */ }
}

function showStatus(message, href) {
  const status = $("stage-status");
  status.hidden = false;
  status.replaceChildren();
  const p = document.createElement("p");
  p.textContent = message + " ";
  if (href) {
    const a = document.createElement("a");
    a.href = href;
    a.textContent = "单独打开这一页";
    p.append(a);
  }
  status.append(p);
}

function clearStatus() {
  const status = $("stage-status");
  status.hidden = true;
  status.replaceChildren();
}

async function mount(token) {
  const src = effectSrc();
  clearStatus();
  let ok = false;
  try {
    const res = await fetch(src, { cache: "no-store" });
    ok = res.ok;
  } catch {
    ok = false;
  }
  if (token !== state.token) return;
  if (!ok) {
    destroyFrame();
    showStatus("这一看法的页面没有打开。", src);
    return;
  }
  destroyFrame();
  const frame = document.createElement("iframe");
  frame.id = "effect";
  frame.title = wayById(state.way).frameTitle;
  $("stage").insertBefore(frame, $("stage").firstChild);
  await new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve();
    };
    const timer = setTimeout(finish, 20000);
    frame.addEventListener("load", finish, { once: true });
    frame.src = src;
  });
  if (token !== state.token) return;
  bindFrame(frame);
  focusFrame(frame);
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runCurtain(phase) {
  if (reduce) return;
  const curtain = $("curtain");
  curtain.dataset.kind = state.way;
  curtain.hidden = false;
  curtain.classList.remove("cover", "reveal");
  void curtain.offsetWidth;
  curtain.classList.add(phase);
  await wait(WAIT);
  if (phase === "reveal") {
    curtain.hidden = true;
    curtain.classList.remove("cover", "reveal");
  }
}

function closeDialogs() {
  for (const id of ["credits", "promo", "stills"]) {
    const dialog = $(id);
    if (dialog?.open) dialog.close();
  }
}

async function switchTo(wayId, { historyMode = "push", remount = false } = {}) {
  if (!WAYS.some((w) => w.id === wayId)) wayId = "city";
  const prev = state.way;
  state.way = wayId;
  if (state.way === "lattice" && !state.hash) state.hash = randomHash();
  syncChrome();
  if (historyMode === "push" || historyMode === "replace") writeUrl(historyMode);
  const shouldMount = remount || !booted || prev !== state.way;
  if (!shouldMount) return;
  const first = !booted;
  booted = true;
  closeDialogs();
  const token = ++state.token;
  if (!first) await runCurtain("cover");
  if (token !== state.token) return;
  await mount(token);
  if (token !== state.token) return;
  if (!first) await runCurtain("reveal");
}

async function nextPiece() {
  state.way = "lattice";
  state.hash = randomHash();
  syncChrome();
  writeUrl("push");
  const token = ++state.token;
  await runCurtain("cover");
  if (token !== state.token) return;
  await mount(token);
  if (token !== state.token) return;
  await runCurtain("reveal");
}

function shellOwnsKeys() {
  if ($("credits")?.open || $("promo")?.open || $("stills")?.open) return false;
  const ae = document.activeElement;
  if (!ae) return true;
  if (ae.id === "effect" || ae.tagName === "IFRAME") return false;
  if (ae.matches("input, textarea")) return false;
  return true;
}

function onTabKeys(event) {
  const tabs = [...document.querySelectorAll("#way-switcher [role='tab']")];
  const index = tabs.indexOf(document.activeElement);
  if (index < 0) return;
  let next = null;
  if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % tabs.length;
  if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
  if (event.key === "Home") next = 0;
  if (event.key === "End") next = tabs.length - 1;
  if (next === null) return;
  event.preventDefault();
  tabs[next].focus();
  switchTo(tabs[next].dataset.way, { historyMode: "push" });
}

async function ensureCredits() {
  if (creditsLoaded) return;
  const res = await fetch("/credits/index.html", { cache: "no-store" });
  if (!res.ok) throw new Error("credits");
  const doc = new DOMParser().parseFromString(await res.text(), "text/html");
  const article = doc.querySelector("#credits-article");
  if (!article) throw new Error("credits-article");
  $("credits-body").replaceChildren(...article.childNodes);
  creditsLoaded = true;
}

async function openCredits() {
  try {
    await ensureCredits();
  } catch {
    $("credits-body").textContent = "";
    const p = document.createElement("p");
    const a = document.createElement("a");
    a.href = "/credits/";
    a.textContent = "打开署名页";
    p.append("署名没有嵌进这一层。", a);
    $("credits-body").append(p);
  }
  $("credits").showModal();
}

function openPromo() {
  const img = $("promo-poster");
  if (!img.getAttribute("src")) img.src = "/media/poster.png";
  $("promo").showModal();
}

function playPromo() {
  const video = $("promo-video");
  if (!video.getAttribute("src")) video.src = "/media/gulangyu-pocket-city-25s.mp4";
  $("poster-wrap").hidden = true;
  video.hidden = false;
  video.play();
}

function openStills() {
  for (const img of $("stills").querySelectorAll("img[data-src]")) {
    if (!img.getAttribute("src")) img.src = img.dataset.src;
  }
  $("stills").showModal();
}

function boot() {
  readParams();
  const openCreditsOnLoad = new URLSearchParams(location.search).get("credits") === "1";
  syncChrome();
  writeUrl("replace");
  switchTo(state.way, { historyMode: "none", remount: true });
  if (openCreditsOnLoad) openCredits();

  for (const tab of document.querySelectorAll("#way-switcher [role='tab']")) {
    tab.addEventListener("click", () => {
      if (tab.dataset.way === state.way) focusFrame($("effect"));
      else switchTo(tab.dataset.way, { historyMode: "push" });
    });
  }
  $("way-switcher").addEventListener("keydown", onTabKeys);
  document.addEventListener("keydown", (event) => {
    if (!shellOwnsKeys()) return;
    const index = "12345".indexOf(event.key);
    if (index < 0) return;
    event.preventDefault();
    switchTo(WAYS[index].id, { historyMode: "push" });
  });
  window.addEventListener("popstate", () => {
    const prevWay = state.way;
    const prevHash = state.hash;
    readParams();
    switchTo(state.way, {
      historyMode: "none",
      remount: prevWay !== state.way || prevHash !== state.hash,
    });
  });

  $("open-credits").addEventListener("click", openCredits);
  $("close-credits").addEventListener("click", () => $("credits").close());
  $("credits").addEventListener("change", (event) => {
    if (event.target.id === "show-all-sources") {
      $("credits").classList.toggle("show-all", event.target.checked);
    }
  });
  $("credits").addEventListener("click", async (event) => {
    const button = event.target.closest("#copy-link");
    if (!button) return;
    const url = location.href;
    try {
      await navigator.clipboard.writeText(url);
      button.textContent = "已复制链接";
    } catch {
      const field = $("share-url");
      if (field) {
        field.hidden = false;
        field.value = url;
        field.focus();
        field.select();
      }
    }
  });
  $("credits").addEventListener("close", () => {
    const button = $("copy-link");
    if (button) button.textContent = "复制本页链接";
  });

  $("open-promo").addEventListener("click", openPromo);
  $("close-promo").addEventListener("click", () => $("promo").close());
  $("promo-play").addEventListener("click", playPromo);
  $("promo").addEventListener("close", () => {
    $("promo-video").pause();
  });

  $("next-piece").addEventListener("click", nextPiece);
  $("open-stills").addEventListener("click", openStills);
  $("close-stills").addEventListener("click", () => $("stills").close());
}

boot();
