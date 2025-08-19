import React, { useState } from 'react';
import QueryInterface from './components/QueryInterface';
import DocumentUpload from './components/DocumentUpload';

function App() {
  const [activeTab, setActiveTab] = useState('query');

  return (
    <div className="container-fluid">
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <span className="navbar-brand">AI Agent Knowledge Navigator</span>
        </div>
      </nav>
      
      <div className="container mt-4">
        <ul className="nav nav-tabs">
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === 'query' ? 'active' : ''}`}
              onClick={() => setActiveTab('query')}
            >
              Ask Questions
            </button>
          </li>
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === 'upload' ? 'active' : ''}`}
              onClick={() => setActiveTab('upload')}
            >
              Upload Documents
            </button>
          </li>
        </ul>
        
        <div className="tab-content mt-3">
          {activeTab === 'query' && <QueryInterface />}
          {activeTab === 'upload' && <DocumentUpload />}
        </div>
      </div>
    </div>
  );
}

export default App;