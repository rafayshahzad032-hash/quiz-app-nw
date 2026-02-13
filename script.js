const questions = [

    // HTML Questions (4)

    {
        question: "What does HTML stand for?",
        answers: [
            { text: "Hyper Text Markup Language", correct: true },
            { text: "High Tech Modern Language", correct: false },
            { text: "Hyper Tool Multi Language", correct: false },
            { text: "Home Tool Markup Language", correct: false }
        ]
    },
    {
        question: "Which tag is used to create a hyperlink?",
        answers: [
            { text: "<link>", correct: false },
            { text: "<a>", correct: true },
            { text: "<href>", correct: false },
            { text: "<url>", correct: false }
        ]
    },
    {
        question: "Which tag is used to insert an image?",
        answers: [
            { text: "<img>", correct: true },
            { text: "<image>", correct: false },
            { text: "<src>", correct: false },
            { text: "<picture>", correct: false }
        ]
    },
    {
        question: "Which HTML tag is used for largest heading?",
        answers: [
            { text: "<h6>", correct: false },
            { text: "<head>", correct: false },
            { text: "<h1>", correct: true },
            { text: "<heading>", correct: false }
        ]
    },

    // JavaScript Questions (2)

    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answers: [
            { text: "int", correct: false },
            { text: "var", correct: true },
            { text: "string", correct: false },
            { text: "define", correct: false }
        ]
    },
    {
        question: "Which method is used to print in console?",
        answers: [
            { text: "print()", correct: false },
            { text: "console.log()", correct: true },
            { text: "echo()", correct: false },
            { text: "document.write()", correct: false }
        ]
    }

];

let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 15;

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionText = document.getElementById("question-text");
const answerButtons = document.getElementById("answer-buttons");
const finalScore = document.getElementById("final-score");
const questionNumber = document.getElementById("question-number");
const progress = document.getElementById("progress");
const timerElement = document.getElementById("timer");

startBtn.onclick = () => {
    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    showQuestion();
};

function showQuestion() {
    resetState();
    let question = questions[currentQuestionIndex];
    questionText.innerText = question.question;

    questionNumber.innerText = 
        `Question ${currentQuestionIndex + 1} / ${questions.length}`;

    progress.style.width =
        ((currentQuestionIndex) / questions.length) * 100 + "%";

    question.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerText = answer.text;
        button.onclick = () => selectAnswer(answer.correct, button);
        answerButtons.appendChild(button);
    });

    startTimer();
}

function resetState() {
    nextBtn.classList.add("hidden");
    answerButtons.innerHTML = "";
    clearInterval(timer);
    timeLeft = 15;
}

function startTimer() {
    timerElement.innerText = "Time: " + timeLeft;

    timer = setInterval(() => {
        timeLeft--;
        timerElement.innerText = "Time: " + timeLeft;

        if (timeLeft === 0) {
            clearInterval(timer);
            nextBtn.classList.remove("hidden");
        }
    }, 1000);
}

function selectAnswer(correct, button) {
    clearInterval(timer);

    if (correct) {
        button.classList.add("correct");
        score++;
    } else {
        button.classList.add("wrong");
    }

    nextBtn.classList.remove("hidden");
}

nextBtn.onclick = () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
};

function showResult() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
    finalScore.innerText =
        `Your Score: ${score} / ${questions.length}`;
}

restartBtn.onclick = () => {
    currentQuestionIndex = 0;
    score = 0;
    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
};