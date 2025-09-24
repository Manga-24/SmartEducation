import React from 'react';
import Quiz from '../components/quiz';

function QuizPage() {
  return (
    <div className="page-container">
      <h2>Quiz Time!</h2>
      <p>Test your knowledge with a quick quiz.</p>
      <Quiz />
    </div>
  );
}

export default QuizPage;