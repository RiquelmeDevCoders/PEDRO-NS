/* =========================================================
   PEDRO NS — script.js
   Tudo que precisa ser editado está em CONFIG, SERVICES e PROJECTS.
   ========================================================= */

const CONFIG = {
  name: "Pedro NS",
  instagram: "pedrons.t",                 // sem @
  // Somente números, com DDI + DDD. Ex.: "5581999999999". Deixe "" para desativar o link.
  WHATSAPP_NUMBER: "5581983203353",
  whatsappMessage: "Oi, Pedro! Vi seu site e quero criar algo com você.",
  partnerUrl: "https://instagram.com/krowmobile_"   // link discreto da parceria (Krow Mobile)
};

const SERVICES = [
  {
    n: "01",
    name: "Videomaker",
    desc: "Vídeos pensados para comunicar, prender atenção e gerar percepção de valor. Do reels ao institucional — captação, direção e edição com intenção.",
    tags: ["Reels", "Institucional", "Cobertura", "Edição"]
  },
  {
    n: "02",
    name: "Storymaker",
    desc: "Transformar momentos, ideias e marcas em histórias que as pessoas querem assistir até o fim. Roteiro, ritmo e narrativa a serviço do que você quer dizer.",
    tags: ["Roteiro", "Narrativa", "Direção"]
  },
  {
    n: "03",
    name: "Social Media",
    desc: "Conteúdo e estratégia para fortalecer a presença digital. Planejamento, identidade e constância — para o seu negócio ser visto do jeito certo.",
    tags: ["Estratégia", "Conteúdo", "Planejamento"]
  }
];

/*
  PROJETOS — estrutura pronta para receber os trabalhos reais.
  cover:  caminho da imagem de capa (ex.: "assets/works/projeto-1.jpg"). Vazio = placeholder elegante.
  video:  URL de embed (YouTube/Vimeo) ou arquivo .mp4. Vazio = mostra a capa no modal.
  wide:   true para o projeto ocupar um bloco largo na galeria.
*/
const PROJECTS = [
  { n: "01", title: "Projeto em breve", cat: "Conteúdo",     year: "2026", desc: "Espaço reservado para um trabalho real. Substitua título, categoria, ano, capa e vídeo no script.js.", cover: "", video: "", wide: true },
  { n: "02", title: "Projeto em breve", cat: "Social Media", year: "2026", desc: "Espaço reservado para um trabalho real.", cover: "", video: "", wide: false },
  { n: "03", title: "Projeto em breve", cat: "Videomaker",   year: "2026", desc: "Espaço reservado para um trabalho real.", cover: "", video: "", wide: false },
  { n: "04", title: "Projeto em breve", cat: "Storymaker",   year: "2026", desc: "Espaço reservado para um trabalho real.", cover: "", video: "", wide: false },
  { n: "05", title: "Projeto em breve", cat: "Videomaker",   year: "2026", desc: "Espaço reservado para um trabalho real.", cover: "", video: "", wide: true }
];

/* ========================================================= */

document.documentElement.classList.add("js");

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isDesktop = () => window.matchMedia("(min-width: 1024px)").matches;
const hasGsap = () => typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

/* ---------- Links (Instagram / WhatsApp / parceria) ---------- */
function setupLinks() {
  const ig = `https://instagram.com/${CONFIG.instagram}`;
  $$("[data-instagram-link]").forEach(a => (a.href = ig));
  $$("[data-instagram-handle]").forEach(a => (a.textContent = `@${CONFIG.instagram}`));

  const num = String(CONFIG.WHATSAPP_NUMBER || "").replace(/\D/g, "");
  $$("[data-whatsapp-link]").forEach(a => {
    if (num) {
      a.href = `https://wa.me/${num}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`;
    } else {
      // Sem número definido: leva para o Instagram em vez de deixar um link quebrado.
      a.href = ig;
      a.setAttribute("title", "WhatsApp em breve — fale pelo Instagram");
    }
  });

  $$("[data-partner-link]").forEach(a => (a.href = CONFIG.partnerUrl || "#"));
  $$("[data-year]").forEach(el => (el.textContent = new Date().getFullYear()));
}

/* ---------- Render: serviços ---------- */
function renderServices() {
  const list = $("#servicesList");
  if (!list) return;
  list.innerHTML = SERVICES.map(s => `
    <article class="service service--${s.n}">
      <span class="service__n" aria-hidden="true">${s.n}</span>
      <h3 class="service__name">${s.name}</h3>
      <p class="service__desc">${s.desc}</p>
      <div class="service__tags">${s.tags.map(t => `<span>${t}</span>`).join("")}</div>
    </article>`).join("");
}

/* ---------- Render: trabalhos ---------- */
function placeholder(label) {
  return `<div class="work__ph" aria-hidden="true"><img src="assets/logo.png" alt="" loading="lazy" decoding="async"><span>${label}</span></div>`;
}

