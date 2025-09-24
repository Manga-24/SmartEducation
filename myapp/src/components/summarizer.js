import React, { useState } from 'react';
import axios from 'axios';

function Summarizer() {
  const [inputText, setInputText] = useState('');
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSummarize = async () => {
    if (!inputText) return; // Prevent empty submission
    setIsLoading(true); // Show loading indicator

    try {
      // This API call will fail until you build the backend, which is okay for now.
      // We'll replace this with a mock API for frontend-only testing.
      const response = await axios.post('http://localhost:5000/api/summarize', {
        text: inputText,
      });
      setSummary(response.data.summary);
    } catch (error) {
      console.error("Error summarizing text:", error);
      setSummary('Sorry, something went wrong. Please try again.');
    }

    setIsLoading(false); // Hide loading indicator
  };

  return (
    <div className="summarizer-box">
      <textarea
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Paste your text here..."
        rows="10"
      ></textarea>
      <button onClick={handleSummarize} disabled={isLoading}>
        {isLoading ? 'Summarizing...' : 'Get Summary'}
      </button>
      {summary && (
        <div className="summary-output">
          <h4>Summary:</h4>
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
}

export default Summarizer;