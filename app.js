/* FLOW — site behaviour. No dependencies. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------------
     Product line. Names/flavours marked TODO need brand confirmation.
     --------------------------------------------------------------- */
  const FLAVORS = [
    {
      id: "verde", name: "FLOW Verde", abv: 12, size: "355 ml", formats: { es: "Lata 355 ml · Botella 2 L", en: "355 ml can · 2 L bottle" },
      body: "#111", glow: "#2EE85A", label: "#fff", tile: "#2EE85A",
      type: { es: "Bebida alcohólica saborizada", en: "Flavoured alcoholic beverage" },
      desc: { es: "El original. Verde eléctrico, cítrico y refrescante, con el cuerpo de un 12% que se siente. El que arrancó todo en Santa Cruz.", en: "The original. Electric green, citrusy and refreshing, with a 12% body you can feel. The one that started it all in Santa Cruz." },
      notes: { es: ["Cítrico", "Manzana verde", "Burbujas finas"], en: ["Citrus", "Green apple", "Fine bubbles"] },
    },
    {
      id: "morado", name: "FLOW Morado", abv: 12, size: "355 ml", formats: { es: "Lata 355 ml", en: "355 ml can" },
      body: "#111", glow: "#8A3FFC", label: "#fff", tile: "#8A3FFC", tileFg: "#FBF5E6",
      type: { es: "Bebida alcohólica saborizada", en: "Flavoured alcoholic beverage" },
      desc: { es: "Uva intensa y un final dulce que pide otra ronda de anécdotas. Para las noches que no tienen hora.", en: "Bold grape with a sweet finish that calls for another round of stories. For nights with no curfew." },
      notes: { es: ["Uva", "Frutos rojos", "Dulce"], en: ["Grape", "Red berries", "Sweet"] },
    },
    {
      id: "sandia", name: "FLOW Sandía", abv: 12, size: "355 ml", formats: { es: "Lata 355 ml", en: "355 ml can" },
      body: "#111", glow: "#FF5C8A", label: "#fff", tile: "#FF5C8A",
      type: { es: "Bebida alcohólica saborizada", en: "Flavoured alcoholic beverage" },
      desc: { es: "Sandía jugosa de verano cruceño. Fresca de entrada, intensa al final. El favorito de la piscina.", en: "Juicy summer watermelon, Santa Cruz style. Fresh up front, bold at the end. The pool-day favourite." },
      notes: { es: ["Sandía", "Jugoso", "Veraniego"], en: ["Watermelon", "Juicy", "Summery"] },
    },
    {
      id: "chuflay", name: "FLOW Chuflay", abv: 5, size: "355 ml", formats: { es: "Lata 355 ml", en: "355 ml can" },
      body: "#5FE1E8", glow: "#BFF6F8", label: "#0B0B0B", tile: "#5FE1E8", script: "Chuflay", badge: { es: "Hard seltzer", en: "Hard seltzer" },
      type: { es: "Hard seltzer", en: "Hard seltzer" },
      desc: { es: "El clásico chuflay boliviano, ahora en lata. Ligero, burbujeante y con 5% para que la tarde dure. Color oficial: Aqua Splash.", en: "Bolivia's classic chuflay, now in a can. Light, bubbly and 5% so the afternoon lasts. Official colour: Aqua Splash." },
      notes: { es: ["Cítrico", "Ligero", "Extra burbujas"], en: ["Citrus", "Light", "Extra fizz"] },
    },
  ];

  /* ---------------------------------------------------------------
     i18n — Spanish (Bolivia) default, English toggle
     --------------------------------------------------------------- */
  const EN = {
    "gate.title": "Are you 18 or older?",
    "gate.text": "FLOW is an alcoholic beverage. You must be of legal drinking age in your country to enter.",
    "gate.yes": "Yes, I'm of age", "gate.no": "Not yet",
    "gate.denied": "Come back when you turn 18. FLOW will be waiting. 💚",
    "legal": "Alcohol consumption is harmful to your health. Sale prohibited to anyone under 18.",
    "topbar": "Always ice cold · Made in Santa Cruz, Bolivia · Drink responsibly · Don't drink and drive ·",
    "nav.flavors": "Flavours", "nav.about": "What is FLOW?", "nav.feed": "Feed", "nav.where": "Where to buy",
    "hero.l1": "We party", "hero.l2": "We toast", "hero.l3": "We flow",
    "hero.lede": "Bolivia's get-together drink. More heat, more plans, more friends and always an ice-cold FLOW along for the ride.",
    "about.title": "FLOW?<br>What's that?", "about.aside": "(we'll tell it like it is)",
    "f1.t": "Always ice cold", "f1.d": "Made for the Santa Cruz heat. Pull it from the ice, crack it open and let the party start.",
    "f2.t": "12%, no nonsense", "f2.d": "Real body and loads of flavour. That's why you sip it slow, share it and enjoy it.",
    "f3.t": "Santa Cruz proud", "f3.d": "Born in Santa Cruz, green and white at heart, with all of Bolivia in sight.",
    "f4.t": "Made for the crew", "f4.d": "Pool, carnival, pre-game or barbecue. FLOW is better with friends and with someone else driving.",
    "flavors.title": "Flavours", "flavors.intro": "Fresh, fruity, ice cold, in colours you can spot from across the pool.",
    "flavors.cta": "Where to find FLOW",
    "spec.abv": "ABV", "spec.formats": "Formats", "spec.serve": "Serve",
    "detail.cta": "I want it at my party",
    "campaign.reel": "Didn't see this one coming… big things ahead 🔥",
    "campaign.title": "If summer had a Pantone,<br>it'd be your FLOW.",
    "campaign.text": "Aqua Splash, sunshine and an ice-cold can. You know what to bring to the next get-together.",
    "flower": "WE HAVE<br>WHAT YOU<br>NEED",
    "feed.title": "A dose of FLOW in your feed.", "feed.cta": "Follow us on Instagram",
    "where.title": "Find FLOW<br>all over Bolivia.",
    "where.text": "We're in liquor stores, supermarkets and corner shops. Own a store and want to sell FLOW? Leave your details and a distributor will reach out.",
    "form.legend": "Who are you?", "form.store": "I own a store", "form.fan": "I'm a fan",
    "form.name": "Name", "form.phone": "WhatsApp", "form.city": "City", "form.pick": "Choose your city",
    "form.adult": "I confirm I am 18 or older.", "form.submit": "I want FLOW",
    "form.err.name": "Tell us your name.", "form.err.phone": "Enter a valid number, e.g. +591 70012345.",
    "form.err.city": "Choose a city.", "form.err.adult": "Please confirm your age.",
    "form.ok": "Done! We'll message you on WhatsApp within 48 hours. 💚",
    "resp.title": "Flow smart.",
    "resp.1": "Don't drink and drive. Grab a cab or let the sober friend drive.",
    "resp.2": "Alternate every FLOW with water. The heat is no joke.",
    "resp.3": "Never to anyone under 18. Never during pregnancy.",
    "footer.explore": "Explore", "footer.social": "Social", "footer.made": "Made in",
  };
  const ES = {};
  $$("[data-i18n]").forEach(el => { ES[el.dataset.i18n] ??= el.textContent; });
  $$("[data-i18n-html]").forEach(el => { ES[el.dataset.i18nHtml] ??= el.innerHTML; });

  let lang = localStorage.getItem("flow.lang") === "en" ? "en" : "es";
  const t = obj => (typeof obj === "string" ? obj : obj[lang]);

  function applyLang() {
    const dict = lang === "en" ? EN : ES;
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(el => { const v = dict[el.dataset.i18n]; if (v) el.textContent = v; });
    $$("[data-i18n-html]").forEach(el => { const v = dict[el.dataset.i18nHtml]; if (v) el.innerHTML = v; });
    const btn = $("#lang");
    btn.textContent = lang === "en" ? "ES" : "EN";
    btn.setAttribute("aria-label", lang === "en" ? "Cambiar idioma a español" : "Change language to English");
    renderTiles(); renderDetail(); renderFeed();
  }
  $("#lang").addEventListener("click", () => {
    lang = lang === "en" ? "es" : "en";
    localStorage.setItem("flow.lang", lang);
    applyLang();
  });

  /* ---------------------------------------------------------------
     Can renderer (authored SVG, unique ids per instance)
     --------------------------------------------------------------- */
  let uid = 0;
  function canSVG(f) {
    const id = `c${++uid}`;
    const dark = f.body === "#111";
    const word = `<text x="60" y="128" text-anchor="middle" transform="rotate(-90 60 128)" font-family="Archivo, sans-serif" font-weight="900" font-stretch="62%" font-size="78" letter-spacing="-1" fill="${f.label}">FLOW</text>`;
    const script = f.script
      ? `<text x="60" y="36" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="17" fill="${f.label}">${f.script}</text>`
      : "";
    return `<svg viewBox="0 0 120 246" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lata de ${f.name}">
      <defs>
        <clipPath id="${id}clip"><rect x="6" y="14" width="108" height="220" rx="10"/></clipPath>
        <linearGradient id="${id}metal" x1="0" x2="1">
          <stop offset="0" stop-color="#8d9196"/><stop offset=".25" stop-color="#f3f4f5"/><stop offset=".55" stop-color="#b8bcc0"/><stop offset="1" stop-color="#6b6f73"/>
        </linearGradient>
        <linearGradient id="${id}sheen" x1="0" x2="1">
          <stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".18" stop-color="#fff" stop-opacity=".32"/>
          <stop offset=".32" stop-color="#fff" stop-opacity="0"/><stop offset=".78" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/>
        </linearGradient>
        <filter id="${id}blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
      </defs>
      <rect x="10" y="4" width="100" height="14" rx="6" fill="url(#${id}metal)"/>
      <rect x="6" y="14" width="108" height="220" rx="10" fill="${f.body}"/>
      <g clip-path="url(#${id}clip)">
        <ellipse cx="${dark ? 40 : 60}" cy="${dark ? 190 : 60}" rx="60" ry="70" fill="${f.glow}" filter="url(#${id}blur)" opacity="${dark ? .95 : .8}"/>
        ${dark ? `<ellipse cx="96" cy="60" rx="34" ry="46" fill="${f.glow}" filter="url(#${id}blur)" opacity=".7"/>` : ""}
        ${word}${script}
        <text x="98" y="222" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="800" font-size="11" fill="${f.label}">${f.abv}%</text>
        <text x="22" y="226" font-family="Archivo, sans-serif" font-weight="600" font-size="6.5" letter-spacing="1" fill="${f.label}" opacity=".75">BOLIVIA</text>
        <rect x="6" y="14" width="108" height="220" fill="url(#${id}sheen)"/>
      </g>
      <rect x="10" y="230" width="100" height="12" rx="6" fill="url(#${id}metal)"/>
    </svg>`;
  }

  /* ---------------------------------------------------------------
     Hero flavour switcher
     --------------------------------------------------------------- */
  const hero = $("#hero");
  const heroCan = $("#hero-can");
  const nameBtn = $("#flavor-name");
  let current = 0;

  function setFlavor(i, { scroll = false } = {}) {
    current = (i + FLAVORS.length) % FLAVORS.length;
    const f = FLAVORS[current];
    hero.dataset.flavor = f.id;
    heroCan.innerHTML = canSVG(f);
    nameBtn.textContent = f.name;
    if (!reduceMotion) { heroCan.classList.remove("is-swap"); void heroCan.offsetWidth; heroCan.classList.add("is-swap"); }
    $$(".tile").forEach((el, k) => el.classList.toggle("is-active", k === current));
    renderDetail();
    if (scroll) $("#detalle").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }
  $("#prev").addEventListener("click", () => setFlavor(current - 1));
  $("#next").addEventListener("click", () => setFlavor(current + 1));
  nameBtn.addEventListener("click", () => setFlavor(current, { scroll: true }));
  document.addEventListener("keydown", e => {
    if (document.body.classList.contains("is-gated")) return;
    if (e.target.closest("input, select, textarea")) return;
    const r = hero.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    if (e.key === "ArrowRight") setFlavor(current + 1);
    if (e.key === "ArrowLeft") setFlavor(current - 1);
  });

  // Pointer parallax on the hero can
  if (!reduceMotion && matchMedia("(pointer: fine)").matches) {
    hero.addEventListener("pointermove", e => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      heroCan.style.setProperty("--mx", `${x * 40}px`);
      heroCan.style.setProperty("--my", `${y * 24}px`);
      heroCan.style.setProperty("--rot", `${x * 14}deg`);
    });
    hero.addEventListener("pointerleave", () => ["--mx", "--my", "--rot"].forEach(p => heroCan.style.removeProperty(p)));
  }

  /* ---------------------------------------------------------------
     Flavour tiles
     --------------------------------------------------------------- */
  function renderTiles() {
    const wrap = $("#tiles");
    const tiles = FLAVORS.map((f, i) => `
      <button class="tile${i === current ? " is-active" : ""}" style="--bg:${f.tile};${f.tileFg ? `--fg:${f.tileFg}` : ""}" data-i="${i}" aria-label="${f.name}, ${f.abv}%">
        ${f.badge ? `<span class="tile__badge">${t(f.badge)}</span>` : ""}
        <h3 class="tile__name">${f.name.replace("FLOW ", "")}</h3>
        <div class="tile__cans"><div class="tile__can">${canSVG(f)}</div></div>
        <span class="tile__meta">${f.abv}% · ${f.size}</span>
      </button>`).join("");
    const pack = `
      <a class="tile" href="#donde" style="--bg:#FFD23F">
        <span class="tile__badge">${lang === "en" ? "Party pack" : "Para compartir"}</span>
        <h3 class="tile__name">${lang === "en" ? "Party Pack" : "Pack Juntada"}</h3>
        <div class="tile__cans tile__cans--multi">${FLAVORS.map(f => `<div class="tile__can">${canSVG(f)}</div>`).join("")}</div>
        <span class="tile__meta">${lang === "en" ? "Mix of 12 · Ask your store" : "Mix de 12 · Pedilo en tu tienda"}</span>
      </a>`;
    wrap.innerHTML = tiles + pack;
    $$("button.tile", wrap).forEach(b => b.addEventListener("click", () => setFlavor(+b.dataset.i, { scroll: true })));
  }

  /* ---------------------------------------------------------------
     Detail panel
     --------------------------------------------------------------- */
  function renderDetail() {
    const f = FLAVORS[current];
    $("#detalle").style.setProperty("--detail-bg", f.tile);
    $("#detail-can").innerHTML = canSVG(f);
    $("#detail-abv").textContent = `${f.abv}%`;
    $("#detail-name").textContent = f.name;
    $("#detail-type").textContent = t(f.type);
    $("#detail-size").textContent = f.size;
    $("#detail-desc").textContent = t(f.desc);
    $("#spec-abv").textContent = `${f.abv}% Vol.`;
    $("#spec-formats").textContent = t(f.formats);
    $("#spec-serve").textContent = lang === "en" ? "Ice cold, 2–4 °C" : "Bien frío, 2–4 °C";
    $("#detail-notes").innerHTML = t(f.notes).map(n => `<span>${n}</span>`).join("");
  }

  /* ---------------------------------------------------------------
     Instagram feed (official @flowbolivia posts, scraped media)
     --------------------------------------------------------------- */
  const POSTS = [
    { img: "post-septiembre.webp", url: "https://www.instagram.com/p/DdKRlY3RadL/", es: "En septiembre se festeja. Se brinda, se fluye. 🌴", en: "In September we celebrate. We toast, we flow. 🌴" },
    { img: "post-sabor-verano.webp", url: "https://www.instagram.com/p/DfpT6YQRZs_/", es: "Tu verano debe verse así. El sabor del verano ya tiene nombre.", en: "Your summer should look like this. Summer's flavour has a name." },
    { img: "post-chuflay-aqua.webp", url: "https://www.instagram.com/p/DgfSJbrBl8f/", es: "Si el verano tuviera un Pantone, sería el de tu FLOW Chuflay. 🩵", en: "If summer had a Pantone, it'd be your FLOW Chuflay. 🩵" },
    { img: "post-lanzamiento.webp", url: "https://www.instagram.com/p/DgQDlFKxQom/", es: "¿Creíste que te íbamos a decepcionar este verano? 🔥", en: "Thought we'd let you down this summer? 🔥" },
    { img: "post-verano-dorado.webp", url: "https://www.instagram.com/p/DgDSpbVkYl4/", es: "Empezó la mejor época del año… piel dorada y un FLOW de entrada.", en: "Best season of the year is here… golden skin and a FLOW to start." },
    { img: "post-brasil.webp", url: "https://www.instagram.com/p/DeAUMYdmNlY/", es: "FLOW te lleva a Brasil. ✈️🇧🇷", en: "FLOW takes you to Brazil. ✈️🇧🇷" },
  ];
  function renderFeed() {
    $("#feed-grid").innerHTML = POSTS.map(p => `
      <li class="feed__item">
        <a href="${p.url}" target="_blank" rel="noopener" data-caption="${p[lang]}">
          <img src="assets/ig/${p.img}" alt="${p[lang]}" loading="lazy" width="900" height="1125">
        </a>
      </li>`).join("");
  }

  /* ---------------------------------------------------------------
     Age gate
     --------------------------------------------------------------- */
  const gate = $("#gate");
  const AGE_KEY = "flow.age.ok";
  function openSite() {
    document.body.classList.remove("is-gated");
    gate.classList.add("is-out");
    gate.setAttribute("aria-hidden", "true");
    setTimeout(() => { gate.hidden = true; }, 650);
    startReveals();
  }
  if (localStorage.getItem(AGE_KEY) === "1") { gate.hidden = true; openSite(); }
  else { $("#gate-yes").focus(); }
  $("#gate-yes").addEventListener("click", () => { localStorage.setItem(AGE_KEY, "1"); openSite(); });
  $("#gate-no").addEventListener("click", () => { $("#gate-denied").hidden = false; $(".gate__actions").hidden = true; });
  gate.addEventListener("keydown", e => {
    if (e.key !== "Tab") return;
    const f = $$("button:not([hidden])", gate).filter(b => b.offsetParent);
    if (!f.length) { e.preventDefault(); return; }
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ---------------------------------------------------------------
     Nav: scrolled state + mobile menu
     --------------------------------------------------------------- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const burger = $("#burger"), menu = $("#mobile-menu");
  const setMenu = open => { burger.setAttribute("aria-expanded", open); menu.hidden = !open; };
  burger.addEventListener("click", () => setMenu(menu.hidden));
  menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  addEventListener("keydown", e => { if (e.key === "Escape" && !menu.hidden) { setMenu(false); burger.focus(); } });

  /* ---------------------------------------------------------------
     Reel: play when visible, sound toggle
     --------------------------------------------------------------- */
  const reel = $("#reel"), sound = $("#reel-sound");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([en]) => {
      if (en.isIntersecting && !reduceMotion) { reel.preload = "auto"; reel.play().catch(() => {}); }
      else reel.pause();
    }, { threshold: .35 }).observe(reel);
  }
  // Web-optimised reel ships without an audio track; the toggle stays hidden unless one exists.
  reel.addEventListener("loadedmetadata", () => {
    const hasAudio = reel.mozHasAudio || (reel.audioTracks && reel.audioTracks.length) || reel.webkitAudioDecodedByteCount > 0;
    if (hasAudio) sound.hidden = false;
  });
  sound.addEventListener("click", () => {
    reel.muted = !reel.muted;
    sound.innerHTML = `<svg class="ico"><use href="#i-${reel.muted ? "mute" : "sound"}"/></svg>`;
    sound.setAttribute("aria-label", reel.muted ? "Activar sonido" : "Silenciar");
  });

  /* ---------------------------------------------------------------
     Lead form (client validation; wire `ENDPOINT` to your backend)
     --------------------------------------------------------------- */
  const ENDPOINT = ""; // e.g. https://formspree.io/f/xxxx or your own API
  const form = $("#lead-form");
  function validate() {
    let ok = true;
    $$(".field", form).forEach(fd => {
      const input = $("input, select", fd);
      const valid = input.checkValidity() && input.value.trim() !== "";
      fd.classList.toggle("is-invalid", !valid);
      input.setAttribute("aria-invalid", !valid);
      if (!valid && ok) { input.focus(); ok = false; }
    });
    const adult = form.elements.adult;
    $(".field__err--check", form).classList.toggle("is-shown", !adult.checked);
    if (!adult.checked && ok) { adult.focus(); ok = false; }
    return ok;
  }
  $$("input, select", form).forEach(el => el.addEventListener("input", () => {
    const fd = el.closest(".field"); if (fd && fd.classList.contains("is-invalid") && el.checkValidity()) fd.classList.remove("is-invalid");
  }));
  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (!validate()) return;
    const btn = $("#f-submit");
    btn.classList.add("is-loading"); btn.disabled = true;
    const data = Object.fromEntries(new FormData(form));
    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error(res.status);
      } else {
        await new Promise(r => setTimeout(r, 700));
        console.info("[FLOW] lead (no ENDPOINT configured):", data);
      }
      form.reset();
      $("#form-ok").hidden = false;
      $("#form-ok").textContent = (lang === "en" ? EN : ES)["form.ok"];
    } catch {
      $("#form-ok").hidden = false;
      $("#form-ok").textContent = lang === "en" ? "Couldn't send. Check your connection and try again." : "No se pudo enviar. Revisá tu conexión e intentá de nuevo.";
    } finally {
      btn.classList.remove("is-loading"); btn.disabled = false;
    }
  });

  /* ---------------------------------------------------------------
     Scroll reveals (content is visible by default; JS opts in)
     --------------------------------------------------------------- */
  function startReveals() {
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    const targets = $$(".about__head, .fact, .about__photos, .flavors__head, .detail__body, .campaign__type span, .campaign__grid > *, .feed__head, .where__copy, .form, .responsible__list li");
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.remove("is-pending"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -10% 0px" });
    targets.forEach((el, i) => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add("reveal", "is-pending");
      el.style.transitionDelay = `${(i % 4) * 70}ms`;
      io.observe(el);
    });
  }

  $("#year").textContent = new Date().getFullYear();
  setFlavor(0);
  applyLang();
})();
