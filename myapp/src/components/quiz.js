import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Quiz() {
  const [quizData, setQuizData] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch quiz data on component load
  useEffect(() => {
    const fetchQuizData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/get-quiz');
        setQuizData(response.data.questions);
      } catch (error) {
        console.error("Failed to fetch quiz data:", error);
        // Fallback to static data if API fails
        setQuizData([
          {
            questionText: 'Which programming language is React built on?',
            answerOptions: [
              { answerText: 'Python', isCorrect: false },
              { answerText: 'JavaScript', isCorrect: true },
              { answerText: 'Java', isCorrect: false },
            ],
          },
          {
            questionText: 'What does CSS stand for?',
            answerOptions: [
              { answerText: 'Computer Style Sheets', isCorrect: false },
              { answerText: 'Creative Style System', isCorrect: false },
              { answerText: 'Cascading Style Sheets', isCorrect: true },
            ],
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchQuizData();
  }, []);

  const handleAnswerClick = (isCorrect) => {
    if (isCorrect) {
      setScore(score + 1);
    }
    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < quizData.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowResults(true);
      localStorage.setItem('lastQuizScore', (isCorrect ? score + 1 : score));
    }
  };

  if (isLoading) {
    return <div className="loading">Loading quiz...</div>;
  }
  if (quizData.length === 0) {
    return <div className="no-quiz-data">No quiz questions available.</div>;
  }

  return (
    <div className="quiz-container">
      {showResults ? (
        <div className="results-section">
          <h2>Quiz Completed!</h2>
          <p>You scored {score} out of {quizData.length} correct answers.</p>
        </div>
      ) : (
        <>
          <div className="question-section">
            <div className="question-count">
              <span>Question {currentQuestion + 1}</span>/{quizData.length}
            </div>
            <div className="question-text">
              {quizData[currentQuestion].questionText}
            </div>
          </div>
          <div className="answer-section">
            {quizData[currentQuestion].answerOptions.map((option, index) => (
              <button key={index} onClick={() => handleAnswerClick(option.isCorrect)}>
                {option.answerText}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Quiz;