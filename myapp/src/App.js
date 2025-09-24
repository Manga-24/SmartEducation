import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import SummarizationPage from './pages/summarizationpage';
import QuizPage from './pages/quizpage';
import DashboardPage from './pages/dashboard';
import LoginPage from './pages/loginpage';
import SignUpPage from './pages/signuppage';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => setIsLoggedIn(false);

  return (
    <Router>
      <div className="app">
        <header className="app-header">
          <h1>Smart Education Platform</h1>
          <nav>
            {isLoggedIn ? (
              <>
                {/* Links for logged-in users */}
                <Link to="/summarizer">Summarizer</Link>
                <Link to="/quiz">Quiz</Link>
                <Link to="/dashboard">Dashboard</Link>
                <button onClick={handleLogout}>Logout</button>
              </>
            ) : (
              <>
                {/* Links for unauthenticated users */}
                <Link to="/login">Login</Link>
                <Link to="/signup">Sign Up</Link>
              </>
            )}
          </nav>
        </header>
        <main className="app-main">
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
            <Route path="/signup" element={<SignUpPage />} />

            {/* Protected routes */}
            <Route
              path="/summarizer"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <SummarizationPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/quiz"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <QuizPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            
            {/* The root path '/' will redirect based on login status */}
            <Route
              path="/"
              element={isLoggedIn ? <SummarizationPage /> : <LoginPage onLogin={handleLogin} />}
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;