import React, { useState } from 'react';
import { queryAPI } from '../services/api';

function QueryInterface() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [sources, setSources] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    try {
      const response = await queryAPI.askQuestion(question, 'user123');
      setAnswer(response.answer);
      setSources(response.sources || []);
    } catch (error) {
      setAnswer('Error: ' + error.message);
      setSources([]);
    }
    setLoading(false);
  };

  return (
    <div className="row">
      <div className="col-md-12">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Ask a Question:</label>
            <textarea
              className="form-control"
              rows="3"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Enter your question here..."
            />
          </div>
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Ask'}
          </button>
        </form>

        {answer && (
          <div className="mt-4">
            <h5>Answer:</h5>
            <div className="alert alert-info">
              {answer}
            </div>
            
            {sources.length > 0 && (
              <div>
                <h6>Sources:</h6>
                <ul className="list-group">
                  {sources.map((source, index) => (
                    <li key={index} className="list-group-item">
                      Document ID: {source}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default QueryInterface;