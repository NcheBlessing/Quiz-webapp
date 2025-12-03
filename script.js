const quizData = [
    {
        question: "What does HTML stand for?",
        a: "Hyper Text Markup Language",
        b: "Home Tool Markup Language",
        c: "Hyperlinks and Text Markup Language",
        d: "High Text Markup Language",
        correct: "a"
    },
    {
        question: "Which programming language is known as language of the web?",
        a: "Python",
        b: "Javascript",
        c: "Java",
        d: "CSS",
        correct: "b"
    },
    {
        question: "What is the output of 2 + '2' in JavaScript?",
        a: "4",
        b: "22",
        c: "undefined",
        d: "error",
        correct: "b"
    },
    {
        question: "Which symbol is used for comments in Python?",
        a: "//",
        b: "#",
        c: "/* */",
        d: "<!-- -->",
        correct: "b"
    },
    {
        question: "What is the file extension for a JavaScript file?",
        a: "java",
        b: "jss",
        c: "js",
        d: "jvs",
        correct: "c"
    },
    {
        question: "Which HTML element is used to include JavaScript code?",
        a: "<Javascript>",
        b: "<js>",
        c: "<code>",
        d: "<script>",
        correct: "d"
    },
    {
        question: "Which of the following is a backend programming language?",
        a: "HTML",
        b: "CSS",
        c: "Node.js",
        d: "SQL",
        correct: "c"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        a: "var",
        b: "let",
        c: "const",
        d: "All of the above",
        correct: "d"
    },
    {
        question: "What does CSS stand for?",
        a: "Cascading Style Sheet",
        b: "Computer Style Sheet",
        c: "Creation Style Sheet",
        d: "Colourful Style Sheet",
        correct: "a"
    },
    {
        question: "Which of the following is a version control system?",
        a: "Git",
        b: "Node.js",
        c: "React",
        d: "Docker",
        correct: "a"
    }
];

const questionEl = document.getElementById('question');
const a_text = document.getElementById('a_text');
const b_text = document.getElementById('b_text');
const c_text = document.getElementById('c_text');
const d_text = document.getElementById('d_text');
const submitBtn = document.getElementById('submit');
const answerEls = document.querySelectorAll('.answer');
const quizBody = document.querySelector('.quiz-body');
const resultContainer = document.querySelector('.result-container');
const finalScoreEl = document.getElementById('final-score');
const restartBtn = document.getElementById('restart');
const currentQuestionEl = document.getElementById('current');
const totalQuestionEl = document.getElementById('total');
const scoreEl = document.getElementById('score');
const timeEl = document.getElementById('time');
const startBtn = document.getElementById('start-button');
const quizHeader = document.querySelector('.quiz-header');
const startScreen = document.getElementById('start-screen');
const completionTimeEl = document.getElementById('completion-time');

let currentQuiz = 0;
let score = 0;
let timeLeft = 60;
let timer;
let shuffledQuizData = [];
let isQuizStarted = false;
let startTime;
// let userAnswers = [];

function shuffleQuestions() {
    shuffledQuizData = [...quizData].sort(() => Math.random() - 0.5);
}

function loadQuiz() {
    if (!isQuizStarted) return;
    deselectAnswers();

    const currentQuizData = shuffledQuizData[currentQuiz];
    questionEl.innerText = currentQuizData.question;
    a_text.innerText = currentQuizData.a;
    b_text.innerText = currentQuizData.b;
    c_text.innerText = currentQuizData.c;
    d_text.innerText = currentQuizData.d;
    currentQuestionEl.innerText = currentQuiz + 1;
    totalQuestionEl.innerText = shuffledQuizData.length;
}

function startTimer() {
    startTime = Date.now();
    timer = setInterval(() => {
        timeLeft--;
        timeEl.innerText = timeLeft;
        if (timeLeft <= 0) {
            endQuiz();
        }
    }, 1000);
}

function deselectAnswers() {
    answerEls.forEach(answerEl => answerEl.checked = false);
}

