import React, { useState } from "react";
import "./StartPage.css";

const StartPage = ({ onStartQuiz }) => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const fetchQuestions = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("https://opentdb.com/api.php?amount=15");
      const data = await response.json();
      onStartQuiz(email, data.results);
    } catch (error) {
      console.error("Error fetching quiz questions:", error);
      alert("Failed to load questions. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      fetchQuestions();
    }
  };

  return (
    <div className='start-page'>
      <h2>Welcome to the Quiz!</h2>
      <p>Please enter your email to begin.</p>
      <form onSubmit={handleSubmit}>
        <input
          type='email'
          placeholder='Enter your email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type='submit' disabled={isLoading}>
          {isLoading ? "Loading..." : "Start Quiz"}
        </button>
      </form>
    </div>
  );
};

export default StartPage;
