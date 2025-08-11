import React, { useState, useEffect, useRef } from "react";
import "./QuizPage.css";

const QuizPage = ({ questions, onFinishQuiz }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState(
    Array(questions.length).fill(null)
  );
  const [visitedQuestions, setVisitedQuestions] = useState(new Set());
  const [timer, setTimer] = useState(1800); // 30 minutes in seconds
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimer((prevTimer) => {
        if (prevTimer <= 1) {
          clearInterval(timerRef.current);
          onFinishQuiz(userAnswers);
          return 0;
        }
        return prevTimer - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [onFinishQuiz, userAnswers]);

  useEffect(() => {
    setVisitedQuestions((prev) => new Set(prev).add(currentQuestionIndex));
  }, [currentQuestionIndex]);

  const handleAnswerChange = (e) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = e.target.value;
    setUserAnswers(newAnswers);
  };

  const handleQuestionNavigation = (index) => {
    setCurrentQuestionIndex(index);
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  const question = questions[currentQuestionIndex];
  const allChoices = question
    ? [...question.incorrect_answers, question.correct_answer].sort()
    : [];

  return (
    <div className='quiz-page'>
      <div className='quiz-header'>
        <h1>Quiz</h1>
        <div className='timer'>Time Left: {formatTime(timer)}</div>
      </div>

      <div className='quiz-content'>
        <div className='question-panel'>
          <h2>
            Question {currentQuestionIndex + 1} of {questions.length}
          </h2>
          <p dangerouslySetInnerHTML={{ __html: question.question }}></p>

          <div className='choices'>
            {allChoices.map((choice, index) => (
              <label key={index}>
                <input
                  type='radio'
                  name={`question-${currentQuestionIndex}`}
                  value={choice}
                  checked={userAnswers[currentQuestionIndex] === choice}
                  onChange={handleAnswerChange}
                />
                <span dangerouslySetInnerHTML={{ __html: choice }}></span>
              </label>
            ))}
          </div>

          <div className='navigation-buttons'>
            <button
              onClick={() => setCurrentQuestionIndex(currentQuestionIndex - 1)}
              disabled={currentQuestionIndex === 0}
            >
              Previous
            </button>
            <button
              onClick={() => setCurrentQuestionIndex(currentQuestionIndex + 1)}
              disabled={currentQuestionIndex === questions.length - 1}
            >
              Next
            </button>
          </div>
        </div>

        <div className='overview-panel'>
          <h3>Question Overview</h3>
          <div className='question-grid'>
            {questions.map((_, index) => (
              <button
                key={index}
                className={`
                  question-button
                  ${userAnswers[index] !== null ? "attempted" : ""}
                  ${visitedQuestions.has(index) ? "visited" : ""}
                  ${currentQuestionIndex === index ? "active" : ""}
                `}
                onClick={() => handleQuestionNavigation(index)}
              >
                {index + 1}
              </button>
            ))}
          </div>
          <button
            className='submit-quiz-btn'
            onClick={() => {
              clearInterval(timerRef.current);
              onFinishQuiz(userAnswers);
            }}
          >
            Submit Quiz
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizPage;
