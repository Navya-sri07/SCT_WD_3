const quizData = [
    {
        question: "Which language is used to structure webpages?",
        options: ["HTML", "CSS", "Java", "Python"],
        answer: "HTML"
    },

    {
        question: "CSS is used for ______ webpages.",
        options: ["Styling", "Database", "Compiling", "Hosting"],
        answer: "Styling"
    },

    {
        question: "Which language adds functionality to webpages?",
        options: ["JavaScript", "HTML", "C", "SQL"],
        answer: "JavaScript"
    },

    {
        question: " Java is mainly used for ______ side development.",
        options: ["Client", "Server", "Design", "Animation"],
        answer: "Server"
    },

    {
        question: "Which Java technology is used for dynamic web applications?",
        options: ["JSP", "HTML", "CSS", "Bootstrap"],
        answer: "JSP"
    },

    {
        question: " Servlet is a ______ technology.",
        options: ["Java", "Python", "C++", "PHP"],
        answer: "Java"
    }
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const optionButtons = document.querySelectorAll(".options button");
const scoreElement = document.getElementById("score");

loadQuestion();

function loadQuestion() {
    let current = quizData[currentQuestion];

    questionElement.innerText = current.question;

    optionButtons.forEach((button, index) => {
        button.innerText = current.options[index];
        button.style.backgroundColor = "white";
    });
}

function checkAnswer(button) {
    let selected = button.innerText;
    let correct = quizData[currentQuestion].answer;

    if (selected === correct) {
        button.style.backgroundColor = "green";
        score++;
    } else {
        button.style.backgroundColor = "red";
    }
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        questionElement.innerText = "Quiz Completed!";
        document.querySelector(".options").style.display = "none";
        document.getElementById("nextBtn").style.display = "none";

        scoreElement.innerText =
            "Your Score: " + score + "/" + quizData.length;
    }
}