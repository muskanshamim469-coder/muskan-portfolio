"use strict";


const SITE_CONFIG = {
  email: "muskanshamim469@gmail.com",        
  phone: "03191220601",        
  whatsapp: "",     
  github: "",       
  linkedin: "",     
  cvPath: "assets/Muskan-CV.pdf",       
formEndpoint: "https://formspree.io/f/xvkrpwzd"
};


const PROJECTS = [
  {
    title: "SRC Travel Agencies: Bus Ticket Management System",
    description: "A bus ticket management system with a public website and a role-based staff portal for managing buses, routes, schedules, pricing and bookings. Built with ASP.NET Core MVC, C# and SQL Server. Watch the full demo video.",
    technologies: ["ASP.NET Core MVC", "C#", "SQL Server", "Entity Framework Core", "JavaScript", "HTML/CSS"],
    demoUrl: "https://youtu.be/rsp6lwHM420",
    demoText: "Watch Demo",
    liveUrl: "", codeUrl: "",
    image: "images/image.png",
    imageAlt: "Cover screenshot of the SRC Travel Agencies Bus Ticket Management System",
    video: ""
  },



 
   {
    title: "EventSphere: Expo Management System (MERN Stack)",
    description: " EventSphere is a full-stack expo and event management web application built with the MERN stack (MongoDB, Express.js, React.js and Node.js). It was developed as an eProject for my Diploma in Software Engineering at Aptech. The platform brings organizers, exhibitors and attendees together in one place and replaces manual expo management with a simple, organized digital system.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB"],
    demoUrl: "https://youtu.be/AwX1tr4dkl0",
    demoText: "Watch Demo",
    liveUrl: "", codeUrl: "",
    image: "images/eventsphere-cover.png",
    imageAlt: "Cover screenshot of the EventSphere web application",
    video: ""
  }
];


const THEME_KEY = "portfolio-theme-v2"; 
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const clean = (v) => String(v || "").trim();
const isWebUrl = (u) => /^https?:\/\//i.test(u);
function safeUrl(u) {
  u = clean(u);
  if (!u || isWebUrl(u)) return u;
  return /^[a-z][a-z0-9+.-]*:/i.test(u) ? "" : u;
}
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}


function initTheme() {
  const root = document.documentElement, btn = $("#theme-toggle"), meta = $('meta[name="theme-color"]');
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const apply = (t) => {
    root.setAttribute("data-theme", t);
    if (btn) btn.setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme");
    if (meta) meta.content = t === "dark" ? "#0E1322" : "#FAF7FC";
  };
  apply(root.getAttribute("data-theme") || (mq.matches ? "dark" : "light"));
  if (btn) btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    apply(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
  });
  mq.addEventListener("change", (e) => {
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (err) {}
    if (!saved) apply(e.matches ? "dark" : "light");
  });
}


