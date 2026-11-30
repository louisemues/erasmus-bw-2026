const greetings = [
  { text: "Hallo! Welkom!", language: "Dutch (Flanders)" },
  { text: "Bonjour ! Bienvenue !", language: "French (Wallonia & Brussels)" },
  { text: "Hallo! Willkommen!", language: "German (East Cantons)" },
  { text: "Hello! Welcome!", language: "English (for everyone at Erasmus BW 2026)" }
];

const button = document.getElementById("greetButton");
const greeting = document.getElementById("greeting");
const language = document.getElementById("language");
const counter = document.getElementById("counter");

let index = 0;
let count = 0;

button.addEventListener("click", () => {
  const current = greetings[index];
  greeting.textContent = current.text;
  language.textContent = current.language;

  count += 1;
  counter.textContent = count === 1 ? "1 greeting so far" : `${count} greetings so far`;
  index = (index + 1) % greetings.length;

  greeting.classList.remove("pop");
  button.classList.remove("waving");
  void greeting.offsetWidth; // restart the animation
  greeting.classList.add("pop");
  button.classList.add("waving");
});

// Click a photo to see it full size
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeBtn = document.getElementById("lightboxClose");
let lastOpener = null;

function openPhoto(btn) {
  lastOpener = btn;
  lightboxImg.src = btn.dataset.full;
  lightboxImg.alt = btn.dataset.alt || "";
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  closeBtn.focus();
}
function closePhoto() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
  if (lastOpener) lastOpener.focus();
}

document.querySelectorAll("[data-full]").forEach((btn) => btn.addEventListener("click", () => openPhoto(btn)));
closeBtn.addEventListener("click", closePhoto);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closePhoto(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lightbox.hidden) closePhoto(); });
