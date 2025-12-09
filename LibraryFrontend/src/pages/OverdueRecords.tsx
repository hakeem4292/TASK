import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../style/OverdueBooks.css';

const OverdueBooks: React.FC = () => {
  const [overdueBooks, setOverdueBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOverdueBooks();
  }, []);

  const fetchOverdueBooks = async () => {
    try {
      const response = await axios.get(
        'http://localhost:4000/overdue-records',
        { withCredentials: true }
      );
      setOverdueBooks(response.data.overdueList || []);
    } catch (err) {
      console.error('Error:', err);
      setError('Failed to load overdue books');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="overdue-books-page">
      <div className="overdue-header">
        <h1>Overdue Books List</h1>
        <p className="subtitle">
          {overdueBooks.length} book{overdueBooks.length !== 1 ? 's' : ''} currently overdue
        </p>
      </div>

      <div className="overdue-table-container">
        <table className="overdue-table">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Book Name</th>
              <th>Borrower</th>
              <th>Email</th>
              <th>Due Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {overdueBooks.map((book: any, index) => (
              <tr key={book._id}>
                <td>{index + 1}</td>
                <td>{book.book?.title || 'N/A'}</td>
                <td>{book.borrower?.name || 'N/A'}</td>
                <td>{book.borrower?.email || 'N/A'}</td>
                <td>{new Date(book.dueDate).toLocaleDateString()}</td>
                <td>
                  <span className="overdue-badge">{book.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OverdueBooks;