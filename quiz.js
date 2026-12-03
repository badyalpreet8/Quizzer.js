// Prompt Quizzer - Web Dev I Lab Assignment 4

// Array of quiz questions and their correct answers
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Who was the first President of the United States?",
        answer: "george washington"
    },
    {
        question: "Which language is used to add interactivity to web pages?",
        answer: "javascript"
    }
];

// Function to run the quiz
function runQuiz() {
    let score = 0; // Initialize score

    // Loop through each question
    for (let i = 0; i < quizQuestions.length; i++) {
        // Ask the current question
        const userAnswer = prompt(quizQuestions[i].question);

        // Normalize the answer: lowercase and remove extra spaces
        const normalizedAnswer = userAnswer.toLowerCase().trim();

        // Check the answer
        if (normalizedAnswer === quizQuestions[i].answer.toLowerCase().trim()) {
            score++;
            alert("Correct!");
        } else {
            alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
        }
    }

    // Display the final score
    alert("Quiz Over! Your final score is " + score + " out of " + quizQuestions.length + ".");
}

// Start the quiz
runQuiz();
