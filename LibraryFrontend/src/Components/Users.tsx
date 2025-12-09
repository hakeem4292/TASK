import React from 'react';
import '../style/User.css';

function User({ name, email, userId, issuedBooks }) {
  return (
    <div className="user-card">
      <div className="user-avatar">
        <h1>😎</h1>
      </div>
      
      <div className="user-info">
        <h3 className="user-name">{name}</h3>
        <p className="user-email">{email}</p>
        <div className="user-meta">
          <span className="user-id">ID: {userId}</span>
          <span className="user-books">📚 {issuedBooks} books issued</span>
        </div>
      </div>

    </div>
  );
}

export default User;