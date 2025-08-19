import React, { useState } from 'react';
import { queryAPI } from '../services/api';

function DocumentUpload() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    setLoading(true);
    try {
      const documentData = {
        id: Date.now().toString(),
        title,
        content,
        author: 'user123',
        metadata: { uploadedAt: new Date().toISOString() }
      };

      const response = await queryAPI.addDocument(documentData);
      setStatus(`Success: Created ${response.chunks_created} chunks`);
      setTitle('');
      setContent('');
    } catch (error) {
      setStatus('Error: ' + error.message);
    }
    setLoading(false);
  };

  return (
    <div className="row">
      <div className="col-md-12">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Document Title:</label>
            <input
              type="text"
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter document title..."
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label">Document Content:</label>
            <textarea
              className="form-control"
              rows="10"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste your document content here..."
            />
          </div>
          
          <button 
            type="submit" 
            className="btn btn-success"
            disabled={loading}
          >
            {loading ? 'Uploading...' : 'Upload Document'}
          </button>
        </form>

        {status && (
          <div className={`mt-3 alert ${status.startsWith('Success') ? 'alert-success' : 'alert-danger'}`}>
            {status}
          </div>
        )}
      </div>
    </div>
  );
}

export default DocumentUpload;