function renderWorks() {
  const grid = $("#worksGrid");
  if (!grid) return;
  grid.innerHTML = PROJECTS.map((p, i) => `
    <button class="work ${p.wide ? "work--wide" : ""}" type="button" data-index="${i}" data-cursor="VIEW" aria-label="Abrir projeto ${p.title}">
      <div class="work__media">
        ${p.cover
          ? `<img src="${p.cover}" alt="${p.title} — ${p.cat}" loading="lazy" decoding="async">`
          : placeholder("CAPA EM BREVE")}
        <span class="work__badge">${p.n}<span aria-hidden="true">·</span>${p.cat.toUpperCase()}</span>
        <span class="work__year">${p.year}</span>
        <span class="work__play" aria-hidden="true"></span>
      </div>
      <div class="work__info">
        <div>
          <span class="work__cat">${p.cat}</span>
          <span class="work__title">${p.title}</span>
        </div>
        <span class="work__arrow" aria-hidden="true">→</span>
      </div>
    </button>`).join("");
}

/* ---------- Modal ---------- */
const modal = {
  el: null, media: null, lastFocus: null,
  init() {
    this.el = $("#modal");
    if (!this.el) return;
    this.media = $("#modalMedia");
    $$("[data-modal-close]", this.el).forEach(b => b.addEventListener("click", () => this.close()));
    document.addEventListener("keydown", e => { if (e.key === "Escape" && this.el.classList.contains("is-open")) this.close(); });
    $("#worksGrid")?.addEventListener("click", e => {
      const btn = e.target.closest(".work");
      if (btn) this.open(PROJECTS[+btn.dataset.index], btn);
    });
  },
  open(p, trigger) {
    if (!p) return;
    this.lastFocus = trigger;
    $("#modalMeta").textContent = `${p.n} · ${p.cat} · ${p.year}`;
    $("#modalTitle").textContent = p.title;
    $("#modalDesc").textContent = p.desc || "";

    let html = "";
    if (p.video && /\.(mp4|webm|mov)(\?|$)/i.test(p.video)) {
      html = `<video src="${p.video}" controls playsinline autoplay ${p.cover ? `poster="${p.cover}"` : ""}></video>`;
    } else if (p.video) {
      const sep = p.video.includes("?") ? "&" : "?";
      html = `<iframe src="${p.video}${sep}autoplay=1&rel=0" title="${p.title}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
    } else if (p.cover) {
      html = `<img src="${p.cover}" alt="${p.title}" decoding="async">`;
    } else {
      html = placeholder("VÍDEO EM BREVE");
    }
    this.media.innerHTML = html;

    this.el.classList.add("is-open");
    this.el.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    setTimeout(() => $(".modal__close", this.el)?.focus(), 50);
  },
  close() {
    this.el.classList.remove("is-open");
    this.el.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    setTimeout(() => { this.media.innerHTML = ""; }, 400);
    this.lastFocus?.focus();
  }
};

/* ---------- Header / menu mobile ---------- */
function setupHeader() {
  const header = $("#header");
  const burger = $("#burger");
  const menu = $("#mobileMenu");

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setMenu = open => {
    menu.classList.toggle("is-open", open);
    burger.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    menu.setAttribute("aria-hidden", String(!open));
    if (open) setTimeout(() => $(".mmenu__link", menu)?.focus(), 350);
  };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  $$(".mmenu__link, .mmenu__ig", menu).forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); burger.focus(); } });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", e => { if (e.matches) setMenu(false); });

  // link ativo (desktop)
  const links = $$(".nav__link");
  const sections = links.map(l => $(l.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        links.forEach(l => l.classList.toggle("is-active", l.getAttribute("href") === `#${en.target.id}`));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(s => io.observe(s));
  }
}

/* ---------- Relógio (timecode) ---------- */
function setupClock() {
  const els = $$("[data-clock]");
  if (!els.length) return;
  const tick = () => {
    const d = new Date();
    const f = n => String(n).padStart(2, "0");
    const t = `${f(d.getHours())}:${f(d.getMinutes())}:${f(d.getSeconds())}`;
    els.forEach(el => (el.textContent = t));
  };
  tick();
  setInterval(tick, 1000);
}

/* ---------- Preloader ---------- */
function runPreloader(done) {
  const pre = $("#preloader");
  if (!pre || reduceMotion) { pre?.remove(); done(); return; }
  const finish = () => { pre.classList.add("is-done"); setTimeout(() => pre.remove(), 1000); done(); };
  const minWait = new Promise(r => setTimeout(r, 900));
  const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
  Promise.all([minWait, fonts]).then(finish);
  setTimeout(finish, 3500); // segurança
}

/* ---------- Animações ---------- */
function heroIntro() {
  if (!hasGsap() || reduceMotion) {
    $$(".hero .reveal, .hero .line > span").forEach(el => el.classList.add("is-in"));
    return;
  }
  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
  tl.from(".hero__name .line > span", { yPercent: 110, duration: 1.1, stagger: .12 })
    .from(".hero__kicker", { opacity: 0, y: 10, duration: .6 }, "-=.7")
    .from(".hero__meta .tag", { opacity: 0, y: 10, duration: .5, stagger: .08 }, "-=.6")
    .from(".hero__mask", { clipPath: "inset(20% 20% 20% 20% round 40%)", opacity: 0, duration: 1.2, ease: "power3.out" }, "-=.9")
    .from(".hero__sticker", { scale: 0, rotate: -30, duration: .8, ease: "back.out(2)" }, "-=.6")
    .from(".hero__pill", { x: -30, opacity: 0, duration: .6 }, "-=.5")
    .to(".hero .reveal", { opacity: 1, y: 0, duration: .9, stagger: .1 }, "-=.6")
    .from(".hero__sub, .hero__actions, .scroll-hint, .hero__services, .hero__caption, .hero__frame", { opacity: 0, y: 14, duration: .7, stagger: .06 }, "-=.6");
}

function scrollAnimations() {
  if (reduceMotion) return;

  if (!hasGsap()) {
    document.body.classList.add("no-gsap");
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { threshold: .15 });
    $$(".reveal, .film__word").forEach(el => io.observe(el));
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const onEnter = (el, from, to) => {
    gsap.set(el, from);
    ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: () => gsap.to(el, to) });
  };

  // reveals de texto fora do hero
  $$(".reveal").forEach(el => {
    if (el.closest(".hero")) return;
    onEnter(el, { opacity: 0, y: "1.2em" }, { opacity: 1, y: 0, duration: 1, ease: "power3.out" });
  });

  // blocos
  const fadeUp = (sel, extra = {}) => $$(sel).forEach((el, i) => onEnter(
    el,
    { opacity: 0, y: extra.y ?? 40 },
    { opacity: 1, y: 0, duration: extra.duration ?? .9, ease: "power3.out", delay: (i % 3) * .08 }
  ));
  fadeUp(".service");
  fadeUp(".work");
  fadeUp(".about__card", { y: 60 });
  fadeUp(".about__list li", { y: 14, duration: .5 });
  fadeUp(".cta__actions .btn", { y: 20 });

  // frase de filme
  gsap.to(".film__word", {
    opacity: 1, filter: "blur(0px)", y: 0, stagger: .12, duration: 1, ease: "power2.out",
    scrollTrigger: { trigger: ".film", start: "top 70%", end: "bottom 60%", scrub: 1 }
  });

  // processo: linha de progresso + passos ativos
  const list = $(".process__list");
  if (list) {
    gsap.to(list, {
      "--p": 1, ease: "none",
      scrollTrigger: { trigger: list, start: "top 75%", end: "bottom 45%", scrub: .6 }
    });
    $$(".process__step").forEach(step => ScrollTrigger.create({
      trigger: step, start: "top 65%", onEnter: () => step.classList.add("is-active"), onLeaveBack: () => step.classList.remove("is-active")
    }));
  }

  // parallax sutil
  if (isDesktop()) {
    $$("[data-parallax]").forEach(el => {
      const amt = parseFloat(el.dataset.parallax) || .1;
      gsap.to(el, { yPercent: amt * 60, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
    });
    gsap.to(".cta__logo", { yPercent: -30, rotate: 14, ease: "none", scrollTrigger: { trigger: ".cta", start: "top bottom", end: "bottom top", scrub: true } });
  }
}

/* ---------- Cursor (desktop) ---------- */
function setupCursor() {
  const cur = $("#cursor");
  if (!cur || reduceMotion) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || !isDesktop()) return;

  document.body.classList.add("has-cursor");
  const label = $(".cursor__label", cur);
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;

  window.addEventListener("mousemove", e => { x = e.clientX; y = e.clientY; cur.classList.remove("is-hidden"); }, { passive: true });
  document.addEventListener("mouseleave", () => cur.classList.add("is-hidden"));

  (function loop() {
    cx += (x - cx) * .18; cy += (y - cy) * .18;
    cur.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  })();

  const interactive = "a, button, [data-cursor]";
  document.addEventListener("mouseover", e => {
    const t = e.target.closest(interactive);
    if (!t) return;
    cur.classList.add("is-hover");
    const txt = t.dataset.cursor || (t.closest("#trabalhos") ? "VIEW" : t.closest("#contato") ? "LET'S TALK" : "");
    if (txt) { label.textContent = txt; cur.classList.add("has-label"); }
  });
  document.addEventListener("mouseout", e => {
    if (e.target.closest(interactive)) { cur.classList.remove("is-hover", "has-label"); }
  });
}

/* ---------- Easter egg (Krow): digite "krow" ---------- */
function setupEasterEgg() {
  let buf = "";
  document.addEventListener("keydown", e => {
    if (e.key.length !== 1) return;
    buf = (buf + e.key.toLowerCase()).slice(-4);
    if (buf === "krow") {
      const p = $(".partner");
      if (!p) return;
      p.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      p.style.opacity = "1";
      setTimeout(() => (p.style.opacity = ""), 2500);
    }
  });
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  setupLinks();
  renderServices();
  renderWorks();
  modal.init();
  setupHeader();
  setupClock();
  setupCursor();
  setupEasterEgg();

  runPreloader(() => {
    heroIntro();
    scrollAnimations();
  });
});