function initNav() {
  const header = $(".site-header"), toggle = $("#nav-toggle");
  if (!header || !toggle) return;
  const setOpen = (open) => {
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  $("#site-menu").addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("click", (e) => { if (!header.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && header.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
  });
  window.matchMedia("(min-width: 1040px)").addEventListener("change", (e) => { if (e.matches) setOpen(false); });
}


function initLinks() {
  const c = SITE_CONFIG;
  const urls = {
    email: clean(c.email) ? "mailto:" + clean(c.email) : "",
    phone: clean(c.phone) ? "tel:" + clean(c.phone).replace(/[^\d+]/g, "") : "",
    whatsapp: clean(c.whatsapp) ? "https://wa.me/" + clean(c.whatsapp).replace(/\D/g, "") : "",
    github: clean(c.github), linkedin: clean(c.linkedin)
  };
  ["github", "linkedin"].forEach((k) => {
    if (urls[k] && !isWebUrl(urls[k])) { console.warn(k + " link must start with https://"); urls[k] = ""; }
  });
  const shown = { email: clean(c.email), phone: clean(c.phone) };
  $$("[data-link]").forEach((li) => {
    const key = li.dataset.link, a = $("a", li);
    if (!urls[key] || !a) return;
    a.href = urls[key];
    const label = $("span:last-child", a);
    if (isWebUrl(urls[key])) {
      a.target = "_blank"; a.rel = "noopener noreferrer";
      a.setAttribute("aria-label", label.textContent + " (opens in a new tab)");
    }
    if (shown[key] && li.closest(".contact-list")) label.textContent = shown[key];
    li.hidden = false;
  });
  $$("[data-link-group]").forEach((g) => { g.hidden = !$$("[data-link]", g).some((i) => !i.hidden); });
}


function initCv() {
  const btn = $("#cv-button"), path = safeUrl(SITE_CONFIG.cvPath);
  if (!btn || !path) return;
  btn.href = path;
  btn.setAttribute("download", "");
  btn.removeAttribute("aria-disabled");
  const note = $(".btn__note", btn);
  if (note) note.remove();
}


function placeholder() {
  const p = el("div", "placeholder");
  p.setAttribute("role", "img");
  p.setAttribute("aria-label", "Screenshot or video coming soon");
  const bar = el("div", "placeholder__bar");
  for (let i = 0; i < 3; i++) bar.appendChild(el("i"));
  const body = el("div", "placeholder__body");
  body.appendChild(el("span", "", "Screenshot or demo coming soon"));
  p.append(bar, body);
  return p;
}

function youtubeId(url) {
  const m = clean(url).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : "";
}
function youtubeMedia(p, wrap) {
  const id = youtubeId(p.youtube);
  const btn = el("button", "yt");
  btn.type = "button";
  btn.setAttribute("aria-label", "Play video: " + p.title);
  const img = el("img");
  img.src = safeUrl(p.image) || "https://img.youtube.com/vi/" + id + "/hqdefault.jpg";
  img.alt = "";
  img.loading = "lazy";
  btn.append(img, el("span", "yt__play"));
  btn.addEventListener("click", () => {
    const f = el("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
    f.title = p.title + " video";
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    wrap.replaceChildren(f);
  });
  return btn;
}

function projectMedia(p) {
  const wrap = el("div", "project__media");
  const fallback = () => wrap.replaceChildren(placeholder());
  const video = safeUrl(p.video), image = safeUrl(p.image);
if (youtubeId(p.youtube)) { wrap.appendChild(youtubeMedia(p, wrap)); return wrap; }


  if (video) {
    const v = el("video");
    v.controls = true; v.preload = "none"; v.playsInline = true;
    if (image) v.poster = image;
    v.setAttribute("aria-label", p.title + " video demonstration");
    v.addEventListener("error", fallback);
    v.src = video;
    wrap.appendChild(v);
  } else if (image) {
    const img = el("img");
    img.alt = p.imageAlt || p.title + " screenshot";
    img.loading = "lazy"; img.decoding = "async";
    img.addEventListener("error", fallback);
    img.src = image;
    wrap.appendChild(img);
  } else wrap.appendChild(placeholder());
  return wrap;
}
function projectCard(p, tone) {
  const card = el("article", "project tone-" + tone);
  const body = el("div", "project__body");
  const tech = el("ul", "chips");
  (p.technologies || []).forEach((t) => tech.appendChild(el("li", "chip", t)));
  body.append(el("h3", "", p.title), el("p", "", p.description), tech);
  const live = safeUrl(p.liveUrl), code = safeUrl(p.codeUrl);

  const demo = safeUrl(p.demoUrl);
  const links = el("div", "project__links");

[[demo, p.demoText || "Watch Demo"], [live, "Live demo"], [code, "Source code"]].forEach(([url, text]) => {
  if (!url) return;
    const a = el("a", "btn btn--ghost", text);
    a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", text + " for " + p.title + " (opens in a new tab)");
    links.appendChild(a);
  });
  if (links.children.length) body.appendChild(links);
  
  card.append(projectMedia(p), body);
  return card;
}
function initProjects() {
  const grid = $("#project-grid");
  if (!grid) return;
  const tones = ["blue", "green", "amber", "rose"];
  PROJECTS.forEach((p, i) => grid.appendChild(projectCard(p, tones[i % tones.length])));
}

function initForm() {
  const form = $("#contact-form");
  if (!form) return;
  const submit = $("#form-submit"), note = $("#form-note"), status = $("#form-status");
  const endpoint = safeUrl(SITE_CONFIG.formEndpoint), email = clean(SITE_CONFIG.email);
  const mode = isWebUrl(endpoint) ? "service" : email ? "mailto" : "none";
  note.textContent = {
    service: "All fields are required.",
    mailto: "All fields are required. Sending opens your email app with the message ready.",
    none: "The contact form is not connected yet, so it cannot send messages."
  }[mode];
  if (mode === "none") submit.disabled = true;

  const rules = {
    name: (v) => !v ? "Please enter your name." : v.length < 2 ? "Your name needs at least 2 characters." : "",
    email: (v) => !v ? "Please enter your email address." : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "Enter a valid email, like name@example.com." : "",
    message: (v) => !v ? "Please write a message." : v.length < 10 ? "Your message needs at least 10 characters." : ""
  };
  const check = (name) => {
    const input = form.elements[name], msg = rules[name](input.value.trim());
    $("#cf-" + name + "-err").textContent = msg;
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  };
  Object.keys(rules).forEach((n) => {
    form.elements[n].addEventListener("blur", () => check(n));
    form.elements[n].addEventListener("input", () => { if (form.elements[n].getAttribute("aria-invalid") === "true") check(n); });
  });
  const say = (type, text) => { status.className = "form__status form__status--" + type; status.textContent = text; };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    say("", "");
    const bad = Object.keys(rules).filter((n) => !check(n));
    if (bad.length) { say("error", "Please fix the highlighted fields."); form.elements[bad[0]].focus(); return; }
    if (form.elements._gotcha.value) return; // spam trap
    const data = { name: form.elements.name.value.trim(), email: form.elements.email.value.trim(), message: form.elements.message.value.trim() };
    if (mode === "mailto") {
      const subject = encodeURIComponent("Portfolio message from " + data.name);
      const body = encodeURIComponent(data.message + "\n\nFrom: " + data.name + " (" + data.email + ")");
      window.location.href = "mailto:" + email + "?subject=" + subject + "&body=" + body;
      say("ok", "Your email app should open with the message ready. Press send there to deliver it.");
      return;
    }
    submit.disabled = true; submit.textContent = "Sending...";
    const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 15000);
    try {
      const res = await fetch(endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" }, signal: ctrl.signal });
      if (res.ok) { form.reset(); say("ok", "Message sent. Thank you, I will reply by email."); }
      else say("error", "The message could not be sent. Please try again later.");
    } catch (err) {
      say("error", "The message could not be sent. Check your internet connection and try again.");
    } finally {
      clearTimeout(timer); submit.disabled = false; submit.innerHTML = '<i class="fa-solid fa-paper-plane" aria-hidden="true"></i> Send message';
    }
  });
}

function initExtras() {
  const year = $("#year"), top = $("#back-to-top");
  if (year) year.textContent = new Date().getFullYear();
  if (!top) return;
  const update = () => { top.hidden = window.scrollY < 600; };
  window.addEventListener("scroll", update, { passive: true });
  update();
  top.addEventListener("click", () => { window.scrollTo({ top: 0 }); $(".brand").focus({ preventScroll: true }); });
}

[initTheme, initNav, initLinks, initCv, initProjects, initForm, initExtras].forEach((fn) => {
  try { fn(); } catch (err) { console.error(fn.name + " failed:", err); }
});