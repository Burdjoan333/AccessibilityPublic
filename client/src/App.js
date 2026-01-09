import React, { useState } from 'react';
import Header from './components/Header';
import TestForm from './components/TestForm';
import Results from './components/Results';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleTestComplete = (testResults) => {
    setResults(testResults);
    setLoading(false);
    setError(null);
  };

  const handleTestStart = () => {
    setLoading(true);
    setError(null);
    setResults(null);
  };

  const handleTestError = (errorMessage) => {
    setError(errorMessage);
    setLoading(false);
    setResults(null);
  };

  const handleReset = () => {
    setResults(null);
    setError(null);
    setLoading(false);
  };

  return (
    <div className="app">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      
      <Header />
      
      <main id="main-content" className="main-content">
        <div className="container">
          {error && (
            <div className="error-banner" role="alert" aria-live="assertive">
              <div className="error-content">
                <strong>Error:</strong> {error}
              </div>
              <button 
                onClick={handleReset}
                className="error-close"
                aria-label="Dismiss error"
              >
                ×
              </button>
            </div>
          )}

          {!results && !loading && (
            <TestForm
              onTestStart={handleTestStart}
              onTestComplete={handleTestComplete}
              onTestError={handleTestError}
            />
          )}

          {loading && (
            <div className="loading-container" role="status" aria-live="polite">
              <div className="loading-spinner"></div>
              <p className="loading-text">Running accessibility tests...</p>
              <p className="loading-subtext">This may take a few moments</p>
            </div>
          )}

          {results && !loading && (
            <Results 
              results={results} 
              onReset={handleReset}
            />
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
