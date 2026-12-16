/* =========================================================
   VELMORIS — edit your content here
   ---------------------------------------------------------
   • photo / src: path to an image, e.g. "assets/photos/members/ash.jpg"
     Leave it "" to show initials / a placeholder.
   • Add or remove entries freely; the page builds itself.
   ========================================================= */

const MEMBERS = [
  // Batch officers first
  { name: "Nazh Fenedict Po", title: "Batch Head", nickname: "", photo: "assets/photos/members/27-po-nazh-fenedict.webp", role: "", likely: "", note: "" },
  { name: "Aizza Olaran", title: "Batch Secretary", nickname: "", photo: "assets/photos/members/21-olaran.webp", role: "", likely: "", note: "" },
  // Members
  { name: "Mark Asher Abesia", nickname: "", photo: "assets/photos/members/01-abesia-mark-asher.webp", role: "", likely: "", note: "" },
  { name: "Abraham Alcantara", nickname: "", photo: "assets/photos/members/02-alcantara-abraham.webp", role: "", likely: "", note: "" },
  { name: "Janel Alcantara", nickname: "", photo: "assets/photos/members/03-alcantara-janel.webp", role: "", likely: "", note: "" },
  { name: "Marriane Balano", nickname: "", photo: "assets/photos/members/04-balano-marriane.webp", role: "", likely: "", note: "" },
  { name: "Douxen Bardelas", nickname: "", photo: "assets/photos/members/05-bardelas-douxen.webp", role: "", likely: "", note: "" },
  { name: "Juliana Busante", nickname: "", photo: "assets/photos/members/06-busante-juliana.webp", role: "", likely: "", note: "" },
  { name: "Jan Flourenze Cabuquit", nickname: "", photo: "assets/photos/members/07-cabuquit-jan-flourenze.webp", role: "", likely: "", note: "" },
  { name: "Kian Dave Cagara", nickname: "", photo: "assets/photos/members/08-cagara-kian-dave.webp", role: "", likely: "", note: "" },
  { name: "Jannah Kate Canete", nickname: "", photo: "assets/photos/members/09-canete-jannah-kate.webp", role: "", likely: "", note: "" },
  { name: "Diann Castillaja", nickname: "", photo: "assets/photos/members/10-castillaja-diann.webp", role: "", likely: "", note: "" },
  { name: "Paul Adrian Daloso", nickname: "", photo: "assets/photos/members/11-daloso-paul-adrian.webp", role: "", likely: "", note: "" },
  { name: "Rose Evit Elis Densing", nickname: "", photo: "assets/photos/members/12-densing-rose-evit-elis.webp", role: "", likely: "", note: "" },
  { name: "Angela Enoviso", nickname: "", photo: "assets/photos/members/14-enoviso-angela.webp", role: "", likely: "", note: "" },
  { name: "Mel John Estrada", nickname: "", photo: "assets/photos/members/15-estrada-mel-john.webp", role: "", likely: "", note: "" },
  { name: "Gonzales", nickname: "", photo: "assets/photos/members/16-gonzales.webp", role: "", likely: "", note: "" }, // placeholder photo: replace 16-gonzales.webp
  { name: "Seana Hembra", nickname: "", photo: "assets/photos/members/17-hembra-seana.webp", role: "", likely: "", note: "" },
  { name: "Christy Lenie Ann Kierulf", nickname: "", photo: "assets/photos/members/18-kierulf-christy-lenie-ann.webp", role: "", likely: "", note: "" },
  { name: "Meiji Leaño", nickname: "", photo: "assets/photos/members/19-leano-meiji.webp", role: "", likely: "", note: "" },
  { name: "Anilov Makabenta", nickname: "", photo: "assets/photos/members/20-makabenta-anilov.webp", role: "", likely: "", note: "" },
  { name: "Michelle Olasca", nickname: "", photo: "assets/photos/members/22-olasca-michelle.webp", role: "", likely: "", note: "" },
  { name: "Opiaza", nickname: "", photo: "assets/photos/members/23-opiaza.webp", role: "", likely: "", note: "" }, // placeholder photo: replace 23-opiaza.webp
  { name: "Orita", nickname: "", photo: "assets/photos/members/24-orita.webp", role: "", likely: "", note: "" }, // placeholder photo: replace 24-orita.webp
  { name: "Farche Pabilona", nickname: "", photo: "assets/photos/members/25-pabilona-farche.webp", role: "", likely: "", note: "" },
  { name: "Nathan Gen Palanas", nickname: "", photo: "assets/photos/members/26-palanas-nathan-gen.webp", role: "", likely: "", note: "" },
  { name: "Nina Joan Raagas", nickname: "", photo: "assets/photos/members/28-raagas-nina-joan.webp", role: "", likely: "", note: "" },
  { name: "Kristine Ramasasa Ramasasa", nickname: "", photo: "assets/photos/members/29-ramasasa-kristine-ramasasa.webp", role: "", likely: "", note: "" },
  { name: "Ian Reign Redoña", nickname: "", photo: "assets/photos/members/30-redona-ian-reign.webp", role: "", likely: "", note: "" },
  { name: "Dwyane Refuerzo", nickname: "", photo: "assets/photos/members/31-refuerzo-dwyane.webp", role: "", likely: "", note: "" },
  { name: "Rodulfa", nickname: "", photo: "assets/photos/members/32-rodulfa.webp", role: "", likely: "", note: "" }, // placeholder photo: replace 32-rodulfa.webp
  { name: "Nyka Mozel Roguel", nickname: "", photo: "assets/photos/members/33-roguel-nyka-mozel.webp", role: "", likely: "", note: "" },
  { name: "Sabalbirino", nickname: "", photo: "assets/photos/members/34-sabalbirino.webp", role: "", likely: "", note: "" }, // placeholder photo: replace 34-sabalbirino.webp
  { name: "Viannecyl Faith Taboada", nickname: "", photo: "assets/photos/members/35-taboada-viannecyl-faith.webp", role: "", likely: "", note: "" },
  { name: "Airis Talle", nickname: "", photo: "assets/photos/members/36-talle-airis.webp", role: "", likely: "", note: "" },
  { name: "Tomagan", nickname: "", photo: "assets/photos/members/37-tomagan.webp", role: "", likely: "", note: "" }, // placeholder photo: replace 37-tomagan.webp
  { name: "Unay", nickname: "", photo: "assets/photos/members/38-unay.webp", role: "", likely: "", note: "" }, // placeholder photo: replace 38-unay.webp
  { name: "Jan Rick Villaflores", nickname: "", photo: "assets/photos/members/39-villaflores-jan-rick.webp", role: "", likely: "", note: "" },
  { name: "Avery Gail Yu", nickname: "", photo: "assets/photos/members/40-yu-avery-gail.webp", role: "", likely: "", note: "" },
];

