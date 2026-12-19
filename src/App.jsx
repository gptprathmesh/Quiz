import { useState } from 'react';
import './App.css';
import { StartScreen, QuizScreen, ResultScreen } from './components'

function App() {
  const [status, setStatus] = useState("start");
  const [finalScore, setFinalScore] = useState(0);
  const [quizKey, setQuizKey] = useState(0);

  function handleQuizFinish(score) {
    setFinalScore(score);
    setStatus("result");
  }

  const questions = [
    {
      id: 1,
      question: "Which of the following is used to declare a variable in JavaScript?",
      options: ["int", "var", "string", "define"],
      answer: "var"
    },
    {
      id: 2,
      question: "What does HTML stand for?",
      options: [
        "Hyper Text Markup Language",
        "High Tech Modern Language",
        "Hyper Transfer Machine Language",
        "Home Tool Markup Language"
      ],
      answer: "Hyper Text Markup Language"
    },
    {
      id: 3,
      question: "Which data structure follows the LIFO principle?",
      options: ["Queue", "Array", "Stack", "Linked List"],
      answer: "Stack"
    },
    {
      id: 4,
      question: "Which keyword is used to create a constant in JavaScript?",
      options: ["let", "var", "const", "static"],
      answer: "const"
    },
    {
      id: 5,
      question: "What is the time complexity of binary search?",
      options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
      answer: "O(log n)"
    },
    {
      id: 6,
      question: "Which symbol is used for single-line comments in JavaScript?",
      options: ["<!-- -->", "//", "/* */", "#"],
      answer: "//"
    },
    {
      id: 7,
      question: "Which of these is NOT a programming language?",
      options: ["Python", "Java", "HTML", "C++"],
      answer: "HTML"
    },
    {
      id: 8,
      question: "What does CSS stand for?",
      options: [
        "Computer Style Sheets",
        "Creative Style System",
        "Cascading Style Sheets",
        "Colorful Style Sheets"
      ],
      answer: "Cascading Style Sheets"
    },
    {
      id: 9,
      question: "Which method adds an element to the end of a JavaScript array?",
      options: ["pop()", "shift()", "push()", "unshift()"],
      answer: "push()"
    },
    {
      id: 10,
      question: "What is the output of console.log(2 + '2') in JavaScript?",
      options: ["4", "22", "NaN", "Error"],
      answer: "22"
    }
  ]; // id, question, options, answer

  function startQuiz() {
    setStatus("quiz");
  }

  function restartQuiz() {
    setStatus("start");
    setFinalScore(0);
  }

  return (
    <div className='bg-black w-full h-screen flex flex-wrap items-center justify-center'>
      {status == "start" && <StartScreen username="Prathmesh" onStartQuiz={startQuiz} />}
      {status == "quiz" && <QuizScreen data={questions} onFinish={handleQuizFinish} key={quizKey}/>}
      {status == "result" && <ResultScreen score={finalScore} onRestartQuiz={restartQuiz}/>}
    </div>
  );
}

export default App