function getSelected() {
    let answer;
    answerEls.forEach(answerEl => {
        if (answerEl.checked) {
            answer = answerEl.id;
        }
    });
    return answer;
}

// function removeReviewSection() {
//     const old = resultContainer.querySelector(".review-section");
//     if (old) old.remove();

function endQuiz() {
    clearInterval(timer);
    quizBody.classList.add('hide');
    quizHeader.classList.add('hide');
    resultContainer.classList.remove('hide');
    finalScoreEl.innerText = score;
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    completionTimeEl.innerText = timeTaken;
}

// const reviewDiv = document.createElement("div");
// reviewDiv.classList.add("review-section");
// reviewDiv.innerHTML = "<h3>Answer Review:</h3>";

// userAnswers.forEach((ans, index) => {
//     const qDiv = document.createElement("div");
//     qDiv.classList.add("review-item");

//     const correctOption = quizData[index][ans.correct];
//     const userOption = quizData[index][ans.selected];

//     qDiv.innerHTML = `
//         <p><strong>Q${index + 1}:</strong> ${ans.question}</p>
//         <p>Your answer: 
//             <span style="color: ${ans.selected === ans.correct ? 'green' : 'red'};">
//                 ${userOption}
//             </span>
//         </p>
//         <p>Correct answer: <span style="color: green;">${correctOption}</span></p>
//         <hr>
//     `;
//     reviewDiv.appendChild(qDiv);
// });

// resultContainer.appendChild(reviewDiv);
// }

// restartButton.addEventListener("click", () => {


    // const reviewDiv = document.createElement("div");
    // reviewDiv.className = "review-section";

    // const heading = document.createElement("h3");
    // heading.textContent = "Answer Review:";
    // reviewDiv.appendChild(heading);

    // userAnswers.forEach((ansObj, i) => {
    //     const qDiv = document.createElement("div");
    //     qDiv.className = "review-item";

    //     const qEl = document.createElement("p");
    //     qEl.innerHTML = `<strong>Q${i + 1}:</strong> ${ansObj.question}`;
    //     qDiv.appendChild(qEl);

    //     const userSelectedText = quizData[i][ansObj.selected] || "No answer";
    //     const correctText = quizData[i][ansObj.correct];

    //     const userEl = document.createElement("p");
    //     userEl.innerHTML = `Your answer: <span style="color:${ansObj.selected === ansObj.correct ? 'green' : 'red'}">${userSelectedText}</span>`;
    //     qDiv.appendChild(userEl);

    //     const correctEl = document.createElement("p");
    //     correctEl.innerHTML = `Correct answer: <span style="color:green">${correctText}</span>`;
    //     qDiv.appendChild(correctEl);

    //     const hr = document.createElement("hr");
    //     qDiv.appendChild(hr);

    //     reviewDiv.appendChild(qDiv);
    // });

    // resultContainer.appendChild(reviewDiv);


submitBtn.addEventListener('click', () => {
    const answer = getSelected();
    if (answer) {
        if (answer === shuffledQuizData[currentQuiz].correct) {
            score++;
            scoreEl.innerText = score;
        }
        currentQuiz++;
        if (currentQuiz < shuffledQuizData.length) {
            loadQuiz();
        } else {
            endQuiz();
        }
    }
});


restartBtn.addEventListener('click', () => {
    currentQuiz = 0;
    score = 0;
    timeLeft = 60;
    scoreEl.innerText = score;
    timeEl.innerText = timeLeft;
    startScreen.classList.remove('hide');
    quizBody.classList.add('hide');
    quizHeader.classList.add('hide');
    resultContainer.classList.add('hide');
    isQuizStarted = false;
});

startBtn.addEventListener('click', () => {
    isQuizStarted = true;
    startScreen.classList.add('hide');
    quizBody.classList.remove('hide');
    quizHeader.classList.remove('hide');
    shuffleQuestions();
    loadQuiz();
    startTimer();
});
