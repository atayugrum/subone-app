// SubOne download page: language, subtitle-box menu, live subtitle demo, scroll showcase, effects.
(() => {
  "use strict";
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

  // ---------------- i18n ----------------
  const EN = {
    "nav.home": "Home", "nav.features": "Features", "nav.business": "Business", "nav.faq": "FAQ", "nav.download": "Download",
    "hero.tag": "Free beta · macOS and Windows",
    "hero.title": "Drop a video,<br>get Turkish subtitles.",
    "hero.lead": "SubOne turns English videos into accurately timed Turkish subtitles in minutes, on your own computer. No agency, no uploads.",
    "hero.mac": "Download for macOS", "hero.win": "Download for Windows", "hero.more": "What does it do?",
    "hero.note": "Version 0.1.3 (beta) · macOS 12+ (Apple Silicon) · Windows 10/11 (64-bit) ·", "hero.warn": "Seeing a warning when installing?",
    "demo.badge": "SubOne preview", "demo.hint": "Try it:", "demo.en": "English", "demo.tr": "Turkish", "demo.bottom": "Bottom", "demo.top": "Top",
    "demo.outline": "Outline", "demo.shadow": "Shadow", "demo.box": "Box",
    marquee: "Transcribes speech,Translates to Turkish,Splits into readable lines,Live re-translation,Term list,Word transcript,SRT and WebVTT,macOS,Windows",
    "ch.new.name": "New subtitles", "ch.new.title": "Drop and start.", "ch.new.text": "Drag the video in, pick accuracy, press Create subtitles. No technical settings.",
    "ch.queue.name": "Queue", "ch.queue.title": "The rest is automatic.", "ch.queue.text": "It listens, translates to Turkish and splits into lines. Several videos are prepared one after another, with a notification when done.",
    "ch.editor.name": "Editor", "ch.editor.title": "Every line at your fingertips.", "ch.editor.text": "Video, waveform timeline and subtitles side by side. Split, merge, retime by dragging.",
    "ch.live.name": "Live translation", "ch.live.title": "Fix the English, the Turkish follows.", "ch.live.text": "Change an English line and its Turkish updates itself. Turkish you edited by hand is never overwritten.",
    "ch.look.name": "Appearance", "ch.look.title": "What you preview is what you export.", "ch.look.text": "Size, bottom or top, outline, shadow or box. Or just drag the subtitle on the video.",
    "ch.export.name": "Export", "ch.export.title": "Video, SRT, Word.", "ch.export.text": "MP4 with burned-in subtitles, SRT and WebVTT for players, a Word transcript to read and share.",
    "ch.terms.name": "Terms", "ch.terms.title": "Your brand name stays the same.", "ch.terms.text": "Product and brand names stay untranslated or always get the same translation, with correct Turkish endings.",
    "ch.dark.name": "Dark mode", "ch.dark.title": "Easy on the eyes at night.", "ch.dark.text": "Light and dark themes that follow the system. Same look on macOS and Windows.",
    "more.title": "Small things that help.", "more.live": "Live translation", "more.liveText": "Edit the English and the Turkish is rewritten in seconds.",
    "more.terms": "Term list", "more.termsText": "Even the endings are right: \"Nova'ya\", \"uygulamayı\".",
    "more.queue": "Queue", "more.queueText": "Drop several videos; they're prepared one by one. You get a notification when done.",
    "more.files": "Every output", "more.filesText": "Subtitled video, subtitle files and a Word transcript.",
    "more.lockArt": "On your computer", "more.lock": "Your video stays with you", "more.lockText": "Audio and video are processed on your device. Only sentence text goes out for translation.",
    "more.looks": "Readability", "more.looksText": "Outline, shadow or box; readable on any background.",
    "more.import": "Import SRT", "more.importText": "Open a subtitle file you already have; an English one is translated without transcribing.",
    "more.versions": "Earlier versions", "more.versionsText": "Everything is kept; go back to any point in one click.",
    "more.cmd": "Commands and tools", "more.cmdText": "Everything is a shortcut away: shift, fix, search, spell check.",
    "biz.eyebrow": "For companies", "biz.title": "Every video from headquarters reaches your Turkey team the same day.",
    "biz.lead": "In global companies, training, announcements and product launches mostly arrive in English. Waiting for an agency takes days and serious budget. SubOne does it on your team's own computers, in minutes.",
    "biz.p1": "Minutes, not days", "biz.p1t": "On an Apple Silicon Mac, speech recognition runs several times faster than the video itself.",
    "biz.p2": "The video never leaves", "biz.p2t": "Audio and video are processed locally; nothing is uploaded.",
    "biz.p3": "Consistent brand language", "biz.p3t": "With the term list, product names stay the same in every video.",
    "biz.p4": "A team edition is coming", "biz.p4t": "Shared term lists, signed installers and support. Write to us for a pilot.",
    "biz.cta": "Let's talk about my team",
    "faq.title": "Questions",
    "req.mac1": "macOS 12 Monterey or later", "req.mac2": "Apple Silicon (M1, M2, M3, M4…)", "req.disk": "~4 GB free space (the speech model downloads on first use)",
    "req.win1": "Windows 10 or 11, 64-bit", "req.win2": "8 GB RAM recommended; faster with an NVIDIA graphics card", "req.dmg": "Download .dmg", "req.exe": "Download .exe",
    "faq.q1": "Will macOS warn me when installing?",
    "faq.a1": "No. SubOne is signed and notarized by Apple: open the disk image and drag SubOne to Applications. If an older version warns you: System Settings → Privacy & Security → Open Anyway for SubOne.",
    "faq.q2": "Windows shows \"Windows protected your PC\".",
    "faq.a2": "The Windows installer isn't code-signed yet. Click More info, then Run anyway.",
    "faq.q3": "Is it really free?", "faq.a3": "Yes. During the beta it's free for personal and business use. A team edition with extra features is planned; personal use will stay free.",
    "faq.q4": "Is my video uploaded anywhere?", "faq.a4": "No. Video and audio are processed only on your computer. For the default translation, sentence text is sent to Google Translate; in Settings you can switch to translation that runs entirely on your computer.",
    "faq.q5": "Which files are supported?", "faq.a5": "MP4, MOV, MKV, AVI, WEBM, WMV, FLV, M4V. Output: MP4 with burned-in subtitles, SRT, WebVTT and Word (.docx). Existing SRT and WebVTT files can be imported.",
    "end.title": "Subtitles in minutes.", "end.text": "No account, no subscription. Download, drop a video, get Turkish subtitles.",
    "end.releases": "All releases", "end.contact": "Contact",
  };
  const TR = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => { TR[el.dataset.i18n] = el.innerHTML; });
  TR.marquee = "Konuşmayı yazıya döker,Türkçeye çevirir,Okunur satırlara böler,Canlı çeviri,Terim listesi,Word transkripti,SRT ve WebVTT,macOS,Windows";

  let lang = localStorage.getItem("subone-site-lang") || (/^tr/i.test(navigator.language || "tr") ? "tr" : "en");
  const t = (key) => (lang === "en" ? EN : TR)[key] ?? TR[key] ?? "";
  window.t = t;

  function applyLang(next, animate) {
    lang = next;
    localStorage.setItem("subone-site-lang", lang);
    document.documentElement.lang = lang;
    const run = () => {
      document.querySelectorAll("[data-i18n]").forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
      document.querySelectorAll(".lang").forEach((g) => {
        g.classList.toggle("is-en", lang === "en");
        g.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
      });
      dispatchEvent(new Event("langchange"));
    };
    if (!animate || reduceMotion) { run(); return; }
    document.body.classList.add("is-switching");
    setTimeout(() => { run(); document.body.classList.remove("is-switching"); }, 200);
  }
  document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang, true)));

  // ---------------- headlines word by word ----------------
  function splitWords(heading) {
    let index = 0;
    [...heading.childNodes].forEach((node) => {
      if (node.nodeType !== Node.TEXT_NODE || !node.textContent.trim()) return;
      const parts = node.textContent.trim().split(/\s+/).flatMap((text) => {
        const word = document.createElement("span");
        word.className = "word";
        word.textContent = text;
        word.style.setProperty("--i", index++);
        return [word, " "];
      });
      node.replaceWith(...parts);
    });
  }
  const split = () => document.querySelectorAll("[data-words]").forEach(splitWords);

  // ---------------- download buttons: the visitor's platform first ----------------
  const DL = {
    mac: "https://github.com/atayugrum/subone-app/releases/latest/download/SubOne-mac-arm64.dmg",
    win: "https://github.com/atayugrum/subone-app/releases/latest/download/SubOne-windows-setup.exe",
  };
  const onWindows = /Windows/i.test(navigator.userAgent);
  function setupDownloads() {
    const primary = document.getElementById("dl-primary"), secondary = document.getElementById("dl-secondary");
    const label = (el) => el.querySelector("[data-i18n]");
    if (onWindows) {
      primary.href = DL.win; label(primary).dataset.i18n = "hero.win";
      secondary.href = DL.mac; label(secondary).dataset.i18n = "hero.mac";
    }
  }

  // ---------------- subtitle-box menu ----------------
  const cap = document.querySelector(".cap"), capBar = cap.querySelector(".cap-bar"), capLabel = cap.querySelector(".cap-label");
  const setOpen = (open) => { cap.classList.toggle("is-open", open); capBar.setAttribute("aria-expanded", open); };
  capBar.addEventListener("click", () => setOpen(!cap.classList.contains("is-open")));
  cap.querySelectorAll(".cap-menu a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("click", (e) => { if (!cap.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  window.setCapLabel = (text) => {
    if (capLabel.textContent !== text) capLabel.textContent = text;
    cap.classList.toggle("has-label", !!text);
  };
  let lastY = scrollY;
  addEventListener("scroll", () => {
    const y = scrollY;
    if (!cap.classList.contains("is-open")) cap.classList.toggle("is-tucked", y > lastY + 4 && y > 400);
    if (y < lastY - 4) cap.classList.remove("is-tucked");
    lastY = y;
  }, { passive: true });
  const sections = [["business", "nav.business"], ["faq", "nav.faq"]];
  function sectionLabel() {
    for (const [id, key] of sections) {
      const box = document.getElementById(id).getBoundingClientRect();
      if (box.top < innerHeight * 0.4 && box.bottom > innerHeight * 0.4) return t(key);
    }
    return "";
  }

  // ---------------- live subtitle demo (real SubOne output for the sample video) ----------------
  const SEGMENTS = [
    [0.21, 1.55, "Welcome to Nova.", "Nova'ya hoş geldiniz."],
    [1.65, 3.17, "In this short video,", "Bu kısa videoda"],
    [3.27, 7.15, "we'll show you how to set up your workspace in three easy steps.", "üç kolay adımda çalışma alanınızı nasıl kuracağınızı göstereceğiz."],
    [7.39, 10.85, "First, create your team and invite your colleagues.", "Öncelikle ekibinizi oluşturun ve meslektaşlarınızı davet edin."],
    [10.95, 14.29, "Then, connect the tools you already use every day.", "Ardından, her gün kullandığınız araçları bağlayın."],
    [14.97, 19.25, "Finally, share your first project, and keep everything in one place.", "Son olarak ilk projenizi paylaşın ve her şeyi tek bir yerde saklayın."],
  ];
  const demo = { lang: "tr", pos: "bottom", look: "outline", size: 1 };
  const video = document.querySelector("#demo video");
  const sub = document.querySelector(".demo-sub"), subP = sub.querySelector("p");
  function wrapTwo(text, max = 42) {
    if (text.length <= max) return [text];
    const w = text.split(" ");
    let best = null, cost = Infinity;
    for (let i = 1; i < w.length; i++) {
      const a = w.slice(0, i).join(" "), b = w.slice(i).join(" ");
      const c = Math.max(a.length, b.length) + (/[,.;:]$/.test(a) ? -8 : 0);
      if (c < cost) { cost = c; best = [a, b]; }
    }
    return best;
  }
  let shown = -2, shownLang = "";
  function drawSub() {
    const time = video.currentTime;
    const i = SEGMENTS.findIndex(([a, b]) => time >= a && time <= b);
    if (i !== shown || demo.lang !== shownLang) {
      shown = i; shownLang = demo.lang;
      subP.replaceChildren();
      if (i >= 0) {
        wrapTwo(SEGMENTS[i][demo.lang === "en" ? 2 : 3]).forEach((line, k) => {
          if (k) subP.append(document.createElement("br"));
          const span = document.createElement("span");
          span.textContent = line;
          subP.append(span);
        });
        subP.classList.remove("fade"); void subP.offsetWidth; subP.classList.add("fade");
      }
    }
    requestAnimationFrame(drawSub);
  }
  requestAnimationFrame(drawSub);
  document.querySelectorAll(".demo-group").forEach((group) => {
    group.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
      group.querySelectorAll("button").forEach((o) => o.setAttribute("aria-pressed", o === b));
      const key = group.dataset.demo, v = b.dataset.v;
      if (key === "lang") { demo.lang = v; shown = -2; }
      if (key === "pos") { sub.classList.toggle("top", v === "top"); sub.classList.toggle("bottom", v !== "top"); }
      if (key === "look") sub.dataset.look = v;
      if (key === "size") sub.style.setProperty("--size", v);
    }));
  });

  // ---------------- showcase: one window, scrolling changes what's in it ----------------
  const stage = document.querySelector(".stage");
  const windowEl = stage.querySelector(".window"), tabs = stage.querySelector(".tabs"), bar = stage.querySelector(".progress span");
  const chapters = [...stage.querySelectorAll(".chapter")];
  stage.style.setProperty("--chapters", chapters.length);
  const images = chapters.map((c) => windowEl.appendChild(c.querySelector("img")));
  const buttons = chapters.map((c, index) => {
    const b = document.createElement("button");
    b.type = "button";
    b.addEventListener("click", () => {
      const travel = stage.offsetHeight - innerHeight;
      scrollTo({ top: stage.getBoundingClientRect().top + scrollY + travel * ((index + 0.5) / chapters.length), behavior: reduceMotion ? "auto" : "smooth" });
    });
    return tabs.appendChild(b);
  });
  const nameButtons = () => buttons.forEach((b, i) => { b.textContent = chapters[i].querySelector(".eyebrow").textContent; });
  let active = -1;
  function show(index) {
    if (index === active) return;
    windowEl.dataset.direction = index > active ? "up" : "down";
    active = index;
    chapters.forEach((c, i) => c.classList.toggle("is-active", i === index));
    images.forEach((im, i) => im.classList.toggle("is-active", i === index));
    buttons.forEach((b, i) => {
      b.setAttribute("aria-current", i === index);
      if (i === index) tabs.scrollTo({ left: b.offsetLeft - tabs.offsetLeft - 16 });
    });
  }
  let queued = false;
  function update() {
    queued = false;
    const travel = stage.offsetHeight - innerHeight;
    const value = Math.min(Math.max(-stage.getBoundingClientRect().top / travel, 0), 1);
    show(Math.min(Math.floor(value * chapters.length), chapters.length - 1));
    bar.style.transform = `scaleX(${value})`;
    if (!reduceMotion) stage.style.setProperty("--arrive", Math.min(Math.max(stage.getBoundingClientRect().top / innerHeight, 0), 1).toFixed(3));
    stage.style.setProperty("--trail", `${value * 1080}deg`);
    const box = stage.getBoundingClientRect();
    window.setCapLabel(box.top <= 0 && box.bottom >= innerHeight ? chapters[active].querySelector(".eyebrow").textContent : sectionLabel());
    line.style.transform = `scaleX(${Math.max(0, scrollY / (document.documentElement.scrollHeight - innerHeight))})`;
  }
  const line = document.querySelector(".scroll-line");
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);

  // ---------------- marquee ----------------
  const marquee = document.querySelector("[data-marquee]");
  const fillMarquee = () => { const items = t("marquee").split(",").map((x) => `<span>${x}</span>`).join(""); marquee.innerHTML = items + items; };
  let offset = 0, lastScroll = scrollY, boost = 0;
  function runMarquee() {
    boost *= 0.92;
    offset -= 0.6 + boost;
    const half = marquee.scrollWidth / 2;
    if (half && -offset > half) offset += half;
    marquee.style.transform = `translateX(${offset}px)`;
    requestAnimationFrame(runMarquee);
  }
  if (!reduceMotion) {
    addEventListener("scroll", () => { boost = Math.min(boost + Math.abs(scrollY - lastScroll) * 0.04, 14); lastScroll = scrollY; }, { passive: true });
    requestAnimationFrame(runMarquee);
  }

  // ---------------- live translation tile ----------------
  const liveEn = document.querySelector("[data-live-en]"), liveTr = document.querySelector("[data-live-tr]");
  const LIVE = [
    ["Connect the tools you use.", "Kullandığınız araçları bağlayın."],
    ["Connect the apps you use.", "Kullandığınız uygulamaları bağlayın."],
  ];
  let liveStep = 0;
  function liveLoop() {
    const [fromEn] = LIVE[liveStep % 2];
    const [toEn, toTr] = LIVE[(liveStep + 1) % 2];
    let k = 0;
    liveTr.textContent = LIVE[liveStep % 2][1];
    if (reduceMotion) { liveEn.textContent = toEn; liveTr.textContent = toTr; return; }
    const common = (() => { let i = 0; while (i < fromEn.length && fromEn[i] === toEn[i]) i++; return i; })();
    const steps = [];
    for (let i = fromEn.length; i >= common; i--) steps.push(fromEn.slice(0, i));
    for (let i = common + 1; i <= toEn.length; i++) steps.push(toEn.slice(0, i));
    const tick = () => {
      liveEn.textContent = steps[k++];
      if (k < steps.length) return setTimeout(tick, 70);
      liveTr.style.opacity = .35;
      setTimeout(() => { liveTr.textContent = toTr; liveTr.style.opacity = 1; }, 700);
      liveStep++;
      setTimeout(liveLoop, 2600);
    };
    tick();
  }
  liveTr.style.transition = "opacity .3s";

  // ---------------- reveal, glow, tilt, background drift ----------------
  const seen = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e) => { e.target.classList.add("is-in"); seen.unobserve(e.target); });
  }, { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".big, .tile, .biz-card, .req, .closing > p, .closing > .actions").forEach((el, i) => {
    el.classList.add("reveal");
    el.style.setProperty("--delay", `${(i % 3) * 70}ms`);
    seen.observe(el);
  });

  const lights = [...document.querySelectorAll("#bg i")];
  let px = 0, py = 0, ax = 0, ay = 0;
  addEventListener("pointermove", (e) => { ax = (e.clientX / innerWidth - 0.5); ay = (e.clientY / innerHeight - 0.5); }, { passive: true });
  function drift(now) {
    px += (ax - px) * 0.04; py += (ay - py) * 0.04;
    const s = now / 1000, room = Math.max(1, document.documentElement.scrollHeight - innerHeight), sc = scrollY / room;
    lights.forEach((l, i) => {
      const x = Math.sin(s * 0.13 + i * 2.1) * 9 + px * (12 + i * 6);
      const y = Math.cos(s * 0.11 + i * 1.3) * 7 + py * (10 + i * 5) - sc * (12 + i * 8);
      l.style.transform = `translate(${x}vmax, ${y}vmax)`;
    });
    requestAnimationFrame(drift);
  }
  if (!reduceMotion) requestAnimationFrame(drift);

  if (finePointer && !reduceMotion) {
    const glow = document.querySelector(".pointer-glow");
    let gx = innerWidth / 2, gy = innerHeight / 3, tx = gx, ty = gy;
    addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    const follow = () => { gx += (tx - gx) * 0.08; gy += (ty - gy) * 0.08; glow.style.transform = `translate(${gx}px, ${gy}px)`; requestAnimationFrame(follow); };
    requestAnimationFrame(follow);
    document.querySelectorAll(".tile, .window").forEach((tile) => {
      const strength = tile.classList.contains("window") ? 3 : 7;
      tile.addEventListener("pointermove", (e) => {
        const b = tile.getBoundingClientRect();
        const x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
        tile.style.setProperty("--x", `${x * 100}%`);
        tile.style.setProperty("--y", `${y * 100}%`);
        tile.style.setProperty("--tilt-x", `${(0.5 - y) * strength}deg`);
        tile.style.setProperty("--tilt-y", `${(x - 0.5) * strength}deg`);
      });
      tile.addEventListener("pointerleave", () => { tile.style.setProperty("--tilt-x", "0deg"); tile.style.setProperty("--tilt-y", "0deg"); });
    });
  }

  // ---------------- start ----------------
  addEventListener("langchange", () => { split(); fillMarquee(); nameButtons(); update(); });
  setupDownloads();
  applyLang(lang, false);
  liveLoop();
  update();
})();
