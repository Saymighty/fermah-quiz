const quizData = [
  {
    question: "What does Fermah help developers with?",
    answers: ["Sending emails", "Using zero-knowledge proofs", "Building websites", "Storing files online"],
    correct: 1
  },
  {
    question: "What is a zero-knowledge proof?",
    answers: [
      "A way to guess passwords",
      "A secret key to blockchain",
      "A method to prove something without revealing the details",
      "A kind of internet virus"
    ],
    correct: 2
  },
  {
    question: "What makes Fermah special?",
    answers: [
      "It makes ZK proofs plug-and-play",
      "It creates music using AI",
      "It mines crypto coins",
      "It runs video games"
    ],
    correct: 0
  },
  {
    question: "Who would find Fermah most useful?",
    answers: [
      "Fashion designers",
      "ZK developers and protocol teams",
      "Delivery drivers",
      "Online gamers"
    ],
    correct: 1
  },
  {
    question: "What is CPD in Fermah?",
    answers: [
      "Confidential Prover Delegation",
      "Crypto Privacy Design",
      "Central Proof Data",
      "Custom Proof Display"
    ],
    correct: 0
  },
  {
    question: "Which role does CPD serve?",
    answers: [
      "Proving NFTs are rare",
      "Letting trusted agents prove on your behalf",
      "Encrypting your emails",
      "Training LLMs"
    ],
    correct: 1
  },
  {
    question: "Fermah helps developers skip which painful step?",
    answers: [
      "Manual circuit proving setup",
      "Designing logos",
      "Making memes",
      "Learning Java"
    ],
    correct: 0
  },
  {
    question: "Why is Fermah called plug-and-play?",
    answers: [
      "It installs ZK drivers",
      "No need to write custom provers from scratch",
      "It turns ZK into VR",
      "It plays music"
    ],
    correct: 1
  },
  {
    question: "Fermah focuses on which principles?",
    answers: [
      "Privacy, Simplicity, Speed",
      "Noise, Hype, FOMO",
      "Gaming, NFTs, Metaverse",
      "Storage, Ads, Monetization"
    ],
    correct: 0
  },
  {
    question: "What is Fermah's long-term goal?",
    answers: [
      "Short-term proving tool",
      "One-time ZK hackathon winner",
      "Be a permanent ZK proving infra layer",
      "Build wallets"
    ],
    correct: 2
  }
];

const quiz = document.getElementById("quiz");
const questionEl = document.getElementById("question");
const answerEls = document.querySelectorAll(".answer");
const a_text = document.getElementById("a_text");
const b_text = document.getElementById("b_text");
const c_text = document.getElementById("c_text");
const d_text = document.getElementById("d_text");
const submitBtn = document.getElementById("submit");

let currentQuiz = 0;
let score = 0;

loadQuiz();

function loadQuiz() {
  deselectAnswers();

  const currentQuizData = quizData[currentQuiz];

  questionEl.innerText = currentQuizData.question;
  a_text.innerText = currentQuizData.answers[0];
  b_text.innerText = currentQuizData.answers[1];
  c_text.innerText = currentQuizData.answers[2];
  d_text.innerText = currentQuizData.answers[3];
}

function deselectAnswers() {
  answerEls.forEach((answerEl) => (answerEl.checked = false));
}

function getSelected() {
  let answer;
  answerEls.forEach((answerEl, index) => {
    if (answerEl.checked) {
      answer = index;
    }
  });
  return answer;
}

submitBtn.addEventListener("click", () => {
  const answer = getSelected();

  if (answer !== undefined) {
    if (answer === quizData[currentQuiz].correct) {
      score++;
    }

    currentQuiz++;

    if (currentQuiz < quizData.length) {
      loadQuiz();
    } else {
      showScore();
    }
  }
});

function showScore() {
  quiz.innerHTML = `
    <h2>🎉 Quiz Completed!</h2>
    <p>You got <strong>${score}</strong> out of <strong>${quizData.length}</strong> correct.</p>
    <button onclick="downloadResult()">Download My Score</button>
    <button onclick="location.reload()">Try Again</button>
  `;
}

function downloadResult() {
  const resultText = `Fermah Quiz Result:\nScore: ${score} / ${quizData.length}\n\nThank you for testing your knowledge with Fermah!`;

  const blob = new Blob([resultText], { type: 'text/plain' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'fermah_quiz_result.txt';
  link.click();
}
