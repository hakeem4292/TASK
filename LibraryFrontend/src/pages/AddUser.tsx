import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../style/AddUser.css';

function AddUser() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    if (!formData.name.trim()) {
      setError('Name is required');
      setLoading(false);
      return;
    }

    if (!formData.email.trim()) {
      setError('Email is required');
      setLoading(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post('http://localhost:4000/user-add', formData, {
        headers: {
          'Content-Type': 'application/json'
        },
        withCredentials: true
      });

      console.log('Response:', response.data);

      if (response.status === 200) {
        setSuccess(true);
        alert('User added successfully!');
        setFormData({ name: '', email: '' });
        setTimeout(() => {
          navigate('/users');
        }, 1000);
      }
    } catch (err: any) {
      console.error('Error adding user:', err);
      
      if (err.response?.status === 401) {
        setError('Unauthorized - Please login first');
        navigate('/login');
      } else if (err.response?.status === 400) {
        setError(err.response.data?.message || 'Invalid input data');
      } else if (err.response?.status === 409) {
        setError('User with this email already exists');
      } else {
        setError('Failed to add user. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-user-page">
      <div className="add-user-header">
        <div className="header-left">
          <Link to="/users" className="back-link">
            ← Back to Users
          </Link>
          <h1>Add New Borrower</h1>
          <p className="subtitle">Register a new library borrower</p>
        </div>
      </div>

      {success && (
        <div className="success-message">
          <span className="success-icon">✓</span>
          User added successfully! Redirecting...
        </div>
      )}

      {error && (
        <div className="error-message">
          <span className="error-icon">⚠️</span>
          {error}
        </div>
      )}

      <div className="add-user-form-container">
        <form onSubmit={handleSubmit} className="add-user-form">
          
          <div className="form-section">
            <h2 className="section-title">
              <span className="section-icon">👤</span>
              Borrower Information
            </h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  required
                  disabled={loading}
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="borrower@example.com"
                  required
                  disabled={loading}
                />
              </div>
            </div>
          </div>

          <div className="form-actions">
            <Link to="/users">
              <button 
                type="button" 
                className="cancel-btn"
                disabled={loading}
              >
                Cancel
              </button>
            </Link>
            <button 
              type="submit" 
              className="submit-btn"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Adding...
                </>
              ) : (
                <>
                  <span className="submit-icon">✓</span>
                  Add Borrower
                </>
              )}
            </button>
          </div>
        </form>

        <div className="user-preview">
          <h3>Borrower Preview</h3>
          <div className="preview-card">
            <div className="preview-avatar">
              {formData.name ? formData.name.charAt(0).toUpperCase() : '?'}
            </div>
            <div className="preview-info">
              <h4>{formData.name || 'Full Name'}</h4>
              <p>{formData.email || 'user@example.com'}</p>
              <div className="preview-status status-active">
                ACTIVE
              </div>
              <div className="preview-books">
                <span className="books-icon">📚</span>
                <span className="books-text">0 books borrowed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddUser;