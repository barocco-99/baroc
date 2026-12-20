/* ==========================================================================
   Baroć EPK — behaviour. Content comes from data.js (window.SITE). No libraries.
   Built on the barandavutoglu.de code: same sidebar, intro, crossfader,
   drifting record and fishing cats.
   ========================================================================== */
(() => {
  "use strict";

  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shotParams = new URLSearchParams(location.search);
  const isShot = shotParams.has("shot");
  if (isShot) document.documentElement.classList.add("shot");
  const photo = (id) => `assets/img/photos/${id}.jpg`;

  /* ---------- language ---------- */
  let lang = "en";
  try { lang = localStorage.getItem("baroc-lang") || "en"; } catch { /* private mode */ }
  if (!S.i18n[lang]) lang = "en";
  const t = (k) => S.i18n[lang][k] ?? S.i18n.en[k] ?? k;
  const L = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.en : v);
  const T = (v) => { const s = L(v); return /TBC/.test(String(s)) ? `<span class="tbc">${esc(s)}</span>` : esc(s); };

  function splitTyped() {
    let i = 0;
    $$(".tw").forEach((p) => {
      const words = p.textContent.split(" ").map((w) => `<span class="w">${[...w].map((c) => `<span class="c" style="--i:${i++}">${esc(c)}</span>`).join("")}</span>`);
      p.innerHTML = `<span class="hlw">${words.join(" ")}</span>`;
    });
    return i;
  }
  function applyI18n() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    return splitTyped();
  }

  /* ---------- short bio ---------- */
  function renderBio() {
    $$(".js-photo").forEach((img) => {
      const id = S.photos[img.dataset.photo]; if (!id) return;
      // the bio photo has light WebP sizes next to the full JPEG
      if (img.dataset.photo === "bio") { img.srcset = `assets/img/photos/${id}-600.webp 600w, assets/img/photos/${id}-900.webp 900w`; img.sizes = "(max-width: 900px) 92vw, 34vw"; }
      img.src = photo(id);
    });
    $("#cred").innerHTML = S.cred.map((c) => `<div><dt>${esc(L(c.k))}</dt><dd>${c.v.map((x, n, all) => `<span>${esc(L(x))}${n < all.length - 1 ? "<i>·</i>" : ""}</span>`).join(" ")}</dd></div>`).join("");
  }
  /* ---------- mixes: covers + a click-to-load player (nothing from SoundCloud/YouTube loads before the click) ---------- */
  // the first `mixesShown` are visible; the ↓ arrow brings in the next ones (and folds them away again)
  let mixesOpen = false;
  function setMixMore() {
    const btn = $(".js-mix-more"), n = S.mixesShown || 3, extra = S.mixes.length > n;
    btn.parentElement.hidden = !extra;
    btn.setAttribute("aria-expanded", mixesOpen);
    btn.classList.toggle("is-open", mixesOpen);
    $(".js-mix-more-t").textContent = t(mixesOpen ? "mixes.less" : "mixes.more");
    // a mix that is playing stays visible even when the list folds
    $$(".mix").forEach((li) => { li.hidden = !mixesOpen && +li.dataset.i >= n && !$(".mix__player", li).innerHTML; });
  }
  function renderMixes() {

    // language switch: only swap the words, so a player that is running keeps playing
    const done = $$(".mix");
    if (done.length === S.mixes.length) {
      done.forEach((li) => {
        const m = S.mixes[+li.dataset.i], ready = !!(m.sc || m.yt);
        $(".mix__meta span", li).textContent = L(m.meta);
        $(".js-mix-play span:last-child", li).textContent = t(ready ? "mixes.play" : "mixes.soon");
      });
      setMixMore();
      return;
    }
    $("#mixlist").innerHTML = S.mixes.map((m, i) => {
      const ready = !!(m.sc || m.yt);
      return `
      <li class="mix" data-reveal data-i="${i}">
        <figure class="mix__cover"><img src="${m.cover || photo(m.photo)}" loading="lazy" decoding="async" alt=""></figure>
        <div class="mix__body">
          <p class="mix__top"><span class="mix__no">${String(i + 1).padStart(2, "0")}</span><span class="mix__t">${T(m.title)}</span></p>
          <p class="mix__meta"><b>${esc(m.where)}</b><span>${esc(L(m.meta))}</span></p>
          <button type="button" class="play js-mix-play${ready ? "" : " is-pending"}"${ready ? "" : " disabled"}>
            <span class="play__i" aria-hidden="true">▶</span><span>${esc(t(ready ? "mixes.play" : "mixes.soon"))}</span>
          </button>
          <div class="mix__player" hidden></div>
        </div>
      </li>`;
    }).join("");
    setMixMore();
  }
  function initMixMore() {
    $(".js-mix-more").addEventListener("click", () => {
      mixesOpen = !mixesOpen;
      setMixMore();
      if (mixesOpen) {
        // the new mixes rise in one after another
        const fresh = $$(".mix").filter((li) => +li.dataset.i >= (S.mixesShown || 3));
        fresh.forEach((li, k) => { li.classList.remove("is-in"); li.style.transitionDelay = k * 90 + "ms"; requestAnimationFrame(() => requestAnimationFrame(() => li.classList.add("is-in"))); });
        fresh[0]?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
      } else $("#mixes").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    });
  }
  // only one thing plays at a time: unload every mix player except `keep`
  function stopMixes(keep) {
    $$(".mix").forEach((li) => {
      if (li === keep) return;
      const box = $(".mix__player", li);
      if (!box.innerHTML) return;
      box.innerHTML = ""; box.hidden = true; box.classList.remove("mix__player--yt");
      $(".js-mix-play", li).hidden = false;
    });
    setMixMore();
  }
  function loadMix(li) {
    const m = S.mixes[+li.dataset.i], box = $(".mix__player", li);
    stopTrack(); stopMixes(li);
    if (m.sc) box.innerHTML = `<iframe height="166" scrolling="no" allow="autoplay" title="${esc(m.title)}" src="https://w.soundcloud.com/player/?url=${encodeURIComponent("https://api.soundcloud.com/tracks/" + m.sc)}&color=%23b8975a&auto_play=true&hide_related=true&show_comments=false&show_user=true&show_reposts=false&visual=false&show_artwork=false"></iframe>`;
    else if (m.yt) { box.classList.add("mix__player--yt"); box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(m.yt)}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="${esc(m.title)}"></iframe>`; }
    box.hidden = false;
    $(".js-mix-play", li).hidden = true;
  }

  /* ---------- tracks: one shared <audio>, a waveform per row ---------- */
  const audio = $("#audio");
  let cur = -1;
  // a calm, seeded pseudo-waveform until real peaks exist (same shape every visit)
  const bars = (seed, n = 64) => {
    let s = seed * 9301 + 49297;
    const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    return Array.from({ length: n }, (_, i) => {
      const env = Math.sin(Math.PI * (i + 2) / (n + 4)) * .55 + .45;
      return Math.round((22 + r() * 78) * env);
    });
  };
  const playIcon = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1.2v9.6L10.5 6z" fill="currentColor"/></svg>';
  const pauseIcon = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1.5h2.6v9H2.5zM6.9 1.5h2.6v9H6.9z" fill="currentColor"/></svg>';
  // vinyl-style positions: three per side — A1 A2 A3, B1 B2 B3, C1…
  const side = (i) => String.fromCharCode(65 + Math.floor(i / 3)) + ((i % 3) + 1);
  // the 2-minute preview sits inside the whole track's waveform, Beatport-style: --a / --b = its edges, --x = the playhead
  const winStyle = (tr) => (tr.pv && tr.dur ? `--a:${(tr.pv[0] / tr.dur * 100).toFixed(2)}%;--b:${((tr.pv[0] + tr.pv[1]) / tr.dur * 100).toFixed(2)}%` : "--a:0%;--b:100%");
  function renderTracks() {

    $("#catlist").innerHTML = S.tracks.map((tr, i) => {
      const no = side(i);
      const hs = (tr.peaks || bars(i + 3)).map((h) => `<i style="--h:${h}%"></i>`).join("");
      return `
      <li class="trk" data-i="${i}">
        <span class="trk__no">${no}</span>
        <button type="button" class="trk__btn js-trk" aria-label="Play ${esc(tr.title)}">${playIcon}</button>
        <span class="trk__t">${T(tr.title)}${tr.bpm || tr.key ? `<span class="trk__s">${[tr.bpm && tr.bpm + " BPM", tr.key].filter(Boolean).join(" · ")}</span>` : ""}</span>
        <div class="wave" role="slider" aria-label="Seek within the preview" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="-1" style="${winStyle(tr)}">
          <span class="wave__bars">${hs}</span>
          <span class="wave__bars wave__bars--win" aria-hidden="true">${hs}</span>
          <span class="wave__bars wave__bars--on" aria-hidden="true">${hs}</span>
          <span class="wave__win" aria-hidden="true"></span>
        </div>
        <span class="trk__meta trk__meta--len js-time">${esc(tr.len || "—:—")}</span>
        <span class="trk__meta">${esc(tr.bpm || "")}</span>
      </li>`;
    }).join("");
  }
  const fmtTime = (s) => (isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "—:—");
  function setRowState() {
    $$(".trk").forEach((li) => {
      const on = +li.dataset.i === cur && !audio.paused;
      li.classList.toggle("is-playing", on);
      $(".trk__btn", li).innerHTML = on ? pauseIcon : playIcon;
    });
    const tr = S.tracks[cur];
    $(".js-now-playing").innerHTML = cur >= 0 && tr ? `${esc(t("tracks.playing"))}: ${esc(side(cur))} — <span class="title-case">${T(tr.title)}</span>` : esc(t("tracks.idle"));
  }
  function stopTrack() { if (!audio.paused) audio.pause(); }
  function playTrack(i) {
    const tr = S.tracks[i], li = $(`.trk[data-i="${i}"]`);
    if (!tr.src) {   // audio not delivered yet: say so in the row, briefly
      if ($(".trk__pending", li)) return;
      li.insertAdjacentHTML("beforeend", `<span class="trk__pending">${esc(t("tracks.soon"))}</span>`);
      setTimeout(() => $(".trk__pending", li)?.remove(), 1800);
      return;
    }
    stopMixes();
    if (cur === i) { audio.paused ? audio.play() : audio.pause(); return; }
    if (cur >= 0) { const old = $(`.trk[data-i="${cur}"]`); old?.querySelector(".wave").style.removeProperty("--x"); const tm = old?.querySelector(".js-time"); if (tm) tm.textContent = S.tracks[cur].len; }
    cur = i; audio.src = tr.src; audio.play().catch(() => {});
  }
  function initTracks() {
    // volume: the slider sets the shared player; remembered on this device
    const vol = $(".js-vol");
    let v0 = 80; try { v0 = +(localStorage.getItem("baroc-vol") ?? 80); } catch { /* ignore */ }
    const setVol = (v) => {
      vol.value = v; audio.volume = v / 100;
      vol.style.setProperty("--v", v + "%");
      vol.closest(".vol").classList.toggle("is-mute", v == 0);
    };
    setVol(v0);
    vol.addEventListener("input", () => { setVol(+vol.value); try { localStorage.setItem("baroc-vol", vol.value); } catch { /* ignore */ } });
    $("#catlist").addEventListener("click", (e) => {
      const b = e.target.closest(".js-trk"); if (b) playTrack(+b.closest(".trk").dataset.i);
    });
    // click / drag on a waveform seeks (only on the playing track)
    $("#catlist").addEventListener("pointerdown", (e) => {
      const w = e.target.closest(".wave"); if (!w) return;
      const i = +w.closest(".trk").dataset.i;
      if (i !== cur) { playTrack(i); return; }
      // a click on the whole-track waveform maps into the preview window (outside it: its nearest edge)
      const tr = S.tracks[i];
      const seek = (ev) => {
        const r = w.getBoundingClientRect(), f = Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width));
        if (!audio.duration) return;
        audio.currentTime = tr.pv ? Math.max(0, Math.min(audio.duration - .2, f * tr.dur - tr.pv[0])) : f * audio.duration;
      };
      seek(e); w.setPointerCapture(e.pointerId);
      w.onpointermove = seek; w.onpointerup = () => (w.onpointermove = null);
    });
    ["play", "pause", "ended"].forEach((ev) => audio.addEventListener(ev, setRowState));
    audio.addEventListener("ended", () => { const n = S.tracks.findIndex((x, j) => j > cur && x.src); if (n > -1) playTrack(n); });
    audio.addEventListener("timeupdate", () => {
      const li = $(`.trk[data-i="${cur}"]`); if (!li || !audio.duration) return;
      const tr = S.tracks[cur], p = (audio.currentTime / audio.duration) * 100;
      const abs = tr.pv ? tr.pv[0] + audio.currentTime : audio.currentTime, total = tr.dur || audio.duration;
      $(".wave", li).style.setProperty("--x", (abs / total * 100).toFixed(2) + "%");
      $(".wave", li).setAttribute("aria-valuenow", Math.round(p));
      $(".js-time", li).textContent = `${fmtTime(abs)} / ${fmtTime(total)}`;
    });
  }

  /* ---------- What Tempo? ---------- */
  const berlinDay = (d) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Berlin", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
  function renderNow() {
    const n = S.now, date = new Date(n.date);
    $(".now__ep").textContent = n.episode;
    $(".js-now-date").textContent = new Intl.DateTimeFormat(lang === "de" ? "de-DE" : "en-GB", { timeZone: "Europe/Berlin", day: "numeric", month: "short", year: "numeric" }).format(date) + (n.time ? ` · ${n.time}` : "");
    $(".js-now-link").href = n.link;
    $(".js-now-venue").innerHTML = T(n.venue);
    const ig = ([name, h]) => `<a class="ig" href="https://www.instagram.com/${encodeURIComponent(h)}/" target="_blank" rel="noopener">${esc(name)}</a>`;
    $(".js-now-ex").innerHTML = n.exhibition.map((a) => `<li>${ig(a)}</li>`).join("");
    $(".js-now-dj").innerHTML = n.djs.map((d) => d.guest
      ? `<li>${d.a.map(ig).join(" b2b ")} <span class="guest">(${esc(t("now.guest"))})</span></li>`
      : `<li>${d.map(ig).join(" b2b ")}</li>`).join("");
    const [a, b] = [berlinDay(new Date()), berlinDay(date)].map((s) => { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d); });
    const diff = Math.round((b - a) / 864e5);
    const st = $(".js-now-status");
    st.classList.toggle("is-past", diff < 0);
    // a past episode: no pulsing "now" dot, the label just says it is a series in Berlin
    const lbl = $("#now .lbl");
    $(".dot", lbl).hidden = diff < 0;
    const ls = $("span", lbl); ls.dataset.i18n = diff < 0 ? "now.lblPast" : "now.lbl"; ls.textContent = t(ls.dataset.i18n);
    st.textContent = diff < 0 ? t("now.past") : diff === 0 ? t("now.today") : diff === 1 ? t("now.tomorrow") : t("now.in").replace("{n}", diff);
    // once the night has passed, the RSVP link goes
    $(".js-now-link").parentElement.hidden = diff < 0;
    // ...and the Telegram group takes its place
    $(".js-now-tg").href = n.telegram;
    $(".js-now-tg").parentElement.hidden = diff >= 0 || !n.telegram;
  }

  /* ---------- KOF ---------- */
  function renderKOF() {
    const k = S.kof;
    $(".js-kof-yt").href = k.youtube; $(".js-kof-ig").href = k.instagram;
    $("#stats").innerHTML = k.stats.map((s) => `
      <li data-reveal><span class="stat__v">${s.prefix || ""}<span data-count="${s.value}">${s.value}</span>${s.suffix || ""}</span><span class="stat__l">${esc(L(s.label))}</span></li>`).join("");
    $("#hl").innerHTML = k.highlights.map((h, i) => `
      <li data-reveal><span class="hl__no">${String(i + 1).padStart(2, "0")}</span><span class="hl__what">${esc(L(h.what))}</span><span class="hl__who">${esc(h.who)}</span><span class="hl__txt">${esc(h[lang] || h.en)}</span></li>`).join("");
  }

  /* ---------- press videos: same strip as the photos; tap = full-screen player ---------- */
  function renderVideos() {
    // each tile loops a small muted preview while it is on screen; tap = the full clip with sound
    $("#vstrip").innerHTML = S.pressVideos.map((v, i) => `
      <li><button type="button" class="strip__v" data-i="${i}" aria-label="Play ${esc(v.title)}">
        <video src="media/${v.id}/preview.mp4" data-poster="media/${v.id}/poster.jpg" muted loop playsinline preload="none"></video>
        <span class="strip__play" aria-hidden="true">▶</span>
        <span class="strip__cap">${T(v.title)}</span>
      </button></li>`).join("");
    $$(".strip__v").forEach((b) => { tio.observe(b); pio.observe(b); });
  }
  // posters load a little before the strip comes on screen, not with the page
  const pio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    // the strip is near: give every tile its poster at once (tiles hidden sideways included)
    $$(".strip__v video[data-poster]").forEach((v) => { v.poster = v.dataset.poster; delete v.dataset.poster; });
    pio.disconnect();
  }), { rootMargin: "800px 0px" });
  const tio = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target.querySelector("video"); if (!v || reduce) return;
    e.isIntersecting ? v.play().catch(() => {}) : v.pause();
  }), { threshold: 0.4 });
  function countUp(el) {
    // numbers just stand there: no count-up
    el.textContent = +el.dataset.count; return;
    const t0 = performance.now(), dur = 1800;
    const tick = (now) => { const k = Math.min(1, (now - t0) / dur); el.textContent = Math.round(end * (k === 1 ? 1 : 1 - Math.pow(2, -10 * k))); if (k < 1) requestAnimationFrame(tick); };
    el.textContent = "0"; requestAnimationFrame(tick);
  }
  function initLightbox() {
    const box = $("#lb"), vid = $(".lb__video", box);
    let last = null;
    const open = (b) => {
      const v = S.pressVideos[+b.dataset.i];
      last = b; stopTrack(); stopMixes();
      box.classList.toggle("is-vertical", !!v.vertical);
      vid.src = `media/${v.id}/full.mp4`; vid.poster = `media/${v.id}/poster.jpg`;
      box.hidden = false; document.documentElement.classList.add("no-scroll");
      requestAnimationFrame(() => box.classList.add("is-open"));
      vid.play().catch(() => {});
      $(".js-lb-close", box).focus({ preventScroll: true });
    };
    const close = () => {
      if (box.hidden) return;
      vid.pause(); box.classList.remove("is-open"); document.documentElement.classList.remove("no-scroll");
      setTimeout(() => { if (!box.classList.contains("is-open")) { box.hidden = true; vid.removeAttribute("src"); vid.load(); } }, reduce ? 0 : 400);
      last?.focus({ preventScroll: true });
    };
    $("#vstrip").addEventListener("click", (e) => { const b = e.target.closest(".strip__v"); if (b) open(b); });
    $(".js-lb-close", box).addEventListener("click", close);
    box.addEventListener("click", (e) => { if (e.target === box) close(); });
    addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  /* ---------- press photos + rider + contact ---------- */
  function renderRest() {
    $("#strip").innerHTML = S.photos.press.map((id, i) =>
      `<li><a href="assets/img/photos/hq/${id}.jpg" data-i="${i}" aria-label="Press photo ${i + 1}, open full size"><img src="${photo(id)}" loading="lazy" decoding="async" alt=""></a></li>`).join("");
    const p = S.person;
    $$(".js-email").forEach((a) => { a.href = `mailto:${p.email}`; a.textContent = p.email; });
    $$(".js-email-link").forEach((a) => (a.href = `mailto:${p.email}`));
    $$(".js-link").forEach((a) => { const l = p.links.find((x) => x.label === a.dataset.link); if (l) { a.href = l.href; a.target = "_blank"; a.rel = "noopener"; } });
    $("#links").innerHTML = p.links.map((l) => `<li><a class="arrow" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join("");
  }
  function fitEmail() {
    const a = $("[data-fit-email]"); if (!a) return;
    a.style.display = "inline-block"; a.style.fontSize = "100px";
    const w = a.parentElement.clientWidth / a.scrollWidth;
    a.style.fontSize = Math.min(64, Math.floor(100 * w * 0.98)) + "px";
    a.style.display = "";
  }

  /* ---------- What Tempo? clip: loads and plays only while on screen; a tap pauses it ---------- */
  function initWtClip() {
    const v = $(".js-wt-clip"); if (!v) return;
    let held = false;
    v.addEventListener("click", () => { held = !v.paused; held ? v.pause() : v.play().catch(() => {}); });
    if (reduce) return;   // reduced motion: poster only, a tap still plays it
    new IntersectionObserver(([e]) => { if (e.isIntersecting && !held) v.play().catch(() => {}); else if (!e.isIntersecting) v.pause(); }, { threshold: 0.25 }).observe(v);
  }

  function renderAll() {
    renderBio(); renderMixes(); renderTracks(); renderNow(); renderKOF(); renderVideos(); renderRest();
    if (cur >= 0) setRowState();
    keepCapitalI();
    requestAnimationFrame(fitEmail);
  }

  /* ---------- the site is set in lowercase (CSS); only the word "I" keeps its capital ---------- */
  function keepCapitalI() {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => /\bI\b/.test(n.nodeValue) && !n.parentElement.closest("script, style, .cap, .legal") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT,
    });
    const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach((n) => {
      const parts = n.nodeValue.split(/\bI\b/), frag = document.createDocumentFragment();
      parts.forEach((p, k) => {
        if (k) { const c = document.createElement("span"); c.className = "cap"; c.textContent = "I"; frag.append(c); }
        if (p) frag.append(p);
      });
      n.replaceWith(frag);
    });
  }

  /* ---------- press photo viewer: the photo opens big in high quality; download is a button in there ---------- */
  function initPhotoViewer() {
    const box = $("#pvw"), img = $(".pvw__img", box), dl = $(".pvw__dl", box), list = S.photos.press;
    let i = 0, last = null;
    const hq = (id) => `assets/img/photos/hq/${id}.jpg`;
    const show = () => {
      const id = list[i];
      img.classList.add("is-loading");
      img.src = photo(id);                                // the screen version shows at once…
      const big = new Image(); big.onload = () => { if (list[i] === id) { img.src = big.src; img.classList.remove("is-loading"); } }; big.src = hq(id);   // …then the high-res one replaces it
      dl.href = hq(id); dl.setAttribute("download", `Baroc_press_${String(i + 1).padStart(2, "0")}.jpg`);
      $(".pvw__n", box).textContent = `${String(i + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}`;
      [hq(list[(i + 1) % list.length])].forEach((u) => (new Image().src = u));   // warm up the next one
    };
    const open = (n) => { last = document.activeElement; i = n; show(); box.hidden = false; document.documentElement.classList.add("no-scroll"); requestAnimationFrame(() => box.classList.add("is-open")); $(".js-pvw-close", box).focus({ preventScroll: true }); };
    const close = () => { if (box.hidden) return; box.classList.remove("is-open"); document.documentElement.classList.remove("no-scroll"); setTimeout(() => { if (!box.classList.contains("is-open")) box.hidden = true; }, reduce ? 0 : 350); last?.focus({ preventScroll: true }); };
    const step = (dir) => { i = (i + dir + list.length) % list.length; show(); };
    $("#strip").addEventListener("click", (e) => { const a = e.target.closest("a[data-i]"); if (!a) return; e.preventDefault(); open(+a.dataset.i); });
    $(".js-pvw-close", box).addEventListener("click", close);
    $(".js-pvw-prev", box).addEventListener("click", () => step(-1));
    $(".js-pvw-next", box).addEventListener("click", () => step(1));
    box.addEventListener("click", (e) => { if (e.target === box) close(); });
    addEventListener("keydown", (e) => { if (box.hidden) return; if (e.key === "Escape") close(); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });
    let sx = null;
    img.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
    img.addEventListener("touchend", (e) => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); });
  }

  /* ---------- reveals ---------- */
  let io;
  function revealNew() {
    $$("[data-reveal], [data-clip], [data-count]").filter((el) => !el.classList.contains("is-in") && !el.dataset.watch)
      .forEach((el) => { el.dataset.watch = 1; io.observe(el); });
  }
  function initReveal() {
    io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      if (e.target.dataset.count) countUp(e.target);
      io.unobserve(e.target);
    }), { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
    revealNew();
  }

  /* ---------- sidebar ---------- */
  function initSide() {
    const side = $("#side"), btn = $(".side__menu");
    $$(".side__body > *").forEach((el, i) => el.style.setProperty("--d", i));
    requestAnimationFrame(() => side.classList.add("is-in"));
    const setMenu = (open) => {
      side.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open);
      // the key follows the state, so a language switch inside the open menu keeps "Close"
      const sp = $("span", btn); sp.dataset.i18n = open ? "nav.close" : "nav.menu"; sp.textContent = t(sp.dataset.i18n);
      document.documentElement.classList.toggle("no-scroll", open);
      syncInert();
    };
    // phone: while the menu is closed its links can't be tabbed to
    const mq = matchMedia("(max-width: 900px)"), body = $("#side-body");
    const syncInert = () => { if (body) body.inert = mq.matches && !side.classList.contains("is-open"); };
    mq.addEventListener("change", syncInert); syncInert();
    btn.addEventListener("click", () => setMenu(!side.classList.contains("is-open")));
    side.addEventListener("click", (e) => { if (e.target.closest(".side__body a[href^='#']")) setMenu(false); });
    addEventListener("keydown", (e) => { if (e.key === "Escape" && side.classList.contains("is-open")) setMenu(false); });
    const navs = $$(".nv");
    const sio = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const id = e.target.id === "press" ? "videos" : e.target.id;
      navs.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + id || (a.getAttribute("href") === "#projects" && (id === "now" || id === "kof"))));
    }), { rootMargin: "-45% 0px -50% 0px" });
    $$("main > section, main > footer").forEach((s) => sio.observe(s));
  }

  /* ---------- legal ---------- */
  const LEGAL = {
    imprint: { h: "Impressum", body: `
      <h3>Angaben gemäß § 5 DDG</h3><p>Baran Davutoğlu (Baroć)<br>Boddinstraße 20<br>12053 Berlin<br>Deutschland</p>
      <h3>Kontakt</h3><p>E-Mail: <span class="js-email-txt"></span></p>
      <h3>Verantwortlich für den Inhalt</h3><p>Baran Davutoğlu, Anschrift wie oben.</p>` },
    privacy: { h: "Datenschutz", body: `
      <h3>Verantwortlicher</h3><p>Baran Davutoğlu (Baroć), Boddinstraße 20, 12053 Berlin, Deutschland. E-Mail: <span class="js-email-txt"></span></p>
      <h3>Allgemein</h3><p>Diese Website setzt keine Cookies und verwendet keine Analyse- oder Tracking-Dienste. Die gewählte Sprache und die Lautstärke des Players werden nur lokal in deinem Browser gespeichert (localStorage) und nicht übertragen.</p>
      <h3>Hosting</h3><p>Diese Website wird über GitHub Pages bereitgestellt, einen Dienst der GitHub, Inc. (San Francisco, USA). Beim Aufruf der Website verarbeitet GitHub technisch notwendige Server-Logs (IP-Adresse, Zeitpunkt, aufgerufene Seite, Browser), um die Website sicher auszuliefern. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO. Dabei können Daten in die USA übermittelt werden; Grundlage dafür sind das EU-US Data Privacy Framework bzw. die EU-Standardvertragsklauseln (Art. 45, 46 DSGVO).</p>
      <h3>Schriften, Fotos, Audio und Videos</h3><p>Schriften, Fotos, die Tracks und alle Videos werden direkt von diesem Server geladen; es besteht keine Verbindung zu Google Fonts oder anderen Anbietern.</p>
      <h3>SoundCloud und YouTube</h3><p>Die Mix-Player von SoundCloud (SoundCloud Global Limited & Co. KG, Berlin) und YouTube (Google Ireland Limited, im erweiterten Datenschutzmodus) werden erst geladen, wenn du auf „Play“ drückst. Erst dann werden Daten wie deine IP-Adresse an den jeweiligen Anbieter übertragen; dabei können auch Daten in die USA gelangen. Rechtsgrundlage ist deine Einwilligung durch den Klick (Art. 6 Abs. 1 lit. a DSGVO).</p>
      <h3>Externe Links</h3><p>Links zu Resident Advisor, SoundCloud, Instagram, YouTube, Bandcamp, Luma und Telegram öffnen die jeweiligen Seiten erst nach deinem Klick. Dort gelten die Datenschutzerklärungen dieser Anbieter.</p>
      <h3>Kontakt per E-Mail</h3><p>Deine Angaben werden nur zur Bearbeitung deiner Anfrage genutzt und danach gelöscht, sofern keine gesetzlichen Aufbewahrungspflichten bestehen. Rechtsgrundlage: Art. 6 Abs. 1 lit. b bzw. f DSGVO.</p>
      <h3>Deine Rechte</h3><p>Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie auf Beschwerde bei einer Datenschutz-Aufsichtsbehörde, z. B. der Berliner Beauftragten für Datenschutz und Informationsfreiheit.</p>` }
  };
  function initLegal() {
    const dlg = $("#legal");
    $$("[data-legal]").forEach((b) => b.addEventListener("click", () => {
      const d = LEGAL[b.dataset.legal];
      $("#legal-h").textContent = d.h;
      $(".legal__body", dlg).innerHTML = d.body;
      $$(".js-email-txt", dlg).forEach((e) => (e.textContent = S.person.email));
      dlg.showModal();
    }));
    $(".js-legal-close").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  }

  /* ---------- vinyl: drifts around the band above the bio; the cats go fishing for it ---------- */
  function initVinyl() {
    const v = $("#vinyl"), intro = $("#bio");
    if (!v || !S.vinyl) return;
    const disc = $(".vinyl__disc", v), card = $(".vinyl__card", v);
    const tracks = S.vinyl.tracks;
    let bag = [], cur = null;
    const pick = () => { if (!bag.length) bag = tracks.map((_, i) => i).sort(() => Math.random() - .5).filter((i) => i !== cur); cur = bag.pop(); return tracks[cur]; };

    let x = 0, y = 0, vx = 0, vy = 0, W = 0, H = 0, S0 = 62, paused = false, visible = true, last = 0;
    const bounds = () => { W = intro.clientWidth; H = intro.clientHeight; S0 = disc.offsetWidth; };
    const place = () => {
      v.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      v.classList.toggle("is-left", x > W / 2);
      v.classList.toggle("is-up", y > H * .62);
    };
    bounds();
    const pad = 16, top0 = innerWidth <= 900 ? 70 : pad;   // the phone top bar   // stay clear of the phone top bar

    // things the record must not cross: the headline lines, the fader, the arrow and the cats
    let obs = [];
    const M = 14;                                            // breathing room around each obstacle
    const measure = () => {
      const ir = intro.getBoundingClientRect();
      obs = $$(".bio__img, .bio__text > *, .cats", intro)
        .filter((el) => el.offsetParent !== null)
        .map((el) => {
          const t = el.querySelector(".hlw") || el, r = t.getBoundingClientRect();
          return { l: r.left - ir.left - M, t: r.top - ir.top - M, r: r.right - ir.left + M, b: r.bottom - ir.top + M };
        });
    };
    // the record plus its little "tap for a track" line
    const hits = (px, py) => {
      const l = px - 14, t = py, r = px + S0 + 14, b = py + S0 + 22;
      return obs.some((o) => l < o.r && r > o.l && t < o.b && b > o.t);
    };
    const freeSpot = () => {
      const spots = [];
      for (let gy = top0; gy < H - S0 - 30; gy += 24) for (let gx = pad; gx < W - S0 - pad; gx += 24) if (!hits(gx, gy)) spots.push([gx, gy]);
      const lower = spots.filter(([, gy]) => gy < 260);  // prefer the band above the bio
      const pool = lower.length ? lower : spots;
      return pool.length ? pool[Math.floor(Math.random() * pool.length)] : [W * .72, H * .7];
    };
    measure();
    [x, y] = freeSpot();
    const a = Math.random() * Math.PI * 2, sp = innerWidth <= 900 ? 14 : 20;  // px per second: slow
    vx = Math.cos(a) * sp; vy = Math.sin(a) * sp;
    place();
    if (document.fonts) document.fonts.ready.then(() => { measure(); if (hits(x, y)) { [x, y] = freeSpot(); place(); } });
    setTimeout(measure, 2500);                               // after the typing reveal
    setInterval(() => { if (visible) measure(); }, 700);     // the photo is sticky and reveals settle late: keep the map fresh

    const step = (now) => {
      const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
      if (!paused && visible) {
        const stuck = hits(x, y);                            // e.g. after the cats reeled it in: just drift out
        let nx = x + vx * dt, ny = y + vy * dt;
        if (!stuck && hits(nx, y)) { vx = -vx; nx = x; }
        if (!stuck && hits(nx, ny)) { vy = -vy; ny = y; }
        x = nx; y = ny;
        const maxX = W - S0 - pad, maxY = H - S0 - 30;
        if (x < pad) { x = pad; vx = Math.abs(vx); } else if (x > maxX) { x = maxX; vx = -Math.abs(vx); }
        if (y < top0) { y = top0; vy = Math.abs(vy); } else if (y > maxY) { y = maxY; vy = -Math.abs(vy); }
        place();
      }
      requestAnimationFrame(step);
    };
    if (!reduce && !isShot) {
      new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(intro);
      requestAnimationFrame((t0) => { last = t0; requestAnimationFrame(step); });
      v.addEventListener("pointerenter", () => (paused = true));
      v.addEventListener("pointerleave", () => { if (card.hidden) paused = false; });
    }
    addEventListener("resize", () => { bounds(); measure(); x = Math.min(x, W - S0 - pad); y = Math.min(y, H - S0 - 30); if (hits(x, y)) [x, y] = freeSpot(); place(); });

    const show = () => {
      const tr = pick();
      $(".vinyl__t", card).textContent = tr.t;
      $(".vinyl__a", card).textContent = tr.a;
      $(".vinyl__go", card).href = tr.url || "https://www.youtube.com/results?search_query=" + encodeURIComponent(tr.q || tr.a + " " + tr.t);
      card.hidden = false; card.style.animation = "none"; void card.offsetWidth; card.style.animation = "";
      // keep the card on screen on narrow phones
      card.style.marginLeft = "0px";
      const cr = card.getBoundingClientRect(), ir = intro.getBoundingClientRect(), m = 10;
      if (cr.right > ir.right - m) card.style.marginLeft = `${ir.right - m - cr.right}px`;
      else if (cr.left < ir.left + m) card.style.marginLeft = `${ir.left + m - cr.left}px`;
      disc.setAttribute("aria-expanded", "true");
      v.classList.add("was-used", "is-cue", "is-open"); setTimeout(() => v.classList.remove("is-cue"), 900);
      paused = true;
    };
    const hide = () => { card.hidden = true; v.classList.remove("is-open"); disc.setAttribute("aria-expanded", "false"); paused = false; };
    disc.addEventListener("click", show);

    // the cats go fishing: tap them, they cast a line, hook the record, reel it in a little, and it plays you a track
    const cats = $(".cats");
    if (cats) {
      const NS = "http://www.w3.org/2000/svg";
      let busy = false;
      const ease = { out: (t) => 1 - Math.pow(1 - t, 3), io: (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) };
      const fish = () => {
        if (busy) return;
        if (reduce) { show(); return; }
        busy = true; paused = true;
        if (!card.hidden) hide();
        const ir = intro.getBoundingClientRect(), cr = cats.getBoundingClientRect(), r = S0 / 2;
        const sx = cr.left - ir.left + cr.width * .3, sy = cr.bottom - ir.top - 14;      // the front cat's paw
        const svg = document.createElementNS(NS, "svg"); svg.setAttribute("class", "vinyl-arrow"); svg.setAttribute("aria-hidden", "true");
        const line = document.createElementNS(NS, "path"); line.setAttribute("class", "fish-line");
        const hook = document.createElementNS(NS, "g"); hook.setAttribute("class", "fish-hook");
        hook.innerHTML = '<circle cx="0" cy="0" r="2.2"/><path d="M0 2 V12 a5 5 0 1 1 -9 3 l2.5 -2.2"/>';
        svg.append(line, hook); intro.append(svg);
        cats.classList.remove("is-shoot"); void cats.offsetWidth; cats.classList.add("is-shoot");
        const target = () => ({ x: x + r, y: y + r * .45 });              // hook lands on the upper half of the record
        const draw = (tx, ty, sag, swing) => {
          const mx = (sx + tx) / 2, my = (sy + ty) / 2 + sag;
          line.setAttribute("d", `M${sx},${sy} Q${mx},${my} ${tx},${ty}`);
          hook.setAttribute("transform", `translate(${tx},${ty}) rotate(${swing})`);
        };
        const T0 = target(), cx = (sx + T0.x) / 2, cy = Math.min(sy, T0.y) - 140;   // the cast arcs up and over
        const t0 = performance.now(), CAST = 750, BITE = 260, REEL = 950, LET = 450;
        const startX = x, startY = y, pull = .32;
        const frame = (now) => {
          const e = now - t0;
          if (e < CAST) {                                  // 1. cast: the hook flies in an arc
            const k = ease.out(e / CAST), u = 1 - k;
            const T = target();
            const hx = u * u * sx + 2 * u * k * cx + k * k * T.x, hy = u * u * sy + 2 * u * k * cy + k * k * T.y;
            draw(hx, hy, 40 * (1 - k) + 18, Math.sin(e / 70) * 25 * (1 - k));
          } else if (e < CAST + BITE) {                    // 2. bite: the record jolts, the line goes taut
            if (!v.classList.contains("is-hit")) v.classList.add("is-hit");
            const k = (e - CAST) / BITE, T = target();
            draw(T.x, T.y, 18 * (1 - k), Math.sin(e / 40) * 8 * (1 - k));
          } else if (e < CAST + BITE + REEL) {             // 3. reel: the cats pull the record a little closer
            const k = ease.io((e - CAST - BITE) / REEL);
            const ex = startX + (sx - r - startX) * pull, ey = startY + (sy - r - startY) * pull;
            x = Math.max(16, Math.min(W - S0 - 16, startX + (ex - startX) * k));
            y = Math.max(16, Math.min(H - S0 - 30, startY + (ey - startY) * k));
            place();
            const T = target(); draw(T.x, T.y, 0, 0);
          } else if (e < CAST + BITE + REEL + LET) {       // 4. let go: the hook lifts away, the line fades
            const k = ease.out((e - CAST - BITE - REEL) / LET), T = target();
            draw(T.x + (sx - T.x) * k * .25, T.y - 40 * k, 10 * k, -20 * k);
            svg.style.opacity = String(1 - k);
          } else {
            svg.remove(); v.classList.remove("is-hit"); busy = false;
            show();                                         // the catch: a track
            return;
          }
          requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
      };
      cats.addEventListener("click", fish);
      cats.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fish(); } });
    }
    $(".vinyl__next", card).addEventListener("click", show);
    document.addEventListener("click", (e) => { if (!card.hidden && !v.contains(e.target)) hide(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !card.hidden) { hide(); disc.focus(); } });
  }

  /* ---------- events ---------- */
  function initEvents() {
    $$("[data-lang]").forEach((b) => b.addEventListener("click", () => {
      if (b.dataset.lang === lang) return;
      lang = b.dataset.lang;
      try { localStorage.setItem("baroc-lang", lang); } catch { /* ignore */ }
      applyI18n(); renderAll(); revealNew();
    }));
    $("#mixlist").addEventListener("click", (e) => { const b = e.target.closest(".js-mix-play"); if (b && !b.disabled) loadMix(b.closest(".mix")); });
    $(".js-copy").addEventListener("click", async (e) => {
      const s = $("span", e.currentTarget);
      try { await navigator.clipboard.writeText(S.person.email); } catch { /* ignore */ }
      s.textContent = t("contact.copied"); setTimeout(() => (s.textContent = t("contact.copy")), 1600);
    });
    const clock = $(".js-clock");
    const fmt = new Intl.DateTimeFormat("de-DE", { timeZone: "Europe/Berlin", hour: "2-digit", minute: "2-digit" });
    const tick = () => (clock.textContent = fmt.format(new Date()));
    tick(); setInterval(tick, 1000);
    let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(fitEmail, 120); });
    if (document.fonts) document.fonts.ready.then(fitEmail);
  }

  /* ---------- boot ---------- */
  applyI18n();
  initWtClip();
  renderAll();
  initReveal();
  initSide();
  initTracks();
  initMixMore();
  initLightbox();
  initPhotoViewer();
  initLegal();
  initEvents();
  initVinyl();

  /* screenshot mode: ?shot&to=<section> */
  if (isShot) addEventListener("load", () => setTimeout(() => {
    $$("[data-reveal], [data-clip]").forEach((e) => e.classList.add("is-in"));
    $$("[data-count]").forEach((e) => (e.textContent = e.dataset.count));
    const to = shotParams.get("to");
    if (to && $("#" + to)) $$("main > section, main > footer").forEach((s) => { if (s.id !== to) s.style.display = "none"; });
    fitEmail();
    if (shotParams.get("menu")) $(".side__menu").click();
  }, 300));
})();
