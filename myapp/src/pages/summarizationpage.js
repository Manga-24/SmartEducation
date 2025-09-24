import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Summarizer from '../components/summarizer';

function SummarizationPage() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isLoadingQuiz, setIsLoadingQuiz] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
  };

  const handleQuizGeneration = async () => {
    if (!selectedFile) {
      alert("Please select a file first!");
      return;
    }

    setIsLoadingQuiz(true);
    // In a real app, you would read the file here and send its content to the backend.
    // For now, we'll make a mock API call to simulate the process.
    try {
      // Mock API call to generate a quiz
      await axios.post('http://localhost:5000/api/generate-quiz', {
        filename: selectedFile.name
      });
      // Navigate to the quiz page after successful generation
      navigate('/quiz');
    } catch (error) {
      console.error("Error generating quiz:", error);
      alert("Failed to generate quiz. Please try again.");
    } finally {
      setIsLoadingQuiz(false);
    }
  };

  return (
    <div className="page-container">
      <h2>AI Text Summarizer</h2>
      <p>Paste your notes or text below and get a quick summary.</p>
      <Summarizer />

      <hr style={{ margin: '2rem 0' }} /> {/* A separator line */}

      <h2>Generate Quiz from PDF</h2>
      <p>Upload a PDF file to create a custom quiz based on its content.</p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <input type="file" onChange={handleFileChange} accept=".pdf" />
        <button onClick={handleQuizGeneration} disabled={isLoadingQuiz}>
          {isLoadingQuiz ? 'Generating...' : 'Generate Quiz'}
        </button>
      </div>
    </div>
  );
}

export default SummarizationPage;