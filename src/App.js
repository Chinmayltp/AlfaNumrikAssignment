import React, { useState } from "react";
import "./App.css";
import StartPage from "./StartPage";
import QuizPage from "./QuizPage";
import ReportPage from "./ReportPage";

function App() {
  const [quizState, setQuizState] = useState("start"); // 'start', 'quiz', 'report'
  const [email, setEmail] = useState("");
  const [userAnswers, setUserAnswers] = useState([]);
  const [questions, setQuestions] = useState([]);

  const handleStartQuiz = (userEmail, fetchedQuestions) => {
    setEmail(userEmail);
    setQuestions(fetchedQuestions);
    setQuizState("quiz");
  };

  const handleFinishQuiz = (answers) => {
    setUserAnswers(answers);
    setQuizState("report");
  };

  return (
    <div className='App'>
      {quizState === "start" && <StartPage onStartQuiz={handleStartQuiz} />}
      {quizState === "quiz" && (
        <QuizPage questions={questions} onFinishQuiz={handleFinishQuiz} />
      )}
      {quizState === "report" && (
        <ReportPage questions={questions} userAnswers={userAnswers} />
      )}
    </div>
  );
}

export default App;
