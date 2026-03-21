"use strict";

/* =============================
   CONFIG / CONSTANTS
============================= */
const MIN_PASSWORD_LENGTH = 6;

const AUTH_ERRORS = {
  "auth/email-already-in-use": "An account with this email already exists. Try logging in instead.",
  "auth/weak-password": `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`,
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/network-request-failed": "Network error. Check your connection and try again.",
  "auth/too-many-requests": "Too many attempts. Please wait a moment and try again.",
};

/* =============================
   DATA
============================= */

const PROJECTS = {
  fytrlance: {
    name: "Fytrlance",
    tag: "Technology & Work",
    prob: "High unemployment rates among tech students in Gabès who lack access to professional freelance markets.",
    sol: "A platform bridging ISIMG students and businesses, offering mentorship and real-world projects.",
    impact: "Reducing youth unemployment and building professional portfolios for 50+ students.",
  },
  bioverto: {
    name: "Bioverto",
    tag: "Eco-Wellness",
    prob: "Chemical waste in household products and lack of organic alternatives.",
    sol: "Producing sustainable, 100% organic household solutions using local resources.",
    impact: "Promoting a healthy lifestyle and reducing toxic waste in 200+ households.",
  },
};

const LEADERSHIP = [
  { name: "Ghofran Chergui", role: "President", img: "enactuss/1.jpg", fb: "#", ig: "#" },
  { name: "Azmi Ben Hassine", role: "Vice President", img: "enactuss/2.jpg", fb: "#", ig: "#" },
];

const ENACTORS = [
  { name: "Oumayma Ben Salem", role: "Active Member", img: "enactuss/3.jpg", fb: "#", ig: "#" },
];

/* =============================
   HELPERS
============================= */

function sanitize(str) {
  const div = document.createElement("div");
  div.textContent = str || "";
  return div.innerHTML;
}

function isSafeUrl(url) {
  return /^https?:\/\//i.test(url || "");
}

/* =============================
   NAVBAR
============================= */
function initNavbar() {
  const nav = document.getElementById("navbar");
  if (!nav) return;

  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 60);
  }, { passive: true });
}

/* =============================
   MOBILE MENU
============================= */
let menuOpen = false;

function toggleMobileMenu() {
  const menu = document.getElementById("mobileMenu");
  if (!menu) return;

  menuOpen = !menuOpen;
  menu.classList.toggle("open", menuOpen);
}

window.toggleMobileMenu = toggleMobileMenu;

/* =============================
   BACK TO TOP
============================= */
function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* =============================
   GRID
============================= */
function fillGrid(data, gridId) {
  const grid = document.getElementById(gridId);
  if (!grid) return;

  data.forEach(member => {
    const el = document.createElement("div");
    el.className = "cursor-pointer";

    el.innerHTML = `
      <img src="${member.img}" alt="" />
      <p>${member.name}</p>
      <p>${member.role}</p>
    `;

    el.onclick = () => showMember(member);
    grid.appendChild(el);
  });
}

/* =============================
   MODAL
============================= */
function openModal() {
  const modal = document.getElementById("unifiedModal");
  if (!modal) return;
  modal.style.display = "flex";
}

function closeModal() {
  const modal = document.getElementById("unifiedModal");
  if (!modal) return;
  modal.style.display = "none";
}

window.closeModal = closeModal;

/* =============================
   PROJECT
============================= */
function openProject(id) {
  const p = PROJECTS[id];
  if (!p) return;

  document.getElementById("projName").textContent = p.name;
  document.getElementById("projTag").textContent = p.tag;
  document.getElementById("projProb").textContent = p.prob;
  document.getElementById("projSol").textContent = p.sol;
  document.getElementById("projImpact").textContent = p.impact;

  openModal();
}

window.openProject = openProject;

/* =============================
   MEMBER
============================= */
function showMember(m) {
  document.getElementById("mName").textContent = m.name;
  document.getElementById("mRole").textContent = m.role;

  const img = document.getElementById("mImg");
  if (img) img.src = m.img;

  openModal();
}

window.showMember = showMember;

/* =============================
   REGISTRATION
============================= */
function initRegistrationForm() {
  const form = document.getElementById("registrationForm");
  if (!form) return;

  form.addEventListener("submit", async e => {
    e.preventDefault();

    const name = sanitize(document.getElementById("regName")?.value);
    const email = document.getElementById("regEmail")?.value;
    const password = document.getElementById("regPassword")?.value;

    if (!name || name.length < 3) return alert("Invalid name");
    if (!email) return alert("Invalid email");
    if (!password || password.length < MIN_PASSWORD_LENGTH) return alert("Weak password");

    try {
      await auth.createUserWithEmailAndPassword(email, password);
      alert("Success");
    } catch (err) {
      alert(AUTH_ERRORS[err.code] || err.message);
    }
  });
}

/* =============================
   INIT
============================= */

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initBackToTop();

  fillGrid(LEADERSHIP, "leadership-grid");
  fillGrid(ENACTORS, "enactors-list");

  initRegistrationForm();
});
