const questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks Text Mark Language", "Hyper Transfer Markup Language"],
    answer: 0
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Microsoft", "Netscape", "Apple", "Google"],
    answer: 1
  },
  {
    question: "Which HTML tag is used to link a JavaScript file?",
    options: ["<javascript>", "<js>", "<script>", "<link>"],
    answer: 2
  },
  {
    question: "What does CSS stand for?",
    options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style System", "Cascading Software Solution"],
    answer: 0
  },
  {
    question: "Which method converts a JSON string into a JS object?",
    options: ["JSON.stringify()", "JSON.parse()", "JSON.toObject()", "JSON.convert()"],
    answer: 1
  }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  const q = questions[currentQuestion];
  document.getElementById("questionText").textContent = `${currentQuestion + 1}. ${q.question}`;

  const optionsContainer = document.getElementById("optionsContainer");
  optionsContainer.innerHTML = "";

  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = option;
    btn.onclick = () => checkAnswer(index, btn);
    optionsContainer.appendChild(btn);
  });

  document.getElementById("nextBtn").style.display = "none";
  document.body.style.backgroundColor = "white";
}

function checkAnswer(selectedIndex, selectedBtn) {
  const q = questions[currentQuestion];
  const allButtons = document.querySelectorAll(".option-btn");
  allButtons.forEach(btn => (btn.disabled = true));

  if (selectedIndex === q.answer) {
    selectedBtn.classList.add("correct");
    document.body.style.backgroundColor = "#d4f5d4";
    score++;
  } else {
    selectedBtn.classList.add("wrong");
    document.body.style.backgroundColor = "#fcdcdc";
    allButtons[q.answer].classList.add("correct");
  }

  document.getElementById("nextBtn").style.display = "inline-block";
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quizContent").style.display = "none";
  document.getElementById("resultContent").style.display = "block";
  document.body.style.backgroundColor = "white";

  const percentage = (score / questions.length) * 100;
  document.getElementById("scoreText").textContent = `You scored ${score} / ${questions.length}`;

  let remark;
  if (percentage >= 80) remark = "Excellent work!";
  else if (percentage >= 50) remark = "Good job, but there's room to improve.";
  else remark = "Needs improvement, go over the material again.";

  document.getElementById("remarkText").textContent = remark;
}

loadQuestion();