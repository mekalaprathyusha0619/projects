
const questions = [
    {
        question: "Which language runs in a web browser?",
        options: ["Python", "JavaScript", "C++", "Java"],
        answer: "JavaScript"
    },
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "Hot Mail",
            "How To Make Lasagna",
            "Hyperlinks Text Markup Level"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "CSS is used for?",
        options: ["Styling", "Database", "Logic", "Networking"],
        answer: "Styling"
    },
    {
        question: "Which is a JavaScript framework?",
        options: ["React", "Laravel", "Django", "Flask"],
        answer: "React"
    }
];

let index = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultBox = document.getElementById("result-box");
const quizBox = document.getElementById("quiz-box");
const scoreEl = document.getElementById("score");

loadQuestion();

function loadQuestion() {
    let q = questions[index];
    questionEl.innerText = q.question;
    optionsEl.innerHTML = "";

    q.options.forEach(option => {
        const btn = document.createElement("button");
        btn.innerText = option;

        btn.onclick = () => {
            checkAnswer(btn, q.answer);
        };

        optionsEl.appendChild(btn);
    });
}

function checkAnswer(button, answer) {
    let options = document.querySelectorAll("#options button");

    options.forEach(btn => {
        btn.disabled = true;
        if (btn.innerText === answer) btn.classList.add("correct");
    });

    if (button.innerText === answer) {
        score++;
    } else {
        button.classList.add("wrong");
    }
}

nextBtn.onclick = () => {
    index++;

    if (index === questions.length) {
        showResult();
    } else {
        loadQuestion();
    }
};

function showResult() {
    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");
    scoreEl.innerText = `${score} / ${questions.length}`;
}
