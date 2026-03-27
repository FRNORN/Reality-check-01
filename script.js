let currentQuestion = 0;
let answers = [];
let quizStarted = false;

const texts = {
  intro: "DON'T TRUST WHAT YOU CAN'T SEE\nDON'T TRUST WHAT YOU CAN'T FEEL\nDO YOU TRUST EVERYTHING?",

  start: "Start",

  questions: [
    { q: "Do you believe everything you experience is real?", type: "ynm" },
    { q: "What are you?", type: "multi", options: ["My body", "My mind", "Both", "I don't know"] },
    { q: "Are you in control of your thoughts?", type: "multi", options: ["Always", "Sometimes", "Rarely", "Never"] },
    { q: "Can you prove that you exist?", type: "ynm" },
    { q: "Do you believe in death?", type: "ynm" },
    { q: "Do you trust the media?", type: "ynm" },
    { q: "Are you observing or being observed?", type: "multi", options: ["Observing", "Being observed", "Both", "Neither"] },

    // Added deeper questions
    { q: "Is your identity constant or changing?", type: "multi", options: ["Constant", "Changing", "Both", "Unknown"] },
    { q: "Do your thoughts belong to you?", type: "ynm" },
    { q: "If your memories disappeared, would you still be you?", type: "multi", options: ["Yes", "No", "Maybe", "I don't know"] },
    { q: "Is reality objective or subjective?", type: "multi", options: ["Objective", "Subjective", "Both", "Unknown"] },
    { q: "Do you trust your perception completely?", type: "ynm" }
  ],

  end: {
    yes: "You trust what you perceive.\nCertainty defines your reality.",
    no: "You question everything.\nReality itself becomes uncertain.",
    maybe: "You hesitate between truths.\nYour reality is unstable.",
    mixed: "Your answers conflict.\nTruth and illusion overlap within you."
  }
};

function setLanguage() {
  document.getElementById("introText").innerText = texts.intro;
  document.getElementById("startBtn").innerText = texts.start;
}

function startTest() {
  quizStarted = true;

  document.getElementById("intro").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");

  showQuestion();
}

function showQuestion() {
  const qData = texts.questions[currentQuestion];

  document.getElementById("question").innerText = qData.q;

  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";

  if (qData.type === "ynm") {
    ["Yes", "Maybe", "No"].forEach(a => {
      let btn = document.createElement("button");
      btn.innerText = a;
      btn.onclick = () => nextQuestion(a);
      answersDiv.appendChild(btn);
    });
  } else {
    qData.options.forEach(a => {
      let btn = document.createElement("button");
      btn.innerText = a;
      btn.onclick = () => nextQuestion(a);
      answersDiv.appendChild(btn);
    });
  }
}

function nextQuestion(answer) {
  answers.push(answer);
  currentQuestion++;

  if (currentQuestion < texts.questions.length) {
    showQuestion();
  } else {
    showEnd();
  }
}

function showEnd() {
  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("end").classList.remove("hidden");

  let yes = answers.filter(a => a === "Yes").length;
  let no = answers.filter(a => a === "No").length;
  let maybe = answers.filter(a => a === "Maybe").length;

  let result;

  if (yes > no && yes > maybe) result = "yes";
  else if (no > yes && no > maybe) result = "no";
  else if (maybe > yes && maybe > no) result = "maybe";
  else result = "mixed";

  document.getElementById("endText").innerText = texts.end[result];
}

function startRealitySequence() {
  let c1 = confirm("Are you sure?");
  if (!c1) return;

  let c2 = confirm("You are on your own now.");
  if (!c2) return;

  alert("Reality cannot be escaped.");
}

// Init
setLanguage();