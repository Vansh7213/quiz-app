const questions = [
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: 3
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Central Style Sheets",
      "Cascading Style Sheets",
      "Cascading Simple Sheets",
      "Cars SUVs Sailboats"
    ],
    answer: 1
  },
  {
    question: "What does HTML stand for?",
    options: [
      "Hyperlinks and Text Markup Language",
      "Home Tool Markup Language",
      "Hyper Text Markup Language",
      "Hyper Text Preprocessor"
    ],
    answer: 2
  },
  {
    question: "Which is not a JavaScript framework/library?",
    options: ["React", "Angular", "Django", "Vue"],
    answer: 2
  },
  {
    question: "Which company developed React?",
    options: ["Google", "Microsoft", "Facebook (Meta)", "Amazon"],
    answer: 2
  }
];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const qNumEl = document.getElementById("qNum");
const qTotalEl = document.getElementById("qTotal");
const nextBtn = document.getElementById("nextBtn");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const finalScoreEl = document.getElementById("finalScore");
const maxScoreEl = document.getElementById("maxScore");
const restartBtn = document.getElementById("restartBtn");

qTotalEl.textContent = questions.length;
maxScoreEl.textContent = questions.length;

function loadQuestion() {
  selectedOption = null;
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  qNumEl.textContent = currentQuestion + 1;
  nextBtn.textContent = currentQuestion === questions.length - 1 ? "Finish" : "Next";

  optionsEl.innerHTML = "";
  q.options.forEach((optionText, index) => {
    const div = document.createElement("div");
    div.classList.add("option");
    div.textContent = optionText;
    div.addEventListener("click", () => selectOption(div, index));
    optionsEl.appendChild(div);
  });
}

function selectOption(el, index) {
  document.querySelectorAll(".option").forEach((o) => o.classList.remove("selected"));
  el.classList.add("selected");
  selectedOption = index;
}

nextBtn.addEventListener("click", () => {
  if (selectedOption === null) {
    alert("Please select an option");
    return;
  }

  if (selectedOption === questions[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  finalScoreEl.textContent = score;
}

restartBtn.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  quizScreen.classList.remove("hidden");
  resultScreen.classList.add("hidden");
  loadQuestion();
});

loadQuestion();