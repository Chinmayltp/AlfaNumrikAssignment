import React from "react";
import "./ReportPage.css";

const ReportPage = ({ questions, userAnswers }) => {
  return (
    <div className='report-page'>
      <h2>Quiz Report</h2>
      {questions.map((question, index) => {
        const userAnswer = userAnswers[index];
        const isCorrect = userAnswer === question.correct_answer;

        return (
          <div key={index} className='report-item'>
            <div className='question-text'>
              <strong>Question {index + 1}:</strong>
              <span
                dangerouslySetInnerHTML={{ __html: question.question }}
              ></span>
            </div>
            <div className='answers-container'>
              <div
                className={`answer user-answer ${
                  isCorrect ? "correct" : "incorrect"
                }`}
              >
                <strong>Your Answer:</strong>
                <span
                  dangerouslySetInnerHTML={{
                    __html: userAnswer || "Not Answered",
                  }}
                ></span>
              </div>
              <div className='answer correct-answer'>
                <strong>Correct Answer:</strong>
                <span
                  dangerouslySetInnerHTML={{ __html: question.correct_answer }}
                ></span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ReportPage;
