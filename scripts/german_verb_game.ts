import { verbs } from "./german_verb_game_verbs";
import confetti from "canvas-confetti";

const defaults = {
  disableForReducedMotion: true,
};

function fire(
  particleRatio: number,
  opts: {
    spread: number;
    startVelocity?: number;
    origin: { x: number; y: number };
    decay?: number;
  }
) {
  confetti(
    Object.assign({}, defaults, opts, {
      particleCount: Math.floor(200 * particleRatio),
    })
  );
}

function confettiExplosion(origin: { x: number; y: number }) {
  fire(0.25, {
    spread: 26,
    startVelocity: 55,
    origin,
  });
  fire(0.2, {
    spread: 60,
    origin,
  });
  fire(0.35, {
    spread: 100,
    decay: 0.91,
    origin,
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    origin,
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 45,
    origin,
  });
}

const pronouns = ["ich", "du", "er", "wir", "ihr", "sie", "SieF"] as const;
const imperativePronouns = ["du", "ihr", "SieF"] as const;
const displayPronouns = [
  "ich",
  "du",
  "er/sie",
  "wir",
  "ihr",
  "sie (plural)",
  "Sie",
];
const displayImperativePronouns = ["du", "ihr", "Sie"];
const tenses = [
  "präsens",
  "präteritum",
  "perfekt",
  "plusquamperfekt",
  "futurI",
  "futurII",
  "imperativ",
  "konjunktivI",
  "konjunktivII",
] as const;
const displayTenses = {
  präsens: "Präsens",
  präteritum: "Präteritum",
  perfekt: "Perfekt",
  plusquamperfekt: "Plusquamperfekt",
  futurI: "Futur I",
  futurII: "Futur II",
  imperativ: "Imperativ",
  konjunktivI: "Konjunktiv I",
  konjunktivII: "Konjunktiv II",
};

let selectedVerbs = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]; // Indices of initially selected verbs
let selectedTenses = [0, 1, 2, 3, 4, 5, 6, 7, 8]; // Indices of initially selected tenses

const input = document.querySelector<HTMLInputElement>("#inputVerb")!;
const prompt = document.getElementById("display")!;
const tenseLabel = document.getElementById("tenseDisplay")!;
const resultElement = document.getElementById("result")!;
const trigger = document.getElementById("button")!;

let correctAnswer: string;

function getRandomVerbIndex(): number {
  const randomIndex =
    selectedVerbs[Math.floor(Math.random() * selectedVerbs.length)];
  return randomIndex;
}

function getRandomPronounIndex() {
  const randomIndex = Math.floor(Math.random() * pronouns.length);
  return randomIndex;
}

function getRandomImperativePronounIndex() {
  const randomIndex = Math.floor(Math.random() * imperativePronouns.length);
  return randomIndex;
}

function getRandomTenseIndex(): number {
  const randomIndex =
    selectedTenses[Math.floor(Math.random() * selectedTenses.length)];
  return randomIndex;
}

function displayNewVerb() {
  const verbIndex = getRandomVerbIndex();
  const tenseIndex = getRandomTenseIndex();

  const verb = verbs[verbIndex];
  const tense = tenses[tenseIndex];
  const imperative = tense === "imperativ";
  const pronounIndex = imperative ? getRandomImperativePronounIndex() : getRandomPronounIndex();
  const pronoun = imperative ? imperativePronouns[pronounIndex] : pronouns[pronounIndex];
  const displayPronoun = imperative ? displayImperativePronouns[pronounIndex] : displayPronouns[pronounIndex];

  const conjugations: Partial<Record<(typeof pronouns)[number], string>> =
    verb.conjugations[tense];
  correctAnswer = conjugations[pronoun] ?? "";

  prompt.innerText = displayPronoun + " + " + verb.infinitive;
  tenseLabel.innerText = displayTenses[tense];
  input.value = "";
  resultElement.innerText = "";
  resultElement.style.display = "none";
}

function checkAnswer() {
  const userAnswer = input.value.trim();
  resultElement.style.display = "block";

  if (userAnswer.toLowerCase() === correctAnswer.toLowerCase()) {
    resultElement.innerText = "Correct!";
    resultElement.style.color = "green";

    const rect = trigger.getBoundingClientRect();
    const center = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
    const origin = {
      x: center.x / window.innerWidth,
      y: center.y / window.innerHeight,
    };
    confettiExplosion(origin);

    setTimeout(displayNewVerb, 3000); // display new verb after checking answer
  } else {
    resultElement.innerText = `Incorrect! The correct form is ${correctAnswer}.`;
    resultElement.style.color = "red";
  }
}

function insertChar(char: string) {
  input.value += char;
  input.focus();
}

function toggleOptionsPanel() {
  const panel = document.getElementById("optionsPanel") as HTMLElement;
  panel.style.display = panel.style.display === "flex" ? "none" : "flex";

  const coverpanel = document.getElementById("cover-panel") as HTMLElement;
  coverpanel.style.display =
    coverpanel.style.display === "flex" ? "none" : "flex";
}

function selectedOptions(name: "verbs" | "tenses") {
  const selector = 'input[name="' + name + '"]:checked';
  return Array.from(document.querySelectorAll<HTMLInputElement>(selector), (checkbox) =>
    Number(checkbox.value),
  );
}

function saveOptions() {
  const nextVerbs = selectedOptions("verbs");
  const nextTenses = selectedOptions("tenses");
  if (!nextVerbs.length || !nextTenses.length) {
    window.alert("Select at least one verb and one verb form.");
    return;
  }

  selectedVerbs = nextVerbs;
  selectedTenses = nextTenses;
  displayNewVerb();
  toggleOptionsPanel();
}

Object.assign(window, { checkAnswer, insertChar, saveOptions, toggleOptionsPanel });
displayNewVerb();

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    checkAnswer();
  }
});