const MEMORIES = [
  { src: "", caption: "The first day as a batch", date: "[Month Year]" },
  { src: "", caption: "That one field trip", date: "[Month Year]" },
  { src: "assets/photos/memories/batch-poster-2025.webp", caption: "Our batch poster", date: "March 31, 2025", position: "50% 42%" },
  { src: "", caption: "Our first win together", date: "[Month Year]" },
  { src: "", caption: "Random Tuesday chaos", date: "[Month Year]" },
  { src: "", caption: "The last day (for now)", date: "[Month Year]" },
];

const STORY = [
  { year: "[Year]", title: "We found each other", text: "Strangers on day one, a flock by the end of the first month." },
  { year: "[Year]", title: "Our first big project", text: "Sleepless nights, too much coffee, and the moment we realized we worked better together." },
  { year: "[Year]", title: "The hardest semester", text: "When it got heavy, nobody flew alone." },
  { year: "[Year]", title: "Learning to fly", text: "Different directions now, same nest forever." },
];

/* =========================================================
   Site logic — you usually don't need to edit below here
   ========================================================= */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const INTRO_KEY = "velmoris-intro-seen";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage blocked: ignore */ } },
  };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const initials = (name) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");

  /* ---------- The bird (one drawing, reused everywhere) ---------- */
  const BIRD_SVG = `
  <svg class="bird" viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <g class="legs" stroke="#e2b05e" stroke-width="2.6" stroke-linecap="round" fill="none">
      <path d="M54 60 L52 72 M52 72 L47 74 M52 72 L55 75"/>
      <path d="M64 60 L64 72 M64 72 L59 74 M64 72 L67 75"/>
    </g>
    <path class="wing wing--back" d="M56 42 C50 24 42 12 30 6 C46 8 62 22 66 40 Z" fill="#183559"/>
    <path d="M22 46 L4 36 L9 47 L3 58 Z" fill="#214773"/>
    <path d="M20 46 C26 30 58 27 76 34 C88 39 92 48 84 56 C72 65 36 63 20 46 Z" fill="#3f6fa6"/>
    <path d="M36 52 C50 61 70 60 82 52 C76 60 50 64 36 52 Z" fill="#e3ecf6"/>
    <circle cx="84" cy="34" r="13" fill="#3f6fa6"/>
    <path d="M96 31 L109 35 L96 39 Z" fill="#e2b05e"/>
    <circle cx="88" cy="31" r="2.4" fill="#0b1a2e"/>
    <circle cx="88.8" cy="30.2" r=".8" fill="#fff"/>
    <circle cx="86" cy="38.5" r="2.6" fill="#f0a3a3" opacity=".55"/>
    <path class="wing wing--front" d="M50 44 C44 24 34 13 20 8 C40 10 58 24 64 44 Z" fill="#8fb0d4"/>
  </svg>`;
  $$("[data-bird]").forEach((el) => { el.innerHTML = BIRD_SVG; });

  /* ---------- Render content ---------- */
  function polaroidHTML(m, i, rot = 0) {
    const photo = m.src
      ? `<img src="${esc(m.src)}" alt="${esc(m.caption)}" loading="lazy"${m.position ? ` style="object-position:${esc(m.position)}"` : ""}>`
      : `<span class="polaroid__empty">add a photo</span>`;
    return `
      <figure class="polaroid ${rot !== null ? "reveal" : ""}" style="--r:${rot || 0}deg; --d:${i % 3}">
        <button class="polaroid__photo" type="button" data-index="${i}" ${m.src ? "" : "disabled"} aria-label="Open photo: ${esc(m.caption)}">${photo}</button>
        <figcaption>
          <span class="polaroid__caption">${esc(m.caption)}</span>
          <span class="polaroid__date">${esc(m.date)}</span>
        </figcaption>
      </figure>`;
  }

  function backHTML(m) {
    const parts = [];
    if (m.role) parts.push(`<span class="card__label">Role in the flock</span><span class="card__text">${esc(m.role)}</span>`);
    if (m.likely) parts.push(`<span class="card__label">Most likely to</span><span class="card__text">${esc(m.likely)}</span>`);
    if (m.note) parts.push(`<span class="card__label">To the little one</span><span class="card__note">${esc(m.note)}</span>`);
    return parts.length ? parts.join("") : `<span class="card__label">${esc(m.name)}</span><span class="card__note">Message coming soon…</span>`;
  }

  function renderFlock() {
    const grid = $("#flockGrid"), officersRow = $("#flockOfficers"), section = $("#flock");
    const card = (m, i) => `
      <button class="card reveal" type="button" style="--d:${i % 4}" data-name="${esc(m.name)}" aria-pressed="false" aria-label="${esc(m.name)}, tap to flip">
        <span class="card__inner">
          <span class="card__face card__front">
            <span class="card__photo">${m.photo
              ? `<img src="${esc(m.photo)}" alt="" loading="lazy">`
              : `<span class="card__initials">${esc(initials(m.name))}</span>`}</span>
            ${m.title ? `<span class="card__badge">${esc(m.title)}</span>` : ""}
            <span class="card__name">${esc(m.name)}</span>
            ${m.nickname ? `<span class="card__nick">“${esc(m.nickname)}”</span>` : ""}
          </span>
          <span class="card__face card__back">
            ${backHTML(m)}
          </span>
        </span>
      </button>`;

    // officers (anyone with a title) get their own centered row on top
    const officers = MEMBERS.filter((m) => m.title);
    const members = MEMBERS.filter((m) => !m.title);
    officersRow.innerHTML = officers.map(card).join("");
    officersRow.hidden = officers.length === 0;
    grid.innerHTML = members.map(card).join("");

    section.addEventListener("click", (e) => {
      const card = e.target.closest(".card");
      if (!card) return;
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
    });

    // broken photo path → fall back to initials
    $$(".card__photo img", section).forEach((img) => img.addEventListener("error", () => {
      const span = document.createElement("span");
      span.className = "card__initials";
      span.textContent = initials(img.closest(".card").dataset.name || "");
      img.replaceWith(span);
    }, { once: true }));
  }

  function renderMemories() {
    const rots = [-3, 2, -1.5, 3, -2.5, 1.5];
    $("#gallery").innerHTML = MEMORIES.map((m, i) => polaroidHTML(m, i, rots[i % rots.length])).join("");
    $("#heroCollage").innerHTML = MEMORIES.slice(0, 3).map((m, i) => polaroidHTML(m, i, null)).join("");
    $$(".polaroid__photo img").forEach((img) => img.addEventListener("error", () => {
      const btn = img.parentElement;
      btn.disabled = true;
      btn.innerHTML = `<span class="polaroid__empty">add a photo</span>`;
    }, { once: true }));
  }

  function renderStory() {
    $("#timelineList").innerHTML = STORY.map((s) => `
      <li class="tl-item reveal">
        <span class="tl-dot" aria-hidden="true"></span>
        <p class="tl-year">${esc(s.year)}</p>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.text)}</p>
      </li>`).join("");
  }

  /* ---------- Reveal on scroll ---------- */
  function setupReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window) || reduceMotion) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
  }

  /* ---------- Nav ---------- */
  function setupNav() {
    const nav = $("#nav"), toggle = $("#navToggle"), links = $("#navLinks");
    const close = () => { links.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); };
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", (e) => { if (e.target.closest("a")) close(); });
    const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Lightbox ---------- */
  function setupLightbox() {
    const box = $("#lightbox"), img = $("#lightboxImg"), cap = $("#lightboxCaption"), closeBtn = $("#lightboxClose");
    let lastFocus = null;
    const open = (m) => {
      lastFocus = document.activeElement;
      img.src = m.src; img.alt = m.caption; cap.textContent = m.caption;
      box.hidden = false; closeBtn.focus();
    };
    const close = () => { box.hidden = true; img.src = ""; if (lastFocus) lastFocus.focus(); };
    $("#gallery").addEventListener("click", (e) => {
      const btn = e.target.closest(".polaroid__photo");
      if (!btn || btn.disabled) return;
      open(MEMORIES[+btn.dataset.index]);
    });
    closeBtn.addEventListener("click", close);
    box.addEventListener("click", (e) => { if (e.target === box) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !box.hidden) close(); });
  }

  /* ---------- Bird that travels down the timeline ---------- */
  function setupTimelineBird() {
    const tl = $("#timeline"), bird = $("#timelineBird");
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = tl.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.55 - r.top) / r.height));
      bird.style.transform = `translate(-50%, ${p * Math.max(0, r.height - 40)}px)`;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  /* ---------- Music ---------- */
  const song = $("#song"), musicBtn = $("#musicBtn");
  song.volume = 0.6;
  function setMusic(on) {
    musicBtn.classList.toggle("is-playing", on);
    musicBtn.setAttribute("aria-pressed", String(on));
    musicBtn.setAttribute("aria-label", on ? "Pause our song" : "Play our song");
  }
  function playSong() {
    const p = song.play();
    if (p && p.then) p.then(() => setMusic(true)).catch(() => setMusic(false));
  }
  musicBtn.addEventListener("click", () => {
    if (song.paused) playSong();
    else { song.pause(); setMusic(false); }
  });

  /* ---------- Intro: the bird flies in and lands on the "l" ---------- */
  function setupIntro() {
    const intro = $("#intro"), perch = $("#perch"), enterBtn = $("#enterBtn"), skipBtn = $("#skipBtn"), bird = $("#flyingBird");
    bird.innerHTML = BIRD_SVG;
    $$(".wordmark span", intro).forEach((s, i) => s.style.setProperty("--i", i));

    const ASPECT = 80 / 120;
    const fast = reduceMotion || store.get(INTRO_KEY) === "1"; // repeat visitors skip the flight
    let raf = 0, state = "idle", facing = 1;

    const bez = (a, b, c, d, t) => { const u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d; };
    const bezD = (a, b, c, d, t) => { const u = 1 - t; return 3 * u * u * (b - a) + 6 * u * t * (c - b) + 3 * t * t * (d - c); };
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    function place(x, y, ang = 0, f = facing, scale = 1) {
      const w = bird.offsetWidth, h = w * ASPECT;
      bird.style.transform = `translate(${x - w / 2}px, ${y - h * 0.9}px) rotate(${ang}deg) scale(${f * scale}, ${scale})`;
    }
    function perchPoint() {
      const r = perch.getBoundingClientRect();
      return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.12 };
    }
    function fly(segs, dur, scaleTo, done) {
      cancelAnimationFrame(raf);
      bird.classList.add("is-flying");
      bird.classList.remove("is-perched");
      const t0 = performance.now(), n = segs.length;
      const step = (now) => {
        const t = Math.min(1, Math.max(0, (now - t0) / dur)), e = ease(t);
        const st = e * n, i = Math.min(n - 1, Math.floor(st)), lt = st - i, s = segs[i];
        const x = bez(s[0].x, s[1].x, s[2].x, s[3].x, lt), y = bez(s[0].y, s[1].y, s[2].y, s[3].y, lt);
        const dx = bezD(s[0].x, s[1].x, s[2].x, s[3].x, lt), dy = bezD(s[0].y, s[1].y, s[2].y, s[3].y, lt);
        if (Math.abs(dx) > 0.5) facing = dx >= 0 ? 1 : -1;
        const th = Math.atan2(dy, dx) * 180 / Math.PI;
        let ang = facing > 0 ? th : th - 180;
        if (ang < -180) ang += 360;
        if (ang > 180) ang -= 360;
        ang = Math.max(-35, Math.min(35, ang));
        place(x, y, ang, facing, 1 + (scaleTo - 1) * e);
        if (t < 1) raf = requestAnimationFrame(step);
        else if (done) done();
      };
      raf = requestAnimationFrame(step);
    }
    function perchNow() {
      cancelAnimationFrame(raf);
      state = "perched";
      bird.classList.remove("is-flying");
      bird.classList.add("is-perched");
      const p = perchPoint();
      place(p.x, p.y, 0, facing);
    }
    function showEnter() {
      intro.classList.add("show-enter");
      skipBtn.hidden = true;
      store.set(INTRO_KEY, "1");
      setTimeout(() => enterBtn.focus({ preventScroll: true }), 500);
    }

    if (fast) {
      intro.classList.add("no-anim", "show-word");
      skipBtn.hidden = true;
      requestAnimationFrame(() => { perchNow(); showEnter(); });
    } else {
      requestAnimationFrame(() => intro.classList.add("show-word"));
      setTimeout(() => {
        if (state !== "idle") return;
        state = "flying";
        const W = window.innerWidth, H = window.innerHeight, p = perchPoint();
        const a = { x: -90, y: H * 0.74 };
        const b = { x: W * 0.8, y: H * 0.4 };
        const segs = [
          [a, { x: W * 0.25, y: H * 1.02 }, { x: W * 0.62, y: H * 0.92 }, b],
          [b, { x: W * 0.96, y: H * 0.02 }, { x: p.x + W * 0.22, y: p.y - H * 0.3 }, p],
        ];
        fly(segs, W < 700 ? 3000 : 3600, 1, () => { perchNow(); showEnter(); });
      }, 1100);
    }

    skipBtn.addEventListener("click", () => {
      intro.classList.add("no-anim", "show-word");
      perchNow();
      showEnter();
    });

    window.addEventListener("resize", () => { if (state === "perched") perchNow(); });

    enterBtn.addEventListener("click", () => {
      if (state === "leaving") return;
      playSong(); // must happen inside the click so browsers allow audio
      const from = perchPoint();
      state = "leaving";
      intro.classList.add("is-leaving");
      document.body.classList.remove("is-intro");

      const finish = () => {
        bird.classList.remove("is-flying", "is-perched");
        bird.classList.add("is-gone");
        musicBtn.classList.add("is-ready");
        setTimeout(() => { intro.hidden = true; }, 1000);
      };
      if (reduceMotion) { finish(); return; }

      // the bird flies down to become the music button
      const r = musicBtn.getBoundingClientRect();
      const to = { x: r.left + r.width / 2, y: r.top + r.height * 0.75 };
      const scaleTo = $(".music__bird", musicBtn).offsetWidth / bird.offsetWidth;
      fly([[from, { x: from.x + (to.x - from.x) * 0.25, y: from.y - 160 }, { x: to.x - 60, y: to.y - 240 }, to]], 1400, scaleTo, finish);
    });
  }

  /* ---------- Go ---------- */
  $("#flockCount").textContent = MEMBERS.length;
  renderFlock();
  renderMemories();
  renderStory();
  setupReveal();
  setupNav();
  setupLightbox();
  setupTimelineBird();
  setupIntro();
  $("#year").textContent = new Date().getFullYear();
})();
