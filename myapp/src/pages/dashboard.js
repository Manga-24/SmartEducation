import React, { useEffect, useState } from 'react';

function DashboardPage() {
  const [summaryCount, setSummaryCount] = useState(0);
  const [lastQuizScore, setLastQuizScore] = useState(null);

  useEffect(() => {
    // Fetch data from local storage when the component loads
    const count = localStorage.getItem('summaryCount') || 0;
    setSummaryCount(count);

    const score = localStorage.getItem('lastQuizScore');
    if (score) {
      setLastQuizScore(score);
    }
  }, []);

  return (
    <div className="page-container">
      <h2>Your Progress Dashboard</h2>
      <div className="dashboard-metrics">
        <div className="metric-card">
          <h3>Summaries Created</h3>
          <p>{summaryCount}</p>
        </div>
        <div className="metric-card">
          <h3>Last Quiz Score</h3>
          <p>{lastQuizScore ? `${lastQuizScore}/${2}` : 'N/A'}</p>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;