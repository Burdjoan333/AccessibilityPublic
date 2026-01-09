import React, { useState } from 'react';
import { 
  FaExclamationCircle, 
  FaExclamationTriangle, 
  FaInfoCircle,
  FaCheckCircle,
  FaFilePdf,
  FaFileCode,
  FaRedo
} from 'react-icons/fa';
import apiService from '../services/api';
import './Results.css';

function Results({ results, onReset }) {
  const [activeTab, setActiveTab] = useState('violations');
  const [expandedItems, setExpandedItems] = useState({});
  const [generating, setGenerating] = useState(false);

  const { summary, violations, incomplete, passes } = results;

  const toggleItem = (id) => {
    setExpandedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleExportPdf = async () => {
    try {
      setGenerating(true);
      await apiService.generatePdfReport(results);
      setGenerating(false);
    } catch (error) {
      alert(`Failed to generate PDF: ${error.message}`);
      setGenerating(false);
    }
  };

  const handleExportHtml = async () => {
    try {
      setGenerating(true);
      await apiService.generateHtmlReport(results);
      setGenerating(false);
    } catch (error) {
      alert(`Failed to generate HTML report: ${error.message}`);
      setGenerating(false);
    }
  };

  const getImpactColor = (impact) => {
    const colors = {
      critical: '#dc2626',
      serious: '#ea580c',
      moderate: '#f59e0b',
      minor: '#3b82f6',
      unknown: '#6b7280'
    };
    return colors[impact] || colors.unknown;
  };

  const getImpactIcon = (impact) => {
    switch (impact) {
      case 'critical':
      case 'serious':
        return <FaExclamationCircle />;
      case 'moderate':
        return <FaExclamationTriangle />;
      default:
        return <FaInfoCircle />;
    }
  };

  return (
    <div className="results-container">
      {/* Header */}
      <div className="results-header">
        <div className="results-title-section">
          <h2 className="results-title">Test Results</h2>
          <p className="results-subtitle">{summary.pageTitle}</p>
          <p className="results-meta">
            Tested on {new Date(summary.timestamp).toLocaleString()} | 
            {' '}{summary.standard} Level {summary.wcagLevel}
          </p>
        </div>
        <div className="results-actions">
          <button 
            onClick={handleExportPdf} 
            className="action-button pdf"
            disabled={generating}
            aria-label="Export report as PDF"
          >
            <FaFilePdf aria-hidden="true" />
            <span>Export PDF</span>
          </button>
          <button 
            onClick={handleExportHtml} 
            className="action-button html"
            disabled={generating}
            aria-label="Export report as HTML"
          >
            <FaFileCode aria-hidden="true" />
            <span>Export HTML</span>
          </button>
          <button 
            onClick={onReset} 
            className="action-button reset"
            aria-label="Start new test"
          >
            <FaRedo aria-hidden="true" />
            <span>New Test</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="summary-card violations">
          <div className="card-icon">
            <FaExclamationCircle />
          </div>
          <div className="card-content">
            <div className="card-value">{summary.totalViolations}</div>
            <div className="card-label">Violations</div>
          </div>
        </div>
        <div className="summary-card incomplete">
          <div className="card-icon">
            <FaExclamationTriangle />
          </div>
          <div className="card-content">
            <div className="card-value">{summary.totalIncomplete}</div>
            <div className="card-label">Needs Review</div>
          </div>
        </div>
        <div className="summary-card passes">
          <div className="card-icon">
            <FaCheckCircle />
          </div>
          <div className="card-content">
            <div className="card-value">{summary.totalPasses}</div>
            <div className="card-label">Passed</div>
          </div>
        </div>
        <div className="summary-card inapplicable">
          <div className="card-icon">
            <FaInfoCircle />
          </div>
          <div className="card-content">
            <div className="card-value">{summary.totalInapplicable}</div>
            <div className="card-label">Not Applicable</div>
          </div>
        </div>
      </div>

      {/* Severity Breakdown */}
      {summary.totalViolations > 0 && (
        <div className="severity-section">
          <h3 className="section-title">Violations by Severity</h3>
          <div className="severity-bars">
            <div className="severity-bar">
              <span className="severity-label">Critical</span>
              <div className="severity-bar-track">
                <div 
                  className="severity-bar-fill critical"
                  style={{ width: `${(summary.violationsBySeverity.critical / summary.totalViolations) * 100}%` }}
                />
              </div>
              <span className="severity-count">{summary.violationsBySeverity.critical}</span>
            </div>
            <div className="severity-bar">
              <span className="severity-label">Serious</span>
              <div className="severity-bar-track">
                <div 
                  className="severity-bar-fill serious"
                  style={{ width: `${(summary.violationsBySeverity.serious / summary.totalViolations) * 100}%` }}
                />
              </div>
              <span className="severity-count">{summary.violationsBySeverity.serious}</span>
            </div>
            <div className="severity-bar">
              <span className="severity-label">Moderate</span>
              <div className="severity-bar-track">
                <div 
                  className="severity-bar-fill moderate"
                  style={{ width: `${(summary.violationsBySeverity.moderate / summary.totalViolations) * 100}%` }}
                />
              </div>
              <span className="severity-count">{summary.violationsBySeverity.moderate}</span>
            </div>
            <div className="severity-bar">
              <span className="severity-label">Minor</span>
              <div className="severity-bar-track">
                <div 
                  className="severity-bar-fill minor"
                  style={{ width: `${(summary.violationsBySeverity.minor / summary.totalViolations) * 100}%` }}
                />
              </div>
              <span className="severity-count">{summary.violationsBySeverity.minor}</span>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="tabs">
        <div className="tabs-header" role="tablist">
          <button
            role="tab"
            aria-selected={activeTab === 'violations'}
            aria-controls="violations-panel"
            className={`tab ${activeTab === 'violations' ? 'active' : ''}`}
            onClick={() => setActiveTab('violations')}
          >
            Violations ({violations.length})
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'incomplete'}
            aria-controls="incomplete-panel"
            className={`tab ${activeTab === 'incomplete' ? 'active' : ''}`}
            onClick={() => setActiveTab('incomplete')}
          >
            Needs Review ({incomplete.length})
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'passes'}
            aria-controls="passes-panel"
            className={`tab ${activeTab === 'passes' ? 'active' : ''}`}
            onClick={() => setActiveTab('passes')}
          >
            Passed ({passes.length})
          </button>
        </div>

        {/* Violations Tab */}
        <div
          id="violations-panel"
          role="tabpanel"
          aria-labelledby="violations-tab"
          className={`tab-content ${activeTab === 'violations' ? 'active' : ''}`}
        >
          {violations.length === 0 ? (
            <div className="empty-state">
              <FaCheckCircle className="empty-icon" />
              <p>No accessibility violations found! Excellent work!</p>
            </div>
          ) : (
            <div className="issues-list">
              {violations.map((violation, index) => (
                <div key={violation.id + index} className="issue-item">
                  <button
                    className="issue-header"
                    onClick={() => toggleItem(`violation-${index}`)}
                    aria-expanded={expandedItems[`violation-${index}`]}
                  >
                    <div className="issue-header-left">
                      <span 
                        className="impact-badge" 
                        style={{ 
                          backgroundColor: getImpactColor(violation.impact),
                          color: 'white'
                        }}
                      >
                        {getImpactIcon(violation.impact)}
                        {' '}{violation.impact}
                      </span>
                      <span className="issue-title">{violation.help}</span>
                    </div>
                    <span className="expand-icon">{expandedItems[`violation-${index}`] ? '−' : '+'}</span>
                  </button>

                  {expandedItems[`violation-${index}`] && (
                    <div className="issue-details">
                      <div className="issue-section">
                        <h4 className="issue-section-title">Description</h4>
                        <p>{violation.description}</p>
                      </div>

                      <div className="issue-section">
                        <h4 className="issue-section-title">WCAG Criteria</h4>
                        <div className="wcag-tags">
                          {violation.wcagCriteria.map((tag, i) => (
                            <span key={i} className="wcag-tag">{tag}</span>
                          ))}
                        </div>
                      </div>

                      <div className="issue-section">
                        <h4 className="issue-section-title">How to Fix</h4>
                        <ul className="remediation-list">
                          {violation.remediation.map((step, i) => (
                            <li key={i}>{step}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="issue-section">
                        <h4 className="issue-section-title">
                          Affected Elements ({violation.nodes.length})
                        </h4>
                        {violation.nodes.slice(0, 3).map((node, i) => (
                          <div key={i} className="affected-element">
                            <code className="element-code">{node.html}</code>
                            <div className="element-target">
                              Target: {JSON.stringify(node.target)}
                            </div>
                          </div>
                        ))}
                        {violation.nodes.length > 3 && (
                          <p className="more-elements">
                            ... and {violation.nodes.length - 3} more element(s)
                          </p>
                        )}
                      </div>

                      <a 
                        href={violation.helpUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="learn-more-link"
                      >
                        Learn more about this issue →
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Incomplete Tab */}
        <div
          id="incomplete-panel"
          role="tabpanel"
          aria-labelledby="incomplete-tab"
          className={`tab-content ${activeTab === 'incomplete' ? 'active' : ''}`}
        >
          {incomplete.length === 0 ? (
            <div className="empty-state">
              <FaCheckCircle className="empty-icon" />
              <p>No items need manual review</p>
            </div>
          ) : (
            <div className="issues-list">
              {incomplete.map((item, index) => (
                <div key={item.id + index} className="issue-item">
                  <button
                    className="issue-header"
                    onClick={() => toggleItem(`incomplete-${index}`)}
                    aria-expanded={expandedItems[`incomplete-${index}`]}
                  >
                    <div className="issue-header-left">
                      <span className="impact-badge needs-review">
                        <FaExclamationTriangle />
                        {' '}needs review
                      </span>
                      <span className="issue-title">{item.help}</span>
                    </div>
                    <span className="expand-icon">{expandedItems[`incomplete-${index}`] ? '−' : '+'}</span>
                  </button>

                  {expandedItems[`incomplete-${index}`] && (
                    <div className="issue-details">
                      <div className="issue-section">
                        <h4 className="issue-section-title">Description</h4>
                        <p>{item.description}</p>
                      </div>

                      <div className="issue-section">
                        <h4 className="issue-section-title">WCAG Criteria</h4>
                        <div className="wcag-tags">
                          {item.wcagCriteria.map((tag, i) => (
                            <span key={i} className="wcag-tag">{tag}</span>
                          ))}
                        </div>
                      </div>

                      <div className="issue-section">
                        <h4 className="issue-section-title">
                          Elements to Review ({item.nodes.length})
                        </h4>
                        {item.nodes.slice(0, 2).map((node, i) => (
                          <div key={i} className="affected-element">
                            <code className="element-code">{node.html}</code>
                            <div className="element-target">
                              Target: {JSON.stringify(node.target)}
                            </div>
                          </div>
                        ))}
                      </div>

                      <a 
                        href={item.helpUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="learn-more-link"
                      >
                        Learn more →
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Passes Tab */}
        <div
          id="passes-panel"
          role="tabpanel"
          aria-labelledby="passes-tab"
          className={`tab-content ${activeTab === 'passes' ? 'active' : ''}`}
        >
          <div className="passes-list">
            {passes.slice(0, 20).map((pass, index) => (
              <div key={pass.id + index} className="pass-item">
                <FaCheckCircle className="pass-icon" />
                <div className="pass-content">
                  <span className="pass-description">{pass.description}</span>
                  <span className="pass-count">({pass.nodes} element{pass.nodes !== 1 ? 's' : ''})</span>
                </div>
              </div>
            ))}
            {passes.length > 20 && (
              <p className="more-passes">... and {passes.length - 20} more passed tests</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Results;
