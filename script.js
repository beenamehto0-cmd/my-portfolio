/* ==========================================================
   Veena | Developer Portfolio
   1) EDIT THE CONFIG BELOW with your real details.
   ========================================================== */
const CONFIG = {
  const CONFIG = {
  email: "beenamehto0@gmail.com",
  linkedin: "https://www.linkedin.com/in/beenamehto0",
  github: "https://github.com/beenamehto0-cmd"
};
  repos: {                                              // <- project repo links (optional)
    password: "https://github.com/your-username/password-strength-checker",
    speech: "https://github.com/your-username/speech-recognition-system"
  }
};

// Skill levels are honest self-assessments (0-100)
const SKILLS = [
  ["HTML", 70, "Comfortable"], ["CSS", 65, "Comfortable"], ["JavaScript", 50, "Learning"],
  ["Python", 60, "Comfortable"], ["PHP", 45, "Basic"], ["Bootstrap", 60, "Comfortable"],
  ["AWS", 35, "Basics"], ["Cybersecurity", 35, "Basics"]
];

const $ = (s, r = document) => r.querySelector(s);

/* ----- Fill contact details from CONFIG ----- */
$("#cEmail").href = "mailto:" + CONFIG.email;
$("#emailBtn").href = "mailto:" + CONFIG.email + "?subject=Hello%20Veena";
$("#tEmail").textContent = CONFIG.email;
$("#cLinkedin").href = CONFIG.linkedin; $("#tLinkedin").textContent = CONFIG.linkedin.replace("https://", "");
$("#cGithub").href = CONFIG.github; $("#tGithub").textContent = CONFIG.github.replace("https://", "");
document.querySelectorAll("[data-repo]").forEach(a => {
  a.href = CONFIG.repos[a.dataset.repo]; a.target = "_blank"; a.rel = "noopener noreferrer";
  a.textContent = "View code on GitHub";
});
$("#year").textContent = new Date().getFullYear();

/* ----- Build skill cards ----- */
$("#skillGrid").innerHTML = SKILLS.map(([n, v, l]) =>
  `<div class="glass card skill reveal"><div class="row">${n}<small>${l}</small></div>
   <div class="bar" role="img" aria-label="${n}: ${l}"><i data-w="${v}"></i></div></div>`).join("");

/* ----- Mobile menu ----- */
const burger = $("#burger"), menu = $("#menu");
const closeMenu = () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); };
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });

/* ----- Scroll: nav style, back-to-top, active link ----- */
const links = [...menu.querySelectorAll("a")];
const sections = links.map(a => $(a.getAttribute("href")));
function onScroll() {
  $("#nav").classList.toggle("scrolled", scrollY > 30);
  $("#toTop").classList.toggle("show", scrollY > 500);
  const pos = scrollY + 140;
  let cur = 0;
  sections.forEach((s, i) => { if (s.offsetTop <= pos) cur = i; });
  links.forEach((a, i) => a.classList.toggle("active", i === cur));
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();
$("#toTop").addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

/* ----- Reveal on scroll + skill bars ----- */
document.querySelectorAll(".card, .timeline li").forEach(el => el.classList.add("reveal"));
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  const bar = $("i[data-w]", e.target); if (bar) bar.style.width = bar.dataset.w + "%";
  io.unobserve(e.target);
}), { threshold: .15 }) : null;
document.querySelectorAll(".reveal").forEach(el => {
  if (io) io.observe(el); else { el.classList.add("in"); const b = $("i[data-w]", el); if (b) b.style.width = b.dataset.w + "%"; }
});

/* ----- Typing headline ----- */
const words = ["software", "web apps", "Python tools", "secure systems"];
const typed = $("#typed");
if (matchMedia("(prefers-reduced-motion: reduce)").matches) { typed.textContent = words[0]; }
else {
  let w = 0, c = words[0].length, del = true;
  setTimeout(function tick() {
    const word = words[w];
    typed.textContent = word.slice(0, c);
    if (del) { c--; if (c < 0) { del = false; w = (w + 1) % words.length; c = 0; } }
    else { c++; if (c > word.length + 0 && c > words[w].length) { del = true; setTimeout(tick, 1600); return; } }
    setTimeout(tick, del ? 45 : 85);
  }, 1800);
}

/* ----- Profile photo: default file, fallback initial, upload ----- */
const img = $("#profileImg"), fb = $("#photoFallback"), input = $("#photoInput"), resetBtn = $("#resetBtn");
const KEY = "veena-photo";
function showFallback() { img.hidden = true; fb.hidden = false; }
function showImage(src) { img.hidden = false; fb.hidden = true; img.src = src; }
img.addEventListener("error", showFallback);               // no assets/profile.jpg -> show "V"
try { const saved = localStorage.getItem(KEY); if (saved) { showImage(saved); resetBtn.hidden = false; } } catch (e) {}
$("#uploadBtn").addEventListener("click", () => input.click());
input.addEventListener("change", () => {
  const f = input.files[0];
  if (!f || !f.type.startsWith("image/")) return;
  const r = new FileReader();
  r.onload = () => {
    showImage(r.result); resetBtn.hidden = false;
    try { localStorage.setItem(KEY, r.result); } catch (e) { /* too large to save; still shown */ }
  };
  r.readAsDataURL(f);
});
resetBtn.addEventListener("click", () => {
  try { localStorage.removeItem(KEY); } catch (e) {}
  input.value = ""; resetBtn.hidden = true; showImage("assets/profile.jpg");
});

/* ----- Resume download (generated from the facts on this page) ----- */
$("#resumeBtn").addEventListener("click", () => {
  const txt = [
    "VEENA", "Aspiring Software Developer", "",
    "Email: " + CONFIG.email, "LinkedIn: " + CONFIG.linkedin, "GitHub: " + CONFIG.github, "",
    "EDUCATION",
    "- MCA, Sant Baba Bhag Singh University (CGPA 8.36/10)", "- BCA", "- 45-day AWS Cybersecurity, Cloud and AI training", "",
    "SKILLS", "HTML, CSS, JavaScript, Python, PHP, Bootstrap, AWS basics, Cybersecurity basics", "",
    "CURRENTLY LEARNING", "React.js, Node.js, MongoDB", "",
    "PROJECTS", "- Password Strength Checker (Python)", "- Speech Recognition System (Python)", ""
  ].join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([txt], { type: "text/plain" }));
  a.download = "Veena-Resume.txt";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
