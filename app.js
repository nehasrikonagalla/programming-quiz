const topic = localStorage.getItem("quizTopic");
const studentName = localStorage.getItem("studentName") || "Student";
document.getElementById("user-name-display").innerText = `Welcome, ${studentName}!`;

const script = document.createElement("script");
script.src = `questions/${topic}.js`;
script.onload = () => startQuiz(questions);
document.body.appendChild(script);

let currentQuestion = 0;
let score = 0;

function startQuiz(questions) {
  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");

  function loadQuestion() {
    const q = questions[currentQuestion];
    questionEl.innerHTML = `Q${currentQuestion + 1}. ${q.question}`;
    optionsEl.innerHTML = "";

    q.options.forEach(opt => {
      const btn = document.createElement("button");
      btn.innerText = opt;
      btn.onclick = () => {
        const allBtns = document.querySelectorAll("#options button");
        allBtns.forEach(b => b.disabled = true);
        if (opt === q.answer) score++;
        setTimeout(() => {
          currentQuestion++;
          if (currentQuestion < questions.length) {
            loadQuestion();
          } else {
            showResult();
          }
        }, 300);
      };
      optionsEl.appendChild(btn);
    });
  }

  function showResult() {
    document.getElementById("quiz-box").style.display = "none";
    const resultBox = document.getElementById("result-box");
    const resultText = document.getElementById("result");
    resultBox.style.display = "block";
    resultText.innerText = `🎉 ${studentName}, you scored ${score} out of ${questions.length}`;
  }

  loadQuestion();
}
