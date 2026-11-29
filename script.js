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
