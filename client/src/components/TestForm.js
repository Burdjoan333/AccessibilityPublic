import React, { useState } from 'react';
import { FaGlobe, FaFileCode, FaPlay } from 'react-icons/fa';
import apiService from '../services/api';
import './TestForm.css';

function TestForm({ onTestStart, onTestComplete, onTestError }) {
  const [testType, setTestType] = useState('url');
  const [url, setUrl] = useState('');
  const [htmlContent, setHtmlContent] = useState('');
  const [htmlFile, setHtmlFile] = useState(null);
  const [wcagLevel, setWcagLevel] = useState('AA');
  const [standard, setStandard] = useState('WCAG2AA');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type === 'text/html' || file.name.endsWith('.html')) {
        setHtmlFile(file);
      } else {
        onTestError('Please select a valid HTML file');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (testType === 'url' && !url.trim()) {
      onTestError('Please enter a URL to test');
      return;
    }

    if (testType === 'html' && !htmlContent.trim() && !htmlFile) {
      onTestError('Please enter HTML content or upload an HTML file');
      return;
    }

    try {
      onTestStart();

      let results;
      if (testType === 'url') {
        results = await apiService.testUrl(url, { wcagLevel, standard });
      } else if (htmlFile) {
        results = await apiService.testHtmlFile(htmlFile, { wcagLevel, standard });
      } else {
        results = await apiService.testHtmlContent(htmlContent, { wcagLevel, standard });
      }

      onTestComplete(results);
    } catch (error) {
      onTestError(error.message);
    }
  };

  return (
    <div className="test-form-container">
      <div className="form-header">
        <h2 className="form-title">Start Accessibility Test</h2>
        <p className="form-description">
          Test your website or HTML content for WCAG 2.1 compliance issues
        </p>
      </div>

      <form onSubmit={handleSubmit} className="test-form">
        {/* Test Type Selection */}
        <div className="form-section">
          <label className="form-label">Test Type</label>
          <div className="test-type-options" role="radiogroup" aria-label="Test type selection">
            <button
              type="button"
              className={`test-type-button ${testType === 'url' ? 'active' : ''}`}
              onClick={() => setTestType('url')}
              role="radio"
              aria-checked={testType === 'url'}
            >
              <FaGlobe className="button-icon" aria-hidden="true" />
              <span>Test URL</span>
            </button>
            <button
              type="button"
              className={`test-type-button ${testType === 'html' ? 'active' : ''}`}
              onClick={() => setTestType('html')}
              role="radio"
              aria-checked={testType === 'html'}
            >
              <FaFileCode className="button-icon" aria-hidden="true" />
              <span>Test HTML</span>
            </button>
          </div>
        </div>

        {/* URL Input */}
        {testType === 'url' && (
          <div className="form-section">
            <label htmlFor="url-input" className="form-label">
              Website URL
            </label>
            <input
              id="url-input"
              type="url"
              className="form-input"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              aria-required="true"
              aria-describedby="url-help"
            />
            <p id="url-help" className="form-help">
              Enter the complete URL including https://
            </p>
          </div>
        )}

        {/* HTML Input */}
        {testType === 'html' && (
          <>
            <div className="form-section">
              <label htmlFor="html-file" className="form-label">
                Upload HTML File
              </label>
              <input
                id="html-file"
                type="file"
                accept=".html,text/html"
                className="form-file-input"
                onChange={handleFileChange}
                aria-describedby="html-file-help"
              />
              <p id="html-file-help" className="form-help">
                {htmlFile ? `Selected: ${htmlFile.name}` : 'Select an HTML file to test (max 5MB)'}
              </p>
            </div>

            <div className="form-divider">
              <span>OR</span>
            </div>

            <div className="form-section">
              <label htmlFor="html-content" className="form-label">
                Paste HTML Content
              </label>
              <textarea
                id="html-content"
                className="form-textarea"
                placeholder="<html>&#10;  <head>&#10;    <title>Example</title>&#10;  </head>&#10;  <body>&#10;    ...&#10;  </body>&#10;</html>"
                value={htmlContent}
                onChange={(e) => setHtmlContent(e.target.value)}
                rows="10"
                aria-describedby="html-content-help"
                disabled={htmlFile !== null}
              />
              <p id="html-content-help" className="form-help">
                Paste your HTML code directly here
              </p>
            </div>
          </>
        )}

        {/* WCAG Settings */}
        <div className="form-section">
          <fieldset className="settings-fieldset">
            <legend className="form-label">WCAG Settings</legend>
            
            <div className="settings-grid">
              <div className="setting-item">
                <label htmlFor="wcag-standard" className="setting-label">
                  Standard
                </label>
                <select
                  id="wcag-standard"
                  className="form-select"
                  value={standard}
                  onChange={(e) => setStandard(e.target.value)}
                >
                  <option value="WCAG2A">WCAG 2.0/2.1 Level A</option>
                  <option value="WCAG2AA">WCAG 2.0/2.1 Level AA</option>
                  <option value="WCAG2AAA">WCAG 2.0/2.1 Level AAA</option>
                  <option value="WCAG21AA">WCAG 2.1 Level AA</option>
                </select>
              </div>

              <div className="setting-item">
                <label htmlFor="wcag-level" className="setting-label">
                  Level
                </label>
                <select
                  id="wcag-level"
                  className="form-select"
                  value={wcagLevel}
                  onChange={(e) => setWcagLevel(e.target.value)}
                >
                  <option value="A">Level A (Minimum)</option>
                  <option value="AA">Level AA (Recommended)</option>
                  <option value="AAA">Level AAA (Enhanced)</option>
                </select>
              </div>
            </div>
          </fieldset>
        </div>

        {/* Submit Button */}
        <button type="submit" className="submit-button">
          <FaPlay className="button-icon" aria-hidden="true" />
          <span>Run Accessibility Test</span>
        </button>
      </form>
    </div>
  );
}

export default TestForm;
